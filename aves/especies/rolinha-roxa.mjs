// Columbina talpacoti, macho adulto. Contorno traçado em foto CC0 do iNaturalist; medidas do AVONET.
import {molde,c,sm,mix,H,li,lisa,orla,barras,rampa} from '../gerador/molde.mjs';
const DORSO=c(0x8f6350),DORSOP=c(0xa67662),PEITO=c(0xb28a80),PEITOP=c(0xc49e94),CABECA=c(0x979da8),CABECAP=c(0xb4b7c0),FACE=c(0xc9b0a8);
let m=0;const manchada=()=>{const h=H(++m*5.7,9);return h>.81?c(0x14100f):mix(c(0x9c6c56),c(0xb08069),H(m,3));};
export default molde({
  chave:'rolinha-roxa',nome:'Rolinha-roxa',cientifico:'Columbina talpacoti',semente:61,chao:true,jeito:'pombo',px:54,pe:[600,545],
  medidas:{asa:86.8,sec:66,cauda:65.8,tarso:16.4,bicoLarg:3.1,bicoAlt:3.6},
  D:[[225,408],[285,370],[345,325],[405,285],[465,250],[530,218],[595,202],[655,187],[705,167],[745,142],[775,120],[805,104],[838,99],[868,107],[892,125],[906,150]],
  V:[[225,482],[300,485],[375,488],[450,495],[525,495],[600,488],[665,470],[725,440],[775,395],[810,325],[828,275],[845,240],[862,222],[880,212],[895,208],[904,204]],
  cor:({k,t,r})=>{
    if(k>8.8){const f=sm(8.8,10.2,k+(r-.5)*.8);const cab=mix(CABECA,FACE,sm(1.38,2.28,t));return[mix(t<1.3?DORSO:PEITO,cab,f),mix(t<1.3?DORSOP:PEITOP,mix(CABECAP,FACE,sm(1.38,2.28,t)),f)];}
    if(t<1.3)return[mix(DORSO,c(0x84583f),r),DORSOP];
    return[mix(PEITO,c(0xad786a),r),PEITOP];},
  olho:{p:[884,158],r:.25,iris:[0x5a1c14,0x8a3426],pele:0x9a9a96,borda:0x2a2422,pupila:.55,palpebra:0xa8a29c},
  bico:{cima:[904,180],boca:[901,196],baixo:[903,205],ponta:[969,215],w:.65,curva:1.6,gonis:1.22,fenda:1.2,fina:2.1,cor:(x,h)=>mix(c(0x7a6a5c),c(0x453a34),x),narina:{s:.42,v:.8}},
  asa:{punho:[750,385],ponta:[250,440],maior:()=>manchada(),media:manchada,menor:manchada,forro:0x2a2220,maiorP:0x9a5a40,largP:.1},
  cauda:{base:[302,429],ponta:[77,481],fechada:1.04,perfil:m=>1-.20*m*m},
  perna:{cor:[c(0xb06a62),c(0xd89a90)],calcao:0xb88478,unha:0x3a302c,incl:24,dedos:1.05},anda:{dur:.24},
  mov:{hz:11},peitoral:1.4,
  pintas:{primaria:orla(0x2a2320,0x3a302b,0x8f5236,.12),secundaria:orla(0x3a2c26,0x4a3830,0xa8603f,.36),terciaria:orla(0x99573a,0xa96648,0xbb7a5c,.3),retriz:(q,x,rel,l,n)=>mix([.33+.04*n,.21+.03*n,.175+.02*n],[.105,.089,.082],sm(.28,.64,x)),coberta:rampa(.8,.05)},
  ficha:{comprimento:'cerca de 17 cm',peso:'cerca de 46 g',asa:'87 mm',bico:'14 mm',cauda:'66 mm',tarso:'16 mm'}
});
