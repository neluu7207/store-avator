import {cpSync, existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {execFileSync} from 'node:child_process';

if(!existsSync('assets-package')){
  if(!existsSync('public/magazin.html'))throw Error('Adaugă directorul public din ZIP-ul Store AVATOR pentru Cloudflare.');
  cpSync('overrides','public',{recursive:true});
  process.exit(0);
}
const staging = mkdtempSync(join(tmpdir(), 'store-avator-'));
try {
  const files = readdirSync('assets-package').filter(name => /^\d+\.part$/.test(name)).sort();
  if (!files.length) throw Error('Lipsesc fișierele catalogului.');
  const bundle = join(staging, 'assets.tar.gz');
  writeFileSync(bundle, Buffer.concat(files.map(name => readFileSync(join('assets-package', name)))));
  execFileSync('tar', ['-xzf', bundle], {stdio:'inherit'});
  cpSync('overrides', 'public', {recursive:true});
} finally {
  rmSync(staging, {recursive:true, force:true});
}
