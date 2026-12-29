# Harbor Supply Co. — an AI Connect demo

A small dummy store and support desk built with [AI Connect](https://github.com/tensorpass/aiconnect). Visitors ask the store assistant about a product or an order, and the answer runs on the visitor's own AI account (ChatGPT, Claude, Gemini or OpenRouter through AI Wallet, or a sign in on the page). The site pays nothing per answer and holds no provider key.

Everything here is dummy content: the products, orders and prices are made up, and the repository holds no real site key or credential.

## What is in the demo

| Path | What it shows |
| --- | --- |
| `/` (`src/`) | A React 19 + Vite page using `AiConnectProvider`, `useAiConnect` (the "AI mode" button and connect window) and `useAiChat` with two in-memory tools. |
| `/elements.html` | The same store assistant as a single `<aiconnect-chat>` element from the jsDelivr script, with its tools attached through the element's `tools` property. No build step or MCP server is needed for this page either. |
| `/callback.html` | The return page for the web sign ins (`signInCallback: '/callback.html'`). |

The tools read the dummy data in `src/demoTools.ts` (and the copy in `elements.html`):

- `search_products` — finds products by words and a maximum price.
- `get_order_status` — looks up one dummy order by its number, such as `HS-1042`.

No MCP server is required: both pages pass a `ToolSource` straight to the chat.

## Prerequisites

- Node.js `^20.19.0` or `>=22.12.0` (Vite 8's requirement; this demo was built and tested on Node.js 24.6.0).
- A browser where AI Wallet can answer the page: Chrome, Edge, Brave, Opera or Firefox with the AI Wallet extension and one connected AI account, or the TensorPass app on a phone. Without the extension, the connect window offers OpenRouter.
- A TensorPass **site key** for the page. Every site needs one: it turns on the free answers, Sign in with TensorPass, the Explore listing and the connector. A page without a key logs a warning in the browser console and gets none of those.

## Get a site key

Create a key for the domain you will use (any domain for local testing — the key also works on `http://localhost` and `http://127.0.0.1` at any port) in either of these ways:

- On the **Your sites** page: https://plan.tensorpass.app/sites
- From the command line, after signing in to TensorPass in the browser it opens:

  ```bash
  npx @tensorpass/aiconnect site-key shop.example
  ```

The key is public (it starts with `tpk_`) and belongs in the page's code or environment.

## Run it locally

```bash
npm install
cp .env.example .env.local
# edit .env.local and replace tpk_replace_with_your_site_key with your key
npm run dev
```

Open http://localhost:5173/ for the React page and http://localhost:5173/elements.html for the Web Components page.

1. Click **AI mode** (or use the element's connect list on `/elements.html`).
2. With AI Wallet installed, choose **Continue with AI Wallet** and approve the site in the wallet window. Without the extension, choose **Continue with OpenRouter**. On a site with a valid site key, a visitor with neither can also use TensorPass's 3 free answers in 24 hours.
3. Ask a question, for example "Do you have a warm blanket under $100?" or "Where is my order HS-1042?". The answer streams in, and the tool call that ran is shown under the question.

Without a real key the page still loads and the connect window opens, but free answers and Sign in with TensorPass will not work until `.env.local` holds a key from TensorPass.

### Production build

```bash
npm run build     # tsc --noEmit && vite build
npm run preview   # serves dist/ at http://localhost:4173
```

The build emits the React page, the Web Components page and the callback page. Vite also emits the lazy chunks for PDF attachments (`pdf-*.js`, `pdf.worker.min-*.js`) that the SDK loads only when a visitor attaches a PDF; Vite's notice about chunks over 500 kB refers to those chunks and the main bundle.

## Callback page

Web sign ins (OpenRouter and TensorPass) return to `signInCallback`, which `src/main.tsx` sets to `/callback.html`. The page imports `finishSignIn` from `@tensorpass/aiconnect/callback`, and `vite.config.ts` lists `index.html`, `elements.html` and `callback.html` as build inputs so the page is part of the production build too.

## Project layout

```
index.html            React page entry
elements.html         Web Components page (single file, script from jsDelivr)
callback.html         sign-in return page
vite.config.ts        three HTML inputs
src/main.tsx          AiConnect client, AiConnectProvider, styles
src/App.tsx           dummy catalog and the support section
src/ConnectButton.tsx useAiConnect: "AI mode", connect window, disconnect
src/Chat.tsx          useAiChat, turn list, tool calls, question form
src/demoTools.ts      in-memory ToolSource with dummy products and orders
src/styles.css        page styles, using the --aic-* tokens where they fit
.env.example          VITE_TENSORPASS_SITE_KEY placeholder
```

## Notes

- `.env.local` is in `.gitignore`; this repository ships only the placeholder in `.env.example`.
- The dummy order numbers are `HS-1042`, `HS-1043` and `HS-1044`.
- The site key is public by design, but treat it like any other config value: no real keys, personal data or internal notes belong in this repository.
- Built as a public demo project with AI Connect. Docs: https://tensorpass.app/docs · Repository: https://github.com/tensorpass/aiconnect
