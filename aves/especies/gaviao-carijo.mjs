// Rupornis magnirostris, adulto. Contorno traçado em foto CC BY do iNaturalist; medidas do AVONET.
import {molde,c,sm,mix,H,li,lisa,orla,barras,rampa} from '../gerador/molde.mjs';
const DORSO=c(0x6d5441),DORSOP=c(0x84694f),CABECA=c(0x68696a),CABECAP=c(0x808285),CREME=c(0xffefd9),FERR=c(0x874c2b),BRANCO=c(0xf0e8d6),RISCO=c(0x656363),CERA=c(0xe9a21a);
let m=0;
export default molde({
  chave:'gaviao-carijo',nome:'Gavião-carijó',cientifico:'Rupornis magnirostris',semente:83,jeito:'gaviao',px:27,pe:[535,735],pena:.85,desenho:(k,t)=>t>1.46&&k>2.6&&k<8.5,padraoContinuo:(k,t)=>k>2.8&&k<8.2&&t>1.32,tremido:.002,ruidoPerfil:.012,
  medidas:{asa:220.9,sec:164.6,cauda:159.1,tarso:61.5,bicoLarg:12.5,bicoAlt:13.4},
  D:[[197,676],[219,594],[246,510],[284,419],[321,338],[369,265],[419,208],[453,165],[470,140],[478,115],[488,88],[514,64],[552,50],[597,54],[642,74],[672,106]],
  V:[[304,797],[358,751],[418,706],[484,653],[536,600],[580,539],[618,479],[649,412],[670,346],[672,288],[659,240],[642,210],[636,193],[642,183],[649,173],[655,164]],
  cor:({x,y,k,t,r,r2})=>{
    if(k>14.65&&t>.7&&y>108&&y<164)return{cor:mix(CERA,c(0xc9b070),r*.5),L:0};
    if(k>8.45)return t>1.8&&k<10.5?[RISCO,c(0xaba79f)]:[mix(CABECA,c(0x52565a),r),CABECAP];
    if(k>8.2&&t>1.4)return r2>.45?[RISCO,CREME]:[CREME,BRANCO];
    if(t<1.32)return[mix(DORSO,c(0x5c4636),r),r2>.7?c(0xa88c6c):DORSOP];
    if(k<2.8)return r2>.85?[FERR,CREME]:[CREME,BRANCO];
    if(k>7.95)return [RISCO,c(0x9c9b98)];
    // Faixas alinhadas na altura do ventre, atravessando várias penas.
    const tom=mix(CREME,FERR,sm(-.12,.18,Math.cos((y-.02*x+2*Math.sin(x*.075))*.194)));
    return{cor:tom,ponta:tom,L:.65,W:1.3,cel:'corpo1'};},
  olho:{p:[592,105],r:.62,iris:[0xe6cf4a,0xf2e27a],pupila:.52,anel:1.25,pele:0xc79a3a,borda:0x2a2018,palpebra:0x7a6450,fundo:.45},
  // Perfil em centímetros no referencial do corpo. Mantém a ponta escura à frente da face.
  bico:{cima:[650,116],boca:[640,160],baixo:[648,171],ponta:[711,180],w:.62,quina:.8,
    // Perfil em cm: a ponta da maxila volta sobre a mandíbula.
    maxila:[[3.68,22.69,21.46,.88],[4.4,22.74,21.5,.84],[5.05,22.72,21.51,.78],[5.66,22.58,21.48,.7],[6.17,22.26,21.38,.58],[6.43,21.85,21.17,.48],[6.56,21.43,20.8,.38],[6.61,21.14,20.55,.26],[6.63,20.85,20.37,.15],[6.64,20.31,20.29,.022]],
    mandibula:[[3.68,21.04,21.48,.80],[4.45,20.98,21.52,.75],[5.05,20.98,21.53,.67],[5.56,21.02,21.5,.56],[6,21.12,21.43,.38],[6.25,21.26,21.32,.1]],
    cor:(x,h,sup)=>mix(mix(CERA,c(0xf2b838),h*.4),c(0x23252b),sm(.19,.32,x+(sup?0:.12))),narina:{s:.33,v:.9,r:.075}},
  asa:{punho:[560,295],ponta:[126,862],maior:0x9a7c60,media:()=>H(++m,4)>.5?c(0x736153):c(0x605347),menor:0x6d5e54,forro:0xe2d2b4,maiorP:0x745a45,largP:.105},
  cauda:{base:[285,729],ponta:[229,987],larg:3.0,perfil:m=>1-.05*m*m},
  perna:{cor:[c(0xc98a1e),c(0xe8b03a)],calcao:0xd8b48a,unha:0x1a1a1c,garra:1.45,dedos:.73,grosso:1.74,incl:15,poleiro:1.05,coxa:1.25,penas:.43},
  densidade:.98,peitoral:.45,gordo:.86,
  pintas:{primaria:(q,x,rel,l,n)=>{const f=(x*8+.05*n)%1,cl=sm(.78,.6,x),a=mix([.68,.45,.29],[.78,.62,.44],l>0?.8:0),b=mix([.24,.18,.14],[.31,.24,.18],n);return mix(b,a,sm(.62,.5,Math.abs(f-.5)*2)*(.35+.65*cl));},
    secundaria:barras(0x5a4535,0x6b5341,0xb07a52,7,.55),terciaria:barras(0x6a5241,0x7b614c,0x503d30,6,.3),
    retriz:(q,x,rel,l,n)=>{const f=(x*5.0+.62)%1;return mix(mix([.21,.16,.13],[.28,.22,.17],n),mix([.52,.49,.46],[.64,.61,.58],n),sm(.56,.46,Math.abs(f-.5)*2)*.95);},coberta:rampa(.72,.25)},
  ficha:{comprimento:'31 a 41 cm',peso:'cerca de 270 g',asa:'22,1 cm',bico:'2,6 cm',cauda:'15,9 cm',tarso:'6,2 cm'}
});
