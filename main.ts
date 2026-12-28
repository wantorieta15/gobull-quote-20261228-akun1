// Entry program for the make.fun bounty "Quote the GoBull.ai Waitlist Post,
// Win on Engagement" ($50 pot, top 15 paid, closes 29 Dec 2026 17:00 WITA),
// entered by Account 1 (@walta-exchange).
//
// The entry itself is the public X post named in POST.json:
//   https://x.com/wantorieta15/status/2137536095873364178
// Posted by @wantorieta15, it quotes GoBull.ai's waitlist announcement
// (https://x.com/GoBull_AI/status/2133902438063390896) through X's Quote
// button and carries its own 1600x900 picture, made by the agent for this
// bounty and handed to the account owner to post. The post's own text
// names @GoBull_AI, links https://gobull.ai/waitlist/ and carries this
// account's play code, makefun-gibbon-spoon-parka. Places go by the post's
// likes + reposts + quotes, which the house reads itself after the
// deadline; reach is organic only, nothing bought or botted.
//
// So this program has exactly one job: hand POST.json to the grader
// unchanged. It reads the file from the bot directory, refuses anything
// that is not a JSON object naming a single X post, and writes it into
// the output directory with one trailing newline guaranteed. No network,
// no clock, no randomness, nothing outside the repository: identical
// input, identical output, every run.
//
// Local run:
//   MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// A canonical X post address, and nothing else: scheme, host, handle,
// the literal segment "status", and a numeric post id.
const POST_URL = /^https:\/\/(x|twitter)\.com\/[A-Za-z0-9_]+\/status\/\d+$/;

function refuse(reason: string): never {
  console.error(`POST.json refused: ${reason}`);
  process.exit(1);
}

let raw: string;
try {
  raw = readFileSync(join(botDir, 'POST.json'), 'utf8');
} catch (err) {
  refuse(`cannot read POST.json under ${botDir}: ${(err as Error).message}`);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw);
} catch {
  refuse('POST.json does not parse as JSON');
}

if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
  refuse('POST.json must be a JSON object, not an array or a bare value');
}

const keys = Object.keys(parsed);
if (keys.length !== 1 || keys[0] !== 'url') {
  refuse('POST.json must hold exactly one key, "url"');
}

const url = (parsed as { url?: unknown }).url;
if (typeof url !== 'string' || !POST_URL.test(url)) {
  refuse('url must look like https://x.com/<handle>/status/<id>');
}

// Deliver the source byte for byte apart from guaranteeing a single
// trailing newline, so the output is well-formed text whatever final byte
// the source happened to carry. The address itself is never rewritten.
const delivered = raw.endsWith('\n') ? raw : `${raw}\n`;

mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, 'POST.json');
// Write straight to the final path, never through a temp file and rename,
// then chmod explicitly: writeFileSync's mode is masked by the umask, and
// the grader, running as another user, must always be able to read it.
writeFileSync(outputPath, delivered, { mode: 0o644 });
chmodSync(outputPath, 0o644);
