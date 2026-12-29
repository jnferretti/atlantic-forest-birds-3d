// Adulto. Perfil original, medidas e movimentos estimados.
import {molde,c,mix,li,barras} from '../gerador/molde.mjs';
const sobrancelha=li([[562,164],[598,133],[645,112],[694,111],[746,129]]);
export default molde({
  chave:'garrinchao-de-bico-grande',nome:'Garrinchão-de-bico-grande',cientifico:'Cantorchilus longirostris',
  semente:619,px:65,pe:[531,529],gordo:.89,testa:.86,tremido:.05,densidade:.94,
  medidas:{asa:61,sec:52,cauda:59,tarso:23,bicoLarg:3.5,bicoAlt:4.1},
  D:[[268,277],[312,257],[357,236],[400,217],[442,199],[482,183],[520,166],[551,146],[576,119],[603,95],[631,81],[660,77],[689,81],[715,93],[735,111],[746,128]],
  V:[[262,322],[305,357],[353,389],[407,412],[460,422],[516,419],[568,401],[613,373],[649,331],[669,286],[679,244],[688,213],[702,193],[719,177],[735,165],[746,155]],
  cor:({x,y,k,t,r})=>{
    if(k>8&&x>559&&y<243-.36*(x-600)){
      const d=y-sobrancelha(x);
      if(t<.55||d< -5)return[0x68432e,0x84583e];
      if(d<6)return[0xb9b2a2,0xe8e5dc];
      if(d<22)return[0x393734,0x564f48];
      if(t<2.02){
        const claro=Math.sin((y+.38*x)*.42)+.5*r>.14;
        return {cor:claro?0xb1aea3:0x555353,ponta:claro?0xd7d6d0:0x73716d,W:.65,L:1.18};
      }
      return 0xd8d2c7;
    }
    if(k>8.4&&t>2.1)return[0xc3bdb1,0xe3ddd3];
    if(t<1.42)return[0x6f422c,0x8c5a3f];
    if(k<2.6)return r>.5?0x633d27:0xd19458;
    const f=Math.min(1,Math.max(0,(k-4.3)/5+(t-2)*.17));
    return[mix(c(0xa15a2c),c(0xdac7a8),f),mix(c(0xc88146),c(0xf2d7ac),f)];
  },
  olho:{p:[689,134],r:.243,iris:[0x231812,0x643e25],pele:0x423329},
  bico:{cima:[746,128],boca:[730,143],baixo:[746,155],ponta:[939,181],altura:1.13,curva:2.05,fenda:2.1,gonis:2.45,fina:1.3,inf:.98,cor:(x,h,sup)=>sup?mix(c(0x252326),c(0x675746),h*.46):mix(c(0xb9ab99),c(0x77604d),x)},
  asa:{punho:[596,284],ponta:[205,309],maior:0x884728,media:0x914e2a,menor:0x99562e,forro:0xc38051},
  cauda:{n:12,base:[298,299],ponta:[-39,119],perfil:m=>1-.13*m*m,larg:1.04,fechada:1.79,telha:.42},
  perna:{incl:36,grosso:.83,dedos:.86,cor:[0x39373a,0x73747b],calcao:0xbf804d,unha:0x684839},
  pintas:{primaria:barras(0x513325,0x75452a,0xb17749,12,.32),secundaria:barras(0x834423,0xa4592f,0x43291c,11,.31),terciaria:barras(0x884522,0xa65a31,0x4c2b1c,10,.29),retriz:barras(0x703e26,0x9b5d38,0x221b1d,10,.56),coberta:barras(0xdbcac0,0xffffff,0x665e59,4,.31)},
  mov:{hz:15.5,amp:56,meio:9,cauda:15,flaps:6,ciclos:7},canto:{incl:8},
  ficha:{comprimento:'cerca de 16 cm',peso:'cerca de 20 g',asa:'61 mm',bico:'26 mm',cauda:'59 mm',tarso:'23 mm'}
});
