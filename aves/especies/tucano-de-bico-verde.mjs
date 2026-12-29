// Ramphastos dicolorus, adulto. Medidas: AVONET (asa 191,8 · bico 104,3 × 30,1 × 33,4 · tarso 46,1 · cauda 181,2 mm).
import {hex} from '../gerador/ave.mjs';import {sm,mix,H,N} from '../gerador/atlas.mjs';
const c=hex,s=h=>[16,8,0].map(b=>((h>>b)&255)/255);
const PRETO=c(0x131417),PRETOP=c(0x1b1d23),VERM=c(0xb80f0c),VERMP=c(0xd21a12),RABO=c(0xd8130f),CREME=c(0xf6eda6),AMAR=c(0xffd93a),LARANJA=c(0xff9a0a),PELE=c(0xc8281c);
const OLHO=[1.75,19.55,7.0];
function pluma(k,t,p,j){
  const tj=t+j*.10,kj=k+j*.28;let cor=PRETO,ponta=PRETOP,L=2.7,W=1.75,cel=H(k*31,t*17)>.5?'corpo1':'corpo3',lift=.055;
  const lim=k>6?1.28-.42*sm(6,9.6,k):1.28+.12*sm(6,4.5,k);
  if(tj>lim){
    if(k+j*.9>5.6+.45*sm(1.4,2.2,t)){// papo
      const m=Math.exp(-(((kj-7.45)/1.45)**2)-(((t-2.8)/1.12)**2)*1.0),borda=sm(lim+.55,lim+.05,tj);cor=mix(CREME,AMAR,sm(.12,.4,m)*(1-borda*.7));cor=mix(cor,LARANJA,sm(.42,.78,m));ponta=cor;L=1.75;W=.9;lift=.05;cel=['solta1','flanco1','flanco2','cabeca1'][Math.floor(H(k*9,t*7)*4)];
    }else if(kj>3.2+1.7*sm(2.55,1.6,t)){cor=VERM;ponta=VERMP;L=2.6;W=1.35;cel=['solta1','flanco1','flanco2','corpo2'][Math.floor(H(k*9,t*7)*4)];}
    else if(kj>1.15){L=2.9;W=1.7;cel=H(k*9,t*7)>.5?'flanco1':'flanco2';}
    else{cor=RABO;ponta=RABO;L=3.3;W=1.5;cel='flanco1';}
  }else if(k>3.8&&k<6.3&&t>.36&&t<.72)return{cor,ponta,L:2.9,W:1.8,cel:'corpo2',lift,sobre:1.0*sm(.36,.5,t)*sm(3.8,4.3,k)*sm(6.3,5.7,k)};
  else if(k<.95){cor=RABO;ponta=RABO;L=2.4;W=1.5;cel='flanco1';}
  if(k>7){const h=sm(7,9.6,k);L=L*(1-h)+1.05*h;W=W*(1-h)+.46*h;if(k>10.6){const f=sm(10.6,12,k);L*=1-.45*f;W*=1-.35*f;}if(k>8.4)cel=H(k*13,t*29)>.5?'cabeca1':'cabeca2';if(t<.6&&k>9)L*=1.35,lift=.12;}
  const d=Math.hypot(Math.abs(p.x)-OLHO[0],(p.y-OLHO[1])*1.0,(p.z-OLHO[2])*(p.z>OLHO[2]?.62:1.02));
  if(k>8.5&&d<1.18+j*.12&&t>.62){cor=mix(PELE,c(0xe4573f),N(p.y*5,p.z*5)*.6);return{cor:cor.map(v=>v*1.5),ponta:cor,L:0,W:.55,cel,lift};}
  return{cor,ponta,L,W,cel,lift,sobre:cor===PRETO&&k>6&&k<7.7&&t<1.35&&t>.4?.7*sm(6,6.5,k)*sm(7.7,7,k)*sm(.4,.6,t):0};
}
const negra=(a,b)=>(q,x,rel,l,n)=>mix(mix(s(a),s(b),n*.8),s(0x333842),sm(.7,1,rel)*.35);
export default {
  chave:'tucano-de-bico-verde',nome:'Tucano-de-bico-verde',cientifico:'Ramphastos dicolorus',semente:23,
  corpo:[[-10.25,2.5,-9.4,1.7,.95],[-9.9,4.9,-7.1,1.35,2.1],[-8.7,7.7,-4.6,1.75,3.15],[-7.0,10.4,-1.9,2.6,3.9],[-5.0,12.7,.8,4.1,4.25],[-2.9,14.6,3.1,6.2,4.2],[-.8,16.2,4.7,8.8,3.8],[1.0,17.6,5.6,11.3,3.25],[2.5,18.9,6.15,13.5,2.8],[3.9,20.1,6.7,15.2,2.5],[5.3,20.95,7.25,16.15,2.32],[6.7,21.25,7.85,16.75,2.1],[7.9,20.95,8.35,17.2,1.72]],
  idx:{corpo:2.5,peito:4.8,p1:6.6,p2:7.9,cab:9.3},densidade:1.1,passo:.34,rabada:32,pluma,cheio:.94,
  asa:{comp:19.18,dir:[-.77,-.64],punho:[2.3,11.7],xPonta:1.25,camada:.014,ombro:[.02,.13],largP:1.95,largS:2.7,largT:3.0,
    primarias:[[0,.88,.052],[0,.90,.048],[0,.925,.044],[0,.955,.039],[0,.985,.034],[0,1,.028],[0,.995,.022],[0,.96,.015],[0,.885,.008],[0,.72,.0]],
    secundarias:[[0,.862,.055],[0,.85,.068],[0,.838,.081],[0,.825,.094],[0,.81,.106],[0,.795,.117],[0,.775,.128]],terciarias:[[0,.74,.141],[0,.67,.148],[0,.58,.154]],
    leque:[-3,24,84],corMenor:[1,1,1],corForro:c(0x1b1c20)},corBraco:[.02,.02,.025],
  cauda:{n:10,dir:[-.50,-.866],base:[-9.45,2.05],comp:18.1,larg:3.05,fechada:.8,perfil:m=>1-.13*m*m,telha:.12,pilha:1.8},
  bico:{charneira:[6.7,17.75],quina:.62,alto:.74,res:96,serra:.038,dentes:19,
    sup:[[7.35,21.1,17.75,1.62],[8.4,21.12,17.72,1.55],[9.9,21.02,17.68,1.38],[11.6,20.7,17.52,1.18],[13.3,20.08,17.17,.97],[14.9,19.15,16.6,.75],[16.2,17.95,15.85,.53],[17.1,16.65,15.0,.32],[17.55,15.4,14.35,.15],[17.6,14.3,14.0,.02]],
    inf:[[7.35,16.55,17.78,1.52],[8.4,16.32,17.77,1.49],[9.9,16.12,17.72,1.33],[11.6,15.92,17.55,1.13],[13.3,15.7,17.2,.91],[14.9,15.35,16.6,.67],[16.1,14.95,15.75,.38],[16.9,14.6,14.95,.17],[17.2,14.45,14.6,.02]],
    cor:(x,h,sup,p)=>{const n=N(p.z*1.4,p.y*1.4);let v=sup?mix(c(0xa9bd7c),c(0xd5d78c),sm(.35,.95,h)):mix(c(0xbccb8e),c(0x93b172),sm(.3,1,h));v=mix(v,c(0xe6e3a4),sm(.6,1,x)*.5);v=v.map(q=>q*(.9+.2*n));
      const irr=N(p.z*2.3,3),serra=sm(sup?.22:.12,sup?.04:.02,h+.16*(irr-.5))*sm(.2,.34,x)*sm(1,.93,x);v=mix(v,c(0xa8402a),serra*.56);if(sup)v=mix(v,c(0x853826),sm(.17,.04,h+.09*(N(p.z*9,1)-.5)+.09*Math.abs(((x*19+irr*.4)%1)-.5)*2)*sm(.14,.22,x)*sm(.97,.86,x)*.92);
      const base=sup?.105+.02*Math.sin(h*3):.17-.05*h;return mix(c(0x0b0b0c),v,sm(base,base+.014,x));},
    boca:x=>mix(c(0x5a1a14),c(0x9c3a22),x),lingua:c(0x7a3a30)},
  olho:{u:10.33,t:1.02,r:.60,fundo:.42,frente:-.1,livre:1.35,pupila:.50,iris:.94,cPup:[.003,.003,.003],cIris1:c(0x69abc1),cIris2:c(0xb4e0ea),cAnel:c(0x2a120d),cEscl:c(0x33120c),anelR:1.62,anelFundo:.70,abre:.86,achata:.96,cBorda:c(0x3a0d0a),cAnelPele:c(0xd8402e),cPalpebra:c(0xc2402e)},
  poleiro:1.35,
  perna:{x:1.9,calX:.25,cal:[-2.9,2.65],joelho:[-.1,6.2,2.0],coxaR:1.55,tarsoR:.32,coxaL:2.3,corCoxa:c(0x17181d),cor:(u,o)=>mix(c(0x5f7484),c(0x8ea3b0),.5+.5*o.y),corUnha:c(0x2b2c30),dedo:{r:.32},
    dedos:[{c:1.9,r:.26,ang:-.30,dx:-.16,dz:-.1,tras:true,unha:.75},{c:2.5,r:.28,ang:-.16,dx:-.18,dz:.1,unha:.95},{c:3.3,r:.30,ang:.18,dx:.16,dz:.1,unha:1.1},{c:3.0,r:.28,ang:.30,dx:.16,dz:-.1,tras:true,unha:1.0}]},
  pintas:{primaria:(q,x,rel,l,n)=>mix(mix(s(0x15171b),s(0x23262d),n),s(0x4a4038),l>0?sm(.4,.9,rel)*.35:0),secundaria:negra(0x131418,0x1f232a),terciaria:negra(0x131418,0x20242b),retriz:negra(0x121419,0x20252e),coberta:negra(0x131519,0x22262e)},
  ficha:{comprimento:'42 a 48 cm',peso:'cerca de 331 g',asa:'192 mm',bico:'104 mm',cauda:'181 mm',tarso:'46 mm'}
};
