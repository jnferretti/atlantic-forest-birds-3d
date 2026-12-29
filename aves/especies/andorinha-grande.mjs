// Adulto. Perfil desenhado e medidas estimadas. Primárias externas alongadas.
import {molde,c,mix,sm,orla,rampa} from '../gerador/molde.mjs';
const aco=c(0x254262),azul=c(0x151f31),garganta=c(0x767472),ventre=c(0xeeeae3);
const ave=molde({
  chave:'andorinha-grande',nome:'Andorinha-doméstica-grande',cientifico:'Progne chalybea',semente:523,px:43,pe:[592,458],
  // Tronco inclinado no poleiro, com olhar nivelado pela flexão do pescoço.
  cabeca:{eixo:[690,158],ang:-24,de:8,ate:11},
  medidas:{asa:142,sec:77,cauda:77,tarso:14,bicoLarg:9,bicoAlt:5.2},
  D:[[376,436],[399,392],[428,355],[462,313],[492,276],[522,245],[556,211],[589,181],[611,157],[629,131],[642,107],[665,84],[695,68],[722,62],[747,64],[768,70]],
  V:[[396,472],[441,456],[488,440],[541,422],[587,403],[638,375],[681,339],[719,292],[743,248],[762,204],[773,171],[774,145],[775,126],[775,109],[778,101],[779,92]],
  pena:.61,gordo:.91,testa:.95,escapular:.34,peitoral:.21,
  cor:({k,t,r,r2,y})=>{
    if(t<1.12+.52*sm(7.7,11.4,k)+.32*sm(1,3.5,k)*sm(8.4,7,k)||k>10&&y<132)return[mix(azul,aco,.17+.32*r),mix(azul,aco,.42+.48*r2)];
    const peito=Math.max(sm(5.1,8.7,k+.95*(r-.35)),sm(1.82,1.2,t)*.41);
    return[mix(ventre,garganta,peito),mix(ventre,garganta,.85*peito)];
  },
  olho:{p:[721,106],r:.292,pele:0x191a21,iris:[0x171113,0x35251f]},
  bico:{cima:[768,70],boca:[744,102],baixo:[779,92],ponta:[813,70],w:.57,curva:1.85,gonis:1.4,fina:1.22,gancho:.036,cor:(x,h,sup)=>mix(c(sup?0x16171b:0x252529),c(0x464648),h*.47)},
  asa:{punho:[665,259],ponta:[202,643],maior:0x213348,media:0x273d55,menor:0x254362,forro:0xabaaa8,maiorP:0x304763,largP:.064,abre:.16,recuo:.19},
  cauda:{base:[396,433],ponta:[152,646],perfil:m=>.76+.24*m**1.72,larg:1.12,fechada:2.76,telha:.21},
  perna:{cor:[c(0x27282c),c(0x515058)],calcao:0xc1bdb7,incl:34,grosso:.76},
  mov:{hz:6.9,amp:48,meio:8,flaps:4,ciclos:9},canto:{incl:3,dur:1.48,s:[[.17,.26,.6],[.34,.49,.85],[.52,.69,.74],[.78,.99,.89],[1.04,1.23,.77]]},
  pintas:{primaria:orla(0x14171f,0x222631,0x383d47,.1),secundaria:orla(0x181d28,0x242e3b,0x39485a,.13),terciaria:orla(0x172130,0x223046,0x36526d,.18),retriz:orla(0x151923,0x242c39,0x374355,.12),coberta:rampa(.61,.15)},
  ficha:{comprimento:'cerca de 20 cm',peso:'cerca de 43 g',asa:'142 mm',bico:'10 mm',cauda:'77 mm',tarso:'14 mm'}
});
ave.asa.largT*=.76;
ave.asa.terciarias.forEach(p=>{p[2]*=.68;});
const perfil=[.60,.64,.69,.75,.82,.88,.93,.974,1,.983];
ave.asa.primarias.forEach((p,i)=>{p[1]=perfil[i];});
export default ave;
