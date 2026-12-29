// Lista positiva de Santa Catarina, anexo I da Resolução CONSEMA 315/2026.
// A ausência da lista não permite inferir uma categoria IUCN.
export const fonteSC = 'https://www.ima.sc.gov.br/wp-content/uploads/2026/08/RESOLUCAO-CONSEMA-No-315-%E2%80%93-Atualiza-a-Lista-Oficial-de-Especies-da-Fauna-Ameacadas-de-Extincao-no-Estado-de-Santa-Catarina-e-da-outras-providencias.pdf';
const vulneraveis = new Set(['Eudocimus ruber','Procnias nudicollis']);

export function situacaoSC(nome){
  return vulneraveis.has(nome) ? 'Vulnerável em SC (VU)' : 'Fora da lista de ameaçadas de SC';
}
