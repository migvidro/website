/*
  Creates the CV that visitors download, by asking Chrome to print the /cv page to a PDF.
  Run it after `npm run build`. The PDF goes into dist/, next to the rest of the site.
*/
import { execFile } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdtemp, rm, stat } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { promisify } from 'node:util';
import { preview } from 'astro';
import { cvPath } from '../src/data/profile.ts';

const run = promisify(execFile);

// Common places for Chrome on macOS and Linux. Set CHROME_PATH to use another one.
const chrome = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
].find((path) => path && existsSync(path));

if (!chrome) {
  throw new Error('Google Chrome was not found. Set CHROME_PATH to its location.');
}

const output = join('dist', cvPath);
await rm(output, { force: true });

// A temporary profile keeps this separate from the Chrome you may have open.
const chromeProfile = await mkdtemp(join(tmpdir(), 'cv-'));
const server = await preview({ logLevel: 'error', server: { host: '127.0.0.1', port: 4329 } });

try {
  await run(
    chrome,
    [
      '--headless=new',
      `--user-data-dir=${chromeProfile}`,
      '--no-pdf-header-footer',
      `--print-to-pdf=${output}`,
      `http://127.0.0.1:${server.port}/cv/`,
    ],
    { timeout: 45_000 },
  );
  const { size } = await stat(output);
  console.log(`Created ${output} (${Math.round(size / 1024)} kB)`);
} finally {
  await server.stop();
  await rm(chromeProfile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
