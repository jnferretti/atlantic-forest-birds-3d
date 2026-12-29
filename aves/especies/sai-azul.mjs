// Macho adulto. Perfil original, medidas e ritmo de canto estimados.
import {molde,c,sm,mix,orla,rampa} from '../gerador/molde.mjs';
const preto=c(0x0b121b),azul=c(0x148ea9),luz=c(0x45c6d0);
export default molde({
  chave:'sai-azul',nome:'Saí-azul',cientifico:'Dacnis cayana',semente:407,px:77,pe:[510,516],gordo:.89,escapular:.69,peitoral:.61,
  medidas:{asa:61,sec:48,cauda:43,tarso:16,bicoLarg:4,bicoAlt:4},
  D:[[223,286],[272,256],[320,231],[370,211],[425,189],[478,171],[521,161],[556,151],[586,132],[608,109],[631,91],[665,82],[696,82],[725,92],[751,111],[766,133]],
  V:[[224,323],[267,350],[315,385],[363,403],[415,411],[475,411],[530,399],[584,378],[630,344],[664,305],[685,263],[698,230],[709,206],[727,187],[748,171],[766,166]],
  cor:({x,y,k,t,r})=>{
    if(k>8.5){
      if(x>651&&Math.abs(y-133-.10*(x-720))<11+.18*(x-651))return preto;
      if(t>2.37-.006*(x-696)&&y<270&&x>668)return[preto,0x172535];
      return[mix(azul,luz,r*.48),luz];
    }
    if(k>2.7&&k<8.1&&t<1.19)return[preto,0x162436];
    const f=sm(1.1,3.1,t);
    return[mix(azul,c(0x36b3bb),r*.4),mix(c(0x159abc),luz,f)];
  },
  olho:{p:[707,133],r:.245,iris:[0x42140e,0x9b3c21],pele:0x141a24,palpebra:0x1c2836},
  bico:{cima:[766,133],boca:[747,152],baixo:[762,166],ponta:[849,165],fina:1.18,curva:1.45,gonis:1.32,cor:(x,h)=>mix(c(0x121622),c(0x42505b),h*.47)},
  asa:{punho:[615,276],ponta:[165,339],maior:0x102030,media:0x0f1a25,menor:0x159fb4,forro:0x263a49},
  cauda:{base:[253,297],ponta:[8,364],perfil:m=>.97+.03*m*m},
  perna:{cor:[0x8c4937,0xce8364],calcao:0x238e9c,grosso:.9},
  pintas:{primaria:orla(0x0d1620,0x1a2733,0x146886,.10),secundaria:orla(0x0f1824,0x192436,0x1494af,.16),terciaria:orla(0x0a1421,0x1b2432,0x1a9db7,.24),retriz:orla(0x0b131c,0x1a2631,0x217d98,.12),coberta:rampa(.54,.15)},
  mov:{hz:15,amp:56,cauda:5,meio:10},canto:{dur:1.8,s:[[.2,.34,.55],[.44,.55,.72],[.87,1.1,1],[1.17,1.29,.65]]},
  ficha:{comprimento:'cerca de 13 cm',peso:'cerca de 13 g',asa:'61 mm',bico:'13 mm',cauda:'43 mm',tarso:'16 mm'}
});
