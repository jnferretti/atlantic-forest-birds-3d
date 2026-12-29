// Tangara seledon, macho adulto. Medidas: AVONET (asa 64,2 · bico 11,8 × 5,1 × 5,2 · tarso 15,9 · cauda 47,5 mm).
import {hex} from '../gerador/ave.mjs';import {sm,mix,H} from '../gerador/atlas.mjs';
const c=hex,s=h=>[16,8,0].map(b=>((h>>b)&255)/255);// c = linear (vértice), s = sRGB (atlas)
const PRETO=c(0x0d0d10),CAB=c(0x40bcac),CABP=c(0x4cc6b6),NUCA=c(0xb4c80c),NUCAP=c(0xe2ea22),PEITO=c(0x1f98ac),PEITOP=c(0x27a3b5),VERDE=c(0x33a030),VERDEP=c(0x3eaa36),LIMA=c(0x86c41c),LARANJA=c(0xf57a0a),LARANJAP=c(0xff9c1e);
const Y0=.35;// altura somada ao traçado da foto
const li=T=>z=>{if(z<=T[0][0])return T[0][1];for(let i=1;i<T.length;i++)if(z<=T[i][0]){const[a,b]=T[i-1],[d,e]=T[i];return b+(e-b)*(z-a)/(d-a);}return T.at(-1)[1];};
// limites das cores no perfil, em cm: fim da cabeça, fim do colar amarelo, fim do preto
const yCab=li([[.55,6.45],[.95,6.12],[1.35,5.72],[1.75,5.4],[2.1,5.26],[2.6,5.3],[3.3,5.42]]),yNuca=li([[-.6,5.3],[.1,4.8],[.9,4.36],[1.6,4.14],[2.4,4.1]]),yPreto=li([[-1.7,3.9],[-.5,3.9],[.3,3.95],[1,4.08],[1.55,3.95],[1.95,3.93],[2.4,4.2],[3.3,4.72]]);
function pluma(k,t,p,j){
  const z=p.z-.2*sm(2.6,1.4,p.z)+j*.10,y=p.y-Y0+j*.10,r=H(k*31,t*17);let cor,ponta,L=.90,W=.56,cel=r>.5?'corpo1':'corpo3',lift=.06,sobre=0;
  const cabeca=z>.4&&y>yCab(z);
  if(cabeca){cor=CAB;ponta=CABP;if(z>2.66+1.25*Math.abs(y-6.3))cor=ponta=PRETO;else if(H(k*91,t*63)>.86)cor=mix(CAB,PRETO,.6);}
  else if(y>yNuca(z)&&z<2.3-Math.max(0,y-4.7)*1.0){cor=H(k*77,t*51)>.8?c(0x3c4408):NUCA;ponta=NUCAP;L=.8;W=.42;}
  else if((z>-1.55-.55*t&&y>yPreto(z)))cor=ponta=PRETO;
  else if(z<=-1.3&&t<.98&&y>2.2){// uropígio: laranja, depois verde-limão
    const f=sm(-2.75,-3.5,z);cor=mix(LARANJA,LIMA,f);ponta=mix(LARANJAP,c(0xa9dc2a),f);L=.8;if(z<-3.9){L=.6;lift=.02;cor=c(0x3fa82a);ponta=c(0x5cc64a);}}
  else{const f=sm(.75,-.35,z+(y-2.6)*.25+j*.35),am=sm(-1.2,-3.6,z)*.35;cor=mix(PEITO,mix(VERDE,LIMA,am),f);ponta=mix(PEITOP,mix(VERDEP,c(0x9fd23a),am),f);cel=['solta1','solta2','flanco2'][Math.floor(H(k*9,t*7)*3)];L=1.05;W=.36;lift=.05;
    if(z<.2)L=1.1;if(z<-3.1){L=.72;lift=.02;}}
  // escapulares pretas e lateral do peito cobrem o começo da asa
  if(cor===PRETO&&!cabeca&&y<yNuca(z)-.12&&z>-2.1&&z<1.55&&t>.38&&t<1.2){cel='corpo2';L=.76;W=.54;sobre=.25*sm(.38,.5,t)*sm(-2.1,-1.6,z)*sm(1.55,1.2,z)*sm(1.2,1.0,t);}
  else if(y<yPreto(z)&&z>.75&&k>6&&k<8.6&&t<1.7&&t>.8)sobre=.18*sm(6,6.6,k)*sm(8.6,7.8,k)*sm(.8,1,t)*sm(1.7,1.4,t);
  const h=sm(7.4,10.4,k);L=L*(1-h)+.34*h;W=W*(1-h)+.13*h;if(k>13){const f=sm(13,15,k);L*=1-.5*f;W*=1-.4*f;}if(k>9.4)cel=H(k*13,t*29)>.5?'cabeca1':'cabeca2';if(k>8&&k<11&&t<1.4)L*=1.2;if(k>8)lift=.07;
  return{cor,ponta,L,W,cel,lift,giro:0,sobre};
}
const corpo=[[-4.47,2.44,-4.40,2.10,.20],[-3.96,2.90,-3.58,1.64,.68],[-3.40,3.38,-2.70,1.38,1.08],[-2.75,3.93,-1.70,1.22,1.42],[-2.14,4.37,-.57,1.13,1.66],[-1.45,4.78,.19,1.28,1.76],[-.82,5.13,1.00,1.57,1.74],[-.25,5.42,1.82,2.08,1.62],[.25,5.70,2.52,2.80,1.40],[.66,6.04,3.0,3.65,1.18],[.88,6.53,3.02,4.28,1.05],[1.32,6.98,2.86,4.82,1.0],[1.95,7.21,2.84,5.24,.96],[2.52,7.13,3.0,5.58,.83],[2.92,6.88,3.12,5.83,.60],[3.16,6.62,3.18,6.02,.36]].map(([a,b,d,e,w])=>[a,b+Y0,d,e+Y0,w]);
const Y=(T)=>T.map(([z,a,b,w])=>[z-Math.max(0,z-3.15)*.13,a+Y0,b+Y0,w]);
// rêmige preta com a borda de fora colorida; l<0 é o lado de fora
const remige=(larga,c1,c2)=>(q,x,rel,l,n)=>{const m=mix(s(0x0f1012),s(0x1b1c20),n);if(l>0)return m;return mix(m,mix(s(c1),s(c2),x),sm(1-larga-.05,1-larga+.02,rel)*sm(.99,.86,x));};
export default {
  chave:'saira-sete-cores',nome:'Saíra-sete-cores',cientifico:'Tangara seledon',semente:23,
  corpo,idx:{corpo:3,peito:5.4,p1:8,p2:9.2,cab:10.6},densidade:1.04,dens1:.76,passo:.34,rabada:9,pluma,cheio:.94,
  asa:{comp:6.42,dir:[-.984,-.18],punho:[1.29,3.71+Y0],xPonta:.36,camada:.013,ombro:[.02,.13],largP:.56,largS:.82,largT:.92,
    primarias:[[0,.85,.050],[0,.865,.046],[0,.885,.042],[0,.915,.038],[0,.95,.034],[0,.98,.028],[0,1,.022],[0,1,.015],[0,.985,.007],[0,.93,.0]],
    secundarias:[[0,.80,.052],[0,.785,.066],[0,.77,.080],[0,.755,.094],[0,.74,.107],[0,.725,.120]],terciarias:[[0,.70,.138],[0,.63,.156],[0,.54,.174]],
    leque:[-2,22,82],corMaior:c(0x8fd01e),corMaiorP:c(0x2f7fd0),corMedia:c(0x3f6be0),corMenor:c(0x4a55dc),corForro:c(0x8f9896)},corBraco:[.2,.2,.2],
  cauda:{n:12,dir:[-.966,-.258],base:[-2.55,2.77+Y0],comp:4.75,larg:.70,fechada:.75,perfil:m=>.985+.003*m,telha:.10,pilha:1},
  bico:{charneira:[2.45,6.26+Y0],quina:.74,alto:.82,res:40,
    sup:Y([[2.6,6.64,6.28,.34],[2.9,6.63,6.26,.315],[3.2,6.58,6.24,.265],[3.5,6.50,6.215,.205],[3.8,6.40,6.19,.14],[4.02,6.29,6.155,.08],[4.15,6.20,6.125,.035],[4.2,6.14,6.11,.008]]),
    inf:Y([[2.6,6.0,6.29,.33],[2.9,5.99,6.27,.305],[3.2,5.99,6.248,.25],[3.5,6.01,6.222,.185],[3.8,6.06,6.185,.115],[3.98,6.10,6.145,.055],[4.06,6.12,6.128,.012]]),
    cor:(x,h,sup)=>sup?mix(c(0x101013),c(0x1e1f23),h*.4):mix(c(0x121215),c(0x26272b),(1-x)*.4),boca:x=>mix(c(0xc9706a),c(0x3a2424),sm(.35,.95,x)),lingua:c(0xb56a62),narina:{s:.16,v:.9,r:.06}},
  olho:{u:11.55,t:1.27,r:.28,fundo:.5,frente:-.05,livre:1.0,pupila:.62,iris:.92,cPup:[.003,.003,.003],cIris1:c(0x130c08),cIris2:c(0x20140d),cAnel:c(0x0b0807),cEscl:c(0x120e0c),anelR:1.2,anelFundo:.62,abre:.86,achata:.93,cBorda:c(0x101214),cAnelPele:c(0x14484a),cPalpebra:c(0x2f8f88)},
  poleiro:.5,
  perna:{x:.58,calX:.16,cal:[-1.10,1.2],joelho:[-.1,2.75,.78],coxaR:.5,tarsoR:.078,coxaL:.66,corCoxa:c(0x259a84),cor:(u,o)=>mix(c(0x3b3e44),c(0x666a72),.5+.5*o.y),corUnha:c(0x26272b),dedo:{r:.075},
    dedos:[{c:.72,r:.080,ang:.05,dx:.025,dz:-.03,tras:true,unha:.48},{c:.74,r:.066,ang:-.36,dx:-.05,dz:.02,unha:.33},{c:1.04,r:.070,ang:0,dx:0,dz:.03,unha:.38},{c:.80,r:.064,ang:.34,dx:.05,dz:.02,unha:.32}]},
  pintas:{primaria:remige(.16,0x3fb06a,0x2f9a78),secundaria:remige(.24,0x7cc81c,0x5fb428),terciaria:remige(.34,0xa8d41e,0x86c422),
    retriz:(q,x,rel,l,n)=>{const m=mix(s(0x0f1416),s(0x18232a),n);return l>0?m:mix(m,mix(s(0x4cb83c),s(0x2f9c96),sm(.3,.7,x)),sm(.45,.75,rel)*.9);},
    // cobertas em claro: a cor de cada fileira vem do vértice; por dentro e na base, pretas
    coberta:(q,x,rel,l,n)=>{const f=l<0?Math.max(sm(.28,.46,rel),sm(.5,.72,x)):sm(.5,.72,x)*sm(.98,.7,rel);return mix([.05,.05,.06],[1,1,1],f*(.88+.12*n)*sm(.02,.22,x));}},
  canto:{dur:2.0,incl:2,s:[[.22,.30,.5],[.47,.54,.5],[.64,.72,.5],[.80,.94,1],[1.10,1.26,.9]]},
  mov:{incl:16,cab:-17,cauda:3,amp:60,meio:12,hz:14},
  ficha:{comprimento:'cerca de 13,5 cm',peso:'cerca de 19 g',asa:'64 mm',bico:'12 mm',cauda:'48 mm',tarso:'16 mm'}
};
