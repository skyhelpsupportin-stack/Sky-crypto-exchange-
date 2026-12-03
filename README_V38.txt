SKY CRYPTO EXCHANGE V38 — CONSOLIDATED DEVELOPMENT PACKAGE

Base: V37 project. This is a pre-launch development package, not a deployed exchange.

Included
- Existing frontend with separate Wallet, Deposit and Withdrawal pages.
- INR deposit form enforces ₹1,000–₹1,00,000 in browser validation only; the server-side provider webhook/amount validation is not yet implemented.
- Existing bank, UPI and crypto payout request interface; request review is not a bank transfer.
- Existing Supabase support-ticket conversation with realtime Postgres-change subscription. Requires support_ticket_messages in supabase_realtime publication and correct RLS.
- V37 transactional spot LIMIT matching migration: price-time priority, partial fills, maker-price execution, reserved balances, cancellation.
- V37 now serializes matching per market with transaction advisory lock and excludes self-trading.
- V38 read APIs: order book snapshot and admin spot-order listing.

Important remaining production work
1. Apply reviewed migrations in staging only; inspect existing schema and is_sky_admin() first.
2. No trusted INR deposit webhook/provider is connected. No INR balance credit endpoint is included.
3. No bank/UPI payout API is connected. Admin approval only changes request status; it does not transfer money.
4. No crypto custody/signing/broadcast or chain deposit monitor is connected.
5. Trading supports LIMIT orders only. Market/Stop orders, fee charging, external liquidity, market surveillance, risk controls and production reconciliation remain unimplemented.
6. Wallet balances must be funded only by verified provider settlement or audited reconciliation. Never manually credit from browser code.
7. Live support requires an available human admin/support operator; realtime message delivery is not a staffed support service.
8. Legal/compliance, security review, load/concurrency tests and controlled end-to-end staging tests are required before any real-money launch.

Deployment order
A. Backup database and inspect deployed migrations, functions, RLS and is_sky_admin().
B. Deploy V37 migration to isolated staging; test matching, partial fills, cancellation, concurrent orders, insufficient funds and self-trade prevention.
C. Deploy V38 read APIs and verify admin authorization.
D. Verify support messaging migration, RLS, realtime publication and admin operator access.
E. Only after approved providers and compliance are in place, integrate signed webhooks and payout workers.
F. Run reconciliation and security review before production.

Never place Supabase service-role keys, payment secrets, custody keys or private keys in dashboard-demo.html.
