// Macho adulto. Perfil original e dimensões aproximadas.
import {molde,c,sm,mix,orla} from '../gerador/molde.mjs';
const ardósia=c(0x486782),manto=c(0x646f45),ouro=c(0xffe41f),chama=c(0xf5bd18);
export default molde({
  chave:'mariquita',nome:'Mariquita',cientifico:'Setophaga pitiayumi',semente:471,px:86,pe:[508,491],
  medidas:{asa:52,sec:40,cauda:38,tarso:16,bicoLarg:3.7,bicoAlt:3.3},
  D:[[242,290],[283,267],[319,242],[360,219],[397,201],[439,181],[477,164],[516,149],[546,129],[575,107],[609,90],[640,82],[673,83],[703,92],[730,111],[749,131]],
  V:[[241,322],[288,355],[333,377],[377,391],[424,399],[475,398],[524,389],[571,370],[608,343],[642,304],[669,263],[684,226],[698,203],[715,183],[733,168],[749,159]],
  gordo:.89,testa:.91,escapular:.81,ruidoPerfil:.11,
  cor:({x,y,t,k,r})=>{
    const faixa=sm(1.18,.44,Math.hypot((x-695)/67,(y-135-.12*(x-690))/19));
    if(faixa>0&&t<2.18)return[mix(ardósia,c(0x18202a),faixa),mix(c(0x506c81),c(0x202b32),faixa)];
    if(t<1.53||k>9.3&&y<197-.31*(x-660)&&t<2.12){
      if(k>3.2&&k<6.9&&t<.72)return[manto,0x879051];
      return [ardósia,0x6384a1];
    }
    if(k<3.3)return[0xe7e5d7,0xfaf8e9];
    const fogo=sm(6.2,8.4,k)*sm(10.1,8.5,k)*sm(1.62,2.62,t);
    return [mix(ouro,chama,fogo),mix(c(0xffe343),c(0xffd624),fogo*(.78+.22*r))];
  },
  olho:{p:[689,135],r:.234,iris:[0x231811,0x463424],pele:0x131619,palpebra:0x1a2029},
  bico:{cima:[749,131],boca:[729,144],baixo:[749,159],ponta:[832,148],curva:1.32,fina:1.18,cor:(x,h,sup)=>mix(c(0x272625),c(0xc39c58),sup?.04*h:.92*(1-x*x))},
  asa:{punho:[599,262],ponta:[159,350],maior:0xf5f5ee,media:0xf0f1e8,menor:0x536e87,forro:0xcfd8d9,maiorP:0x344a62},
  cauda:{base:[277,303],ponta:[17,391],perfil:m=>.97+.03*m*m,larg:.51},
  perna:{cor:[0x705136,0xb28950],calcao:0xcbab3c,grosso:.78,dedos:.95,incl:33},
  pintas:{primaria:orla(0x252e37,0x38424b,0x7492a6,.12),secundaria:orla(0x202931,0x303e4d,0x708ba2,.21),terciaria:orla(0x313a46,0x42505b,0x98abbe,.23),retriz:orla(0x262e36,0x384657,0x637c9a,.13),retrizFora:orla(0x33424f,0x40515e,0xe8ece7,.19,{ponta:.26}),coberta:(q,u,r,l,n)=>mix([.19,.26,.32],[1,1,1],sm(.77,.86,u+.04*n))},
  mov:{hz:15.6,amp:61,meio:13,cauda:10},canto:{incl:6,dur:1.55,s:[[.22,.53,.64],[.57,.91,.83],[.94,1.34,1]]},
  ficha:{comprimento:'cerca de 10 cm',asa:'52 mm',cauda:'38 mm',bico:'10 mm',tarso:'16 mm'}
});
