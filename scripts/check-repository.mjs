import { execFileSync } from 'node:child_process';
import { readFile, stat } from 'node:fs/promises';
const files = execFileSync('git', ['ls-files', '-z'], { encoding: 'utf8' }).split('\0').filter(Boolean);
const problems = [];
for (const file of files) {
  const name = file.split('/').at(-1);
  if ((name === '.env' || name.startsWith('.env.')) && name !== '.env.example') problems.push(file + ': local environment file');
  if (/\.(pem|key|p12|pfx|jks|keystore|dump|backup|sqlite3?|db|tar|zip|7z|parquet|jsonl|gz)$/i.test(file)) problems.push(file + ': private or bulk artifact requires separate storage');
  if ((await stat(file)).size > 1024 * 1024) problems.push(file + ': exceeds 1 MiB source-file budget');
  if (file.endsWith('.json')) {
    try { JSON.parse(await readFile(file, 'utf8')); } catch { problems.push(file + ': invalid JSON'); }
  }
}
if (problems.length) { console.error(problems.join('\n')); process.exitCode = 1; }
else console.log('Checked ' + files.length + ' tracked files. No blocked paths, oversized files or invalid JSON found. This is not a credential-content scan or application test.');
