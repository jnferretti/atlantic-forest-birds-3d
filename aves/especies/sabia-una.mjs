// Macho adulto pousado. Perfil, dimensões e tempos estimados.
import {molde,c,mix,sm,orla,rampa} from '../gerador/molde.mjs';
const carvao=c(0x131519),noite=c(0x22252c),cinza=c(0x68696a),ventre=c(0x898989);
export default molde({
  chave:'sabia-una',nome:'Sabiá-una',cientifico:'Turdus flavipes',semente:603,px:40,pe:[604,543],
  medidas:{asa:111,sec:86,cauda:87,tarso:29,bicoLarg:5.2,bicoAlt:6.3},
  D:[[372,357],[408,326],[454,293],[496,261],[538,228],[585,202],[629,188],[675,174],[714,152],[740,132],[773,118],[808,113],[840,117],[864,124],[883,136],[901,150]],
  V:[[382,409],[422,414],[471,420],[518,429],[578,441],[641,437],[695,416],[743,381],[780,338],[807,285],[832,244],[848,218],[862,198],[878,187],[891,180],[901,174]],
  escapular:.83,peitoral:.67,gordo:.88,testa:.91,ruidoPerfil:.15,
  cor:({k,t,r})=>{
    const capuz=sm(7.16,9.14,k+.16*r+.78*sm(1.65,2.75,t));
    const fundo=mix(cinza,ventre,sm(1.42,2.82,t)*(.6+.37*r));
    return [mix(fundo,carvao,capuz),mix(mix(fundo,ventre,.22),noite,capuz)];
  },
  olho:{p:[844,154],r:.36,fundo:.32,livre:1.42,anelFundo:.32,pele:0xffc425,borda:0xedac26,anel:1.37,iris:[0x27170e,0x624229],palpebra:0x89541b},
  bico:{cima:[901,150],boca:[882,163],baixo:[901,174],ponta:[981,172],w:.53,curva:1.92,gonis:1.61,gancho:.029,
    cor:(x,h,sup)=>mix(c(sup?0xd89016:0xecab20),c(0xffd246),.3*h+.45*x),dentro:0xe59c2c},
  asa:{punho:[744,321],ponta:[315,407],maior:0x181a20,media:0x1c1e24,menor:0x26272c,forro:0x47464a},
  cauda:{base:[407,366],ponta:[82,524],perfil:m=>1-.045*m*m,larg:1.44,fechada:1.23,telha:.42},
  perna:{cor:[0xc4831c,0xf4bb39],calcao:0x747780,unha:0x876737,incl:37},
  pintas:{primaria:orla(0x141418,0x201f22,0x39383a,.11),secundaria:orla(0x101216,0x212329,0x393b43,.18),terciaria:orla(0x18181c,0x25252b,0x404049,.23),retriz:orla(0x131418,0x222328,0x313338,.12),coberta:rampa(.73,.1)},
  mov:{hz:9.8,amp:56,meio:10,flaps:4,ciclos:6},canto:{incl:6,dur:2.55,s:[[.22,.59,.89],[.72,.94,.7],[1.35,1.63,1],[1.8,2.15,.83]]},
  ficha:{comprimento:'cerca de 22 cm',asa:'111 mm',bico:'20 mm',cauda:'87 mm',tarso:'29 mm'}
});
