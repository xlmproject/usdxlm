# USD TOKEN — Cloudflare Pages package

## Included
- `index.html` — responsive landing page
- `styles.css` — black/red animated visual theme
- `script.js` — mobile navigation and issuer copy button
- `assets/usd-token-logo.png` — token logo
- `assets/usd-token-hero.png` — hero artwork
- `.well-known/stellar.toml` — Stellar asset metadata

## Deploy to Cloudflare Pages
1. Extract this ZIP.
2. In Cloudflare Dashboard, open **Workers & Pages → Create → Pages → Upload assets** (or deploy using your preferred Git integration).
3. Upload the contents of this folder as the Pages project.
4. Attach the custom domain `usdxlm.pages.dev` if it is not already assigned.
5. After deployment, check:
   - `https://usdxlm.pages.dev/`
   - `https://usdxlm.pages.dev/.well-known/stellar.toml`
   - `https://usdxlm.pages.dev/assets/usd-token-logo.png`

## Important Stellar setup notes
- Issuer supplied: `GDHIR5OHKSZCHZU45GTDNWRZ7XUYZCPSUGXVWNZUEAJWRWRQ3BCNDXLM`
- The prompt did not provide the actual Stellar asset code. This package uses `USDXLM` as a suggested code in the website and TOML. Change both occurrences if the on-chain asset code is different.
- The Trade buttons link to the generic `https://stellarterm.com/exchange` page as requested. This is not a preselected USD TOKEN trading pair.
- Do not publish the TOML with placeholder endpoints or blank signing key as if they were operational services. Remove `WEB_AUTH_ENDPOINT`, `TRANSFER_SERVER`, and `SIGNING_KEY` unless you implement those services.
- Verify the issuer and asset code on a Stellar explorer before publishing or inviting users to trade.

## Ownership and availability
A token holder controls the tokens held by their wallet, subject to the Stellar network and applicable issuer authorization/asset settings. A website cannot guarantee absolute ownership, prevent issuer-level controls where configured, or guarantee perpetual uptime. Cloudflare Pages hosting remains subject to Cloudflare account status, service terms, and platform availability. Keep backups and maintain the Cloudflare account.
