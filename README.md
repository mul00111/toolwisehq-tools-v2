# ToolWiseHQ starter

A React + TypeScript + Vite starter for the ToolWiseHQ 100-tool directory.

## Run locally
1. Install Node.js 20 LTS or newer.
2. Run `npm install`.
3. Run `npm run dev`.
4. Run `npm run build` before deployment.

## Important implementation status
- The directory contains 100 tool records across 10 categories.
- Tools marked **Ready** have a basic local/browser implementation in this starter: JSON formatting/validation, Base64 encode/decode, URL encoding, word count, CSS minification, SERP snippet preview, text-to-speech, audio speed changer guidance, and color palette generation.
- **Planned** and **API required** tools are catalogue entries only. They must not be advertised as fully working until implemented, tested and enabled.
- No API secrets belong in frontend code. Add a server-side API adapter and environment variables for any AI provider.
- Before production: pin dependency versions, add tests, accessibility checks, rate limiting for server endpoints, upload size/type limits, malware-safe file handling, privacy disclosures, CSP/security headers, monitoring, and real-device/browser QA.

## Blogger integration
The `BLOGGER-EMBED.html` snippet is an iframe integration. Deploy the app first and replace `APP_URL` with the actual HTTPS deployment URL. Add it to a Blogger Page using HTML view. Keep Blogger policy pages (Privacy, Terms, Contact, About) linked and accurate. Do not paste API keys into Blogger HTML.

## Known site context
Existing ToolWiseHQ Blogger property: https://www.toolwisehq.com/
Existing AutoShare AI Android app is a separate product; this starter does not modify its package, backend, or app.
