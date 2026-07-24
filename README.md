# Memorium Kenya

An open, evidence-led record of deaths connected or alleged to be connected to political protest, state custody and civic action in Kenya since September 2022.

## Editorial standard

Profiles separate confirmed facts, allegations, disputed accounts and legal outcomes. Inclusion does not assign responsibility. Source priority is: court and official records, statutory oversight bodies, established human-rights monitors, then reputable reporting.

This is a living archive and the profile dataset is not yet exhaustive. Aggregate figures are clearly separated from individually verified records. Submit evidence or corrections through GitHub Issues.

## Local development

```sh
npm install
npm run dev
```

Run every quality gate with `npm run check`.

## Deployment

Pushes to `main` run linting, TypeScript checks, tests and a production build. If all checks pass, GitHub Actions deploys `dist` to Cloudflare Pages. Add repository secrets named `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN`.
