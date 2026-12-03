SKY CRYPTO EXCHANGE — V28 DEVELOPMENT BUILD

START HERE
1. Open index.html for the public platform-preparation page.
2. Select Open Platform Workspace to open dashboard-demo.html.

WEBSITE FRONTEND
- Customer workspace: overview, markets, watchlist, price alerts, coin details, trading terminal layout, portfolio, account, profile, KYC, wallet, deposit/withdrawal, security, fees, legal, support and notifications.
- Admin workspace: Overview, Users, KYC, Support, Deposits, Withdrawals, Orders, Assets & Networks, Fees & Limits, Reports, Audit Logs, Announcements and Settings.
- Existing Supabase-connected functions remain in the project for Auth, profile, support tickets, KYC, Admin overview/users and announcements.
- Admin operational tabs have complete interface structure and explicit empty/not-connected states. No fake customer or financial records are generated.

DATABASE
No new SQL is required for the V28 frontend layout changes.
Existing connected features still depend on the earlier migrations documented in the previous changelogs and SUPPORT_MESSAGING_MIGRATION.sql. The V27 Admin Overview, Users and Announcements still require supabase/ADMIN_DASHBOARD_V1.sql to be applied before those screens can load their real data.
Keep the existing Supabase project and migration history. Do not replace public.is_sky_admin() blindly. Never place a service_role key or private wallet key in browser code.

IMPORTANT LIMITATIONS
This is a development build, not a production crypto exchange. The wallet, deposit, withdrawal, real spot order execution, order matching, settlement, custody, fiat payment, production 2FA/session management, and live audit/reporting services are not implemented. Public market data does not mean trading is live. The portfolio's paper-trading area is fictional/local only; it is not a customer balance.
KYC currently stores basic application metadata only; it does not collect or verify identity documents. Do not approve applications until identity and compliance checks have been completed through a suitable secure verification process.

Do not accept customer funds or publish deposit addresses from this build. Complete legal/compliance review, FIU-IND/PMLA obligations as applicable, authorized provider integrations, security audit and operational controls before enabling real-money services.

Support: skyhelpsupport.in@gmail.com
Supabase project URL is configured in dashboard-demo.html. The browser uses only the public publishable key.


V29 NOTE
The Deposit / Withdraw page now has a structured customer request form and guarded server RPC integration. The backend RPC is not yet deployed, so no transfer or request is accepted at this stage. No SQL is required for this frontend-only update.

V30 NOTE
Security Center now supports password update and local/global Supabase Auth sign-out. Advanced 2FA and device controls remain unconfigured. No SQL migration is needed for this frontend/auth update.

V31 NOTE
Account recovery and email verification actions now have accurate labels and feedback. Password reset and confirmation emails are handled by Supabase Auth; redirect URLs and email templates must be configured in Supabase. No SQL migration required.

V32 NOTE
Customer wallet and portfolio pages now request real ledger-backed data through get_customer_portfolio and show Unavailable if the backend is not deployed. Admin withdrawal queue and review call named server-side RPC contracts. No SQL migration was run. This frontend is not a live withdrawal service; secure backend signing, broadcasting, reconciliation, risk controls and legal approval remain prerequisites.


V34 NOTE
Bank/UPI requests use INR and crypto requests use selected assets. Secure destination encryption Edge Function and customer/admin request history contracts are included. A Binance market ticker fallback is included. No payout provider or crypto signer is connected; requests and approvals do not transfer funds. See README_V34.txt.
