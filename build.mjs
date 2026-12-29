import { build } from 'vite';
import { copyFile, readFile, mkdir, rename, writeFile } from 'node:fs/promises';
import { especies } from './aves/index.js';

await build({
  base: './', publicDir: false,
  build: { outDir: 'site', rolldownOptions: { input: 'aves.html' } }
});
await rename('site/aves.html', 'site/index.html');
await writeFile('site/.nojekyll', '');
for (const [dir, ext] of [['modelos','glb'], ['sons','mp3']]) {
  await mkdir('site/aves/' + dir, {recursive: true});
  for (const id of especies) {
    if (!/^[a-z0-9-]+$/.test(id)) throw Error('Chave inválida');
    const file = `aves/${dir}/${id}.${ext}`;
    await copyFile(file, 'site/' + file);
  }
}
for (const name of ['LICENSE','LICENSE-three.txt','LICENSE-meshoptimizer.txt','CREDITOS.md','LICENSING.md']) {
  const file = 'aves/' + name;
  if (name.endsWith('.md')) {
    const base = 'https://github.com/jnferretti/atlantic-forest-birds-3d/blob/main/aves/';
    const text = await readFile(file, 'utf8');
    await writeFile('site/' + file, text.replace(/\]\((?!https?:|#)([^)]+)\)/g,
      (_, link) => '](' + new URL(link, base).href + ')'));
  } else {
    await copyFile(file, 'site/' + file);
  }
}
