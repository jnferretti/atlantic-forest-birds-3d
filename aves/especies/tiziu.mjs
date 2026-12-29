// Macho adulto em plumagem reprodutiva. Perfil, dimensões e tempos estimados.
import {molde,c,mix,sm,orla,rampa} from '../gerador/molde.mjs';
const preto=c(0x101115),sombra=c(0x161a22),azul=c(0x293e5a);
export default molde({
  chave:'tiziu',nome:'Tiziu',cientifico:'Volatinia jacarina',semente:617,px:78,pe:[583,523],
  medidas:{asa:54,sec:43,cauda:44,tarso:16,bicoLarg:4.9,bicoAlt:5.6},
  D:[[317,377],[359,343],[397,316],[445,288],[492,263],[541,237],[578,218],[605,202],[631,183],[653,160],[679,145],[709,138],[744,137],[774,144],[796,157],[812,175]],
  V:[[330,437],[382,443],[430,445],[485,447],[541,446],[598,436],[652,413],[706,378],[749,342],[771,305],[781,272],[787,250],[795,237],[803,224],[810,217],[813,210]],
  gordo:.92,testa:.91,pena:1.05,escapular:.85,
  cor:({k,t,r})=>{
    const reflexo=sm(2.6,.38,t)*(.37+.4*r)+.14*sm(8,11,k);
    return [mix(preto,sombra,r),mix(sombra,azul,reflexo)];
  },
  olho:{p:[753,188],r:.219,iris:[0x241812,0x513121],pele:0x15171a,palpebra:0x202125},
  bico:{cima:[812,175],boca:[796,197],baixo:[813,210],ponta:[880,203],w:.51,curva:1.49,gonis:1.39,fina:1.15,
    cor:(x,h,sup)=>mix(c(0x15171c),c(0xaaaeb2),sup?.1*h:.94-.7*x)},
  // A mancha branca fica sob a asa.
  asa:{punho:[716,317],ponta:[304,405],maior:0x171b21,media:0x1a202a,menor:0x1c2a3a,forro:0xf2f2ed,braco:c(0xf5f5ef)},
  cauda:{base:[334,406],ponta:[9,503],perfil:m=>.965+.035*m*m,larg:.62},
  perna:{cor:[0x403431,0x735b55],calcao:0x14171b,unha:0x2a2321,grosso:.91,incl:33},
  pintas:{primaria:orla(0x121315,0x1c1c1e,0x313137,.14),secundaria:orla(0x121316,0x1a1c20,0x2e323a,.19),terciaria:orla(0x161a21,0x22272f,0x313d4d,.23),retriz:orla(0x15161a,0x1f2126,0x2e343b,.16),coberta:rampa(.66)},
  mov:{hz:16.2,amp:63,meio:13,flaps:6,ciclos:7},canto:{incl:8,abre:.37,dur:1.25,s:[[.19,.27,.61],[.36,.78,1]]},
  ficha:{comprimento:'cerca de 11 cm',asa:'54 mm',bico:'9 mm',cauda:'44 mm',tarso:'16 mm'}
});
