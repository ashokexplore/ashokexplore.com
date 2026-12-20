# ashokexplore.com

Personal profile site for Ashok Kumar Venkatesan. Plain HTML and CSS, no build step.

## Deploy (Cloudflare Pages)
- Build command: *(none)*
- Build output directory: `/`
- Custom domains: `ashokexplore.com`, `www.ashokexplore.com`

## Files
- `index.html`: the site
- `404.html`: not-found page
- `_headers`: security headers for Cloudflare Pages
- `robots.txt`, `sitemap.xml`, `favicon.svg`

## "Ask about Ashok" assistant

A chat popup (bottom right) answers visitor questions in two ways:

1. **Local answers** (`assets/chat-kb.js`, matched in `assets/chat.js`): common questions are answered instantly in the browser. Free, no server.
2. **AI answers** (`functions/api/chat.js`): open-ended questions go to a Cloudflare Pages Function that calls Workers AI (`@cf/meta/llama-3.1-8b-instruct-fp8-fast`), grounded only in `functions/_profile.js`.

If the AI is unavailable (not set up, daily free allowance used up, or an error), the page falls back to the closest local answer or points visitors to email and LinkedIn.

**Turn on the AI (one time):** Cloudflare dashboard → Workers & Pages → `ashokexplore-com` → Settings → Bindings → Add → Workers AI, variable name `AI`, for Production (and Preview, if you test on preview URLs). Redeploy afterwards.

**Keeping it accurate:** when your profile changes, update both `functions/_profile.js` (what the AI knows) and `assets/chat-kb.js` (instant answers). Keep private details (phone, salary, visa, relocation) out of both.
