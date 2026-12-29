// Tyrannus melancholicus, adulto. Contorno traçado em foto CC BY do iNaturalist; medidas do AVONET.
import {molde,c,sm,mix,H,li,lisa,orla,barras,rampa} from '../gerador/molde.mjs';
const DORSO=c(0x83856a),DORSOP=c(0x949678),CINZA=c(0xa3a7a6),CINZAP=c(0xb3b7b5),MASC=c(0x343739),GARG=c(0xd9dbd6),PEITO=c(0xd5c74e),AMAR=c(0xf7d324),AMARP=c(0xffe046);
export default molde({
  chave:'suiriri',nome:'Suiriri',cientifico:'Tyrannus melancholicus',semente:97,jeito:'tirano',px:39,pe:[585,550],
  medidas:{asa:108.8,sec:81.6,cauda:91.9,tarso:18.7,bicoLarg:9.7,bicoAlt:7.4},
  D:[[320,492],[350,450],[385,405],[425,360],[465,320],[505,283],[545,250],[580,228],[610,212],[630,185],[645,162],[672,148],[705,145],[740,154],[772,170],[795,185]],
  V:[[325,540],[385,522],[440,512],[500,500],[555,482],[610,458],[655,425],[695,385],[728,345],[750,305],[765,282],[782,262],[795,248],[803,240],[808,234],[810,228]],
  cor:({x,y,k,t,r})=>{
    if(k>8.7&&t>1.56&&k<10.2){
      const f=sm(8.72,10.1,k+.33*(r-.5));
      return [mix(PEITO,GARG,f),mix(c(0xe6d96a),GARG,f)];
    }
    if(k>8.7){const mk=li([[655,196],[700,190],[740,188],[790,196]])(x);if(x>657&&Math.abs(y-mk)<17&&t>.7)return[MASC,mix(MASC,CINZA,.16)];if(t>1.75)return[GARG,c(0xe6e8e3)];return[mix(CINZA,c(0x959997),r),CINZAP];}
    if(t<1.32){const f=sm(7.4,9,k);return[mix(mix(DORSO,c(0x767860),r),CINZA,f),mix(DORSOP,CINZAP,f)];}
    if(k>7.2&&k<8.8&&t<1.53)return[mix(c(0x8d8c62),CINZA,sm(7.6,8.8,k)),mix(c(0x9e9c6c),CINZAP,sm(7.6,8.8,k))];
    const f=sm(7.2,8.75,k+(r-.5)*.5);
    return[mix(AMAR,PEITO,f),mix(AMARP,c(0xe6d96a),f)];},
  olho:{p:[735,187],r:.34},
  bico:{cima:[797,188],boca:[776,212],baixo:[803,226],ponta:[876,214],w:.58,curva:2.3,gonis:1.7,fenda:1.2,gancho:.04,cor:(x,h)=>mix(c(0x1c1a19),c(0x37332f),h*.4)},
  asa:{punho:[708,345],ponta:[318,492],maior:0xa09a88,media:0x989280,menor:0x868468,forro:0xe8dc8a,maiorP:0x6e675a},
  cauda:{base:[330,515],ponta:[130,655],larg:1.79,fechada:1.54,perfil:m=>.88+.12*m*m},
  perna:{cor:[c(0x2a2725),c(0x4a4541)],calcao:0xe6c838},
  pintas:{primaria:orla(0x453d34,0x544a3f,0x8a806c,.12),secundaria:orla(0x4a4137,0x584d41,0xb8b09c,.18,{ponta:.03}),terciaria:orla(0x514739,0x5f5444,0xc4bca6,.2,{ponta:.04}),retriz:orla(0x3a332b,0x473e35,0x6e6452,.12),coberta:rampa(.58)},
  ficha:{comprimento:'cerca de 21,5 cm',peso:'cerca de 37 g',asa:'109 mm',bico:'24 mm',cauda:'92 mm',tarso:'19 mm'}
});
