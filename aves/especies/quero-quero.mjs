// Vanellus chilensis, adulto. Medidas: AVONET (asa 226 · bico 35,1 × 6,4 × 7,1 · tarso 74,6 · cauda 101,3 mm).
import {hex} from '../gerador/ave.mjs';import {sm,mix,H} from '../gerador/atlas.mjs';
const c=hex,s=h=>[16,8,0].map(b=>((h>>b)&255)/255);// c = linear (vértice), s = sRGB (atlas)
const CINZA=c(0xa89886),CINZAP=c(0xb9aa98),DORSO=c(0x7d7062),DORSOP=c(0x968877),PRETO=c(0x0e1014),PRETOP=c(0x141a24),BRANCO=c(0xf1efe6),BRONZE=c(0xb57231),VERDE=c(0x21846b),VERMELHO=c(0xa8303c);
const px=(x,y)=>[(x-1130)/53,(1367-y)/53];// pontos traçados na foto de perfil: 53 px por cm, pés em x=1130
const li=T=>v=>{if(v<=T[0][0])return T[0][1];for(let i=1;i<T.length;i++)if(v<=T[i][0]){const[a,b]=T[i-1],[d,e]=T[i];return b+(e-b)*(v-a)/(d-a);}return T.at(-1)[1];};
const yColar=li([[3.6,19.2],[4.8,18.6],[5.85,17.7],[6.4,16.6],[7.5,16.7],[8.8,18.2]]),zTras=li([[12.4,2.7],[14.5,2.2],[16,2.5],[17.4,3.0],[19.2,3.7]]);
let nc=0;
function pluma(k,t,p,j){
  const z=p.z-.35+j*.16,y=p.y+j*.16,x=Math.abs(p.x),r=H(k*31,t*17);let cor=CINZA,ponta=CINZAP,L=1.7,W=1.05,cel=r>.5?'corpo1':'corpo3',lift=.045,sobre=0;
  const peito=z>zTras(y)&&y<yColar(z)+.45,cabeca=!peito&&(k>9.6||y>19.6&&z>4.2);
  if(cabeca){
    const branco=Math.max(sm(8.0,9.3,p.z)*sm(23.0,22.2,y)*sm(19.6,20.6,y),sm(8.7,9.6,p.z)*sm(23.3,24,y));cor=mix(CINZA,BRANCO,branco*.85);ponta=mix(CINZAP,BRANCO,branco*.85);
    if(p.z>10.42+.4*sm(23.9,24.6,y)+.25*sm(20.6,20.2,y)+j*.12||(t>2.78&&x<.34+j*.1))cor=ponta=PRETO;}
  else if(t>2.6&&x<.34+.9*sm(18.6,17.4,y)&&y>16.4&&z>5)cor=ponta=PRETO;
  else if(peito){cor=PRETO;ponta=PRETOP;L=1.7;W=1;cel=r>.5?'corpo2':'flanco1';if(t<2.1&&t>.3&&z<7)L=2.3,sobre=1.35*sm(2.1,2.9,z)*sm(7,6,z)*sm(2.1,1.8,t)*sm(.35,.6,t);}
  else if(z>3.4||y>17.3&&z>2){L=1.6;W=.9;}
  else if((t>1.25+.35*sm(1,-2.5,z)||y<13.4&&z>-3)&&y<14.5+(z+1.3)*.55){cor=ponta=BRANCO;cel=['solta1','flanco1','flanco2','corpo2'][Math.floor(H(k*9,t*7)*4)];L=2.2;W=1.05;
    if(z>-1.5&&t<2)sobre=.95*sm(-1.5,-.3,z)*sm(2,1.7,t);}
  else{cor=DORSO;ponta=DORSOP;L=2.3;W=1.3;if(k<1.2){cor=ponta=BRANCO;L=1.6;}
    // escapulares longas, cinza, por cima da asa dobrada
    if(t>.32&&t<1.35&&z<3.6&&z>-7.2){cel=r>.5?'corpo1':'corpo2';L=2.65;W=1.52;sobre=.73*sm(.32,.55,t)*sm(-7.2,-5.6,z)*sm(3.6,2.6,z);}}
  const h=sm(7.4,10.6,k);L=L*(1-h)+.85*h;W=W*(1-h)+.36*h;if(k>13){const f=sm(13,15,k);L*=1-.5*f;W*=1-.4*f;}if(k>9)cel=H(k*13,t*29)>.5?'cabeca1':'cabeca2';if(k>8)lift=.06;
  return{cor,ponta,L,W,cel,lift,giro:0,sobre};
}
const D=[[440,735],[560,672],[700,590],[820,490],[930,405],[1030,342],[1130,292],[1230,262],[1335,236],[1378,180],[1420,112],[1500,66],[1590,58],[1650,74],[1690,112],[1704,165]],Ve=[[432,768],[560,752],[700,752],[850,762],[980,772],[1100,757],[1220,702],[1330,662],[1430,602],[1520,500],[1590,410],[1612,340],[1635,290],[1668,268],[1692,246],[1704,212]],La=[.5,1.45,2.3,3.0,3.5,3.75,3.7,3.4,2.85,2.25,1.8,1.55,1.5,1.36,1.0,.6];
export default {
  chave:'quero-quero',nome:'Quero-quero',cientifico:'Vanellus chilensis',semente:37,chao:true,
  corpo:D.map((d,i)=>[...px(...d),...px(...Ve[i]),La[i]]),idx:{corpo:3.6,peito:5.8,p1:8,p2:9.3,cab:10.9},densidade:1.2,dens1:.9,passo:.34,rabada:30,pluma,cheio:.95,
  asa:{comp:22.6,dir:[-.979,-.203],punho:[3.0,16.1],xPonta:1.3,camada:.012,ombro:[.02,.13],largP:2.3,largS:3.3,largT:4.3,
    primarias:[[0,.80,.045],[0,.82,.041],[0,.845,.037],[0,.875,.033],[0,.905,.028],[0,.94,.023],[0,.97,.018],[0,.99,.012],[0,1,.006],[0,.985,.0]],
    secundarias:[[0,.69,.048],[0,.68,.062],[0,.67,.076],[0,.665,.09],[0,.66,.103],[0,.655,.114]],terciarias:[[0,.90,.036],[0,.84,.070],[0,.72,.108]],
    leque:[-2,24,80],corMaior:r=>r.grupo==='T'?c(0x857868):BRANCO,corMaiorP:c(0x1a1a1e),corMedia:c(0x8b7c6a),corBase:c(0x857868),corMenor:()=>{const h=H(++nc*7.3,3),g=H(nc*2.9,8);return mix(mix(BRONZE,VERDE,h*.8),c(0x5b5560),g*.19);},corForro:c(0xe9e6dd),esporao:[1.05,.19,c(0xe43649)]},corBraco:[.6,.6,.6],
  cauda:{n:12,dir:[-.972,-.234],base:[-6.4,12.75],comp:10.13,larg:2.0,fechada:.8,perfil:m=>1-.004*m*m,telha:.10,pilha:1},
  bico:{charneira:[9.4,22.0],quina:.72,alto:.8,res:44,
    sup:[[9.6,22.95,22.0,.56],[10.4,22.85,21.85,.47],[11,22.5,21.63,.36],[11.6,22.08,21.4,.30],[12.2,21.68,21.14,.255],[12.8,21.27,20.86,.19],[13.2,20.90,20.62,.115],[13.4,20.60,20.48,.03]],
    inf:[[9.6,21.35,22.02,.54],[10.4,21.25,21.87,.45],[11,21.08,21.65,.34],[11.6,20.94,21.42,.28],[12.2,20.80,21.16,.22],[12.8,20.64,20.88,.15],[13.1,20.55,20.68,.08],[13.25,20.52,20.57,.015]],
    cor:(x,h,sup)=>mix(mix(c(0xb8587a),c(0xc98aa6),h*.5),c(0x18161a),sm(.52,.72,x+(sup?0:.04))),boca:x=>mix(c(0xc05a66),c(0x3a2426),sm(.35,.95,x)),lingua:c(0xb86a70),narina:{s:.40,v:.62,r:.2}},
  olho:{u:11.7,t:1.31,r:.62,fundo:.5,frente:-.06,livre:1.3,pupila:.5,iris:.98,cPup:[.003,.003,.003],cIris1:c(0x8c1020),cIris2:c(0xb81c2c),cAnel:c(0x3a0c12),cEscl:c(0x3a0c12),anelR:1.28,anelFundo:.6,abre:.9,achata:.95,cBorda:c(0x7a1424),cAnelPele:c(0xc22a40),cPalpebra:c(0x9a8c80)},
  poleiro:1000,recolhe:[56,14,65],
  perna:{x:1.55,calX:.12,cal:[-1.3,7.25],joelho:[.5,14.2,2.0],penas:.60,coxaR:1.45,tarsoR:.235,coxaL:1.9,corCoxa:c(0xe9e6db),cor:(u,o)=>mix(VERMELHO,c(0x4a3138),sm(.05,.8,u)).map(v=>v*(.85+.2*o.y)),corUnha:c(0x1c1a1b),dedo:{r:.17},
    dedos:[{c:.42,r:.10,ang:.1,dx:-.05,dz:-.12,tras:true,unha:.22},{c:2.1,r:.155,ang:-.52,dx:-.12,dz:.06,unha:.5},{c:2.7,r:.165,ang:0,dx:0,dz:.1,unha:.6},{c:2.2,r:.15,ang:.5,dx:.12,dz:.06,unha:.5}]},
  // topete: penas finas e pretas que saem da nuca
  crista:true,tufo:true,cerdas:[[6.65,24.09,.10,-1,.54,.03,6.55,.145],[6.6,24.02,.16,-1,.45,.055,5.99,.13],[6.5,23.94,.07,-1,.40,.026,5.52,.124],[6.5,23.86,.22,-1,.29,.075,4.85,.096],[6.46,23.81,.14,-1,.24,.045,4.35,.085]],
  pintas:{
    primaria:(q,x,rel,l,n)=>mix(mix(s(0x0f0f12),s(0x1b1a1e),n),s(0xe8e4da),sm(.16,.08,x)),
    secundaria:(q,x,rel,l,n)=>mix(mix(s(0x101014),s(0x1d1c20),n),s(0xf0eee6),sm(.62,.56,x)),
    terciaria:(q,x,rel,l,n)=>mix(mix(s(0x7c7062),s(0x8e8172),n),s(0xb0a392),sm(.86,.97,Math.max(rel,x))*.7),
    retriz:(q,x,rel,l,n)=>{const e=x+.012*(n-.5);return mix(mix(s(0xf2f0e8),mix(s(0x0f1013),s(0x1a1b20),n),sm(.46,.50,e)),s(0xf0ede4),sm(.925,.945,e));},
    coberta:(q,x,rel,l,n)=>{const v=.80+.16*n+.10*sm(.7,.95,Math.max(rel,x));return[v,v,v];}},
  canto:{dur:3.0,incl:5,s:[[.05,.24,1],[.48,.67,.8],[.91,1.09,.8],[1.35,1.55,1],[1.88,2.07,1],[2.35,2.53,.9]]},
  mov:{incl:16,cab:-15,cauda:1,amp:44,meio:8,hz:4,flaps:4,ciclos:4,leque:2},
  anda:{dur:.52,larg:9,apoio:.58,ergue:2.6,baixa:.75,cabeca:1.6,incl:3,joelho:.8},
  // bicada no chão: abaixa, duas pinçadas e volta a vigiar
  come:{dur:1.5,q:[[0,{inclina:0,cab:[0,0,0],sobe:0,estica:0,avanca:0,bico:0,cauda:0}],[.28,{inclina:37,cab:[4,38,0],sobe:-2.4,estica:.6,avanca:.8,bico:4,cauda:-5}],[.40,{inclina:42,cab:[4,45,0],sobe:-3,estica:1,avanca:1,bico:9,cauda:-6}],[.50,{inclina:38,cab:[2,39,0],sobe:-2.6,estica:.7,avanca:.8,bico:0,cauda:-5}],[.66,{inclina:36,cab:[-5,38,0],sobe:-2.5,estica:.7,avanca:.8,bico:3,cauda:-5}],[.76,{inclina:42,cab:[-6,45,0],sobe:-3,estica:1,avanca:1,bico:9,cauda:-6}],[.90,{inclina:36,cab:[-4,34,0],sobe:-2.4,estica:.5,avanca:.6,bico:0,cauda:-4}],[1.28,{inclina:-2,cab:[0,-3,0],sobe:0,estica:.2,avanca:0,bico:2,cauda:0}],[1.5,{inclina:0,cab:[0,0,0],sobe:0,estica:0,avanca:0,bico:0,cauda:0}]]},
  ficha:{comprimento:'32 a 37 cm',peso:'cerca de 330 g',asa:'22,6 cm',bico:'3,5 cm',cauda:'10,1 cm',tarso:'7,5 cm'}
};
