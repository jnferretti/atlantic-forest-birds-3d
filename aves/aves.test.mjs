// node --test aves/aves.test.mjs   confere os GLB publicados contra as medidas e as regras do projeto
import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';
const ler=k=>{const b=readFileSync(new URL(`./modelos/${k}.glb`,import.meta.url)),n=b.readUInt32LE(12),J=JSON.parse(b.subarray(20,20+n)),bin=b.subarray(28+n);const ac=i=>{const a=J.accessors[i],v=J.bufferViews[a.bufferView],T={5126:Float32Array,5121:Uint8Array,5123:Uint16Array,5125:Uint32Array,5122:Int16Array}[a.componentType],c={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT4:16}[a.type],s=bin.buffer.slice(bin.byteOffset+v.byteOffset,bin.byteOffset+v.byteOffset+v.byteLength);return{v:new T(s),c,a};};return{b,J,ac};};
const M={'bem-te-vi':{asa:.1119,cauda:.0848,dedosTras:1,ret:12},'tucano-de-bico-verde':{asa:.1918,cauda:.1812,dedosTras:2,ret:10},'saira-sete-cores':{asa:.0642,cauda:.0475,dedosTras:1,ret:12},'quero-quero':{asa:.226,cauda:.1013,dedosTras:1,ret:12},'garca-branca-grande':{asa:.3788,cauda:.1405,dedosTras:1,ret:12},
  'asa-branca':{asa:0.2182,cauda:0.1318,dedosTras:1,ret:12},
  'bentevizinho-de-penacho-vermelho':{asa:0.0870,cauda:0.0691,dedosTras:1,ret:12},
  'cambacica':{asa:0.0546,cauda:0.0341,dedosTras:1,ret:12},
  'canario-da-terra':{asa:0.0695,cauda:0.0534,dedosTras:1,ret:12},
  'corruira':{asa:0.0514,cauda:0.0411,dedosTras:1,ret:12},
  'gaviao-carijo':{asa:0.2209,cauda:0.1591,dedosTras:1,ret:12},
  'gralha-azul':{asa:0.1957,cauda:0.1635,dedosTras:1,ret:12},
  'guaxe':{asa:0.1618,cauda:0.1011,dedosTras:1,ret:12},
  'joao-de-barro':{asa:0.0958,cauda:0.0674,dedosTras:1,ret:12},
  'lavadeira-mascarada':{asa:0.0705,cauda:0.0640,dedosTras:1,ret:12},
  'pardal':{asa:0.0749,cauda:0.0572,dedosTras:1,ret:12},
  'periquito-verde':{asa:0.1134,cauda:0.1063,dedosTras:2,ret:12},
  'rolinha-roxa':{asa:0.0868,cauda:0.0658,dedosTras:1,ret:12},
  'sabia-laranjeira':{asa:0.1155,cauda:0.1015,dedosTras:1,ret:12},
  'sanhaco-cinzento':{asa:0.0903,cauda:0.0660,dedosTras:1,ret:12},
  'suiriri':{asa:0.1088,cauda:0.0919,dedosTras:1,ret:12},
  'tico-tico':{asa:0.0639,cauda:0.0594,dedosTras:1,ret:12},
  'tie-preto':{asa:0.0839,cauda:0.0768,dedosTras:1,ret:12},
  'tie-sangue':{asa:0.0823,cauda:0.0802,dedosTras:1,ret:12},
  'urubu-preto':{asa:0.4100,cauda:0.1800,dedosTras:1,ret:12}};
const ANDA={'quero-quero':.08,'garca-branca-grande':.08,'asa-branca':.08,'canario-da-terra':.08,'joao-de-barro':.08,'lavadeira-mascarada':.08,'pardal':.08,'rolinha-roxa':.08,'sabia-laranjeira':.08,'tico-tico':.08,'urubu-preto':.08}; // folga por quadro, em relação à velocidade: 8% são uns 0,2 mm de arredondamento
const PULA=['canario-da-terra', 'pardal', 'sabia-laranjeira', 'tico-tico']; // andam aos pulos, com os dois pés juntos no ar
// Valores de projeto em milímetros para os perfis estimados.
const medidas={
  'beija-flor-rajado':[72, 51, 10],
  'mariquita':[52, 38],
  'urubu-de-cabeca-vermelha':[495, 257],
  'maitaca-verde':[183, 91, 12, 2],
  'pia-cobra':[55, 54],
  'surucua-grande':[142, 164, 12, 2],
  'pica-pau-anao-de-coleira':[48, 29, 12, 2],
  'beija-flor-de-fronte-violeta':[54, 39, 10],
  'capitao-de-saira':[95, 84],
  'miudinho':[40, 22],
  'arapacu-rajado':[84, 81],
  'sabia-una':[111, 87],
  'garrinchao-de-bico-grande':[61, 59],
  'ferro-velho':[63, 37],
  'chorozinho-de-asa-vermelha':[58, 52],
  'papa-taoca-do-sul':[76, 74],
  'chocao-carijo':[93, 92],
  'pichorore':[56, 82, 8],
  'sanhaco-de-encontro-azul':[96, 72],
  'bico-chato-de-orelha-preta':[65, 55],
  'tiziu':[54, 44],
  'garca-branca-pequena':[250,90], 'garca-azul':[260,95], savacu:[290,110], guara:[294,104],
  socozinho:[175,63], 'martim-pescador-grande':[191,116], 'martim-pescador-verde':[128,81],
  'martim-pescador-pequeno':[81,56], 'pula-pula-ribeirinho':[64,56], tapicuru:[244,88],
  jacana:[141,44], 'saracura-do-mato':[176,73], coleirinho:[55,44], chupim:[111,86],
  'sabia-poca':[111,92], 'andorinha-grande':[142,77], tangara:[67,65], araponga:[158,94],
  'saira-militar':[67,49], 'sabia-coleira':[109,87], 'sai-azul':[61,43],
  'gaturamo-verdadeiro':[62,34], 'teque-teque':[44,32], 'pula-pula':[56,52]
};
for(const [k,[asa,cauda,ret=12,dedosTras=1]] of Object.entries(medidas))M[k]={asa:asa/1000,cauda:cauda/1000,dedosTras,ret};
for(const k of ['urubu-de-cabeca-vermelha','garca-branca-pequena','garca-azul','savacu','guara','socozinho','pula-pula-ribeirinho',
  'tapicuru','jacana','saracura-do-mato','chupim','sabia-poca','sabia-coleira'])ANDA[k]=.08;
PULA.push('sabia-poca','sabia-coleira');

test('catálogo sem duplicatas e expansão com registros municipais',async()=>{
  const {especies}=await import('./index.js');
  const {portes}=await import('./ambientes.js');
  assert.deepEqual([...especies].sort(),Object.keys(M).sort());
  assert.deepEqual(Object.keys(medidas).sort(),Object.keys(portes).sort());
  const csv=readFileSync(new URL('../docs/aves/garuva.csv',import.meta.url),'utf8');
  const nomes=new Set();
  for(const k of especies){
    const {cientifico,nome}=ler(k).J.nodes.at(-1).extras;
    assert.equal(nome,k);
    assert.ok(!nomes.has(cientifico),cientifico);
    nomes.add(cientifico);
    if(k in medidas)assert.ok(csv.includes('\n'+cientifico+','),cientifico);
  }
});
for(const[k,m]of Object.entries(M)){const{b,J,ac}=ler(k),nome=n=>J.nodes.findIndex(x=>x.name===n);
  // caixa dos vértices ligados a um osso no nível 0
  const pts=osso=>{const id=J.skins[0].joints.indexOf(nome(osso)),r=[];for(const p of J.meshes[0].primitives){const P=ac(p.attributes.POSITION).v,Jn=ac(p.attributes.JOINTS_0).v,W=ac(p.attributes.WEIGHTS_0).v;for(let i=0;i<P.length/3;i++)if(Jn[i*4]===id&&W[i*4]>250)r.push([P[i*3],P[i*3+1],P[i*3+2]]);}return r;};
  test(k+': tamanho do arquivo, níveis e movimentos',()=>{assert.ok(b.length<6e6,'passou de 6 MB');const t=J.nodes.at(-1).extras.tri;assert.ok(t[0]<=85000&&t[1]<=13000&&t[2]<=2000,t.join());assert.deepEqual(J.animations.map(a=>a.name).sort(),['canto','decolagem','planeio','pouso','repouso','voo',...(k in ANDA?['andar','comer']:[])].sort());});
  test(k+': cauda com a medida de projeto',()=>{let d=0;for(let i=1;i<=m.ret;i++){const p=pts('r'+i);for(const a of p)for(const c of p)d=Math.max(d,Math.hypot(a[0]-c[0],a[1]-c[1],a[2]-c[2]));}assert.ok(Math.abs(d/m.cauda-1)<.06,`${d} contra ${m.cauda}`);assert.equal(J.nodes.filter(n=>/^r\d+$/.test(n.name)).length,m.ret);});
  test(k+': asa dobrada, do punho à ponta, com a medida de projeto',()=>{const w=J.nodes.map(()=>null),pos=(i,p)=>{const t=J.nodes[i].translation||[0,0,0];w[i]=t.map((v,j)=>v+p[j]);for(const c of J.nodes[i].children||[])pos(c,w[i]);};pos(0,[0,0,0]);const o=w[nome('mao_e')];let d=0;for(let i=1;i<=10;i++)for(const p of pts('p'+i+'_e'))d=Math.max(d,Math.hypot(p[0]-o[0],p[1]-o[1],p[2]-o[2]));assert.ok(Math.abs(d/m.asa-1)<.07,`${d} contra ${m.asa}`);});
  test(k+': dedos no poleiro e simetria',()=>{assert.equal(J.nodes.filter(n=>/^dedo\d_1_e$/.test(n.name)).length,4);const a=pts('tarso_e'),c=pts('tarso_d'),mx=v=>Math.max(...v.map(p=>Math.abs(p[0])));assert.ok(a.length&&Math.abs(mx(a)-mx(c))<1e-5);});
  if(k in ANDA)test(k+': andando, o pé de apoio fica parado no chão',()=>{
    const A=J.animations.find(a=>a.name==='andar'),passo=J.nodes.at(-1).extras.passo,pai=J.nodes.map(()=>-1);J.nodes.forEach((n,i)=>n.children?.forEach(c=>pai[c]=i));
    const tr=new Map();let dur=0;for(const c of A.channels){const s=A.samplers[c.sampler],T=ac(s.input).v,o=ac(s.output);dur=Math.max(dur,T.at(-1));tr.set(c.target.node+c.target.path,{T,V:o.v,c:o.c,k:o.v instanceof Int16Array?1/32767:1});}
    const val=(i,p,t,d)=>{const x=tr.get(i+p);if(!x)return J.nodes[i][p]||d;let a=0;while(a<x.T.length-2&&t>x.T[a+1])a++;const b=Math.min(a+1,x.T.length-1),f=b>a?Math.min(1,Math.max(0,(t-x.T[a])/(x.T[b]-x.T[a]))):0;const r=[];for(let j=0;j<x.c;j++)r.push((x.V[a*x.c+j]*(1-f)+x.V[b*x.c+j]*f)*x.k);if(p==='rotation'){const n=Math.hypot(...r);return r.map(v=>v/n);}return r;};
    const onde=(i,t)=>{let v=[0,0,0];for(;i>=0;i=pai[i]){const[x,y,z,w]=val(i,'rotation',t,[0,0,0,1]),u=[y*v[2]-z*v[1]+w*v[0],z*v[0]-x*v[2]+w*v[1],x*v[1]-y*v[0]+w*v[2]],T=val(i,'translation',t,[0,0,0]);v=[v[0]+2*(y*u[2]-z*u[1])+T[0],v[1]+2*(z*u[0]-x*u[2])+T[1],v[2]+2*(x*u[1]-y*u[0])+T[2]];}return v;};
    const N=120,dt=dur/N,apoio=[0,0],chao=Math.min(...Array.from({length:N},(_,i)=>onde(nome('dedo3_2_e'),i*dt)[1]));let pior=0;
    for(let i=0;i<N;i++){let algum=false;['_e','_d'].forEach((s,q)=>{const a=onde(nome('dedo3_2'+s),i*dt),b=onde(nome('dedo3_2'+s),(i+1)*dt);if(a[1]-chao<.0001&&b[1]-chao<.0001){algum=true;apoio[q]++;pior=Math.max(pior,Math.abs((b[2]-a[2])/dt+passo)/passo);}});assert.ok(algum||PULA.includes(k),'os dois pés no ar em '+(i*dt).toFixed(2)+' s');}
    assert.ok(pior<ANDA[k],`escorrega ${(pior*100).toFixed(1)}% da velocidade`);assert.ok(apoio.every(n=>PULA.includes(k)?n>N*.15&&n<N*.55:n>N*.5&&n<N*.75),apoio.join());if(PULA.includes(k))assert.equal(apoio[0],apoio[1]);});
  test(k+': voo fecha o ciclo sem salto e quaternions são unitários',()=>{for(const A of J.animations.filter(a=>a.name==='voo'||a.name==='andar'))for(const c of A.channels)if(c.target.path==='rotation'){const s=A.samplers[c.sampler],q=ac(s.output).v,n=q.length/4;let dot=0;for(let j=0;j<4;j++)dot+=q[j]*q[(n-1)*4+j]/32767**2;assert.ok(Math.abs(dot)>.999,J.nodes[c.target.node].name);for(let i=0;i<n;i++)assert.ok(Math.abs(Math.hypot(q[i*4],q[i*4+1],q[i*4+2],q[i*4+3])/32767-1)<.001);}});
}

test('asa-branca tem uma faixa clara nas coberteiras e nenhuma nas pontas das secundárias',async()=>{
  const {pintas}= (await import('./especies/asa-branca.mjs')).default;
  for(const lado of [-1,1]){
    assert.ok(pintas.coberta(0,.92,.25,lado,.5).every(v=>v>.9));
    assert.ok(pintas.coberta(0,.58,.25,lado,.5).every(v=>v<.7));
    for(const s of [.86,.91,.96])assert.ok(pintas.secundaria(0,s,.25,lado,.5).every(v=>v<.65));
  }
});

test('o nível intermediário reserva espaço para as listras sem sobrescrever cerdas',async()=>{
  for(const nome of ['tico-tico','gaviao-carijo']){
    const ave=(await import('./especies/'+nome+'.mjs')).default;
    assert.equal(typeof ave.desenho,'function');
    assert.ok(!ave.cerdas);
    assert.ok(nome==='tico-tico'?ave.desenho(11,1.5):ave.desenho(5,2));
  }
});

test('todas as espécies têm áudio creditado e os novos clipes acompanham o trecho',async()=>{
  const arquivo=nome=>readFileSync(new URL(nome,import.meta.url));
  const fontes=JSON.parse(arquivo('sons/fontes.json'));
  const silabas=JSON.parse(arquivo('sons/silabas.json'));
  const creditos=arquivo('CREDITOS.md').toString();
  for(const k of Object.keys(M)){
    const mp3=arquivo('sons/'+k+'.mp3');
    assert.ok(mp3.length>1024&&creditos.includes('sons/'+k+'.mp3'),k);
    assert.ok(fontes[k]?.comercial && ['CC BY 4.0','CC0 1.0'].includes(fontes[k].licenca),k);
    assert.equal(!!fontes[k].sintetico,['guara','tapicuru','sai-azul','saira-militar','urubu-de-cabeca-vermelha','sanhaco-de-encontro-azul'].includes(k),k);
    const {autor,fonte,licenca,sintetico}=fontes[k];
    const linhas=creditos.split('\n').filter(l=>l.startsWith('| sons/'+k+'.mp3 |'));
    assert.equal(linhas.length,1,k);
    const [, ,credito,termos,origem]=linhas[0].split('|').map(t=>t.trim());
    assert.equal(credito,autor,k);
    assert.ok(termos.includes(licenca),k);
    assert.ok(origem.includes(fonte) || (sintetico && origem.includes('(gerador/efeitos.mjs)')),k);
    if(!(k in medidas))continue;
    const {dur,s}=silabas[k];
    assert.ok(s.length&&s.every(([a,b,q])=>a>=0&&a<b&&b<=dur&&q>0&&q<=1),k);
    const {J}=ler(k);
    const canto=J.animations.find(a=>a.name==='canto');
    const fim=Math.max(...canto.samplers.map(s=>J.accessors[s.input].max[0]));
    assert.ok(Math.abs(fim-dur)<.03,k+' '+fim+' / '+dur);
  }
});

test('garça-branca-pequena mantém dedos amarelos e tarso escuro',async()=>{
  const {perna}= (await import('./especies/garca-branca-pequena.mjs')).default;
  const [r,g,b]=perna.corDedo();
  assert.ok(r>.8 && g>.45 && b<.08);
  assert.ok(perna.cor(.5,{y:1}).every(v=>v<.06));
});

test('tangará tem dorso azul e retrizes centrais levemente alongadas',async()=>{
  const {pluma,cauda}= (await import('./especies/tangara.mjs')).default;
  const [r,g,b]=pluma(5,.3,{x:0,y:0,z:0},0).cor;
  assert.ok(b>g && g>r && b>.45);
  const razao=cauda.perfil(0)/cauda.perfil(.2);
  assert.ok(razao>1.1 && razao<1.25);
});

test('martim-pescador-pequeno tem pontas claras nas coberteiras',async()=>{
  const {pintas}= (await import('./especies/martim-pescador-pequeno.mjs')).default;
  assert.ok(pintas.coberta(0,.94,.15,1,.5).every(v=>v>.9));
  assert.ok(pintas.coberta(0,.43,.15,1,.5).every(v=>v<.4));
});

test('o selo de Santa Catarina independe da quantidade de registros municipais',async()=>{
  const {situacaoSC}=await import('./conservacao.js');
  const {especies}=await import('./index.js');
  const vulneraveis=especies.filter(k=>situacaoSC(ler(k).J.nodes.at(-1).extras.cientifico).includes('(VU)'));
  assert.deepEqual(vulneraveis.sort(),['araponga','guara']);
  assert.equal(situacaoSC('Nycticorax nycticorax'),'Fora da lista de ameaçadas de SC');
});

for(const chave of ['arapacu-rajado','pica-pau-anao-de-coleira']){
  test(chave+': a inclinação no tronco acompanha o pouso e desaparece no voo',async()=>{
    const {J,ac}=ler(chave);
    const {mov}= (await import('./especies/'+chave+'.mjs')).default;
    assert.equal(J.nodes.at(-1).extras.tronco,mov.tronco);
    const inclinacao=(nome,osso='raiz')=>{
      const a=J.animations.find(c=>c.name===nome);
      const c=a.channels.find(c=>c.target.path==='rotation'&&J.nodes[c.target.node].name===osso);
      const {v}=ac(a.samplers[c.sampler].output);
      return [0,v.length-4].map(i=>-360*Math.atan2(v[i],v[i+3])/Math.PI);
    };
    const perto=(a,b)=>assert.ok(Math.abs(a-b)<.01, a+' ≠ '+b);
    for(const clip of ['repouso','canto']){
      inclinacao(clip).forEach(v=>perto(v,mov.apoio));
      inclinacao(clip,'pe_e').forEach(v=>perto(v+mov.apoio,mov.tronco));
    }
    for(const clip of ['voo','planeio'])inclinacao(clip).forEach(v=>perto(v,0));
    const [a,b]=inclinacao('decolagem'),[c,d]=inclinacao('pouso');
    perto(a,mov.apoio);perto(b,0);perto(c,0);perto(d,mov.apoio);
  });
}

test('surucuá mantém a cobertura azul do ombro sem tingir o ventre',async()=>{
  const {pluma}=(await import('./especies/surucua-grande.mjs')).default;
  for(const k of [4.6,5.5,6.4]){
    const [r,g,b]=pluma(k,1.74,{x:0,y:0,z:0},0).cor;
    assert.ok(b>g&&b>r);
    const [vr,vg,vb]=pluma(k,2.6,{x:0,y:0,z:0},0).cor;
    assert.ok(vr>vg&&vg>vb);
  }
});

test('pica-pau usa faixas contínuas e transições graduais no peito',async()=>{
  const {pluma,desenho}= (await import('./especies/pica-pau-anao-de-coleira.mjs')).default;
  assert.ok(desenho(5,2.5)&&!desenho(5,.8));
  const cores=Array.from({length:41},(_,i)=>pluma(5,2.5,{x:0,y:i/88,z:0},0).cor[0]);
  assert.ok(Math.min(...cores)<.04&&Math.max(...cores)>.75);
  assert.ok(cores.some(v=>v>.2&&v<.6));
});

test('os modelos avulsos preservam a origem, a licença e as referências', async () => {
  const {creditosModelo} = await import('./gerador/creditos.mjs');
  const {especies} = await import('./index.js');
  for (const id of especies) {
    const {J} = ler(id);
    const dados = J.nodes[J.scenes[0].nodes[0]].extras;
    assert.equal(dados.nome, id);
    assert.deepEqual(J.asset.extras, creditosModelo(dados), id);
    assert.ok(J.asset.extras.source.endsWith('/' + id + '.glb'));
    assert.equal(J.asset.extras.license, 'https://creativecommons.org/licenses/by/4.0/');
  }
});
