// Ardea alba, adulto fora da reprodução. Medidas: AVONET (asa 378,8 · bico 126,3 × 12 × 18,1 · tarso 141,6 · cauda 140,5 mm).
import {hex} from '../gerador/ave.mjs';import {sm,mix,H} from '../gerador/atlas.mjs';
const c=hex,BRANCO=c(0xf0f0ea),BRANCOP=c(0xfbfaf5),SOMBRA=c(0xdcdcd6),AMARELO=c(0xe9bf2e);
// pontos traçados na foto de perfil: 16,5 px por cm, pés em x=625; o corpo foi alongado pela segunda foto, a cabeça só subiu
const px=(x,y)=>[(x-625)/16.5,(985-(y<245?y-90:y<745?745-(745-y)*1.18:y))/16.5];
const D=[[505,772],[478,660],[480,565],[495,470],[520,390],[553,318],[595,262],[645,246],[690,254],[720,279],[737,248],[738,228],[726,211],[700,201],[672,185],[650,158],[639,125],[640,90],[650,55],[675,25],[715,11],[755,13],[790,27],[812,42]],
Ve=[[540,772],[592,672],[630,600],[660,545],[685,490],[712,435],[738,378],[762,345],[782,312],[796,275],[803,238],[802,200],[790,162],[765,137],[737,123],[716,124],[709,112],[714,97],[730,88],[755,84],[780,84],[798,83],[808,80],[815,75]],
La=[.7,2.2,3.5,4.5,5.1,5.2,4.6,3.5,2.5,1.85,1.6,1.45,1.38,1.32,1.28,1.26,1.28,1.36,1.46,1.52,1.46,1.3,1.08,.78];
function pluma(k,t,p,j){
  const r=H(k*31,t*17);let cor=mix(BRANCO,SOMBRA,r*.2),ponta=BRANCOP,L=5.6,W=2.7,cel=r>.6?'corpo1':r>.3?'corpo3':'corpo2',lift=.035,sobre=0;
  // pele amarela entre o olho e o bico, sem pena
  if(k>20.7&&t>1.02+.25*sm(22.6,21,k)&&t<1.95-.3*sm(22.6,21,k))return{cor:mix(AMARELO,c(0xb9b34a),sm(22.4,20.8,k)*.6),L:0,W:.5};
  if(k<8&&t>.4&&t<1.5){L=8.5;W=2.9;sobre=1.0*sm(.4,.65,t)*sm(1.5,1.2,t)*sm(.8,2,k)*sm(8,6.8,k);cel=r>.5?'corpo2':'flanco1';}
  else if(k<8&&t>=1.5){cel=['solta1','flanco1','flanco2'][Math.floor(H(k*9,t*7)*3)];L=6;W=2.4;if(k>5&&t<2.1)sobre=.9*sm(5,5.8,k)*sm(8,7.2,k)*sm(2.1,1.8,t);}
  const h=sm(7.2,9.6,k);L=L*(1-h)+2.5*h;W=W*(1-h)+.95*h;const f=sm(16.5,19.5,k);L=L*(1-f)+1.35*f;W=W*(1-f)+.5*f;const g=sm(21,23,k);L*=1-.55*g;W*=1-.45*g;
  if(k>8.6){cel=r>.5?'cabeca1':'cabeca2';lift=.05;}
  return{cor,ponta,L,W,cel,lift,giro:0,sobre};
}
const B=T=>T.map(([x,a,b,w])=>[px(x,0)[0],px(0,a)[1],px(0,b)[1],w]);
const branca=(q,x,rel,l,n)=>{const v=.93+.05*n;return[v,v,v*.985];};
export default {
  chave:'garca-branca-grande',nome:'Garça-branca-grande',cientifico:'Ardea alba',semente:53,claro:.9,chao:true,
  corpo:D.map((d,i)=>[...px(...d),...px(...Ve[i]),La[i]]),idx:{corpo:4,peito:7,p1:10,p2:14.5,cab:19},densidade:1.1,dens1:.86,passo:.36,rabada:60,pluma,cheio:.96,
  asa:{comp:37.88,dir:[-.344,-.939],punho:[4.5,45.6],xPonta:2.2,camada:.011,ombro:[.02,.13],largP:3.9,largS:5.4,largT:6,
    primarias:[[0,.93,.050],[0,.94,.046],[0,.95,.042],[0,.96,.038],[0,.97,.033],[0,.98,.027],[0,.99,.021],[0,1,.014],[0,.995,.007],[0,.97,.0]],
    secundarias:[[0,.92,.048],[0,.915,.056],[0,.91,.064],[0,.905,.072],[0,.90,.080],[0,.895,.088]],terciarias:[[0,.92,.084],[0,.88,.100],[0,.80,.122]],
    leque:[-2,20,72],corMenor:c(0xf7f6f0),corForro:c(0xe9e8e2)},corBraco:[.9,.9,.9],
  cauda:{n:12,dir:[-.25,-.968],base:[-3.9,25.4],comp:14.05,larg:2.9,fechada:.7,perfil:m=>1-.004*m*m,telha:.10,pilha:1},
  bico:{charneira:[px(778,0)[0],px(0,62)[1]],quina:.74,alto:.82,res:48,
    sup:B([[775,30,62,1.0],[812,40,62,.9],[850,50,66,.66],[890,60,71.5,.48],[930,70,77.5,.33],[965,79,83.5,.185],[984,85.3,87,.07],[989,87.6,88,.02]]),
    inf:B([[775,80,62.3,.95],[812,77,62.5,.85],[850,77,66.3,.61],[890,80.5,71.8,.43],[930,84.5,77.8,.29],[962,87,83.4,.155],[978,87.9,86.2,.06],[984,88.1,87.5,.02]]),
    cor:(x,h,sup)=>mix(mix(c(0xe8a31a),c(0xf3c03a),h*.5),c(0x4a3a20),sup?sm(.84,1,x)*.7:0),boca:x=>mix(c(0xd99a5a),c(0x8a5a30),sm(.35,.95,x)),lingua:c(0xd08a6a),narina:{s:.36,v:.95,r:.2}},
  olho:{u:21.0,t:1.40,r:.60,fundo:.52,frente:-.06,livre:1.25,pupila:.42,iris:.98,cPup:[.003,.003,.003],cIris1:c(0xe0cf5a),cIris2:c(0xf0e27c),cAnel:c(0x2a2410),cEscl:c(0x2a2410),anelR:1.22,anelFundo:.62,abre:.9,achata:.94,cBorda:c(0x26220f),cAnelPele:c(0xc9b438),cPalpebra:c(0xd8cf8a)},
  poleiro:1000,recolhe:[18,10,78],
  perna:{x:2.1,calX:.15,cal:[-.6,14.35],joelho:[.5,33,2.4],penas:.46,coxaR:1.9,tarsoR:.42,coxaL:3.0,corCoxa:c(0xefeee8),cor:(u,o)=>mix(c(0x17171a),c(0x34343a),.5+.5*o.y),corUnha:c(0x101012),dedo:{r:.32},
    dedos:[{c:4.0,r:.29,ang:.06,dx:-.1,dz:-.15,tras:true,unha:1.5},{c:5.8,r:.29,ang:-.46,dx:-.2,dz:.1,unha:1.0},{c:7.4,r:.31,ang:0,dx:0,dz:.15,unha:1.15},{c:6.2,r:.28,ang:.44,dx:.2,dz:.1,unha:1.0}]},
  pintas:{primaria:branca,secundaria:branca,terciaria:branca,retriz:branca,coberta:branca},
  canto:{dur:2.2,incl:8,s:[[.12,.62,.9],[1.32,1.69,1]]},
  mov:{incl:58,cab:-62,cauda:4,amp:38,meio:8,hz:2.6,flaps:3,ciclos:3,leque:2},
  anda:{dur:1.7,larg:19,apoio:.64,ergue:7.5,baixa:2.4,cabeca:4.5,incl:20,joelho:3.5,zc:2.5,rolo:46,dobra:46},
  // espreita: inclina devagar, para, e dá o bote
  come:{dur:6,q:[[0,{inclina:0,cab:[0,0,0],sobe:0,estica:0,avanca:0,bico:0}],[1.6,{inclina:32,cab:[0,-8,0],sobe:-2.5,estica:.3,avanca:2,bico:0}],[3.3,{inclina:35,cab:[3,-4,0],sobe:-3,estica:.2,avanca:0,bico:0}],[3.48,{inclina:56,cab:[3,40,0],sobe:-7,estica:1.5,avanca:3,bico:14}],[3.62,{inclina:56,cab:[3,40,0],sobe:-7,estica:1.4,avanca:3,bico:3}],[4.2,{inclina:24,cab:[0,-14,0],sobe:-2,estica:.2,avanca:0,bico:3}],[4.6,{inclina:10,cab:[0,-24,0],sobe:0,estica:.4,avanca:0,bico:8}],[6,{inclina:0,cab:[0,0,0],sobe:0,estica:0,avanca:0,bico:0}]]},
  ficha:{comprimento:'cerca de 90 cm',peso:'cerca de 870 g',asa:'37,9 cm',bico:'12,6 cm',cauda:'14,1 cm',tarso:'14,2 cm'}
};
