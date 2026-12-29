// Pitangus sulphuratus, adulto. Medidas: AVONET (asa 111,9 · bico 29,3 × 10,1 × 9,1 · tarso 25,8 · cauda 84,8 mm).
import {hex} from '../gerador/ave.mjs';import {sm,mix,H} from '../gerador/atlas.mjs';
const c=hex,s=h=>[16,8,0].map(b=>((h>>b)&255)/255);// c = linear (vértice), s = sRGB (atlas)
const PRETO=c(0x120f0d),BRANCO=c(0xf3eee2),AMARELO=c(0xffd91a),AMPONTA=c(0xffe544),PARDO=c(0x755a3c),PARDOP=c(0x876a49),OLIVA=c(0x75613a),COROA=c(0xffc400);
function pluma(k,t,p,j){
  const tj=t+j*.09,kj=k+j*.25;let cor=PARDO,ponta=PARDOP,L=1.55,W=1.0,cel=H(k*31,t*17)>.5?'corpo1':'corpo3',lift=.06,giro=0;
  const cab=sm(8.3,10,k);
  if(k>8.1){
    const tc=.56*Math.sqrt(Math.max(0,1-((kj-11.75)/2.05)**2)),tw=kj>10.2?.88-.06*sm(12.6,13.8,kj):.90*Math.sqrt(Math.max(0,1-((10.2-kj)/1.35)**2)),tm=kj>9.4?1.60-.12*sm(9.4,12.5,kj):1.60*Math.sqrt(Math.max(0,1-((9.4-kj)/1.45)**2));
    if(tj<tc){cor=PRETO;ponta=PRETO;if(tj<.2&&Math.abs(kj-11.2)<1.1&&H(k*77,t*51)>.66){cor=COROA;ponta=PRETO;}}
    else if(tj<tw||(kj>13.95&&t<.9))cor=ponta=BRANCO;
    else if(tj<tm)cor=ponta=PRETO;
    else if(kj<8.9&&t<1.5){cor=PARDO;ponta=OLIVA;}
    else cor=ponta=BRANCO;
  }else if(tj>(k>6?1.42-.22*sm(6,7.2,k):1.42)){
    const tr=sm(7.35,8.05,k+j*1.1);cor=mix(AMARELO,BRANCO,tr);ponta=mix(AMPONTA,BRANCO,tr);L=1.45;W=.85;cel=['solta1','flanco1','flanco2','corpo2'][Math.floor(H(k*9,t*7)*4)];if(k>6.2)L=1.15;lift=.05;
    if(k<4.2){cel=H(k*9,t*7)>.5?'flanco1':'flanco2';L=1.9;}
    if(k<1.6){cor=mix(cor,c(0xf6df6a),.45);L=2.1;W=.9;}
  }else if(k<1.2){cor=c(0x6f5030);ponta=c(0x8a6138);L=1.9;W=.95;}
  else if(k>3.9&&k<6.5&&t>.36&&t<.72){cel='corpo2';L=1.7;W=1.1;return{cor,ponta,L,W,cel,lift,sobre:.62*sm(.36,.5,t)*sm(3.9,4.4,k)*sm(6.5,5.9,k)};}
  let sobre=0;if(k>6&&k<7.9&&t<1.5&&t>.4)sobre=.42*sm(6,6.5,k)*sm(7.9,7.2,k)*sm(.4,.6,t);
  if(k>7){const h=sm(7,9.8,k);L=L*(1-h)+.66*h;W=W*(1-h)+.31*h;if(k>12){const f=sm(12,14,k);L*=1-.5*f;W*=1-.45*f;}if(k>8.6)cel=H(k*13,t*29)>.5?'cabeca1':'cabeca2';lift=.07;if(k>9&&k<11&&t<1.3)L*=1.25;}
  return{cor,ponta,L,W,cel,lift,giro,sobre:cor===PARDO?sobre:0};
}
const borda=(larg,cb,cc)=>(q,sx,rel,l,n)=>{const b=Math.max(sm(.80,.95,rel)*.3,sm(1-larg*.75,1-larg*.2,sx+.16*rel*rel*sx));return mix(mix(s(cc),s(cc).map(v=>v*.8),n*.5+.5*sm(.25,.05,rel)),s(cb),b*.8);};
export default {
  chave:'bem-te-vi',nome:'Bem-te-vi',cientifico:'Pitangus sulphuratus',semente:11,
  corpo:[[-4.75,3.95,-4.35,3.35,.5],[-4.15,4.95,-3.25,3.25,1.12],[-3.2,6.35,-1.85,3.3,1.78],[-2.3,7.75,-.35,3.55,2.25],[-1.4,9.05,1.1,4.25,2.5],[-.55,10.15,2.3,5.45,2.52],[.15,11.0,3.05,7.0,2.3],[.62,11.75,3.4,8.55,1.95],[.95,12.45,3.5,9.75,1.68],[1.3,13.15,3.7,10.6,1.56],[1.85,13.72,3.98,11.05,1.54],[2.6,14.02,4.3,11.32,1.46],[3.4,14.0,4.62,11.52,1.24],[4.1,13.68,4.92,11.75,.93],[4.55,13.17,4.98,12.0,.62],[4.75,12.98,4.95,12.2,.44]],
  idx:{corpo:2.6,peito:5,p1:7.1,p2:8.2,cab:9.7},densidade:1.25,passo:.34,rabada:16,pluma,cheio:.94,
  asa:{comp:11.19,dir:[-.785,-.62],punho:[1.55,8.75],xPonta:.62,camada:.013,ombro:[.02,.13],largP:.98,largS:1.42,largT:1.6,
    primarias:[[0,.85,.050],[0,.865,.046],[0,.885,.042],[0,.915,.038],[0,.95,.034],[0,.98,.028],[0,1,.022],[0,1,.015],[0,.985,.007],[0,.93,.0]],
    secundarias:[[0,.826,.052],[0,.812,.066],[0,.798,.080],[0,.783,.094],[0,.768,.107],[0,.753,.120]],terciarias:[[0,.73,.133],[0,.665,.140],[0,.58,.146]],
    leque:[-2,22,82],corMenor:[.93,.93,.95],corForro:c(0xf3dc78)},corBraco:[.2,.15,.1],
  cauda:{n:12,dir:[-.75,-.66],base:[-4.45,3.95],comp:8.48,larg:1.22,fechada:.75,perfil:m=>1-.045*m*m-.02*(1-m),telha:.10,pilha:1},
  bico:{charneira:[3.8,12.5],quina:.72,alto:.8,res:44,
    sup:[[4.0,13.2006,12.5226,0.6496],[4.602,13.1215,12.4661,0.5824],[5.203,12.9859,12.3757,0.4928],[5.915,12.7712,12.2514,0.3864],[6.626,12.5,12.1045,0.28],[7.173,12.2288,11.9576,0.1792],[7.479,11.9576,11.7881,0.0896],[7.566,11.7316,11.6864,0.0168]],
    inf:[[4.0,12.0254,12.5452,0.6272],[4.602,11.9689,12.4887,0.5712],[5.203,11.8898,12.3983,0.4816],[5.915,11.822,12.274,0.3752],[6.626,11.7994,12.1214,0.2632],[7.118,11.8446,11.9576,0.1344],[7.337,11.9011,11.9237,0.0224]],
    cor:(x,h,sup)=>sup?mix(c(0x1f1c1b),c(0x3a3533),h*.35):mix(c(0x241f1d),c(0x4a3b33),(1-x)*.35),boca:x=>mix(c(0xe8862a),c(0x5a3424),sm(.35,.95,x)),lingua:c(0xd98a4a),narina:{s:.2,v:.95,r:.13}},
  olho:{u:12.02,t:1.27,r:.40,fundo:.52,frente:-.05,livre:1.0,pupila:.55,iris:.9,cPup:[.003,.003,.003],cIris1:c(0x2f1a0e),cIris2:c(0x4a2a15),cAnel:c(0x0d0907),cEscl:c(0x1a1410),anelR:1.22,anelFundo:.62,abre:.84,achata:.92,cBorda:c(0x14100e),cAnelPele:c(0x1c1714),cPalpebra:c(0x2a2320)},
  poleiro:.75,
  perna:{x:.95,calX:.12,cal:[-1.35,2.42],joelho:[.3,5.2,1.05],coxaR:.82,tarsoR:.135,coxaL:1.15,corCoxa:c(0xf3cf2e),cor:(u,o)=>mix(c(0x34302e),c(0x4a4542),.5+.5*o.y),corUnha:c(0x1d1a19),dedo:{r:.13},
    dedos:[{c:1.25,r:.135,ang:.05,dx:.04,dz:-.05,tras:true,unha:.8},{c:1.25,r:.115,ang:-.36,dx:-.09,dz:.03,unha:.55},{c:1.75,r:.12,ang:.0,dx:0,dz:.05,unha:.62},{c:1.35,r:.11,ang:.34,dx:.09,dz:.03,unha:.52}]},
  cerdas:[[4.6,12.62,.5,.8,.1,.5,1.0],[4.7,12.75,.5,.85,.3,.45,.9],[4.5,12.45,.6,.75,-.2,.55,.9],[4.8,12.9,.42,.8,.5,.4,.8],[4.4,12.3,.6,.7,-.45,.5,.7],[4.65,12.55,.56,.9,0,.4,1.1]],
  pintas:{
    primaria:(q,x,rel,l,n)=>{const m=mix(s(0x4b392a),s(0x5a4530),n);const b=l<0?sm(.55,.85,rel):0,i=l>0?sm(.62,.9,rel)*sm(.9,.6,x):0;return mix(mix(m,s(0xb96b38),b*.8),s(0xb98654),i*.7);},
    secundaria:(q,x,rel,l,n)=>{const m=mix(s(0x4c3a2a),s(0x604931),n);return mix(m,s(l<0?0xc98046:0xb86c37),sm(.55,.88,rel)*.85);},
    terciaria:(q,x,rel,l,n)=>{const e=Math.max(rel,x>.86?(x-.86)/.14:0);return mix(mix(s(0x503d2b),s(0x664e35),n),s(0xc4a478),sm(.80,.97,e)*.85);},
    retriz:(q,x,rel,l,n)=>{const m=mix(s(0x5c4129),s(0x6e4e30),n);return mix(m,s(l>0?0xa9683a:0x9a6238),sm(l>0?.35:.6,.95,rel)*.8);},
    coberta:borda(.3,0xb08c62,0x644c33)},
  ficha:{comprimento:'20 a 25 cm',peso:'cerca de 63 g',asa:'112 mm',bico:'29 mm',cauda:'85 mm',tarso:'26 mm'}
};
