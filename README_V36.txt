SKY CRYPTO EXCHANGE — V36 UI UPDATE

Changes:
- Split Deposit and Withdrawal into separate navigation pages.
- Deposit page has distinct INR UPI/Bank and Crypto Deposit sections.
- INR deposit amount field enforces ₹1,000 minimum and ₹1,00,000 maximum in the UI.
- Withdrawal page remains separate with Bank, UPI and Crypto withdrawal options and request history.
- Wallet dashboard shortcuts now open the separate Deposit and Withdrawal pages.
- Trading screen wording updated to describe the server-side matching engine and ledger requirement; fictional sample trades are no longer presented as live fills.

Important:
- Deposit payment collection is not connected to a payment provider. The amount limit is currently a UI validation rule only; it must also be enforced server-side before production.
- No live matching engine or external liquidity venue is connected. Real trading cannot be claimed active until order matching, risk checks, balance reservation, ledger settlement, cancellation, reconciliation and end-to-end tests are implemented.
- No live bank/UPI payout or crypto signing/broadcasting is enabled.
- No SQL was run and no existing database schema was modified.
- This is a pre-launch UI update, not permission to accept customer funds.
