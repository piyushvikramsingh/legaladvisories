# Legal Advisories

Use Node 24 and npm. From this folder run `npm ci --ignore-scripts`, then `npm run dev`. Open http://localhost:3000 or http://localhost:3000/integrations. Stop with Ctrl+C. The development server listens locally.

The included Firebase web configuration comes from the supplied app. Use your own test project for isolated sign-in and database testing. Configure server credentials separately. Do not commit private keys. AI, payments, email delivery and browser-based PDF generation require separate setup. Browser binaries are not installed by the command above.

## Integration scope

Gmail, Outlook and Google Calendar open drafts via URLs. Only use non-sensitive text. Word and Apple Calendar downloads and clipboard copying run locally. There is no account sync or automatic sending.

## Checks

TypeScript and production build passed. Public pages were checked in Chrome at 390 and 1280 px. Twenty-one workspace views were rendered at both widths with simulated identity and backend traffic blocked. Provider links were intercepted locally. No live email, calendar, AI, payment or authenticated database operations were verified.

## Public site update

The public directory includes Product, Compare, Company and Legal pages and a shared Contact link. The final browser check loaded 22 destinations at 390px and 1280px. Contact delivery failures were simulated with an intercepted request. No external message was sent. Restart the Node server when changing server.ts.
