# DSS website

A static Next.js website with a hardcoded product catalogue. No database, API routes,
or backend environment variables are required.

## Local development

```sh
npm ci
npm run dev
```

## Production

```sh
npm run build
```

The build exports the site to `out/`. Deploy this directory to a static host.
On Vercel, use the Next.js framework preset and `npm run build`; if an output
directory override is needed, set it to `out`. There is no production Node server
or `npm start` command.

`NEXT_PUBLIC_SITE_URL` is optional and sets the public origin for canonical links,
the sitemap, and social metadata. Set it to the deployed website URL for production;
it defaults to `http://localhost:3000` for local development.

Product search, category filters, and enquiry field validation run in the browser.
Enquiry forms are previews: they do not send or save submissions. The site directs
visitors to the listed DSS phone number for actual enquiries.

## Checks

```sh
npm run lint
npm run typecheck
```
