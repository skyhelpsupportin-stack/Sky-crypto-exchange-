SKY CRYPTO EXCHANGE — V35 PRE-LAUNCH WEBSITE PACKAGE

Open index.html, then dashboard-demo.html.

V35 changes:
- Added a dedicated INR Deposit area showing both UPI and Bank Transfer methods.
- Kept INR deposit initiation disabled until an approved merchant/payment provider is connected; no fake QR, VPA, bank account, or payment success is shown.
- Kept crypto deposit address generation disabled until wallet infrastructure and chain monitoring exist.
- Clarified the trading and funding screens as pre-launch, not real-money services.
- Preserved the V34 bank/UPI/crypto payout request UI, admin review interfaces, support-ticket conversation with Realtime subscription, and market-data fallback.

CURRENT LIMITATIONS — DO NOT CLAIM LIVE:
- INR UPI/Bank deposit collection is not connected to a payment provider.
- INR Bank/UPI payout requests are not money transfers. Provider execution, ledger reservation/settlement, compliance screening, reconciliation and end-to-end verification are not implemented.
- Crypto deposits need address provisioning and chain monitoring. Crypto withdrawals need secure signing/broadcasting.
- Trading order book and order history are illustrative/demo only. No production matching engine, liquidity, settlement, or real balances are connected.
- Support conversation is ticket-based realtime messaging when Supabase Realtime, schema and RLS are correctly deployed. It is not a staffed 24/7 live-chat service.
- Do not accept customer money or assets until legal/compliance, provider approval, security review and operational testing are complete.

IMPORTANT:
- No SQL has been run or changed by creating this package.
- Review existing Supabase schema and is_sky_admin() before applying migrations.
- Never put service_role keys, payout encryption keys, private keys or provider secrets in browser HTML.
