// Optional one-time recovery of original assets; never called by app startup/build.
import { readFile, writeFile } from 'node:fs/promises';
const files = JSON.parse(await readFile(new URL('./image-sources.json', import.meta.url), 'utf8'));
let failed = 0;
for (const { file, source } of files) {
  try {
    const response = await fetch(source, { signal: AbortSignal.timeout(15000) });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = Buffer.from(await response.arrayBuffer());
    if (!data.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10]))) throw new Error('Not a PNG image');
    await writeFile(new URL(`../client/public/images/${file}`, import.meta.url), data);
    console.log(`Restored ${file}`);
  } catch (error) { failed++; console.error(`${file}: ${error.message}. Existing local file retained.`); }
}
if (failed) { console.error(`${failed} image(s) could not be restored. Replace those files manually.`); process.exitCode = 1; }
