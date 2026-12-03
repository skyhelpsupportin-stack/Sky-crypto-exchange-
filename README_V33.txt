V33 package

1. Open dashboard-demo.html locally to review the interface.
2. Do not run the new SQL until the full backend review stage, as previously requested.
3. The SQL file is a migration draft and must be reconciled with the deployed Supabase schema and is_sky_admin() function before execution.
4. Do not use real customer bank/UPI details in this development build. Destination details are currently passed to the server RPC and stored in the database request record; production must replace this with provider tokenization or server-side encryption and strict access controls before accepting real data.
5. No funds can be withdrawn from this build. No bank/UPI payout provider or blockchain signer is connected.
