// Macho adulto. Perfil desenhado e medidas estimadas.
import {molde,c,mix,sm,orla,rampa} from '../gerador/molde.mjs';
const preto=c(0x14141e),violeta=c(0x39314f),azul=c(0x243a4f);
export default molde({
  chave:'chupim',nome:'Chupim',cientifico:'Molothrus bonariensis',semente:509,chao:true,px:40,pe:[568,510],
  medidas:{asa:111,sec:81,cauda:86,tarso:26,bicoLarg:7.2,bicoAlt:8.4},
  D:[[334,318],[376,295],[412,267],[456,240],[500,211],[542,191],[585,173],[632,161],[670,148],[693,125],[721,104],[751,92],[784,90],[810,94],[827,106],[843,122]],
  V:[[345,377],[388,387],[440,394],[493,403],[550,410],[607,406],[667,387],[710,361],[756,320],[790,268],[808,232],[820,209],[827,193],[835,176],[837,167],[843,161]],
  cor:({t,k,r,r2})=>{
    const reflexo=mix(azul,violeta,sm(4,10,k)),luz=.22+.52*Math.cos(t-.95)**2;
    return[mix(preto,reflexo,luz*(.22+.39*r)),mix(preto,reflexo,luz*(.65+.35*r2))];
  },
  olho:{p:[790,141],r:.298,anel:1.15,pele:0x17171b,iris:[0x24150e,0x39251b]},
  bico:{cima:[843,122],boca:[829,147],baixo:[843,161],ponta:[913,153],w:.52,curva:1.33,gonis:1.24,fina:1.36,cor:(x,h,sup)=>mix(c(sup?0x13131a:0x26262d),c(0x42434a),h*.56)},
  asa:{punho:[735,318],ponta:[299,356],maior:0x202d3a,media:0x233642,menor:0x223344,forro:0x242530,maiorP:0x293d49},
  cauda:{base:[346,348],ponta:[36,465],perfil:m=>1-.055*m*m},
  perna:{cor:[c(0x222327),c(0x484952)],calcao:0x191922,unha:0x16151c,incl:13},
  anda:{dur:.328,larg:2.68,cabeca:.49},mov:{hz:9.3,amp:55,flaps:6,ciclos:7},
  canto:{incl:6,dur:1.7,s:[[.18,.45,.75],[.52,.64,.45],[.72,1.23,.94]]},
  pintas:{primaria:orla(0x121319,0x1e2029,0x354451,.12),secundaria:orla(0x15171d,0x1b2128,0x2a4250,.19),terciaria:orla(0x141922,0x202630,0x355160,.21),retriz:orla(0x15151c,0x1e1e2b,0x35374d,.13),coberta:rampa(.5,.16)},
  ficha:{comprimento:'cerca de 22 cm',peso:'cerca de 55 g',asa:'111 mm',bico:'18 mm',cauda:'86 mm',tarso:'26 mm'}
});
