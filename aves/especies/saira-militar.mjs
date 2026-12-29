// Macho adulto da forma nominal. Perfil, medidas e tempos estimados.
import {molde,c,mix,orla,rampa} from '../gerador/molde.mjs';
const azul=c(0x3277b1),verde=c(0x59ac49),nuca=c(0xd42d1d);
export default molde({
  chave:'saira-militar',nome:'Saíra-militar',cientifico:'Tangara cyanocephala',semente:407,px:59,pe:[541,536],
  medidas:{asa:67,sec:54,cauda:49,tarso:16,bicoLarg:5.3,bicoAlt:5.6},
  D:[[277,395],[303,366],[337,337],[373,309],[407,284],[449,260],[485,240],[522,223],[554,205],[580,182],[595,154],[620,137],[654,128],[687,130],[716,141],[735,157]],
  V:[[280,421],[328,449],[381,464],[436,472],[489,473],[540,467],[589,451],[630,422],[667,382],[694,339],[711,295],[716,263],[722,239],[730,219],[733,205],[735,192]],
  ruidoPerfil:.09,
  cor:({x,y,k,t,r})=>{
    if(t>1.03&&t<1.91&&y>153&&y<194&&x>670)return [0x0b1014,0x131a20];
    if(k>10.9&&y<174&&t<1.23)return [mix(azul,c(0x408bc4),r*.55),0x479ad0];
    if(t>2.22&&x>694&&y<247)return [0x205281,0x367db4];
    if(k>8.5&&x<735&&y<245-.18*(x-610)&&t<2.65)return [mix(nuca,c(0xb51b16),r*.32),0xf14421];
    if(t<1.19&&k>3.1)return [0x0c1114,0x162021];
    if(k<3.1&&t<1.28)return [0x6bab40,0x9bc646];
    return [mix(verde,c(0x2c9961),r*.58),k<3?0x94cc56:0x6fc65c];},
  olho:{p:[693,175],r:.255,pele:0x101616,palpebra:0x14222b},
  bico:{cima:[735,157],boca:[726,179],baixo:[734,192],ponta:[796,189],curva:1.77,gancho:.025,cor:(x,h)=>mix(c(0x101114),c(0x2a2e34),h*.56)},
  asa:{punho:[622,323],ponta:[250,416],maior:0x409745,media:0xf0cf36,menor:0x17232a,maiorP:0x207451,forro:0x62796a},
  cauda:{base:[367,373],ponta:[94,473],perfil:m=>.98+.02*m},
  perna:{cor:[0x384046,0x647078],calcao:0x55a650,unha:0x25282e},
  pintas:{primaria:orla(0x101518,0x1b2228,0x287985,.17),secundaria:orla(0x0e1416,0x192325,0x54a741,.28),terciaria:orla(0x101718,0x1c2923,0x74ba42,.33),retriz:orla(0x101819,0x182629,0x278e67,.23),coberta:rampa(.28,.16)},
  mov:{hz:14,amp:59,meio:14,cauda:4},canto:{dur:2.1,incl:3,s:[[.18,.26,.5],[.36,.48,.75],[.61,.74,.9],[.98,1.07,1],[1.29,1.42,.8],[1.51,1.62,.67]]},
  ficha:{comprimento:'cerca de 13 cm',peso:'cerca de 18 g',asa:'67 mm',bico:'12 mm',cauda:'49 mm',tarso:'16 mm'}
});
