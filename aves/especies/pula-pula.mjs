// Adulto. Perfil original, medidas e ritmo de canto estimados.
import {molde,c,sm,mix,orla,rampa,li} from '../gerador/molde.mjs';
const cinza=c(0x737679),preto=c(0x212223),oliva=c(0x60683b),ouro=c(0xf6ca29);
const sobrancelha=li([[596,157],[640,127],[692,112],[725,113],[756,127]]);
export default molde({
  chave:'pula-pula',nome:'Pula-pula',cientifico:'Basileuterus culicivorus',semente:421,px:76,pe:[509,534],gordo:.88,testa:.91,peitoral:.57,escapular:.64,tremido:.06,
  medidas:{asa:56,sec:46,cauda:52,tarso:19,bicoLarg:3.7,bicoAlt:3.8},
  D:[[240,280],[290,259],[338,233],[383,210],[432,190],[472,174],[507,160],[541,151],[571,135],[598,111],[628,93],[659,84],[691,85],[719,95],[742,112],[759,134]],
  V:[[239,323],[282,356],[326,383],[372,403],[424,414],[482,414],[540,402],[593,377],[638,347],[669,303],[684,258],[692,224],[704,205],[719,190],[741,176],[759,166]],
  cor:({x,y,k,t,r})=>{
    if(k>8.5&&x>592&&y<197-.22*(x-640)){
      const d=y-sobrancelha(x);
      if(t<.32&&x>619&&x<718)return[0xe57410,0xffad20];
      if(d< -9||t<.58)return preto;
      if(d<8)return[0xb0ac91,0xd1cdb2];
      if(d<29)return[mix(preto,cinza,.35),0x474942];
      if(t<1.87)return[cinza,0x8c8e8a];
    }
    if(t<1.36)return[mix(oliva,cinza,sm(6,9,k)),mix(c(0x858947),cinza,sm(6,9,k))];
    return[mix(c(0xcda931),ouro,.46+.54*r),mix(c(0xffde44),c(0xf1e4a0),sm(4,1,k))];
  },
  olho:{p:[703,136],r:.235,pupila:.68,iris:[0x20160f,0x473629],pele:0x202022,palpebra:0x545354},
  bico:{cima:[759,134],boca:[741,152],baixo:[758,166],ponta:[834,161],fina:1.15,curva:1.35,gonis:1.2,cor:(x,h,sup)=>mix(c(0x1d1c1d),c(0x95856c),sup?.14*h:.69*(1-x))},
  asa:{punho:[598,277],ponta:[203,334],maior:0x6c7145,media:0x747a42,menor:0x707842,forro:0xb3a865},
  cauda:{base:[286,302],ponta:[17,363],perfil:m=>1-.093*m*m,larg:.89,fechada:1.68,telha:.48},
  perna:{cor:[0x9d6642,0xe1aa6a],calcao:0xc0ac49,unha:0x694a32,incl:37,grosso:.81,dedos:.91},
  pintas:{primaria:orla(0x35352c,0x494638,0x88884d,.15),secundaria:orla(0x3a3a31,0x454838,0x85884b,.24),terciaria:orla(0x3f4231,0x52543d,0x888b4b,.34),retriz:orla(0x292c20,0x41432b,0x737638,.22),coberta:rampa(.62,.14)},
  mov:{hz:16,amp:58,meio:11,cauda:9},canto:{dur:2.1,incl:3,s:[[.2,.38,.7],[.55,.72,.81],[.9,1.04,.9],[1.16,1.27,.88],[1.37,1.49,1],[1.57,1.69,.81]]},
  ficha:{comprimento:'cerca de 13 cm',peso:'cerca de 11 g',asa:'56 mm',bico:'12 mm',cauda:'52 mm',tarso:'19 mm'}
});
