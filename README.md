# TrippyGlobal

## Run the app

```bash
npm install
npm run dev
```

Open **http://localhost:3000** in your browser.

If you see a **Server Error** (e.g. `TypeError: e[o] is not a function`):

1. **Stop the dev server** (Ctrl+C), then clean and run production mode:
   ```bash
   rm -rf .next
   npm run build
   npm run start
   ```
   Open http://localhost:3000 again. If this works, the app is fine and the issue is with dev mode (cache or environment).

2. **Full reset** (if it still fails):
   ```bash
   rm -rf .next node_modules
   npm install
   npm run build
   npm run start
   ```

3. **Port in use:** If something else is using port 3000, Next.js will try 3001. Check the terminal for the actual URL (e.g. `Local: http://localhost:3001`).

---

## Making the Figma link work in Cursor (MCP)

Pasting the Figma design link in Cursor only works if **Figma's MCP server** is installed. Then Cursor can extract the node from the URL and fetch design context via Figma's API instead of loading the Figma webpage.

### Option A: Figma MCP in Cursor (recommended — link works in chat)

1. **Install the Figma MCP server in Cursor**
   - In Cursor, open **Settings** → **MCP** (or search for "MCP" in settings).
   - Click **Install** (or "Add server") and choose **Figma**, or use the deep link:
     - [Figma MCP install link](cursor://anysphere.cursor-deeplink/mcp/install?name=Figma&config=eyJ1cmwiOiJodHRwczovL21jcC5maWdtYS5jb20vbWNwIn0%3D)
   - When prompted, click **Connect** and complete Figma's OAuth in the browser.
   - Confirm the Figma server shows as connected in Cursor.

2. **Use the link in chat**
   - Paste your Figma link (e.g. `https://www.figma.com/design/28z9P68PMwjsrgw9ymN1Pr/...?node-id=10717-49291&m=dev`) in the chat.
   - Ask to implement or use the design. Cursor will use the Figma MCP to get design context for that node; you don't need to run any script.

**Alternative:** Install the Figma plugin in Cursor by typing in agent chat: `/plugin-add figma`. That also configures the Figma MCP and adds design-to-code skills.

---

## Option B: Script + JSON (no MCP)

If you don't use the Figma MCP, the **link** will not return design data (the URL only serves the Figma web app). You can still get design data with the script:

1. **Create a Figma personal access token**  
   Figma → **Settings** → **Account** → **Personal access tokens**.

2. **Run the script** (from repo root):
   ```bash
   FIGMA_ACCESS_TOKEN=your_token node scripts/figma-fetch.js
   ```
   This writes `scripts/figma-design.json`.

3. **Share with the AI**  
   Reference `@scripts/figma-design.json` in chat or paste the relevant JSON.

To point at another node, set `FIGMA_NODE_ID` in `scripts/figma-fetch.js` to the `node-id` from your Figma URL (e.g. `10717-49296`).
