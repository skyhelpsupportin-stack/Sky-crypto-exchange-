import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const cors = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type", "Access-Control-Allow-Methods": "POST, OPTIONS" };
const json = (body: unknown, status=200) => new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });
const b64 = (bytes: Uint8Array) => btoa(String.fromCharCode(...bytes));
const mask = (method: string, d: Record<string,string>) => {
 if(method === "bank") return `Bank · ****${(d.account_number||"").slice(-4)} · ${d.ifsc||""}`;
 if(method === "upi") { const [u,h] = (d.upi_id||"").split("@"); return `UPI · ${(u||"").slice(0,2)}***@${h||""}`; }
 const a=d.destination_address||""; return `${d.network||"Crypto"} · ${a.slice(0,5)}…${a.slice(-5)}`;
};
Deno.serve(async (req) => {
 if(req.method === "OPTIONS") return new Response("ok", { headers: cors });
 if(req.method !== "POST") return json({error:"Method not allowed"},405);
 try {
  const url=Deno.env.get("SUPABASE_URL")!, anon=Deno.env.get("SUPABASE_ANON_KEY")!, service=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
  const auth=req.headers.get("Authorization")||""; if(!auth.startsWith("Bearer ")) return json({error:"Sign in required"},401);
  const userClient=createClient(url,anon,{global:{headers:{Authorization:auth}}});
  const {data:{user},error:userErr}=await userClient.auth.getUser(); if(userErr||!user) return json({error:"Invalid session"},401);
  const body=await req.json(); const method=String(body.method||""); const asset=String(body.asset||""); const amount=Number(body.amount); const d=body.destination||{};
  if(!["bank","upi","crypto"].includes(method)||!Number.isFinite(amount)||amount<=0) return json({error:"Invalid payout request"},400);
  if(method!=="crypto" && asset!=="INR") return json({error:"Bank and UPI payouts must be requested in INR"},400);
  if(method==="crypto" && !["BTC","ETH","POL","BNB","SOL","USDT"].includes(asset)) return json({error:"Unsupported crypto asset"},400);
  if(method==="bank" && (!/^[0-9]{6,34}$/.test(String(d.account_number||""))||!/^[A-Z]{4}0[A-Z0-9]{6}$/.test(String(d.ifsc||""))||String(d.account_holder||"").trim().length<2)) return json({error:"Invalid bank details"},400);
  if(method==="upi" && !/^[\w.-]{2,256}@[\w.-]{2,64}$/.test(String(d.upi_id||""))) return json({error:"Invalid UPI ID"},400);
  if(method==="crypto" && (!String(d.network||"")||String(d.destination_address||"").length<10)) return json({error:"Invalid crypto destination"},400);
  const keyText=Deno.env.get("PAYOUT_DESTINATION_ENCRYPTION_KEY")||""; const raw=Uint8Array.from(atob(keyText),c=>c.charCodeAt(0));
  if(raw.length!==32) return json({error:"Payout encryption is not configured. No request was stored."},503);
  const iv=crypto.getRandomValues(new Uint8Array(12)); const key=await crypto.subtle.importKey("raw",raw,{name:"AES-GCM"},false,["encrypt"]);
  const plaintext=new TextEncoder().encode(JSON.stringify(d)); const encrypted=await crypto.subtle.encrypt({name:"AES-GCM",iv},key,plaintext);
  const admin=createClient(url,service); const {data,error}=await admin.from("payout_requests_secure").insert({user_id:user.id,method,asset,amount,destination_ciphertext:b64(new Uint8Array(encrypted)),destination_iv:b64(iv),destination_masked:mask(method,d),encryption_key_version:"v1"}).select("id,status").single();
  if(error) throw error;
  return json({request_id:data.id,status:data.status,message:"Request saved for review. No money has been transferred."});
 } catch(e) { return json({error:e instanceof Error?e.message:"Request failed"},400); }
});
