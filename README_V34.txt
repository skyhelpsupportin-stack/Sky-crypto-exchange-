V34 DEVELOPMENT PACKAGE

Open index.html then dashboard-demo.html to review.

New backend files:
- supabase/migrations/20261205_v34_secure_payouts_chat_admin.sql
- supabase/functions/create-payout-request/index.ts

Do not run SQL yet, as requested. The migration must be reconciled with the deployed Supabase schema and is_sky_admin() implementation. The Edge Function requires Supabase URL, anon key, service role key, and a base64-encoded 32-byte PAYOUT_DESTINATION_ENCRYPTION_KEY as server-side secrets. Never expose service role or encryption keys in HTML.

This package records payout requests securely; it does not transfer INR through bank/UPI and does not broadcast crypto. A verified payout provider, balance/ledger controls, compliance screening, operational approval, reconciliation and end-to-end testing are still required before real withdrawals.

Support email: skyhelpsupport.in@gmail.com
