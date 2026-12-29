// Adulto. Perfil desenhado e medidas estimadas. Primárias externas alongadas.
import {molde,c,mix,sm,orla,rampa} from '../gerador/molde.mjs';
const aco=c(0x254262),azul=c(0x151f31),garganta=c(0x878581),ventre=c(0xeeeae3);
const ave=molde({
  chave:'andorinha-grande',nome:'Andorinha-doméstica-grande',cientifico:'Progne chalybea',semente:523,px:43,pe:[592,426],
  medidas:{asa:142,sec:77,cauda:77,tarso:14,bicoLarg:9,bicoAlt:5.2},
  D:[[349,330],[389,301],[432,280],[481,257],[524,237],[564,222],[609,207],[652,194],[683,182],[710,167],[732,151],[763,140],[797,139],[824,146],[846,158],[862,173]],
  V:[[352,371],[399,377],[448,383],[504,390],[553,393],[612,390],[666,377],[721,351],[762,322],[798,291],[822,266],[835,243],[844,226],[851,211],[858,205],[862,198]],
  pena:.61,gordo:.91,testa:.95,escapular:.65,peitoral:.63,
  cor:({k,t,r,r2,y})=>{
    if(t<1.37+.52*sm(8,11,k)||k>10&&y<203)return[mix(azul,aco,.17+.32*r),mix(azul,aco,.42+.48*r2)];
    const peito=Math.max(sm(6.6,9.5,k+.41*r),sm(2.31,1.46,t)*.74);
    return[mix(ventre,garganta,peito),mix(ventre,garganta,.85*peito)];
  },
  olho:{p:[804,185],r:.292,pele:0x191a21,iris:[0x171113,0x35251f]},
  bico:{cima:[862,173],boca:[827,191],baixo:[862,198],ponta:[902,193],w:.57,curva:1.85,gonis:1.4,fina:1.22,gancho:.036,cor:(x,h,sup)=>mix(c(sup?0x16171b:0x252529),c(0x464648),h*.47)},
  asa:{punho:[751,302],ponta:[145,410],maior:0x213348,media:0x273d55,menor:0x254362,forro:0x77787a,maiorP:0x304763,largP:.067,abre:.22,recuo:.15},
  cauda:{base:[365,346],ponta:[51,426],perfil:m=>.80+.20*m*m,larg:.99,fechada:1.05},
  perna:{cor:[c(0x27282c),c(0x515058)],calcao:0xc1bdb7,incl:34,grosso:.76},
  mov:{hz:6.9,amp:48,meio:8,flaps:4,ciclos:9},canto:{incl:3,dur:1.48,s:[[.17,.26,.6],[.34,.49,.85],[.52,.69,.74],[.78,.99,.89],[1.04,1.23,.77]]},
  pintas:{primaria:orla(0x14171f,0x222631,0x383d47,.1),secundaria:orla(0x181d28,0x242e3b,0x39485a,.13),terciaria:orla(0x172130,0x223046,0x36526d,.18),retriz:orla(0x151923,0x242c39,0x374355,.12),coberta:rampa(.61,.15)},
  ficha:{comprimento:'cerca de 20 cm',peso:'cerca de 43 g',asa:'142 mm',bico:'10 mm',cauda:'77 mm',tarso:'14 mm'}
});
const perfil=[.60,.64,.69,.75,.82,.88,.93,.974,1,.983];
ave.asa.primarias.forEach((p,i)=>{p[1]=perfil[i];});
export default ave;
