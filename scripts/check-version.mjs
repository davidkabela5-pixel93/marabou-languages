import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const pkg = JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf8'));
const readme = readFileSync(resolve(root, 'README.md'), 'utf8');
const changelog = readFileSync(resolve(root, 'CHANGELOG.md'), 'utf8');
const readmeVersion = readme.match(/^# Marabou Languages — V(\\d+\\.\\d+\\.\\d+)\\s*$/m)?.[1];
const latestChangelogVersion = changelog.match(/^##\\s+(\\d+\\.\\d+\\.\\d+)\\s+—/m)?.[1];

const versions = {
  'package.json': pkg.version,
  'README.md': readmeVersion,
  'CHANGELOG.md (latest)': latestChangelogVersion,
};
const distinct = new Set(Object.values(versions));
if (Object.values(versions).some((version) => !version) || distinct.size !== 1) {
  console.error('Version metadata mismatch:', versions);
  process.exitCode = 1;
} else {
  console.log(`Version metadata aligned: ${pkg.version}`);
}
