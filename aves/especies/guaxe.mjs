// Cacicus haemorrhous, adulto. Contorno traçado em foto CC0 do iNaturalist; medidas do AVONET.
import {molde,c,sm,mix,H,li,lisa,orla,barras,rampa} from '../gerador/molde.mjs';
const PRETO=c(0x1a1a1f),PRETOP=c(0x282a35),SANGUE=c(0xd8200e),SANGUEP=c(0xff4025);
export default molde({
  chave:'guaxe',nome:'Guaxe',cientifico:'Cacicus haemorrhous',semente:131,jeito:'corvo',px:28,pe:[480,685],pena:.9,
  medidas:{asa:161.8,sec:124,cauda:101.1,tarso:29.8,bicoLarg:8.5,bicoAlt:11.4},
  D:[[290,590],[310,545],[330,500],[352,455],[378,410],[408,370],[440,332],[475,300],[505,278],[520,250],[540,222],[568,200],[600,191],[630,193],[655,208],[672,232]],
  V:[[340,640],[380,635],[420,625],[465,610],[510,585],[550,535],[585,485],[618,435],[638,385],[646,345],[642,312],[645,295],[652,288],[660,284],[668,281],[674,278]],
  cabeca:{eixo:[590,260],ang:16},
  // o uropígio vermelho aparece por trás das asas
  cor:({k,t,r})=>k<4.65-.65*t&&t<1.56?[mix(SANGUE,c(0xe22410),r),SANGUEP]:[mix(PRETO,c(0x14141c),r),PRETOP],
  olho:{p:[642,233],r:.431,fundo:.44,livre:1.36,iris:[0x57b9f8,0xb2eaff],pupila:.44,pele:0x14141a,borda:0x101014,palpebra:0x1a1a22},
  bico:{cima:[672,240],boca:[664,270],baixo:[674,281],ponta:[769,298],w:.58,altura:1.05,curva:1.1,gonis:1.2,fenda:1.2,fina:1.5,cor:(x,h)=>mix(c(0xd6ce8f),c(0xe6e6b4),sm(.2,.9,x)*.6+h*.3),dentro:0xc09078},
  asa:{punho:[622,425],ponta:[285,615],maior:0x1d1f2c,media:0x1e2130,menor:0x1f2334,forro:0x17171e,braco:[.1,.1,.1]},
  cauda:{base:[328,628],ponta:[180,832],perfil:m=>1-.13*m*m},
  perna:{cor:[c(0x141418),c(0x33333a)],calcao:0x101015,unha:0x101012,dedos:1.0},
  mov:{hz:7.5,flaps:5,ciclos:7},
  pintas:{primaria:orla(0x0e0e13,0x181922,0x262a3c,.14),secundaria:orla(0x0f0f15,0x191b25,0x272c40,.2),terciaria:orla(0x101118,0x1b1d28,0x282e42,.2),retriz:orla(0x0e0e13,0x181921,0x252938,.2),coberta:rampa(.62)},
  ficha:{comprimento:'cerca de 27 cm',peso:'cerca de 84 g',asa:'16,2 cm',bico:'3,4 cm',cauda:'10,1 cm',tarso:'3 cm'}
});
