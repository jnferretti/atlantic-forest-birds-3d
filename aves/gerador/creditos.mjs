import {readFileSync} from 'node:fs';
import {portes} from '../ambientes.js';

const fonte = 'https://github.com/jnferretti/atlantic-forest-birds-3d';
const fotos = readFileSync(new URL('../CREDITOS.md', import.meta.url), 'utf8')
  .split(/^### /m).slice(1);

export function creditosModelo({nome, cientifico}) {
  const dados = {
    author: 'Garuva 3D',
    source: fonte + '/blob/main/aves/modelos/' + nome + '.glb',
    license: 'https://creativecommons.org/licenses/by/4.0/',
    credits: fonte + '/blob/main/aves/CREDITOS.md'
  };
  if (Object.hasOwn(portes, nome)) {
    return {...dados, measures: 'Estimativas artísticas de Garuva 3D.'};
  }
  // A ficha das fotos de tiê-sangue usa a grafia original da fonte.
  const especie = nome === 'tie-sangue' ? 'Ramphocelus bresilius' : cientifico.split(' ').slice(0,2).join(' ');
  const refs = fotos.filter(sec => sec.startsWith('*' + especie + '*') ||
    sec.startsWith('*' + especie + ' '));
  if (!refs.length) throw Error('Faltam referências fotográficas de ' + nome);
  return {...dados,
    measures: 'AVONET, Tobias et al. 2022, https://doi.org/10.1111/ele.13898 · CC BY 4.0 · https://doi.org/10.6084/m9.figshare.16586228',
    references: 'Referências de forma e cor, sem fotografias incorporadas. CC BY 4.0 ou CC0 1.0 conforme indicado.\n' + refs.join('\n').trim()
  };
}
