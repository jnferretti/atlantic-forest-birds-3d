// Patagioenas picazuro (pombão ou asa-branca), adulto. Contorno traçado em foto CC BY do iNaturalist; medidas do AVONET.
import {molde,c,sm,mix,H,li,lisa,orla,barras,rampa} from '../gerador/molde.mjs';
const DORSO=c(0x837a76),DORSOP=c(0x958c87),VINHO=c(0x9c7380),VINHOP=c(0xb8909b),VENTRE=c(0xa9a19d),VENTREP=c(0xbab2ae),AZUL=c(0x535363),PRATA=c(0xe5e6ed);
export default molde({
  chave:'asa-branca',nome:'Asa-branca',cientifico:'Patagioenas picazuro',semente:107,chao:true,jeito:'pombo',px:23,pe:[505,462],pena:.82,escamas:true,
  medidas:{asa:218.2,sec:142,cauda:131.8,tarso:30.3,bicoLarg:4.8,bicoAlt:6.7},
  D:[[275,232],[320,208],[375,188],[435,173],[495,170],[555,168],[610,165],[660,161],[700,157],[725,145],[745,130],[768,119],[795,116],[822,122],[845,137],[858,158]],
  V:[[285,310],[340,335],[400,360],[460,385],[520,398],[580,392],[640,370],[690,342],[735,300],[768,255],[788,225],[803,207],[818,201],[830,199],[840,198],[846,196]],
  cor:({k,t,r,r2})=>{
    if(k>8.25&&k<9.95&&t<1.82)return r2>.35?{cor:AZUL,ponta:PRATA,W:.65,L:.54}:{cor:c(0x5c5a66),ponta:PRATA,W:.65,L:.54};
    if(k>8)return[mix(VINHO,c(0x936b79),r),VINHOP];
    if(t<1.32)return k<2.6?[c(0x78787c),c(0x8a8a8e)]:[mix(DORSO,c(0x776e6a),r),DORSOP];
    const f=sm(3.6,5.8,k);return[mix(VENTRE,VINHO,f*.75),mix(VENTREP,VINHOP,f*.7)];},
  olho:{p:[825,157],r:.36,iris:[0xc84a1e,0xe07a2c],pupila:.48,anel:1.5,pele:0xb8403a,borda:0x7a1c18,palpebra:0xa88880},
  bico:{cima:[856,182],boca:[846,193],baixo:[848,199],ponta:[875,214],w:.72,curva:2.2,gonis:1.3,fina:2.4,cor:(x,h)=>mix(c(0xa8909a),c(0xd6d4d6),sm(.3,.7,x)),narina:{s:.4,v:.85}},
  asa:{punho:[706,308],ponta:[182,252],maior:0xf0eeec,media:0x938a86,menor:0x948b85,forro:0x8a8a90,maiorP:0xaaa6a4,largP:.098},
  cauda:{base:[300,282],ponta:[112,286],perfil:m=>1-.03*m*m},
  perna:{cor:[c(0xb0504e),c(0xd88078)],calcao:0xa39a96,unha:0x3a3436,incl:18},anda:{dur:.42},
  pintas:{primaria:orla(0x37353a,0x454348,0xd6d3d0,.10),secundaria:orla(0x4b474a,0x595559,0x918d8c,.09),terciaria:orla(0x756c68,0x847a76,0xc9bfb8,.10,{ponta:.03}),retriz:(q,x,rel,l,n)=>mix(mix([.42,.42,.45],[.49,.49,.51],n),[.13,.125,.14],sm(.52,.66,x)),coberta:(q,x,rel,l,n)=>{const a=.52+.06*n,f=Math.max(sm(.93,.99,rel)*.35,sm(.72,.84,x));return mix([a,a*.97,a*.95],[1,1,1],f);}},
  ficha:{comprimento:'cerca de 34 cm',peso:'cerca de 280 g',asa:'21,8 cm',bico:'2,5 cm',cauda:'13,2 cm',tarso:'3 cm'}
});
