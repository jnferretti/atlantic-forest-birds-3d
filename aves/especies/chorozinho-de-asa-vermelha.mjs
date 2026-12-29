// Macho adulto. Perfil original e medidas estimadas.
import {molde,c,s,sm,mix,orla,li} from '../gerador/molde.mjs';
const preto=c(0x15171a),cinza=c(0x767e7d),oliva=c(0x798048),creme=c(0xf4e9ad);
const linha=li([[565,179],[622,140],[683,122],[721,126],[768,138]]);
export default molde({
  chave:'chorozinho-de-asa-vermelha',nome:'Chorozinho-de-asa-vermelha',cientifico:'Herpsilochmus rufimarginatus',
  semente:631,px:77,pe:[521,507],gordo:.89,testa:.91,escapular:.62,peitoral:.59,ruidoPerfil:.13,tremido:.055,
  medidas:{asa:58,sec:47,cauda:52,tarso:17,bicoLarg:4.7,bicoAlt:4.2},
  D:[[233,292],[274,262],[317,234],[364,208],[407,184],[451,168],[491,155],[535,149],[565,134],[592,110],[622,90],[655,84],[690,85],[722,96],[747,113],[768,137]],
  V:[[233,325],[282,352],[326,377],[375,397],[420,408],[479,408],[532,398],[586,380],[629,350],[661,311],[686,267],[702,228],[712,205],[725,191],[750,179],[768,169]],
  cor:({x,y,k,t,r})=>{
    if(k>8&&x>565&&y<242-.37*(x-605)){
      const d=y-linha(x);
      if(d< -11||t<.55)return preto;
      if(d<9)return [0xe9e6d7,0xfffcf3];
      if(d<24&&t<2.02)return mix(preto,c(0x686966),.38);
      if(t<2.42)return [mix(cinza,creme,.53),0xe2dfc9];
    }
    if(t<1.43)return [mix(oliva,cinza,sm(4,8,k)),0x989c82];
    return [mix(c(0xe7c74c),creme,.24*r+.79*sm(7,10,k)),0xf6dc75];
  },
  olho:{p:[710,145],r:.238,iris:[0x5d3421,0x996b45],pele:0x191a1c},
  bico:{cima:[768,137],boca:[747,154],baixo:[768,169],ponta:[862,169],fina:1.27,curva:1.9,gancho:.052,cor:(x,h,sup)=>mix(c(0x16191c),c(0x767e82),sup?.16*h:.75*(1-x))},
  asa:{punho:[602,279],ponta:[185,340],maior:0xffffff,media:0xffffff,menor:0x524f4e,maiorP:0xbcc0bb,base:0x242727,forro:0xd5c492},
  cauda:{base:[266,305],ponta:[10,331],perfil:m=>1-.14*m*m,larg:.67,fechada:1.05},
  perna:{cor:[0x485159,0x848c92],calcao:0xcbba62,unha:0x47464a,incl:36,grosso:.82,dedos:.94},
  pintas:{primaria:orla(0x35241e,0x542d1d,0xb85427,.32),secundaria:orla(0x352821,0x60331d,0xc56533,.36),terciaria:orla(0x222426,0x39312c,0x85552e,.14),retriz:orla(0x1a1e22,0x303537,0xc4c4b6,.017,{ponta:.019}),coberta:(q,x,r)=>mix(s(0x181b20),s(0xf5f2e6),sm(.76,.89,x)*sm(.97,.66,r))},
  mov:{hz:15.7,amp:59,meio:11,cauda:8},canto:{dur:1.85,incl:4,s:[[.15,.25,.7],[.36,.45,.85],[.53,.65,1],[.77,.87,.98],[.97,1.08,.85],[1.21,1.35,.65]]},
  ficha:{comprimento:'cerca de 12 cm',asa:'58 mm',cauda:'52 mm',tarso:'17 mm',bico:'12 mm'}
});
