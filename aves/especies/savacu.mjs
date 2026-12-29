// Adulto robusto, com pescoço recolhido. Perfil, medidas e tempos estimados.
import {ardeideo} from './garca-branca-pequena.mjs';
import {c,mix,lisa} from '../gerador/molde.mjs';
const cinza=lisa(0x929ca9,0xb4bdc6);
export default ardeideo({
  chave:'savacu',nome:'Savacu',cientifico:'Nycticorax nycticorax',semente:191,
  comp:61,peso:800,asa:29,tarso:7.6,cauda:11,bico:7.7,alturaBico:1.1,largBico:1.13,cabeca:1.14,largura:1.43,
  perfil:[
    [-14,13,-13,11,1],[-12.5,16.5,-10,10.7,2.7],[-10,19.8,-7.3,10.6,4.3],[-7,22.4,-4,10.9,5.3],
    [-3.6,24.3,-.5,11.6,5.9],[0,25.3,3,12.7,6.1],[3,25.5,6.2,14.2,5.8],[5,25.3,9,16.2,5.1],
    [6,25,11,18.5,4.4],[6.4,24.8,12.3,21,3.9],[6.5,25,12.9,23.1,3.5],[6.2,25.5,13,24.7,3.3],
    [5.6,25.9,12.5,26,3.1],[4.8,26.3,11.6,27,2.9],[4,26.9,10.5,27.7,2.8],[3.5,27.8,9.7,28.2,2.7],
    [3.4,29.1,9.3,28.6,2.65],[3.9,30.7,9.5,29,2.65],[5,32.1,10.4,29.2,2.6],[6.7,33.1,11.6,29.3,2.5],
    [9,33.6,12.8,29.3,2.2],[11.4,33.4,13.9,29.4,1.9],[13.5,32.8,14.7,29.6,1.5],[15,32,15,29.9,1]],
  dir:[-.91,-.415],punho:[6.3,23.7],baseCauda:[-9.5,14.8],dirCauda:[-.93,-.368],
  asaCor:0x99a5b4,forro:0xd1d4d6,coxa:0xe1e0d9,reme:lisa(0x758294,0x959fab),tercia:lisa(0x111e26,0x1a2b39),retriz:cinza,coberta:cinza,
  pena:(k,t,j)=>{
    if(k>16.7&&k<17.9&&t<.24)return {cor:0xf6f5ee,L:5.6,W:.29,lift:.47,cel:'solta1'};
    if(k>16.15&&k<21.35&&t<1.08+.06*j)return {cor:0x101c23,ponta:0x19292e};
    if(k<9.5&&t<.68-.12*Math.max(0,k-6))return {cor:0x101b21,ponta:0x17232c,L:1.18,W:1.14,lift:.24};
    if(k<7.8&&t<1.72)return {cor:0x9eaab6,ponta:0xb3bec6};
    return {cor:t<1.25&&k<16?0xbfc5c7:0xe5e4dc,ponta:0xf0efe8};
  },
  loro:0x9aab86,olho:.81,iris:[0xa42517,0xef5029],corBico:(x,h,s)=>mix(c(0x131a20),c(0x51565a),s?.18*h:.6*(1-x)),
  cal:-1.9,joelho:[1,16.5,2.7],penas:.69,dedo:6,raio:.4,perna:(u,n)=>mix(c(0x9b8d47),c(0xe6c666),.55+.3*n.y),
  canto:{dur:1.7,incl:11,s:[[.28,.71,1]]},
  mov:{incl:24,cab:-27,cauda:4,amp:43,meio:8,hz:3.25,flaps:4,ciclos:4,leque:2.2},
  anda:{dur:1.65,larg:8.6,apoio:.7,ergue:2.8,baixa:1.6,cabeca:2,incl:7,joelho:1.5,zc:1.1,rolo:37,dobra:40},
  bote:[[0],[1.6,11,-12,4,-.8,.1,.5],[3,17,-4,6,-1.4,.2,1],[4.9,18,-3,6,-1.5,.2,1],
    [5.11,42,-3,34,-3.3,1.5,3.1,15],[5.27,42,-3,34,-3.3,1.45,3.1,1],[5.85,13,0,-8,-.7,.3,0,2],[6.35,3,0,-23,0,.25,0,7],[7.4]]
});
