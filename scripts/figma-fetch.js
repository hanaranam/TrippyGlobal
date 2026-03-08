/**
 * Fetch Figma design data via the REST API so we can read exact specs
 * (colors, typography, layout) instead of relying on the web URL.
 *
 * Why the Figma link doesn't work for the AI:
 * - The URL loads the Figma web app (a heavy SPA). The tool only gets the
 *   initial HTML shell, not the design data, so you see "minimal HTML".
 * - The app can also be slow to load, causing timeouts.
 *
 * Fix: Use Figma's API with a personal access token (see FIGMA_ACCESS_TOKEN below).
 *
 * Usage:
 *   1. Create a token: Figma → Settings → Account → Personal access tokens.
 *   2. Run: FIGMA_ACCESS_TOKEN=your_token node scripts/figma-fetch.js
 *   3. Output is written to scripts/figma-design.json (and printed). Share that
 *      file or paste the JSON so the design can be implemented from real data.
 */

const FIGMA_FILE_KEY = '28z9P68PMwjsrgw9ymN1Pr';
const FIGMA_NODE_ID = '10717-49291'; // use colon in API: 10717:49291

async function main() {
  const token = process.env.FIGMA_ACCESS_TOKEN;
  if (!token) {
    console.error('Set FIGMA_ACCESS_TOKEN (Figma → Settings → Account → Personal access tokens).');
    process.exit(1);
  }

  const nodeIdApi = FIGMA_NODE_ID.replace('-', ':');
  const url = `https://api.figma.com/v1/files/${FIGMA_FILE_KEY}/nodes?ids=${encodeURIComponent(nodeIdApi)}`;
  const res = await fetch(url, {
    headers: { 'X-Figma-Token': token },
  });

  if (!res.ok) {
    console.error('Figma API error:', res.status, await res.text());
    process.exit(1);
  }

  const data = await res.json();
  const fs = require('fs');
  const path = require('path');
  const outPath = path.join(__dirname, 'figma-design.json');
  fs.writeFileSync(outPath, JSON.stringify(data, null, 2), 'utf8');
  console.log('Written to', outPath);
  console.log(JSON.stringify(data, null, 2));
}

main();
