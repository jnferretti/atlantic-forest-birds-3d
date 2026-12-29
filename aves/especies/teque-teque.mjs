// Adulto. Perfil original, medidas e ritmo de canto estimados.
import {molde,c,sm,mix,orla} from '../gerador/molde.mjs';
const oliva=c(0x676b38),cinza=c(0x4a5258),sombra=c(0x222932),amarelo=c(0xffd824);
export default molde({
  chave:'teque-teque',nome:'Teque-teque',cientifico:'Todirostrum poliocephalum',semente:419,jeito:'tirano',px:96,pe:[518,504],gordo:.91,testa:.97,peitoral:.55,escapular:.61,tremido:.065,
  medidas:{asa:44,sec:36,cauda:32,tarso:14,bicoLarg:5,bicoAlt:3.1},
  D:[[266,277],[300,249],[347,221],[386,201],[431,181],[465,162],[493,141],[519,113],[547,91],[574,76],[604,68],[638,68],[673,74],[704,87],[730,107],[753,126]],
  V:[[263,316],[304,350],[342,381],[388,399],[437,413],[493,415],[544,408],[598,385],[635,350],[660,307],[681,260],[690,221],[705,191],[724,175],[742,164],[753,159]],
  cor:({x,y,k,t,r})=>{
    if(k>9.25||x>560&&y<145){
      if(x>704&&y>115+.11*(x-704)&&y<155-.1*(x-704))return[amarelo,0xffe757];
      if(t<2.24&&y<228-.35*(x-600)){
        if(y>117&&y<160&&x>618)return[sombra,0x2b3037];
        return[mix(sombra,cinza,.48+r*.38),cinza];
      }
    }
    if(t<1.54&&k<9.3)return[oliva,0x808348];
    return[mix(c(0xe5b51d),amarelo,r),mix(amarelo,c(0xffec85),sm(5,1,k))];
  },
  olho:{p:[672,134],r:.23,pupila:.46,iris:[0xc7934b,0xffcf50],pele:0x202028,palpebra:0x373940},
  bico:{cima:[754,126],boca:[725,144],baixo:[752,159],ponta:[862,154],w:.69,altura:.78,fina:2.2,gonis:1.8,curva:2.1,gancho:.036,cor:(x,h,sup)=>mix(c(0x11151a),c(0x45464a),sup?.35*h:.72*(1-x))},
  asa:{punho:[600,264],ponta:[167,335],maior:0xcfcb76,media:0xdcd578,menor:0x72753b,forro:0xadb074,maiorP:0x514f37},
  cauda:{base:[284,291],ponta:[98,337],perfil:m=>1-.07*m*m,larg:.44},
  perna:{cor:[0x393c41,0x696d6c],calcao:0xbfb543,grosso:.85,incl:36},
  pintas:{primaria:orla(0x222528,0x373934,0x939453,.12),secundaria:orla(0x27292a,0x373a34,0xb3b45c,.22),terciaria:orla(0x252724,0x3f4030,0xd3cd78,.24,{ponta:.06}),retriz:orla(0x1d2228,0x313432,0x928b57,.1,{ponta:.045}),coberta:(q,x,rel,l,n)=>mix([.22,.23,.21],[1,1,1],Math.max(sm(.73,.85,x),l<0?sm(.78,.95,rel)*.6:0)*(.88+.12*n))},
  mov:{hz:18,amp:64,meio:13,cauda:8},canto:{dur:1.55,incl:4,s:[[.25,.34,.91],[.4,.5,1],[.83,.93,.89],[.99,1.1,1]]},
  ficha:{comprimento:'cerca de 9 cm',peso:'cerca de 6 g',asa:'44 mm',bico:'14 mm',cauda:'32 mm',tarso:'14 mm'}
});
