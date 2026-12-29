// Adulto. Cabeça grande, auriculares claras e cauda muito curta. Medidas estimadas.
import {molde,c,mix,sm,orla} from '../gerador/molde.mjs';
const oliva=c(0x7a862f),creme=c(0xf2e9ce),sombra=c(0x484637),ouro=c(0xf1d93a);
export default molde({
  chave:'miudinho',nome:'Miudinho',cientifico:'Myiornis auricularis',semente:487,jeito:'tirano',px:113,pe:[528,529],
  medidas:{asa:40,sec:34,cauda:22,tarso:13,bicoLarg:5.6,bicoAlt:3.2},
  D:[[277,330],[306,292],[339,261],[374,231],[410,203],[440,165],[462,129],[490,97],[527,75],[566,61],[608,55],[650,58],[687,71],[725,91],[753,116],[776,150]],
  V:[[277,359],[321,388],[362,411],[412,431],[465,442],[512,441],[561,427],[605,401],[637,366],[663,327],[684,285],[704,248],[720,224],[737,207],[758,195],[776,187]],
  gordo:.95,testa:.98,ruidoPerfil:.09,tremido:.03,escapular:.6,peitoral:.55,densidade:.87,
  cor:({x,y,k,t,r})=>{
    if(k>7&&y<230&&t>.79&&t<2.45){
      const d=Math.hypot((x-621)/70,(y-174)/67);
      if(x>618&&Math.hypot((x-685)/36,(y-147)/30)<.99)return [0xb77a47,0xe1b879];
      if(x<668&&x>578&&y>137&&y<195+.15*(x-620))return [0x43453e,0x626257];
      if(x>652&&x<701&&y>174&&y<233)return sombra;
      if(x<627&&d>.82&&d<1.07)return [sombra,0x625f49];
      if(d<.91||x>688&&y>159)return [creme,0xdedbc5];
      if(y>109&&x<633)return [0x737459,0x9b9979];
    }
    if(t<1.48){
      if(k>6.5&&k<8.7)return [0x74754c,0xa6a765];
      return [mix(oliva,c(0x646729),sm(7.3,11,k)),0x99a33e];
    }
    if(k>6.6){
      const peito=sm(9.85,12.4,k);
      const faixa=Math.cos(36*t+.44*k)>.79+.12*r;
      const fundo=mix(c(0xffeb38),creme,peito);
      return [faixa?mix(fundo,c(0x675f39),.63):fundo,mix(fundo,c(0xfff7d0),.22)];
    }
    return [mix(ouro,oliva,sm(2.55,1.55,t)*r*.36),0xffeb50];
  },
  olho:{p:[685,147],r:.234,pele:0x9a5a2c,palpebra:0x51301a,iris:[0x9c4114,0xf49127],pupila:.49},
  bico:{cima:[776,150],boca:[742,171],baixo:[776,187],ponta:[878,176],w:.64,altura:.87,fina:1.54,curva:2.19,gancho:.048,cor:(x,h,sup)=>mix(c(0x1b191a),c(0x625248),sup?.19*h:.47*(1-x))},
  asa:{punho:[618,306],ponta:[173,403],maior:0xc3c943,media:0xc3c641,menor:0x838c2b,forro:0xe0d768,maiorP:0x464929},
  cauda:{base:[309,338],ponta:[119,425],perfil:m=>1-.09*m*m,larg:.53,fechada:1.7,telha:.48},
  perna:{cor:[0x995c4c,0xdb9783],calcao:0xc2ae49,incl:34,grosso:.72,dedos:.87},
  pintas:{primaria:orla(0x33362a,0x454635,0x9aa333,.19),secundaria:orla(0x333429,0x484932,0xb3be3c,.25),terciaria:orla(0x35362a,0x474933,0xc6ca49,.26),retriz:orla(0x2b2c28,0x454838,0x747843,.14),coberta:(q,x,r,l,n)=>mix([.35,.34,.31],[1,1,1],Math.max(sm(.81,.94,x+.04*n),sm(.66,.98,r)*.47))},
  mov:{hz:19.2,amp:66,meio:15,cauda:11},canto:{dur:1.5,incl:5,s:[[.21,.3,.68],[.39,.51,.79],[.6,.72,.9],[.81,.94,1],[1.02,1.17,.85]]},
  ficha:{comprimento:'cerca de 8 cm',asa:'40 mm',cauda:'22 mm',bico:'9 mm',tarso:'13 mm'}
});
