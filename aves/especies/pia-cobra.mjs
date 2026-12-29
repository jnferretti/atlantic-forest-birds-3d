// Macho adulto, com a máscara negra emoldurada pelo cinza. Medidas estimadas.
import {molde,c,mix,sm,orla,rampa} from '../gerador/molde.mjs';
const oliva=c(0x697134),cinza=c(0x929598),limão=c(0xffdf22);
export default molde({
  chave:'pia-cobra',nome:'Pia-cobra',cientifico:'Geothlypis velata',semente:473,px:75,pe:[524,548],
  medidas:{asa:55,sec:46,cauda:54,tarso:21,bicoLarg:4.2,bicoAlt:4.1},
  D:[[255,310],[302,288],[341,261],[378,232],[419,205],[456,184],[495,171],[526,158],[558,134],[587,107],[620,86],[653,77],[685,78],[716,88],[739,106],[759,127]],
  V:[[249,353],[293,384],[341,408],[397,422],[449,426],[501,420],[551,407],[600,383],[636,351],[665,307],[681,263],[692,225],[704,195],[718,178],[739,166],[759,159]],
  gordo:.90,testa:.94,ruidoPerfil:.12,tremido:.056,peitoral:.72,
  cor:({x,y,k,t,r})=>{
    if(x>602+.42*Math.abs(y-149)&&y>119-.24*(x-672)&&y<209-.26*(x-632)&&t<2.41)
      return [0x101112,0x191b1b];
    if(t<1.52&&k<9.7||k>8.2&&t<1.4&&y<172){
      const g=sm(7.05,9.6,k);
      return [mix(oliva,cinza,g),mix(c(0x86924b),c(0xadadb0),g)];
    }
    const lado=sm(2.55,1.45,t)*sm(8.5,3.9,k);
    return [mix(limão,c(0xb1a245),lado),mix(c(0xffea32),c(0xddc755),lado*.8+r*.16)];
  },
  olho:{p:[698,133],r:.253,pele:0x101112,palpebra:0x191919,iris:[0x2b1c13,0x453327]},
  bico:{cima:[759,127],boca:[739,144],baixo:[759,159],ponta:[847,155],curva:1.55,fina:1.18,gonis:1.32,cor:(x,h,sup)=>mix(c(0x15181b),c(0x777366),sup?.22*h:.58*(1-x))},
  asa:{punho:[597,284],ponta:[199,388],maior:0x697339,media:0x798244,menor:0x747e39,forro:0xd1c362},
  cauda:{base:[292,317],ponta:[28,292],perfil:m=>1-.104*m*m,larg:.69,fechada:1.3},
  perna:{cor:[0x9f694d,0xe1aa82],calcao:0xd1b732,unha:0x654838,incl:30,dedos:.91,grosso:.86},
  pintas:{primaria:orla(0x34372b,0x4f5238,0x8a9443,.15),secundaria:orla(0x373923,0x50522e,0x869143,.27),terciaria:orla(0x424628,0x5e6336,0x919b49,.34),retriz:orla(0x44432c,0x555734,0x798840,.26),coberta:rampa(.72,.06)},
  mov:{hz:14.5,amp:63,meio:10,cauda:14},canto:{dur:1.9,incl:4,s:[[.2,.41,.8],[.51,.69,1],[.82,1.02,.83],[1.1,1.31,1],[1.44,1.61,.68]]},
  ficha:{comprimento:'cerca de 13 cm',asa:'55 mm',cauda:'54 mm',bico:'12 mm',tarso:'21 mm'}
});
