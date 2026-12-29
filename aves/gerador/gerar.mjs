// node aves/gerador/gerar.mjs [especie] [--rapido]   → aves/modelos/<especie>.glb
// node aves/gerador/gerar.mjs bem-te-vi --compacto        → public/compactos/<especie>.glb: textura de 1024 e geometria comprimida (precisa do gltfpack). --sem-perto tira o nível mais detalhado
import {mkdirSync,writeFileSync,mkdtempSync,readFileSync,readdirSync,rmSync} from 'node:fs';import {execFileSync} from 'node:child_process';import {tmpdir} from 'node:os';import {join} from 'node:path';
import {portes} from '../ambientes.js';
const silabas=JSON.parse(readFileSync(new URL('../sons/silabas.json',import.meta.url)));
import {construir} from './ave.mjs';import {pintar,LADO} from './atlas.mjs';import {png,glb} from './glb.mjs';import {criarPose,assar} from './movimentos.mjs';
const aqui=new URL('.',import.meta.url).pathname,arg=process.argv.slice(2),rap=arg.includes('--rapido'),compacto=arg.includes('--compacto'),semPerto=arg.includes('--sem-perto'),q=arg.filter(a=>!a.startsWith('--')),todas=readdirSync(aqui+'../especies').filter(f=>f.endsWith('.mjs')).map(f=>f.slice(0,-4));
for(const flag of arg.filter(x=>x.startsWith('--'))){
  if(!['--compacto','--sem-perto','--rapido'].includes(flag))throw new Error('Opção desconhecida: '+flag);
}
if(compacto)mkdirSync(aqui+'../../public/compactos',{recursive:true});
for(const k of q.length?q:todas){
  if(!todas.includes(k))throw new Error('Espécie desconhecida');const t0=Date.now(),E=(await import(`../especies/${k}.mjs`)).default;
  if(Object.hasOwn(portes,k)){
    E.detalheNatural=true;
    E.canto={...E.canto,...silabas[k]};
  }
  const A=construir(E),{cor,nor}=pintar(E,A.pigmento);
  const d=mkdtempSync(join(tmpdir(),'aves-')),web=(nome,px,q_)=>{writeFileSync(join(d,nome+'.png'),png(px,LADO,LADO));if(rap)return{nome,tipo:'image/png',dados:readFileSync(join(d,nome+'.png'))};execFileSync('magick',[join(d,nome+'.png'),...(compacto?['-channel','RGBA','-filter','Box','-resize','1024x1024']:[]),'-quality',String(q_),'-define','webp:exact=true','-define','webp:alpha-quality=95','-define','webp:method=6',join(d,nome+'.webp')]);return{nome,tipo:'image/webp',dados:readFileSync(join(d,nome+'.webp'))};};
  const imagens=[web('penas_cor',cor,semPerto?84:90),web('penas_relevo',nor,semPerto?76:88)];rmSync(d,{recursive:true});
  const lods=[0,1,2].map(n=>A.lod(n)).slice(semPerto?1:0);for(const l of lods)for(const g of Object.values(l.partes)){for(let i=0;i<g.p.length;i++)g.p[i]*=.01;
    // sentido dos triângulos sempre de acordo com a normal
    for(let i=0;i<g.i.length;i+=3){const[a,b,c]=[g.i[i]*3,g.i[i+1]*3,g.i[i+2]*3],P=g.p,N=g.n,ux=P[b]-P[a],uy=P[b+1]-P[a+1],uz=P[b+2]-P[a+2],vx=P[c]-P[a],vy=P[c+1]-P[a+1],vz=P[c+2]-P[a+2];if((uy*vz-uz*vy)*(N[a]+N[b]+N[c])+(uz*vx-ux*vz)*(N[a+1]+N[b+1]+N[c+1])+(ux*vy-uy*vx)*(N[a+2]+N[b+2]+N[c+2])<0){const x=g.i[i+1];g.i[i+1]=g.i[i+2];g.i[i+2]=x;}}
    for(const v of g.p)if(!Number.isFinite(v))throw Error('posição inválida em '+k);}
  const clipes=assar(A,criarPose(A)),ossos=A.ossos.map(o=>({...o,pos:o.pos.map(v=>v*.01)}));if(A.esticou)console.warn(k,'perna curta demais para o passo, em cm:',A.esticou.toFixed(2));
  const tex=(ns)=>({baseColorTexture:{index:0}}),m=(name,r,ns,x={})=>({name,pbrMetallicRoughness:{...tex(),metallicFactor:0,roughnessFactor:r},normalTexture:{index:1,scale:ns},...x});
  const materiais=[m('pluma',E.detalheNatural?.61:.68,E.detalheNatural?.64:.55,{alphaMode:'MASK',alphaCutoff:.42,doubleSided:true}),m('pele',.5,.9),m('bico',.34,.35),{name:'olho',pbrMetallicRoughness:{metallicFactor:0,roughnessFactor:.04}}];
  const extras={nome:E.chave,cientifico:E.cientifico,credito:'Garuva 3D, CC BY 4.0',...(E.mov?.tronco&&{tronco:E.mov.tronco}),poleiro:E.chao?0:E.poleiro*.01,...(E.anda&&{passo:+(E.anda.larg*.01/(E.anda.apoio*E.anda.dur)).toFixed(4)}),tri:lods.map(l=>l.tri),ossos:ossos.length};
  const b=glb({ossos,lods,materiais,imagens,clipes,extras});if(compacto){const de=join(tmpdir(),`ave-${process.pid}.glb`),para=aqui+`../../public/compactos/${k}.glb`;writeFileSync(de,b);execFileSync('gltfpack',['-i',de,'-o',para,'-cc','-kn','-km','-ke','-kv','-vp','16','-vn','10','-vt','14','-ar','16','-af','0'],{stdio:'ignore'});rmSync(de);console.log('compacto',(readFileSync(para).length/1e6).toFixed(2)+' MB');continue;}
  writeFileSync(aqui+`../modelos/${k}.glb`,b);
  console.log(k,(b.length/1e6).toFixed(2)+' MB','tri',extras.tri.join('/'),'ossos',ossos.length,'clipes',clipes.map(c=>c.nome).join(),((Date.now()-t0)/1000).toFixed(1)+'s');}
