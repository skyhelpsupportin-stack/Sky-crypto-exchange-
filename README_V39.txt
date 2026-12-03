SKY CRYPTO EXCHANGE V39 — LIVE TRADING UI INTEGRATION

- Replaced fabricated/demo order-book rows with Supabase get_spot_order_book().
- Replaced fabricated/demo recent trades with get_public_spot_trades().
- Added POL/USD and BNB/USD; supported matching markets only.
- Limit is the active order type; Market and Stop remain disabled.
- Admin Orders now calls get_admin_spot_orders().
- Order book and completed trades refresh every 3 seconds while visible.

Deployment: back up database; review/deploy V37, V38, V39 in staging; verify RLS, admin role, wallet funding and settlement. Test with two test accounts and test balances.

This is not a production/live-money exchange. It does not connect INR deposits/payouts, crypto custody/signing, external liquidity, market orders, or regulatory authorization. The order book shows SKY orders only, not Binance orders.
