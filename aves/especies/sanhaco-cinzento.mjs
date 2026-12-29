// Thraupis sayaca, adulto. Contorno traçado em foto CC BY do iNaturalist; medidas do AVONET.
import {molde,c,sm,mix,H,li,lisa,orla,barras,rampa} from '../gerador/molde.mjs';
const DORSO=c(0x7f97a4),DORSOP=c(0x92aab6),CABECA=c(0x93a4ae),CABECAP=c(0xa5b5be),VENTRE=c(0xa7b8c2),VENTREP=c(0xb9c8d1),CLARO=c(0xcedae0);
export default molde({
  chave:'sanhaco-cinzento',nome:'Sanhaço-cinzento',cientifico:'Thraupis sayaca',semente:109,px:48,pe:[545,548],
  medidas:{asa:90.3,sec:69,cauda:66,tarso:19.6,bicoLarg:6.5,bicoAlt:7.2},
  D:[[300,478],[335,420],[370,368],[410,325],[450,282],[495,243],[540,213],[580,188],[610,163],[635,138],[662,120],[695,107],[730,104],[762,106],[785,114],[800,122]],
  V:[[305,525],[370,490],[430,470],[490,445],[555,430],[610,405],[660,375],[700,335],[730,295],[748,260],[755,235],[765,222],[780,212],[792,205],[800,198],[805,190]],
  gordo:.95,peitoral:.68,escapular:.5,
  cor:({k,t,r})=>{
    if(k>8.6)return t>1.9?[VENTREP,CLARO]:[mix(CABECA,c(0x889aa5),r),CABECAP];
    if(t<1.32)return k<2?[c(0x6f9aa6),c(0x84aeb8)]:[mix(DORSO,c(0x748c99),r),DORSOP];
    return[mix(VENTRE,CLARO,sm(2.2,2.9,t)*.60+sm(3,1.4,k)*.36),mix(VENTREP,CLARO,.4)];},
  olho:{p:[750,144],r:.29,pele:0x5f6e76},
  bico:{cima:[802,125],boca:[790,156],baixo:[805,176],ponta:[867,158],w:.52,curva:1.8,gonis:1.4,gancho:.03,cor:(x,h,sup)=>mix(sup?c(0x3c4147):c(0x8a949c),sup?c(0x5c636a):c(0x565d64),sup?h*.5:x)},
  asa:{punho:[686,304],ponta:[322,464],maior:0x758e9d,media:0x899eac,menor:0x8ca3b2,forro:0xabbcc7,maiorP:0x498894},
  cauda:{base:[310,498],ponta:[143,662],larg:1.13,fechada:1.28,perfil:m=>.977+.023*m*m},
  perna:{cor:[c(0x4a4c50),c(0x74777c)],calcao:0xa2afb0},
  pintas:{primaria:orla(0x444e55,0x384047,0x63b4c6,.29),secundaria:orla(0x46525a,0x3c474e,0x64a5b7,.46),terciaria:orla(0x46585f,0x546870,0x7ca6b5,.46),retriz:orla(0x2f3e46,0x3c4d56,0x54878d,.27),coberta:rampa(.78,.1)},
  ficha:{comprimento:'cerca de 17,5 cm',peso:'cerca de 33 g',asa:'90 mm',bico:'16 mm',cauda:'66 mm',tarso:'20 mm'}
});
