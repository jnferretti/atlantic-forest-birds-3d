// Arapaçu-rajado adulto. Chave de integração preservada. Medidas e movimentos estimados.
import {molde,c,mix,orla,rampa} from '../gerador/molde.mjs';
export default molde({
  chave:'arapacu-rajado',nome:'Arapaçu-rajado',cientifico:'Xiphorhynchus fuscus',
  semente:617,px:58,pe:[513,520],gordo:.86,testa:.89,escapular:.7,peitoral:.63,
  medidas:{asa:84,sec:69,cauda:81,tarso:21,bicoLarg:4.6,bicoAlt:5.2},
  D:[[296,409],[316,367],[341,323],[368,277],[402,236],[437,202],[468,174],[497,146],[521,115],[544,84],[572,60],[605,48],[639,47],[671,58],[696,76],[711,97]],
  V:[[331,442],[391,450],[449,441],[508,419],[554,388],[593,348],[619,307],[630,268],[634,231],[639,200],[646,176],[656,159],[669,148],[685,138],[700,131],[711,126]],
  cor:({k,t,r,x,y})=>{
    if(k>10&&t>2.28)return[0xcbab76,0xe7cf9b];
    if(k>9&&x>561&&x<694&&Math.abs(y-(85+.0024*(x-635)**2))<6)return [0x956e44,0xc5a276];
    if(k>9&&x>584&&y<121&&y>93)return[0x392920,0x57402d];
    if(k<3&&t<1.45)return[0x863e21,0xad562c];
    const dorsal=t<1.39,risco=r>(dorsal?.69:.46);
    return {cor:dorsal?0x493420:0x624326,ponta:risco?(dorsal?0xcfaa71:0xe9ce96):(dorsal?0x775434:0xa57d4d),W:risco?.56:.9,L:risco?1.17:1};
  },
  olho:{p:[651,103],r:.265,iris:[0x28170f,0x553320],pele:0x806044},
  bico:{cima:[711,97],boca:[695,113],baixo:[711,126],ponta:[856,142],curva:1.52,fenda:1.62,gonis:1.74,fina:1.9,altura:1.11,w:.56,inf:.98,cor:(x,h,sup)=>mix(c(0x392b23),c(0xd8bd91),sup?.035+.062*h:.87-.24*x)},
  asa:{punho:[553,253],ponta:[184,568],maior:0x72432c,media:0x68432d,menor:0x69452e,forro:0xb67344},
  cauda:{n:12,base:[324,409],ponta:[21,678],perfil:m=>1-.16*m*m,larg:1.08,fechada:.88},
  perna:{poleiro:4.6,incl:43,dedos:1.17,garra:1.36,grosso:1.07,cor:[0x545244,0x928971],calcao:0x8e603a,unha:0x392e24},
  pintas:{primaria:orla(0x442b23,0x68341e,0xa45129,.25),secundaria:orla(0x692f1b,0x8d4423,0xb35e31,.31),terciaria:orla(0x71361e,0x914624,0xad6037,.32),retriz:orla(0x632b19,0x813d21,0xa95a34,.21),coberta:rampa(.52,.22)},
  mov:{tronco:55,apoio:32,hz:11,amp:62,meio:14,cauda:2,leque:1.8},canto:{incl:6},
  ficha:{comprimento:'cerca de 18 cm',peso:'cerca de 25 g',asa:'84 mm',bico:'25 mm',cauda:'81 mm',tarso:'21 mm'}
});
