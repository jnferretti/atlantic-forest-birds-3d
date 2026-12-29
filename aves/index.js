// Aves em Three.js: carregarAve('bem-te-vi') devolve um Object3D animado, com pés na origem e frente em +Z.
import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {clone} from 'three/addons/utils/SkeletonUtils.js';
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js';
import {portes} from './ambientes.js';
const aqui=import.meta.url;
export const especies=['bem-te-vi','tucano-de-bico-verde','saira-sete-cores','quero-quero','garca-branca-grande',
  'canario-da-terra','urubu-preto','tie-preto','bentevizinho-de-penacho-vermelho','sabia-laranjeira','rolinha-roxa','cambacica','corruira','periquito-verde','gralha-azul','gaviao-carijo','tico-tico','suiriri','joao-de-barro','lavadeira-mascarada','asa-branca','sanhaco-cinzento','pardal','tie-sangue','guaxe',...Object.keys(portes)];
const cache=new Map(),cor=(h)=>new THREE.Color(h);
// tamanho em relação ao bem-te-vi (muda a distância de cada nível de detalhe) e velocidade de voo em m/s
const PORTE={...portes,'tucano-de-bico-verde':[1.8,6.5],'saira-sete-cores':[.65,5],'quero-quero':[1.9,8],'garca-branca-grande':[3.6,8],
  'canario-da-terra':[0.72,5.5],'urubu-preto':[4.2,9],'tie-preto':[0.9,5.5],'bentevizinho-de-penacho-vermelho':[0.88,5.5],'sabia-laranjeira':[1.15,6.5],'rolinha-roxa':[0.85,7],'cambacica':[0.55,5],'corruira':[0.6,4.5],'periquito-verde':[1.05,8],'gralha-azul':[1.75,6.5],'gaviao-carijo':[1.9,7],'tico-tico':[0.75,5],'suiriri':[1.05,6],'joao-de-barro':[1,5.5],'lavadeira-mascarada':[0.75,5],'asa-branca':[1.65,9],'sanhaco-cinzento':[0.9,6],'pardal':[0.78,5.5],'tie-sangue':[0.92,5.5],'guaxe':[1.4,6.5]};
const iridescente={sheen:.22,cor:0x729cbd,rug:.36,spec:.47};
const acetinada={sheen:.13,cor:0xfff7e1,rug:.53,spec:.27};
const BRILHO={
  ...Object.fromEntries(['chupim','tapicuru','sai-azul','tangara','gaturamo-verdadeiro','andorinha-grande','martim-pescador-verde','martim-pescador-pequeno'].map(k=>[k,iridescente])),
  ...Object.fromEntries(['garca-branca-pequena','araponga','savacu','garca-azul'].map(k=>[k,acetinada])),
  guara:{sheen:.16,cor:0xff8765,rug:.5,spec:.3},
  'bem-te-vi':{sheen:.12,cor:0xfff0d0,rug:.55,spec:.35},'tucano-de-bico-verde':{sheen:.28,cor:0x7f93b8,rug:.42,spec:.5},'saira-sete-cores':{sheen:.12,cor:0xcfe8ea,rug:.45,spec:.45},'quero-quero':{sheen:.14,cor:0xcfd6e0,rug:.5,spec:.4},'garca-branca-grande':{sheen:.08,cor:0xffffff,rug:.6,spec:.3},
  'tie-preto':{sheen:.11,cor:0x7c86a4,rug:.4,spec:.5},'gralha-azul':{sheen:.12,cor:0x9ab0e0,rug:.42,spec:.45},'guaxe':{sheen:.11,cor:0x7a82a0,rug:.4,spec:.5},'urubu-preto':{sheen:.16,cor:0x8a8480,rug:.5,spec:.4},'tie-sangue':{sheen:.1,cor:0xff8070,rug:.6,spec:.25},'lavadeira-mascarada':{sheen:.08,cor:0xffffff,rug:.6,spec:.3}};
// Uma trama para todas as espécies. O mipmap apaga as barbas finas à distância.
let trama;
function fibras(){
  if(trama)return trama;
  const n=256,d=new Uint8Array(n*n);
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){
    const x=(i+.5)/n-.5,y=1-(j+.5)/n;
    const a=Math.abs(x-.012*Math.sin(y*6.28));
    const fase=55*y-28*a*(1-.52*a)+.42*Math.sin(17*y+5*x)+.16*Math.sin(61*y-12*a);
    const onda=Math.cos(6.283185*fase);
    const fio=Math.exp(-a*130);
    const v=127+35*onda+24*Math.sin(fase*1.74+2*Math.sin(33*y))+13*Math.sin(fase*.76+7*x)
      +39*fio-22*Math.exp(-Math.abs(a-.015)*110);
    d[j*n+i]=Math.min(255,Math.max(0,Math.round(v)));
  }
  trama=new THREE.DataTexture(d,n,n,THREE.RedFormat);
  trama.wrapS=trama.wrapT=THREE.RepeatWrapping;
  trama.magFilter=THREE.LinearFilter;trama.minFilter=THREE.LinearMipmapLinearFilter;
  trama.generateMipmaps=true;trama.needsUpdate=true;
  return trama;
}
function plumagem(s){
  s.uniforms.tramaPena={value:fibras()};
  s.fragmentShader='uniform sampler2D tramaPena;\n'+s.fragmentShader.replace('#include <roughnessmap_fragment>',`
    #include <roughnessmap_fragment>
    // As seis primeiras células de voo ocupam o dobro da altura.
    float longa = (vMapUv.y < .5 && vMapUv.x < .75) ? 1. : 0.;
    vec2 celula = vMapUv * vec2(8.,4.-2.*longa);
    float fibra = texture2D(tramaPena,celula).r-.5;
    float perto = 1.-smoothstep(.025,.16,length(fwidth(celula)));
    float ponta = 1.-fract(celula.y);
    diffuseColor.rgb *= 1.+perto*(1.38*fibra+.19*(ponta-.55));
    roughnessFactor=clamp(roughnessFactor-.055-.36*fibra,.38,.87);
  `);
}
function cornea(){
  const m=new THREE.MeshPhysicalMaterial({name:'olho',vertexColors:true,roughness:.38,
    specularIntensity:.24,clearcoat:1,clearcoatRoughness:.09,envMapIntensity:.56});
  m.onBeforeCompile=s=>{
    s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      // Preserva o preto da pupila e recupera os tons escuros da íris.
      float tom=max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b));
      diffuseColor.rgb*=mix(.53,1.58,smoothstep(.004,.033,tom))-.58*smoothstep(.06,.38,tom);
    `).replace('#include <opaque_fragment>',`
      vec3 vista=normalize(vViewPosition);
      vec3 reflexo=transformDirectionByInverseViewMatrix(reflect(-vista,normal),viewMatrix);
      float ceu=smoothstep(.48,.94,reflexo.y);
      float fresnel=1.-clamp(dot(vista,normal),0.,1.);
      // Luz difusa na parte inferior da íris, sob o reflexo da córnea.
      outgoingLight+=diffuseColor.rgb*(.16+.44*smoothstep(-.2,.82,-reflexo.y));
      outgoingLight+=vec3(.046,.064,.086)*ceu*(.16+fresnel);
      #include <opaque_fragment>
    `);
  };
  return m;
}
function material(m,chave,aniso,msaa){
  const b=BRILHO[chave]||BRILHO['bem-te-vi'],o={name:m.name,map:m.map,normalMap:m.normalMap,normalScale:m.normalScale,roughness:m.roughness,metalness:0,vertexColors:true};
  for(const t of[m.map,m.normalMap])if(t){t.anisotropy=aniso;t.needsUpdate=true;}
  if(m.name==='pluma'){
    const r=new THREE.MeshPhysicalMaterial({...o,side:THREE.DoubleSide,alphaTest:.42,sheen:b.sheen,sheenColor:cor(b.cor),sheenRoughness:b.rug,specularIntensity:b.spec});
    // borda da pena nítida em qualquer distância: o alfa é afinado pela derivada na tela e vira cobertura do MSAA
    r.alphaToCoverage=msaa;Object.assign(r,{blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.ZeroFactor,blendSrcAlpha:THREE.ZeroFactor,blendDstAlpha:THREE.OneFactor});r.customProgramCacheKey=()=>'pena'+msaa;r.onBeforeCompile=s=>{plumagem(s);s.fragmentShader=s.fragmentShader.replace('#include <alphatest_fragment>',`float lim=mix(.42,.30,smoothstep(1.,6.,length(fwidth(vMapUv))*2048.*.5));
      diffuseColor.a=clamp((diffuseColor.a-lim)/max(fwidth(diffuseColor.a),.0001)+.5,0.,1.);if(diffuseColor.a<${msaa?'.02':'.5'})discard;`);};return r;}
  if(m.name==='olho')return cornea();
  if(m.name==='bico')return new THREE.MeshPhysicalMaterial({...o,clearcoat:.24,clearcoatRoughness:.39});
  return new THREE.MeshStandardMaterial(o);
}
/** dados: ArrayBuffer do GLB, para quem já baixou o arquivo; msaa: false quando a cena é desenhada sem amostras múltiplas; lodMin: nível mais detalhado permitido */
export async function carregarAve(chave,{dados,msaa=true,lodMin=0,base=new URL('./modelos/',aqui).href,lod='auto',sombra=true,anisotropia=8,distancias=[0,4,18]}={}){
  if(!especies.includes(chave))throw new Error('Ave desconhecida: '+chave);
  // Até quatro GLBs em memória. Chamadas simultâneas compartilham a transferência.
  const url=base+chave+'.glb';
  if(!dados){
    const pedido=cache.get(url) || fetch(url).then(r=>{
      if(!r.ok)throw new Error('Não encontrei '+url);
      return r.arrayBuffer();
    }).catch(e=>{if(cache.get(url)===pedido)cache.delete(url);throw e;});
    cache.delete(url);
    cache.set(url,pedido);
    if(cache.size>4)cache.delete(cache.keys().next().value);
    dados=(await pedido).slice(0);
  }
  const g=await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parseAsync(dados,'');return new Ave(chave,g,{lod,sombra,anisotropia,distancias,msaa,lodMin});
}
const _p=new THREE.Vector3(),_c=new THREE.Vector3(),_q=new THREE.Quaternion(),_e=new THREE.Euler();
export class Ave extends THREE.Group{
  constructor(chave,g,o){super();this.name=chave;this.chave=chave;this.opcoes=o;this.modelo=g.scene;this.add(g.scene);this.lods=[];this.ossos={};this.dados={};g.scene.traverse(n=>{if(n.userData.tri)this.dados=n.userData;});
    const mats=new Map();g.scene.traverse(n=>{if(n.isBone)this.ossos[n.name]=n;if(n.isMesh){if(!mats.has(n.material))mats.set(n.material,o.irma?n.material:material(n.material,chave,o.anisotropia,o.msaa!==false));n.material=mats.get(n.material);n.castShadow=n.receiveShadow=o.sombra;n.frustumCulled=false;}});
    this.materiais=[...mats.values()];for(let i=0;i<3;i++)this.lods.push(g.scene.getObjectByName('lod'+i));
    const niveis=this.dados.tri?.length||3;if(niveis===2)this.lods=[];
    // o arquivo comprimido perde o nome dos níveis: vale a quantidade de triângulos
    if(!this.lods[0]){const conta=o=>{let n=0;o.traverse(m=>{if(m.isMesh)n+=m.geometry.index.count;});return n;},grupos=new Set();g.scene.traverse(m=>{if(m.isMesh)grupos.add(m.parent.children.every(c=>c.isMesh)&&m.parent.children.length<5?m.parent:m);});this.lods=[...grupos].sort((a,b)=>conta(b)-conta(a));if(this.lods.length!==niveis)throw new Error('Níveis de detalhe não encontrados em '+chave);
      // arquivo sem o nível mais detalhado
      if(niveis===2){this.lods.unshift(null);o.lodMin=Math.max(1,o.lodMin||0);}}
    this.vento=0;
    this._tempo=0;
    this._penas=Object.values(this.ossos).filter(b=>/^r\d+$/.test(b.name)).map(osso=>({osso,base:new THREE.Quaternion()}));
    this.animacoes=g.animations;this.vel=this._vel=0;this.mixer=new THREE.AnimationMixer(g.scene);this.clipes=Object.fromEntries(g.animations.map(a=>[a.name,this.mixer.clipAction(a)]));this.nivel=-1;this.usarLod(o.lod==='auto'?0:o.lod);this.olhar=null;this._olhar=new THREE.Vector2();this.voo=null;this.tocar('repouso',0);
    this.mixer.addEventListener('finished',e=>{if(this.voo)return;if(e.action===this.clipes.canto||e.action===this.clipes.comer)this.tocar('repouso',.25);});}
  get triangulos(){const t=this.dados.tri;return t?.[this.nivel-(3-t.length)];}
  usarLod(n){n=Math.max(n,this.opcoes.lodMin||0);if(n===this.nivel)return;this.nivel=n;this.lods.forEach((l,i)=>{if(l)l.visible=i===n;});}
  tocar(nome,mescla=.2,{uma=false,ritmo=1}={}){const a=this.clipes[nome];if(!a)throw new Error('Sem movimento: '+nome);if(this.atual===a&&!uma)return a;a.reset();a.setLoop(uma?THREE.LoopOnce:THREE.LoopRepeat);a.clampWhenFinished=uma;a.timeScale=ritmo;a.play();if(this.atual&&this.atual!==a)mescla?a.crossFadeFrom(this.atual,mescla):this.atual.stop();this.atual=a;return a;}
  /** Outra ave da mesma espécie, com esqueleto próprio e a mesma malha e textura. Descarte as irmãs antes da primeira. */
  irma(){return new Ave(this.chave,{scene:clone(this.modelo),animations:this.animacoes},{...this.opcoes,irma:true});}
  /** Anda para onde está virada, em m/s, até receber zero. Só as aves de chão têm o passo; quem chama cuida do rumo e da altura do chão. */
  andar(vel){if(this.voo)return this;if(!this.clipes.andar)throw new Error('Esta ave não anda: '+this.chave);this.vel=vel;if(vel>0)this.tocar('andar',.16);else if(this.atual===this.clipes.andar)this.tocar('repouso',.28);return this;}
  /** Procura comida no chão uma vez e volta ao repouso. */
  comer(){if(this.voo||!this.clipes.comer)return;this.vel=0;return this.tocar('comer',.25,{uma:true});}
  cantar(){if(this.voo)return;this.vel=0;this.dispatchEvent({type:'canto'});return this.tocar('canto',.12,{uma:true});}
  olharPara(ponto){this.olhar=ponto;return this;}
  /** Voa até `destino` (posição do poleiro no espaço do pai). Resolve quando pousa. */
  voarPara(destino,{rumo,velocidade,arco}={}){if(this.voo)return this.voo.promessa;this.vel=this._vel=0;const de=this.position.clone(),ate=destino.clone(),d=Math.max(.3,de.distanceTo(ate)),v=velocidade||PORTE[this.chave]?.[1]||5.5,td=this.clipes.decolagem.getClip().duration,tp=this.clipes.pouso.getClip().duration;
    const T=Math.max(td+tp+.05,d/v+(td+tp)*.55),dir=ate.clone().sub(de),plano=Math.atan2(dir.x,dir.z),alt=arco??Math.min(.6,d*.12),fr=dir.clone().setY(0).normalize(),pul=d*.30;
    const curva=new THREE.CubicBezierCurve3(de,de.clone().addScaledVector(fr,pul).setY(de.y+alt+(ate.y-de.y)*.2),ate.clone().addScaledVector(fr,-pul).setY(ate.y+alt*.35-.04*d),ate);
    let ok;const promessa=new Promise(r=>ok=r);this.voo={t:0,T,td,tp,curva,r0:this.rotation.y,plano,r1:rumo??plano,fase:0,ok,promessa};this.tocar('decolagem',.08,{uma:true});this.dispatchEvent({type:'decolagem'});return promessa;}
  /** interrompe o voo onde a ave estiver */
  pararVoo(){const v=this.voo;if(!v)return this;this.voo=null;this.tocar('repouso',.15);v.ok(this);return this;}
  atualizar(dt,camera){
    if(this.voo){const o=this.voo;o.t+=dt;const x=Math.min(1,o.t/o.T),ini=.26*o.td/o.T,k=Math.max(0,(x-ini)/(1-ini-.2*o.tp/o.T)),y=Math.min(1,k),s=y<.25?y*y*2:y>.72?1-(1-y)**2*1.7857-0:.125+(y-.25)*(.86-.125)/.47;
      o.curva.getPointAt(Math.min(1,Math.max(0,s)),this.position);const ang=(a,b,f)=>a+Math.atan2(Math.sin(b-a),Math.cos(b-a))*f,sv=THREE.MathUtils.smoothstep;this.rotation.y=x<.6?ang(o.r0,o.plano,sv(x,.02,.25)):ang(o.plano,o.r1,sv(x,.78,.98));
      if(o.fase===0&&o.t>=o.td){o.fase=1;this.tocar('voo',.1);}if(o.fase<2&&o.t>=o.T-o.tp){o.fase=2;this.tocar('pouso',.1,{uma:true});}
      if(o.t>=o.T){this.voo=null;this.position.copy(o.curva.v3);this.rotation.y=o.r1;this.tocar('repouso',.15);this.dispatchEvent({type:'pouso'});o.ok(this);}}
    // o passo toca na velocidade em que a ave anda: o pé de apoio não escorrega
    if(this.vel||this._vel){this._vel+=(this.vel-this._vel)*(1-Math.exp(-dt*(this.vel?9:14)));if(!this.vel&&this._vel<.01)this._vel=0;const a=this.clipes.andar;a.timeScale=this._vel/this.dados.passo;this.position.x+=Math.sin(this.rotation.y)*this._vel*dt;this.position.z+=Math.cos(this.rotation.y)*this._vel*dt;}
    // Restaura a pose anterior mesmo quando um clipe omite uma retriz.
    if(this._soprando)for(const p of this._penas)p.osso.quaternion.copy(p.base);
    this.mixer.update(dt);
    this._tempo+=dt;
    this._soprando=this.vento>0 && !this.voo && this.nivel<2 && this.atual===this.clipes.repouso;
    if(this._soprando){
      const t=this._tempo, intensidade=Math.min(1,this.vento)*(.55+.28*Math.sin(1.7*t)+.17*Math.sin(3.8*t));
      for(let i=0;i<this._penas.length;i++){
        const p=this._penas[i];
        p.base.copy(p.osso.quaternion);
        p.osso.rotateX(intensidade*(.05*Math.sin(t*5-i*.17)+.015*Math.sin(t*13-i*.47)));
      }
    }
    // cabeça acompanha um ponto, somada ao movimento em curso
    const b=this.ossos;let gy=0,gx=0;if(this.olhar&&!this.voo){b.cabeca.getWorldPosition(_c);_p.copy(this.olhar).sub(_c).applyQuaternion(this.getWorldQuaternion(_q).invert());gy=THREE.MathUtils.clamp(Math.atan2(_p.x,_p.z),-1.2,1.2);gx=THREE.MathUtils.clamp(-Math.atan2(_p.y,Math.hypot(_p.x,_p.z)),-.6,.6);}
    const f=1-Math.exp(-dt*11);this._olhar.x+=(gy-this._olhar.x)*f;this._olhar.y+=(gx-this._olhar.y)*f;if(Math.abs(this._olhar.x)+Math.abs(this._olhar.y)>.001)for(const n of['pescoco1','pescoco2','cabeca']){b[n].quaternion.premultiply(_q.setFromEuler(_e.set(this._olhar.y/3,this._olhar.x/3,0,'YXZ')));}
    if(this.opcoes.lod==='auto'&&camera){const d=camera.getWorldPosition(_c).distanceTo(this.getWorldPosition(_p))*(camera.fov||50)/40,e=PORTE[this.chave]?.[0]||1,D=this.opcoes.distancias;let n=d>D[2]*e?2:d>D[1]*e?1:0;if(n<this.nivel&&d>D[this.nivel]*e*.88)n=this.nivel;this.usarLod(n);}
  }
  descartar(){this.mixer.stopAllAction();this.removeFromParent();if(this.opcoes.irma){this.traverse(n=>n.skeleton?.dispose());return;}this.traverse(n=>{n.geometry?.dispose();n.skeleton?.dispose();});for(const m of this.materiais){for(const t of['map','normalMap'])m[t]?.dispose();m.dispose();}}
}
