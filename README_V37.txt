SKY CRYPTO EXCHANGE V37 — SPOT MATCHING ENGINE PRE-LAUNCH

Added:
- Server-side PostgreSQL spot limit-order matching function.
- Price-time priority, partial fills, maker-price execution, open remainder, cancellation and locked-balance release.
- Exchange balance ledger tables, order history and trade records with RLS.
- Trade page submits Limit orders to place_spot_limit_order and can load the user's orders.

IMPORTANT DEPLOYMENT AND SAFETY:
- This is NOT live in Supabase until the V37 migration is reviewed and applied.
- Existing deployed schema and is_sky_admin() must be checked before applying.
- No user-facing balance credit endpoint is provided. exchange_balances can only be funded by a trusted, verified deposit settlement backend or controlled reconciliation process.
- Do not credit balances manually from browser code. Do not use real customer funds before independent security review, compliance approval, reconciliation tests and controlled staging tests.
- Only Limit orders are enabled. Market and Stop orders remain disabled.
- Supported markets: BTC-USD, ETH-USD, SOL-USD, POL-USD, BNB-USD, BTC-USDT, ETH-USDT.
- Trading fees, fiat settlement, crypto custody, deposit webhook, AML/risk checks, and production liquidity are not implemented by this migration.
- This package does not activate real-money trading by itself.

Deployment order: backup database; inspect current tables/functions; review migration in staging; apply migration; test with funded test accounts and concurrent-order scenarios; only then connect verified deposit settlement and compliance-approved liquidity.
