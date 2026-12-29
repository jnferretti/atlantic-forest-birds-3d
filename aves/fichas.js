import {ambientes} from './ambientes.js';
import inventario from '../docs/aves/garuva.csv?raw';

const notas = {
  'garca-branca-pequena':['Garça-branca-pequena','Egretta thula','Os pés amarelos contrastam com as pernas pretas. Na água rasa, mexe os pés para desalojar pequenas presas.'],
  'garca-azul':['Garça-azul','Egretta caerulea','A plumagem azul-ardósia é do adulto. Os jovens começam brancos e passam por uma fase malhada.'],
  savacu:['Savacu','Nycticorax nycticorax','Ao entardecer, deixa o abrigo nas árvores para pescar. Repare no olho vermelho e no dorso escuro do adulto.'],
  guara:['Guará','Eudocimus ruber','Na maré baixa, procura pequenos crustáceos no lodo com o bico curvo. O vermelho intenso aparece nos adultos.'],
  socozinho:['Socozinho','Butorides striata','Espera imóvel na margem, muitas vezes sob um galho baixo. Para capturar um peixe, projeta o pescoço de repente.'],
  'martim-pescador-grande':['Martim-pescador-grande','Megaceryle torquata','O maior dos três martins desta coleção tem um bico robusto, um colar branco e o alto da cabeça azul-acinzentado.'],
  'martim-pescador-verde':['Martim-pescador-verde','Chloroceryle amazona','De um galho sobre o rio, observa os peixes antes do mergulho. O dorso verde pode parecer quase preto na sombra.'],
  'martim-pescador-pequeno':['Martim-pescador-pequeno','Chloroceryle americana','Costuma pescar de poleiros baixos. As pequenas manchas brancas nas asas ajudam a distingui-lo do martim-pescador-verde.'],
  'pula-pula-ribeirinho':['Pula-pula-ribeirinho','Myiothlypis rivularis','Procura insetos entre folhas e pedras úmidas junto a riachos sombreados. Observe a sobrancelha clara.'],
  tapicuru:['Tapicuru','Phimosus infuscatus','Sonda o solo encharcado com o bico comprido e curvo. A pele nua da face se destaca na plumagem escura.'],
  jacana:['Jaçanã','Jacana jacana','Os dedos longos distribuem o peso sobre a vegetação flutuante. Ao abrir as asas, revela penas amarelo-esverdeadas.'],
  'saracura-do-mato':['Saracura-do-mato','Aramides saracura','Caminha entre raízes e folhas no chão úmido da mata. É mais fácil ouvir o dueto do casal do que vê-lo.'],
  coleirinho:['Coleirinho','Sporophila caerulescens','Pousa em hastes finas e retira sementes de capim. No macho, uma faixa preta contorna a garganta branca.'],
  chupim:['Chupim','Molothrus bonariensis','Procura alimento no gramado. Sob o sol, as penas escuras do macho mostram reflexos violetas e azulados.'],
  'sabia-poca':['Sabiá-poca','Turdus amaurochalinus','Visita quintais e bordas de mata. Salta pelo chão à procura de invertebrados e também come frutos.'],
  'andorinha-grande':['Andorinha-doméstica-grande','Progne chalybea','Caça insetos em voo sobre ruas e campos. Aproveita cavidades em construções para fazer o ninho.'],
  tangara:['Tangará','Chiroxiphia caudata','Na sombra da mata, os machos se reúnem em galhos baixos e executam saltos coordenados durante a corte.'],
  araponga:['Araponga','Procnias nudicollis','O chamado metálico atravessa a mata. No macho adulto, a pele nua da garganta contrasta com a plumagem branca.'],
  'saira-militar':['Saíra-militar','Tangara cyanocephala','Procure a faixa vermelha na nuca. Percorre as copas em bandos mistos, em busca de frutos e pequenos insetos.'],
  'sabia-coleira':['Sabiá-coleira','Turdus albicollis','Revira a serrapilheira na sombra da floresta. As estrias da garganta terminam junto à faixa clara do pescoço.'],
  'sai-azul':['Saí-azul','Dacnis cayana','Visita árvores em fruto e flores. No macho, o azul vivo do corpo destaca a máscara preta ao redor dos olhos.'],
  'gaturamo-verdadeiro':['Gaturamo-verdadeiro','Euphonia violacea','Engole pequenos frutos, inclusive os de ervas-de-passarinho. O macho tem a garganta amarela como o peito.'],
  'teque-teque':['Teque-teque','Todirostrum poliocephalum','O bico achatado ajuda a capturar pequenos insetos entre as folhas. A mancha amarela junto ao olho chama a atenção.'],
  'pula-pula':['Pula-pula','Basileuterus culicivorus','Salta entre os ramos baixos à procura de insetos. Duas faixas escuras ladeiam a coroa amarela.']
};
const contagem = new Map(inventario.trim().split(/\r?\n/).slice(1).map(l=>{
  const [nome,,registros,dias] = l.split(',');
  return [nome,{registros,dias}];
}));
export function incluirFichas(fichas,menu){
  const inicio = menu.firstElementChild;
  for(const [grupo,aves] of Object.entries(ambientes)){
    const titulo=document.createElement('h3'), linha=document.createElement('div');
    titulo.textContent=grupo;
    for(const chave of Object.keys(aves)){
      const [n,c,t]=notas[chave], {registros,dias}=contagem.get(c);
      fichas[chave]={n,c,t,m:[['Registros',registros],['Dias distintos',dias],['Município','Garuva']]};
      const botao=document.createElement('button');
      botao.dataset.a=chave;
      botao.textContent=n;
      linha.append(botao);
    }
    menu.insertBefore(titulo,inicio);
    menu.insertBefore(linha,inicio);
  }
}
