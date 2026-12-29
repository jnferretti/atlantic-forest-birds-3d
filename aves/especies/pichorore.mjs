// Adulto. Perfil original, medidas e movimentos estimados.
import {molde,c,mix,li,orla,rampa} from '../gerador/molde.mjs';
const faixa=li([[554,153],[595,129],[628,119],[668,117],[701,128]]);
const ave=molde({
  chave:'pichorore',nome:'Pichororé',cientifico:'Synallaxis ruficapilla',
  semente:631,px:64,pe:[490,518],gordo:.84,testa:.88,escapular:.67,peitoral:.58,tremido:.05,
  medidas:{asa:56,sec:48,cauda:82,tarso:21,bicoLarg:3.5,bicoAlt:4},
  D:[[229,264],[274,248],[321,228],[365,210],[408,195],[447,184],[481,171],[513,156],[540,136],[565,110],[593,91],[624,84],[652,86],[677,95],[695,111],[709,130]],
  V:[[226,303],[266,332],[310,359],[360,384],[411,399],[465,402],[518,393],[566,373],[604,340],[629,297],[642,254],[651,220],[662,197],[677,178],[696,164],[709,157]],
  cor:({x,y,k,t,r})=>{
    if(k>7.5&&x>529+r*22&&y<238+22*r){
      const d=y-faixa(x);
      if(d< -9||t<.57)return [0x943819,0xc45b29];
      if(x<680&&d<5)return[0xa68157,0xc79b6c];
      if(d<19)return[0x564b42,0x6a5d4f];
      if(t>2.72&&k>10.25&&k<11.7)return r>.49?[0x252423,0x44423d]:0xd6d2c5;
      return t>2.24?0xe1ded1:[mix(c(0x796f66),c(0x95897b),r),0xb0a399];
    }
    if(t<1.48)return[0x614a3b,0x765a46];
    const f=Math.min(1,Math.max(0,(k-2)/6+(t-2.4)*.28));
    return[mix(c(0x956743),c(0x96958e),f),mix(c(0xb7895a),c(0xc7c4ba),f)];
  },
  olho:{p:[650,139],r:.238,iris:[0x452214,0x8c4726],pele:0x55483d},
  bico:{cima:[709,130],boca:[693,145],baixo:[709,157],ponta:[792,162],curva:1.5,gonis:1.3,fina:1.22,cor:(x,h,sup)=>mix(c(0x272526),c(0xaba99d),sup?.17*h:.85*(1-x))},
  asa:{punho:[554,267],ponta:[202,296],maior:0xa34922,media:0xb65123,menor:0xb25729,forro:0xa56841},
  cauda:{n:8,base:[255,285],ponta:[-224,51],perfil:m=>1-.44*m**1.52,larg:.88,fechada:2.95,telha:.38},
  perna:{incl:39,dedos:.93,grosso:.86,cor:[0x626568,0xa3a39e],calcao:0x96744f,unha:0x494746},
  pintas:{primaria:orla(0x382f28,0x544130,0x874523,.18),secundaria:orla(0x57351f,0x783619,0xae4b20,.34),terciaria:orla(0x73371e,0x8f431e,0xb85b2a,.39),retriz:orla(0x431d19,0x62251b,0x913f25,.22),coberta:rampa(.64,.18)},
  mov:{hz:16.5,amp:61,meio:13,cauda:10,leque:1.6},canto:{incl:5},
  ficha:{comprimento:'cerca de 15 cm',peso:'cerca de 16 g',asa:'56 mm',bico:'13 mm',cauda:'82 mm',tarso:'21 mm'}
});
// Evidencia as retrizes graduadas e separa as fileiras em vista lateral.
ave.cauda.degrau=.018;
ave.cauda.pilha=2.4;
ave.cauda.tonalidade=m=>[1-.08*m,1-.09*m,1-.06*m];
export default ave;
