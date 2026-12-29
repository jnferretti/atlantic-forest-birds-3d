// Adulto. Perfil esquemático em centímetros, medidas estimadas em milímetros.
import {molde,c,s,mix,sm,lisa,rampa} from '../gerador/molde.mjs';
const escala=1, ponto=([x,y])=>[x*escala,-y*escala];
const manto=0xe93426, ventre=0xfa4935, face=0xd52636;
const pena=lisa(manto,0xfa4630);
// A curvatura aumenta no terço distal. As duas metades acompanham a mesma linha de oclusão.
function arco(superior){
  return [0,.12,.25,.4,.55,.7,.82,.92,.98,1].map(u=>{
    const z=15+13.7*u,y=37.1-1.1*u-4.3*u*u;
    const h=(1-.66*u)*(1-.94*sm(.94,1,u));
    return [z,y+(superior?1.25:-.93)*h,y+(superior?0:.005),h*(superior?.94:.89)].map(v=>v*escala);
  });
}
const ave=molde({
  chave:'guara',nome:'Guará',cientifico:'Eudocimus ruber',semente:91,chao:true,jeito:'corvo',
  medidas:{asa:294,tarso:96,cauda:104,bicoLarg:16,bicoAlt:17},
  px:1,pe:[0,0],pena:.84,idx:{corpo:4,peito:6,p1:8.5,p2:10.5,cab:12.5},
  D:[[-16,18],[-13,21],[-9,23],[-5,25],[-1,26],[3,26.5],[6,27],[8,28],[9,30],[9,32],[9,34],[9.3,36.3],[10,38.3],[11.8,39.6],[14,39.7],[15.4,39.1],[16.4,38.1]].map(ponto),
  V:[[-16,17],[-13,16],[-9,15],[-5,14],[-1,14],[3,14.5],[7,16],[10,19],[12,23],[13,27],[13,30],[13,32.4],[13.7,34],[14.5,35],[15.6,35.6],[16,36],[16.4,36.2]].map(ponto),
  olho:{p:ponto([13.65,37.65]),r:0.55,pele:face,iris:[0x8f3726,0xe28753],pupila:.47},
  bico:{cima:ponto([16.4,38.1]),boca:ponto([16.4,37]),baixo:ponto([16.4,36.2]),ponta:ponto([28,31.7]),
    maxila:arco(true),mandibula:arco(false),narina:{s:.16,v:.68},cor:x=>mix(c(0x652432),c(0x211d26),sm(.06,.65,x))},
  cor:({k,t,r})=>{
    if(k>13.3 && t>0.77 && t<2.48)return {cor:face,L:0};
    return {cor:mix(c(manto),c(ventre),sm(.7,2,t)*.8+.15*r),L:k>9?.8:1};
  },
  asa:{punho:ponto([6,21]),ponta:ponto([-23,16]),externas:4,maior:manto,media:0xf03824,menor:manto,forro:ventre,braco:c(manto)},
  cauda:{base:ponto([-11,18]),ponta:ponto([-21,15]),perfil:m=>1-.006*m*m,larg:2.5},
  pintas:{primaria:pena,primariaFora:(q,x,r,l,n)=>mix(pena(q,x,r,l,n),s(0x171c31),sm(.61,.69,x)),secundaria:pena,terciaria:pena,retriz:pena,coberta:rampa(.78)},
  perna:{calcao:ventre,cor:[0x94263c,0xef6877],dedos:.69,grosso:.85,penas:.38,incl:16,x:.72},
  recolhe:[24,11,78],mov:{incl:19,cab:-19,pescoco:30,hz:3.45,amp:43,flaps:4,ciclos:6},
  anda:{dur:0.99,larg:11,apoio:.65,ergue:3.8,baixa:1.45,incl:7,cabeca:1.35,rolo:35},
  canto:{dur:2.4,incl:6,s:[[.24,.56,.7],[1.2,1.6,.9]]},
  ficha:{comprimento:'cerca de 60 cm',asa:'≈ 29,4 cm',tarso:'≈ 9,6 cm',cauda:'≈ 10,4 cm',bico:'≈ 13 cm'}
});
// Sondagem lateral no lodo com pequenas retiradas do bico entre toques.
const toque=(t,f,lado=0,bico=0)=>[t,{inclina:44.5*f,cab:[lado,23*f,0],sobe:-3.2*f*escala,avanca:f*escala,bico,cauda:-4*f}];
ave.come={dur:3.6,q:[toque(0,0),toque(.64,.91,-9),toque(.88,1,-8,2),toque(1.12,.96,-4),toque(1.44,1,2,2),toque(1.71,.95,7),toque(1.95,1,9,1),toque(2.53,.35,3,3),toque(3.6,0)]};
export default ave;
