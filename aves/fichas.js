import {situacaoSC,fonteSC} from './conservacao.js';
import {ambientes} from './ambientes.js';
import inventario from '../docs/aves/garuva.csv?raw';

const notas = {
  'beija-flor-rajado':['Beija-flor-rajado','Ramphodon naevius','O longo bico curvo alcança flores profundas. Repare nas estrias escuras sobre o peito claro.'],
  'mariquita':['Mariquita','Setophaga pitiayumi','Percorre os ramos finos em busca de insetos. O amarelo da garganta se destaca sob a máscara do macho.'],
  'urubu-de-cabeca-vermelha':['Urubu-de-cabeça-vermelha','Cathartes aura','Plana com as asas em um V raso. A cabeça nua do adulto é vermelha e a parte inferior das asas tem dois tons.'],
  'maitaca-verde':['Maitaca-verde','Pionus maximiliani','Voa em grupos entre árvores altas. O vermelho sob a cauda aparece melhor quando ela muda de posição.'],
  'pia-cobra':['Pia-cobra','Geothlypis velata','Busca insetos no capim úmido e na vegetação de brejo. O macho tem uma máscara preta sobre a garganta amarela.'],
  'surucua-grande':['Surucuá-grande','Trogon viridis','Costuma observar a mata de um galho horizontal. O amarelo do ventre contrasta com a cabeça escura do macho.'],
  'pica-pau-anao-de-coleira':['Pica-pau-anão-de-coleira','Picumnus temminckii','Explora galhinhos e bambus atrás de larvas. As pintas claras da cabeça ajudam a distinguir este pequeno pica-pau.'],
  'beija-flor-de-fronte-violeta':['Beija-flor-de-fronte-violeta','Thalurania glaucopis','A fronte do macho muda de brilho com o ângulo da luz. Visita flores e também captura pequenos insetos.'],
  'capitao-de-saira':['Capitão-de-saíra','Attila rufus','O capuz cinza contrasta com o corpo ferrugem. Espreita as presas entre ramos da mata.'],
  'miudinho':['Miudinho','Myiornis auricularis','É uma das menores aves da floresta. Procure a faixa clara junto à orelha e a cauda curta.'],
  'arapacu-rajado':['Arapaçu-rajado','Xiphorhynchus fuscus','Sobe pelos troncos à procura de insetos nas frestas. A cauda firme ajuda a apoiar o corpo na casca.'],
  'sabia-una':['Sabiá-una','Turdus flavipes','O macho tem corpo cinza, cabeça escura e pernas amarelas. Visita árvores carregadas de frutos.'],
  'garrinchao-de-bico-grande':['Garrinchão-de-bico-grande','Cantorchilus longirostris','O bico comprido e curvo alcança frestas no emaranhado da vegetação. Muitas vezes se ouve o casal antes de vê-lo.'],
  'ferro-velho':['Ferro-velho','Euphonia pectoralis','O nome lembra o chamado metálico. No macho, o peito castanho contrasta com o dorso escuro.'],
  'chorozinho-de-asa-vermelha':['Chorozinho-de-asa-vermelha','Herpsilochmus rufimarginatus','Ao acompanhar bandos mistos, procura insetos entre as folhas. Observe a faixa ruiva na asa.'],
  'papa-taoca-do-sul':['Papa-taoca-do-sul','Pyriglena leucoptera','Acompanha formigas de correição para capturar os pequenos animais que fogem delas. O olho vermelho chama a atenção.'],
  'chocao-carijo':['Chocão-carijó','Hypoedaleus guttatus','As manchas claras quebram o desenho escuro do dorso. Procura insetos entre cipós e folhas da copa.'],
  'pichorore':['Pichororé','Synallaxis ruficapilla','A coroa ruiva e a cauda comprida aparecem entre os ramos baixos. Costuma andar em pares na mata fechada.'],
  'sanhaco-de-encontro-azul':['Sanhaço-de-encontro-azul','Thraupis cyanoptera','Uma mancha azul marca o encontro da asa com o corpo. Visita árvores frutíferas nas encostas da serra.'],
  'bico-chato-de-orelha-preta':['Bico-chato-de-orelha-preta','Tolmomyias sulphurescens','O bico largo ajuda a capturar insetos na folhagem. A pequena mancha atrás do olho dá nome à espécie.'],
  'tiziu':['Tiziu','Volatinia jacarina','Na época reprodutiva, o macho salta acima do capim e exibe o branco sob as asas enquanto vocaliza.'],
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
  const [nome,,registros,dias,primeira,ultima] = l.split(',');
  return [nome,{registros,dias,primeira,ultima}];
}));
export function incluirFichas(fichas,menu){
  const inicio = menu.firstElementChild;
  for(const [grupo,aves] of Object.entries(ambientes)){
    const titulo=document.createElement('h3'), linha=document.createElement('div');
    titulo.textContent=grupo;
    for(const chave of Object.keys(aves)){
      const [n,c,t]=notas[chave];
      fichas[chave]={n,c,t,m:[]};
      const botao=document.createElement('button');
      botao.dataset.a=chave;
      botao.textContent=n;
      linha.append(botao);
    }
    menu.insertBefore(titulo,inicio);
    menu.insertBefore(linha,inicio);
  }
}

export function mostrarConservacao(nome, painel){
  const {registros,dias,primeira,ultima}=contagem.get(nome);
  const data=iso=>iso.split('-').reverse().join('/');
  const datas=primeira===ultima?data(primeira):data(primeira)+' a '+data(ultima);
  const resumo=painel.querySelector('summary');
  resumo.querySelector('strong').textContent=situacaoSC(nome);
  painel.classList.toggle('vulneravel',situacaoSC(nome).includes('(VU)'));
  resumo.querySelector('span').textContent='Garuva · '+registros+(registros==='1'?' registro':' registros')+
    ' em '+dias+(dias==='1'?' dia':' dias');
  painel.querySelector('small').textContent=datas+' · GBIF, consulta de 28/12/2026. Os registros dependem de onde e quando houve observação. Não contam indivíduos nem medem raridade.';
  painel.querySelector('a').href=fonteSC;
  painel.open=false;
}
