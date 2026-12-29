// Rupornis magnirostris, adulto. Contorno traçado em foto CC BY do iNaturalist; medidas do AVONET.
import {molde,c,sm,mix,H,li,lisa,orla,barras,rampa} from '../gerador/molde.mjs';
const DORSO=c(0x6d5441),DORSOP=c(0x84694f),CABECA=c(0x7a6350),CABECAP=c(0x8d755f),CREME=c(0xe6d8bc),FERR=c(0xa06a42),BRANCO=c(0xf0e8d6),RISCO=c(0x8a6448),CERA=c(0xe9a21a);
let m=0;
export default molde({
  chave:'gaviao-carijo',nome:'Gavião-carijó',cientifico:'Rupornis magnirostris',semente:83,jeito:'gaviao',px:27,pe:[535,735],pena:.85,desenho:(k,t)=>t>1.46&&k>2.6&&k<8.5,padraoContinuo:(k,t)=>k>2.8&&k<8.2&&t>1.32,tremido:.012,ruidoPerfil:.05,
  medidas:{asa:220.9,sec:164.6,cauda:159.1,tarso:61.5,bicoLarg:12.5,bicoAlt:13.4},
  D:[[165,575],[205,512],[245,455],[290,400],[340,345],[395,300],[455,262],[520,228],[575,205],[615,192],[640,165],[668,142],[705,127],[750,130],[795,150],[825,182]],
  V:[[225,712],[285,690],[345,665],[410,640],[475,622],[540,590],[600,550],[655,500],[700,440],[730,380],[748,330],[765,300],[782,278],[794,262],[800,250],[806,240]],
  cor:({x,y,k,t,r,r2})=>{
    if(k>14.65&&t>.7&&y>184&&y<240)return{cor:mix(CERA,c(0xc9b070),r*.5),L:0};
    if(k>8.6&&(t<1.9||k<11)&&!(t>1.5&&k<9.6))return t>1.7?[RISCO,CREME]:[mix(CABECA,c(0x6a5443),r),CABECAP];
    if(k>8.2&&t>1.4)return r2>.45?[RISCO,CREME]:[CREME,BRANCO];
    if(t<1.32)return[mix(DORSO,c(0x5c4636),r),r2>.7?c(0xa88c6c):DORSOP];
    if(k<2.8)return r2>.85?[FERR,CREME]:[CREME,BRANCO];
    if(k>7.4)return r2>.5?[c(0xb89a78),CREME]:[c(0x9a7656),CREME];
    // Faixas alinhadas na altura do ventre, atravessando várias penas.
    const tom=mix(CREME,FERR,sm(-.05,.38,Math.cos((y-.08*x+3*Math.sin(x*.075)+1.6*Math.sin(x*.19))*.24)));
    return{cor:tom,ponta:tom,L:.65,W:1.3,cel:'corpo1'};},
  olho:{p:[745,181],r:.62,iris:[0xe6cf4a,0xf2e27a],pupila:.52,anel:1.25,pele:0xc79a3a,borda:0x2a2018,palpebra:0x7a6450,fundo:.45},
  bico:{cima:[803,192],boca:[793,236],baixo:[801,247],ponta:[846,262],w:.62,quina:.8,
    // Perfil em cm: a ponta da maxila volta sobre a mandíbula.
    maxila:[[9.51,19.84,18.64,.78],[9.9,19.84,18.65,.77],[10.25,19.77,18.66,.71],[10.62,19.62,18.63,.61],[10.96,19.32,18.53,.48],[11.16,18.87,18.33,.35],[11.18,18.50,18.08,.29],[11.07,18.22,17.94,.16],[10.86,17.86,17.85,.01]],
    mandibula:[[9.51,18.24,18.65,.73],[9.92,18.19,18.66,.68],[10.26,18.2,18.66,.57],[10.54,18.29,18.64,.44],[10.76,18.41,18.6,.26],[10.91,18.55,18.56,.01]],
    cor:(x,h,sup)=>mix(mix(CERA,c(0xf2b838),h*.4),c(0x23252b),sm(.34,.50,x+(sup?0:.12))),narina:{s:.33,v:.9,r:.075}},
  asa:{punho:[640,365],ponta:[88,738],maior:0x9a7c60,media:()=>H(++m,4)>.5?c(0x94765a):c(0x7d6149),menor:0x7f6450,forro:0xe2d2b4,maiorP:0x745a45,largP:.105},
  cauda:{base:[205,668],ponta:[66,888],larg:3.0,perfil:m=>1-.05*m*m},
  perna:{cor:[c(0xc98a1e),c(0xe8b03a)],calcao:0xd8b48a,unha:0x1a1a1c,garra:1.45,dedos:.66,grosso:1.35,incl:26,poleiro:1.05,coxa:1.15,penas:.36},
  densidade:1.05,peitoral:.6,
  pintas:{primaria:(q,x,rel,l,n)=>{const f=(x*8+.05*n)%1,cl=sm(.78,.6,x),a=mix([.68,.45,.29],[.78,.62,.44],l>0?.8:0),b=mix([.24,.18,.14],[.31,.24,.18],n);return mix(b,a,sm(.62,.5,Math.abs(f-.5)*2)*(.35+.65*cl));},
    secundaria:barras(0x5a4535,0x6b5341,0xb07a52,7,.55),terciaria:barras(0x6a5241,0x7b614c,0x503d30,6,.3),
    retriz:(q,x,rel,l,n)=>{const f=(x*5.0+.62)%1;return mix(mix([.21,.16,.13],[.28,.22,.17],n),mix([.52,.49,.46],[.64,.61,.58],n),sm(.56,.46,Math.abs(f-.5)*2)*.95);},coberta:rampa(.72,.25)},
  ficha:{comprimento:'31 a 41 cm',peso:'cerca de 270 g',asa:'22,1 cm',bico:'2,6 cm',cauda:'15,9 cm',tarso:'6,2 cm'}
});
