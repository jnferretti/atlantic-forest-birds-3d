// Macho adulto. Perfil original e medidas estimadas.
import {molde,c,s,sm,mix,barras} from '../gerador/molde.mjs';
const negro=c(0x17181c),alvo=c(0xf4f0df),ocre=c(0xc88643);
const pinta=(q,x,r,l,n)=>mix(s(0x19181d),s(0xfff9e9),sm(.71,.86,x+.05*n)*sm(.8,.49,r));
export default molde({
  chave:'chocao-carijo',nome:'Chocão-carijó',cientifico:'Hypoedaleus guttatus',
  semente:633,px:51,pe:[511,568],gordo:.96,testa:.96,escapular:.67,peitoral:.59,pena:1.04,
  medidas:{asa:93,sec:78,cauda:92,tarso:27,bicoLarg:9,bicoAlt:11},
  D:[[199,316],[256,276],[298,249],[351,221],[408,201],[450,178],[488,161],[525,143],[550,123],[578,94],[612,75],[646,65],[680,65],[721,77],[754,95],[780,119]],
  V:[[218,370],[272,406],[315,430],[377,449],[444,461],[504,455],[560,439],[610,412],[660,372],[694,326],[716,281],[728,246],[738,218],[753,202],[775,189],[786,178]],
  cor:({k,t,r,r2})=>{
    if(k>8.8&&t>1.07&&t<2.04&&k<14.65){
      const claro=Math.sin(28*t+.67*k+2.7*r)>.34;
      return claro?[0x777b7c,0xc1c2bf]:[0x45484c,0x696b6d];
    }
    if(t<1.41+.46*sm(6,10,k)){
      // As pintas agrupam-se na ponta das penas da coroa e do manto.
      if(r2>.68&&k<13.3)return {cor:negro,ponta:alvo,L:.89,W:.86};
      return [negro,0x28292a];
    }
    const creme=mix(c(0xd5d4ca),alvo,sm(1.67,2.56,t));
    return [mix(ocre,creme,sm(3.7,7,k+.45*r)),mix(c(0xe09555),alvo,sm(3.6,7,k))];
  },
  olho:{p:[711,132],r:.399,iris:[0x411c11,0x733c25],pele:0x231e20,palpebra:0x2f3033},
  bico:{cima:[780,119],boca:[750,149],baixo:[786,178],ponta:[898,183],curva:3.12,fina:2.05,gancho:.205,inf:.86,retorno:.046,altura:1.13,gonis:1.65,w:.64,cor:(x,h,sup)=>mix(c(0x1b1b20),c(0x80868a),sup?.27*h:.74*(1-x))},
  asa:{punho:[651,313],ponta:[199,377],maior:0xffffff,media:0xffffff,menor:0xfbf8ed,forro:0x998c7e,braco:negro},
  cauda:{base:[224,335],ponta:[-43,382],perfil:m=>1-.056*m*m,larg:1.62,fechada:1.85,telha:.38},
  perna:{cor:[0x51535a,0x898b8c],calcao:0xbf7544,unha:0x2d2c31,incl:33,grosso:.99,dedos:.98},
  pintas:{primaria:barras(0x16171a,0x2e2c2d,0xcac4b6,7,.13),secundaria:barras(0x151519,0x272728,0xf6f1df,6,.22),terciaria:barras(0x121418,0x242428,0xf5f2e8,5,.22),retriz:(q,u,r,l,n)=>{
    const fase=2*Math.PI*(u*9.2+.28*r*r+.16*Math.sin(13*u)+.18*q);
    const borda=sm(.52,.93,r)*sm(.29,.85,Math.sin(fase)+.44*n);
    const pena=mix(s(0x202128),s(0x55535a),.22+.18*Math.cos(fase)+.21*n);
    return mix(pena,s(0xe2dfcf),Math.max(borda,sm(.957,.995,u)*.8));
  },coberta:pinta},
  mov:{hz:10.2,amp:55,meio:10,cauda:4},canto:{dur:2.32,incl:5,s:[[.19,.42,.66],[.5,.69,.88],[.77,.96,1],[1.05,1.26,.96],[1.38,1.59,.83],[1.73,1.95,.72]]},
  ficha:{comprimento:'cerca de 20 cm',asa:'93 mm',cauda:'92 mm',tarso:'27 mm',bico:'22 mm'}
});
