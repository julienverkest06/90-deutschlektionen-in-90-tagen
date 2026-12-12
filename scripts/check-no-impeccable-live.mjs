#!/usr/bin/env node
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const mode = process.argv.includes('--staged') ? 'staged' : 'tracked';

const FORBIDDEN_PATHS = [
  /^\.impeccable\/live\/sessions\//,
  /^\.impeccable\/live\/inject-journal\.json$/,
  /^\.impeccable\/config\.local\.json$/,
];

const IGNORED_CONTENT_DIRS = [
  /^\.agent\//,
  /^\.agents\//,
  /^\.gemini\//,
  /^\.github\//,
  /^\.husky\//,
  /^scripts\/check-no-impeccable-live\.mjs$/,
];

const FORBIDDEN_PATTERNS = [
  { label: 'Bloc injecté Impeccable Live', regex: /impeccable-live-(?:start|end)/ },
  { label: 'Script Impeccable Live (localhost:8400)', regex: /localhost:8400\/live\.js|\/live\.js\?token=/ },
  { label: 'Marqueur de variantes Impeccable Live', regex: /impeccable-variants-(?:start|end)/ },
  { label: 'Marqueur carbonize Impeccable Live', regex: /impeccable-carbonize-(?:start|end)/ },
  { label: 'Attribut temporaire Impeccable Live', regex: /data-impeccable-(?:variant|variants|css|params|carbonize)/ },
  { label: 'Commentaire de paramètres Impeccable Live', regex: /impeccable-param-values/ },
];

function git(args) {
  return execFileSync('git', args, { encoding: 'utf8', maxBuffer: 20 * 1024 * 1024 });
}

function getTargetFiles() {
  const args =
    mode === 'staged'
      ? ['diff', '--cached', '--name-only', '--diff-filter=ACMR', '-z']
      : ['ls-files', '-z'];
  const raw = git(args);
  return raw ? raw.split('\0').filter(Boolean) : [];
}

function readContent(filePath) {
  if (mode === 'staged') {
    return git(['show', `:${filePath}`]);
  }
  return readFileSync(filePath, 'utf8');
}

const violations = [];

for (const filePath of getTargetFiles()) {
  if (FORBIDDEN_PATHS.some((re) => re.test(filePath))) {
    violations.push({
      filePath,
      line: null,
      label: 'Fichier runtime/local Impeccable interdit dans Git',
    });
    continue;
  }

  if (IGNORED_CONTENT_DIRS.some((re) => re.test(filePath))) {
    continue;
  }

  let content;
  try {
    content = readContent(filePath);
  } catch {
    continue;
  }

  if (content.includes('\0')) continue;

  const lines = content.split(/\r?\n/);
  lines.forEach((text, index) => {
    for (const { label, regex } of FORBIDDEN_PATTERNS) {
      if (regex.test(text)) {
        violations.push({
          filePath,
          line: index + 1,
          label,
        });
      }
    }
  });
}

if (violations.length > 0) {
  console.error('\n✖ Blocage Git : des résidus d\'Impeccable Live ont été détectés :\n');
  for (const v of violations) {
    const loc = v.line ? `${v.filePath}:${v.line}` : v.filePath;
    console.error(`  - ${loc}  (${v.label})`);
  }
  console.error('\nPour nettoyer automatiquement l\'injection live, exécute :');
  console.error('  .agents/skills/impeccable/scripts/impeccable live-server stop\n');
  process.exit(1);
}
