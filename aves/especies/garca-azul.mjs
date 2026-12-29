// Adulto em plumagem azul. Medidas e tempos estimados.
import {ardeideo,perfilEgretta} from './garca-branca-pequena.mjs';
import {c,mix,sm,lisa,orla} from '../gerador/molde.mjs';
const ardósia=lisa(0x475b73,0x607996);
export default ardeideo({
  chave:'garca-azul',nome:'Garça-azul',cientifico:'Egretta caerulea',semente:179,
  comp:61,peso:350,asa:26,tarso:9.8,cauda:9.5,bico:7.6,alturaBico:.72,largBico:.72,cabeca:.76,largura:1.08,pescoco:-.6,
  perfil:perfilEgretta(1.04,-1.35),
  dir:[-.795,-.6066],punho:[5.83,28.31],baseCauda:[-6.86,19.45],dirCauda:[-.834,-.552],
  asaCor:0x566e87,forro:0x748397,coxa:0x536b86,reme:lisa(0x34475f,0x506781),tercia:ardósia,retriz:ardósia,
  coberta:orla(0x455d78,0x59728f,0x667f99,.1),
  pena:(k,t,j)=>k+j*.3>7.6+.45*Math.cos(t)?{cor:t<1.4?0x423d50:0x584655,ponta:0x645264,L:k<16?1.17:1}:
    {cor:t<1.6?0x425a74:0x546a84,ponta:0x647e99},
  loro:0x718e9e,olho:.46,iris:[0xb4b943,0xe1df80],
  corBico:(x,h,s)=>mix(c(s?0x718ea3:0x92acbc),c(0x191f28),sm(.63,.71,x)),
  cal:-.7,joelho:[.4,22.7,1.8],penas:.49,dedo:5.5,raio:.29,perna:(u,n)=>mix(c(0x48543e),c(0x879258),.48+.25*n.y+.12*u),
  canto:{dur:2,incl:7,s:[[.25,.63,.93],[1.04,1.49,1]]},
  mov:{incl:37,cab:-39,cauda:3,amp:40,meio:8,hz:3.3,flaps:4,ciclos:5,leque:2},
  anda:{dur:1.4,larg:11,apoio:.60,ergue:3.6,baixa:1.6,cabeca:2.7,incl:21,joelho:2.1,zc:1.5,rolo:34,dobra:42},
  bote:[[0],[1.4,22,12,-5,-1,.2,1],[2.8,31,4,1,-1.6,.35,1.5],[3.75,33,2,2,-1.8,.35,1.6],
    [3.93,82,2,24,-7,1.5,3.5,12],[4.06,82,2,24,-7,1.45,3.5,1],[4.58,21,0,-12,-1,.2,0,2],[5,6,0,-23,0,.25,0,6],[5.8]]
});
