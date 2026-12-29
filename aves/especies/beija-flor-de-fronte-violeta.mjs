// Thalurania glaucopis, macho adulto. Perfil desenhado e medidas estimadas.
import {molde,c,mix,orla,rampa} from '../gerador/molde.mjs';

const ave=molde({
  chave:'beija-flor-de-fronte-violeta',nome:'Beija-flor-de-fronte-violeta',cientifico:'Thalurania glaucopis',
  semente:277,px:100,pe:[485,454],pena:.68,escapular:.5,peitoral:.4,tremido:.036,gordo:.96,
  medidas:{asa:54,sec:23,cauda:39,tarso:4.8,bicoLarg:2,bicoAlt:2.1},
  D:[[318,359],[341,319],[369,282],[402,249],[435,220],[465,196],[494,179],[518,165],[538,141],[560,117],[588,101],[619,96],[650,101],[676,114],[695,132],[709,152]],
  V:[[358,404],[390,423],[428,437],[470,443],[511,438],[551,420],[587,392],[613,357],[627,321],[636,287],[647,255],[660,228],[675,207],[690,190],[701,181],[708,174]],
  cor:({k,t,x,y,r})=>{
    if(k>8.95&&y<144+.13*(x-651)&&t<1.39)
      return {cor:mix(c(0x171744),c(0x332679),r),ponta:mix(c(0x365aff),c(0x9161ff),r),cel:'cabeca1'};
    if(k>8.5&&t>1.02&&y<189){
      if(x<621&&x>598&&y>164&&y<180)return 0xf3f5df;
      return [0x071a1b,0x113633];
    }
    if(k<2&&t>1.65)return [0x182d40,0x295260];
    if(t<1.51)return [0x08392e,mix(c(0x147654),c(0x54883e),r)];
    return {cor:mix(c(0x013827),c(0x03644a),r),ponta:mix(c(0x09ba84),c(0x9ace32),r),
      cel:k>8?'cabeca2':'corpo1',L:.83,W:1.05,lift:.025};
  },
  olho:{p:[650,162],r:.172,pupila:.76,pele:0x122324},
  bico:{cima:[710,152],boca:[702,164],baixo:[709,174],ponta:[901,163],fina:3.4,fio:.57,
    curva:2.2,gonis:2.1,fenda:1,inf:.988,narina:{r:.021},cor:(u,h)=>mix(c(0x090a10),c(0x39383e),h*.54)},
  asa:{punho:[565,274],ponta:[115,571],recuo:.075,largP:.066,sec:3,maior:0x163933,media:0x155439,menor:0x207e50,forro:0x263736},
  cauda:{n:10,base:[343,377],ponta:[85,670],larg:.65,fechada:1.35,perfil:m=>.72+.28*m**1.7},
  perna:{calcao:0xe4e4cf,cor:[0x212126,0x514b48],poleiro:.175,dedos:1.38,grosso:.72,garra:1.25},
  pintas:{primaria:orla(0x171522,0x372d40,0x51425a,.045),secundaria:orla(0x211d2c,0x383246,0x304e48,.08),
    terciaria:orla(0x192530,0x233744,0x22664c,.12),retriz:orla(0x080f24,0x163865,0x215575,.18),coberta:rampa(.44,.08)},
  mov:{hz:44,amp:69,meio:3,incl:29,cab:-28,cauda:12,leque:1.85},
  ficha:{comprimento:'cerca de 11 cm',peso:'cerca de 5 g',asa:'54 mm',bico:'19 mm',cauda:'39 mm',tarso:'4,8 mm'}
});
ave.asa.primarias.forEach((p,i)=>p[1]=[.49,.56,.63,.71,.79,.86,.93,.98,1,.995][i]);
export default ave;
