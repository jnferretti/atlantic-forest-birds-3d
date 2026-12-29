import { build } from 'vite';
import { copyFile, readFile, mkdir, rename, writeFile } from 'node:fs/promises';
import { especies } from './aves/index.js';

await build({
  base: './', publicDir: false,
  build: { outDir: 'site', rolldownOptions: { input: 'aves.html' } }
});
await rename('site/aves.html', 'site/index.html');
await copyFile('LICENSE', 'site/LICENSE');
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

// Créditos completos em um único arquivo, para consulta sem conexão.
const avisos = ['aves/CREDITOS.md', 'aves/LICENSING.md', 'aves/LICENSE',
  'aves/LICENSE-three.txt', 'aves/LICENSE-meshoptimizer.txt'];
const textos = await Promise.all(avisos.map(f => readFile('site/' + f, 'utf8')));
const inventario = await readFile('docs/aves/README.md', 'utf8');
const fontes = inventario.split('## Fontes e licenças')[1]?.split('## Como contribuir')[0]?.trim();
if (!fontes) throw Error('Faltam os créditos dos dados de Garuva');
await writeFile('site/CREDITOS.txt', [
  'Aves da Mata Atlântica em 3D — Garuva 3D',
  'https://github.com/jnferretti/atlantic-forest-birds-3d',
  ...textos, 'Registros de Garuva', fontes
].join('\n\n') + '\n');
