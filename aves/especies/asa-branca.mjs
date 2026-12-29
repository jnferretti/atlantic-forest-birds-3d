// Patagioenas picazuro (pombão ou asa-branca), adulto. Contorno traçado em foto CC BY do iNaturalist; medidas do AVONET.
import {molde,c,sm,mix,H,li,lisa,orla,barras,rampa} from '../gerador/molde.mjs';
const DORSO=c(0x837a76),DORSOP=c(0x958c87),VINHO=c(0x855a62),VINHOP=c(0x9b727a),VENTRE=c(0xa9a19d),VENTREP=c(0xbab2ae),AZUL=c(0x34364a),PRATA=c(0xd7dae5);
export default molde({
  chave:'asa-branca',nome:'Asa-branca',cientifico:'Patagioenas picazuro',semente:107,chao:true,jeito:'pombo',px:23,pe:[505,462],pena:.85,densidade:.91,escamas:true,
  medidas:{asa:218.2,sec:142,cauda:131.8,tarso:30.3,bicoLarg:4.8,bicoAlt:6.7},
  D:[[275,265],[320,234],[375,207],[435,184],[495,170],[550,153],[593,134],[628,112],[648,90],[656,64],[661,36],[678,12],[705,0],[732,3],[755,17],[768,37]],
  V:[[285,330],[340,349],[400,367],[460,384],[520,398],[580,392],[639,356],[686,307],[718,251],[729,196],[729,144],[723,108],[731,91],[741,86],[751,82],[756,78]],
  cor:({k,t,r,r2})=>{
    if(k>8.34&&k<10.36&&t<1.96)return r2>.35?{cor:AZUL,ponta:PRATA,W:.91,L:.74}:{cor:c(0x5c5a66),ponta:PRATA,W:.91,L:.74};
    if(k>8)return[mix(VINHO,c(0x805762),r),VINHOP];
    if(t<1.32)return k<2.6?[c(0x78787c),c(0x8a8a8e)]:[mix(DORSO,c(0x776e6a),r),DORSOP];
    const f=sm(3.6,5.8,k);return[mix(VENTRE,VINHO,f*.75),mix(VENTREP,VINHOP,f*.7)];},
  olho:{p:[735,41],r:.46,iris:[0xa42d1d,0xe85528],pupila:.41,anel:1.5,pele:0xb8403a,borda:0x7a1c18,palpebra:0xa88880},
  bico:{cima:[768,51],boca:[758,65],baixo:[762,71],ponta:[811,80],w:.72,curva:2.2,gonis:1.3,fina:2.4,cor:(x,h)=>mix(c(0xa8909a),c(0xd6d4d6),sm(.3,.7,x)),narina:{s:.4,v:.85}},
  asa:{punho:[669,253],ponta:[164,304],maior:0xf6f4f1,base:0x837976,media:0x716861,menor:0x948b85,forro:0x8a8a90,maiorP:0xfaf8f4,largP:.098},
  cauda:{base:[300,310],ponta:[112,338],perfil:m=>1-.03*m*m},
  perna:{cor:[c(0xb0504e),c(0xd88078)],calcao:0xa39a96,unha:0x3a3436,incl:18},anda:{dur:.42},
  pintas:{primaria:orla(0x37353a,0x454348,0xd6d3d0,.10),secundaria:orla(0x4b474a,0x595559,0x918d8c,.09),terciaria:orla(0x756c68,0x847a76,0xc9bfb8,.10,{ponta:.03}),retriz:(q,x,rel,l,n)=>mix(mix([.42,.42,.45],[.49,.49,.51],n),[.13,.125,.14],sm(.52,.66,x)),coberta:(q,x,rel,l,n)=>{const a=.52+.06*n,f=Math.max(sm(.93,.99,rel)*.35,sm(.67,.81,x));return mix([a,a*.97,a*.95],[1,1,1],f);}},
  ficha:{comprimento:'cerca de 34 cm',peso:'cerca de 280 g',asa:'21,8 cm',bico:'2,5 cm',cauda:'13,2 cm',tarso:'3 cm'}
});
