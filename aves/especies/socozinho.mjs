// Adulto de pescoço cinza. Perfil, medidas e tempos estimados.
import {ardeideo} from './garca-branca-pequena.mjs';
import {c,mix,sm,lisa,orla} from '../gerador/molde.mjs';
const verde=orla(0x394750,0x586764,0x90978e,.041,{ponta:.025,dentro:true,forca:.76});
// Borda curva das coberteiras no atlas sRGB, sem preencher o centro.
const escama=(q,x,r,l,n)=>{
  const borda=Math.hypot(r*.91,Math.max(0,x-.68)*3.02);
  const faixa=sm(.78,.89,borda)*sm(1.03,.98,borda)*sm(.15,.55,x);
  return mix([.27+.08*n,.32+.08*n,.34+.08*n],[.78,.78,.72],faixa);
};
const ave=ardeideo({
  chave:'socozinho',nome:'Socozinho',cientifico:'Butorides striata',semente:181,
  comp:40,peso:210,asa:17.5,tarso:4.8,cauda:6.3,bico:6.1,alturaBico:.63,largBico:.65,cabeca:.73,largura:1.31,
  perfil:[
    [-9,8,-8.6,7,.6],[-7.9,10,-6.8,7,1.6],[-6.2,12,-4.8,7.1,2.4],[-4.4,13.4,-2.6,7.4,2.95],
    [-2.3,14.5,-.3,8,3.2],[0,15.1,2,8.7,3.3],[2,15.3,4.2,9.9,3],[3.6,15.2,5.9,11.4,2.5],
    [4.5,15,7.1,13,2.1],[4.9,14.9,7.8,14.5,1.8],[5,15.5,8,15.6,1.65],[4.8,16,7.9,16.5,1.55],
    [4.4,16.4,7.5,17.2,1.5],[3.9,16.7,7,17.7,1.5],[3.4,17.1,6.5,18,1.45],[3,17.7,6.1,18.2,1.4],
    [2.9,18.6,6,18.5,1.4],[3.1,19.6,6.3,18.8,1.45],[3.8,20.5,6.9,19,1.5],[4.9,21.2,7.7,19.1,1.45],
    [6.3,21.6,8.5,19.1,1.32],[7.7,21.5,9.2,19.1,1.13],[9,21,9.7,19.2,.88],[10,20.5,10,19.3,.59]],
  dir:[-.91,-.415],punho:[3.7,14.3],baseCauda:[-6,9.1],dirCauda:[-.93,-.368],
  asaCor:0xbac5c2,forro:0x82898a,coxa:0x999894,reme:lisa(0x29383e,0x445559),tercia:verde,retriz:lisa(0x304648,0x425956),coberta:escama,
  pena:(k,t,j)=>{
    if(k<7.25&&t<1.83)return {cor:0x39494e,ponta:0x5d6667,L:.69,W:.74,lift:.03};
    if(k>15.8&&t<1.14+.07*j)return {cor:0x172d2c,ponta:0x243c3b,L:k<19?1.9:1,lift:.12};
    if(k>15&&t>1.79&&t<1.95)return {cor:0x393939};
    if(k>6&&t>2.38){
      const ruivo=t>2.69+.05*j&&t<2.93+.04*j;
      return {cor:ruivo?0x935033:0xdad6cb,ponta:ruivo?0xbe7952:0xf2f0e5};}
    if(k>7.1&&t>1.13)return {cor:0x737f86,ponta:0x929da1};
    return {cor:k<7?0xb1afa5:0x858889,ponta:0xadb0aa};
  },
  loro:0xc4b344,olho:.49,iris:[0xeabd26,0xffe369],corBico:(x,h,s)=>s?c(0x20262a):mix(c(0xd9bb66),c(0x303333),sm(.32,.87,x)),
  cal:-1.25,joelho:[.7,10,1.5],penas:.68,dedo:3.9,raio:.235,perna:(u,n)=>mix(c(0x868337),c(0xdfb544),.56+.23*n.y),
  canto:{dur:1.28,incl:12,s:[[.16,.38,1],[.62,.82,.78]]},
  mov:{incl:25,cab:-28,cauda:3,amp:47,meio:10,hz:5.2,flaps:5,ciclos:5,leque:2.4},
  anda:{dur:1.22,larg:5.8,apoio:.68,ergue:2,baixa:1,cabeca:1.5,incl:9,joelho:1,zc:.8,rolo:37,dobra:39},
  bote:[[0],[.65,9,18,5,-.5,.1,.4],[1.3,15,-9,6,-1,.2,.65],[2.4,16,-7,7,-1,.22,.65],
    [2.53,37.5,-5,34,-2,1.5,2.3,14],[2.64,37.5,-5,34,-2,1.45,2.3,1],[2.94,12,0,-8,-.6,.2,0,2],[3.27,2,0,-24,0,.25,0,8],[3.9]]
});

// As penas do flanco ficam sob as fileiras de coberteiras quando a asa fecha.
const pluma=ave.pluma;
ave.pluma=(k,t,p,j)=>{
  const pena=pluma(k,t,p,j);
  if(k<8.2&&t>.38&&t<2.1)pena.sobre=0;
  return pena;
};
export default ave;
