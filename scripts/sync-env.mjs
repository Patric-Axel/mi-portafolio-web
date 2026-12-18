#!/usr/bin/env node
/**
 * Materializes MCP and provider credentials from .env into .secrets/.
 *
 * OpenCode does not read .env files. It resolves {file:path} references
 * relative to the config file, so opencode.json points at .secrets/* and this
 * script keeps those files in sync with .env.
 *
 * Values are written without a trailing newline. A stray "\n" turns an
 * Authorization header into "Bearer <token>\n" and the remote server rejects it
 * with HTTP 400 "Authorization header is badly formatted".
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const envPath = join(root, '.env');
const secretsDir = join(root, '.secrets');

const targets = [
  { env: 'GITHUB_PERSONAL_ACCESS_TOKEN', file: 'github-pat' },
  { env: 'NVIDIA_API_KEY', file: 'nvidia-api-key' },
];

function parseEnv(source) {
  const values = new Map();

  for (const rawLine of source.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;

    const separator = line.indexOf('=');
    if (separator === -1) continue;

    const key = line.slice(0, separator).trim();
    let value = line.slice(separator + 1).trim();
    const quoted =
      value.length >= 2 &&
      ((value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'")));

    if (quoted) value = value.slice(1, -1).trim();
    values.set(key, value);
  }

  return values;
}

if (!existsSync(envPath)) {
  console.error('.env not found. Copy .env.example to .env and fill in the values.');
  process.exit(1);
}

const values = parseEnv(readFileSync(envPath, 'utf8'));
const missing = targets.filter((target) => !values.get(target.env));

if (missing.length > 0) {
  console.error(`Missing or empty values in .env: ${missing.map((t) => t.env).join(', ')}`);
  process.exit(1);
}

mkdirSync(secretsDir, { recursive: true });

for (const target of targets) {
  const value = values.get(target.env);
  writeFileSync(join(secretsDir, target.file), value, 'utf8');
  console.log(`wrote .secrets/${target.file} (${value.length} chars)`);
}

console.log('Done. OpenCode reloads config on save; use /reload if a server stays down.');
