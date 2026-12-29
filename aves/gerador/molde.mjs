// Monta uma espécie a partir de pontos traçados numa foto de perfil (ave virada para a direita) e das medidas do AVONET.
// O que muda de uma ave para outra fica em aves/especies/; o que é igual em toda ave pousada fica aqui.
import {readFileSync} from 'node:fs';
import {curva,hex} from './ave.mjs';import {sm,mix,H} from './atlas.mjs';
export {sm,mix,H};export const c=hex,s=h=>[16,8,0].map(b=>((h>>b)&255)/255);
const lerp=(a,b,t)=>a+(b-a)*t,PI=Math.PI,cor=v=>typeof v==='number'?c(v):v;
let SONS={};try{SONS=JSON.parse(readFileSync(new URL('../sons/silabas.json',import.meta.url)));}catch{}
/** valor de y numa linha quebrada [[x,y]...] */
export const li=T=>v=>{if(v<=T[0][0])return T[0][1];for(let i=1;i<T.length;i++)if(v<=T[i][0]){const[a,b]=T[i-1],[d,e]=T[i];return b+(e-b)*(v-a)/(d-a);}return T.at(-1)[1];};

// ---------- pintura das penas grandes (sRGB). l<0 é o lado de fora; x vai da base (0) à ponta (1)
export const lisa=(a,b=a)=>(q,x,rel,l,n)=>mix(s(a),s(b),n);
export const orla=(a,b,o,larg=.16,{ponta=0,dentro=false,forca=.95}={})=>(q,x,rel,l,n)=>{const m=mix(s(a),s(b),n),f=Math.max(l<0||dentro?sm(1-larg-.06,1-larg+.03,rel):0,ponta?sm(1-ponta-.03,1-ponta+.02,x+.02*rel):0);return mix(m,s(o),f*forca);};
/** barras atravessadas: n claras/escuras */
export const barras=(a,b,o,qtd,larg=.35)=>(q,x,rel,l,n)=>{const f=(x*qtd+.06*rel+.04*n)%1;return mix(mix(s(a),s(b),n),s(o),sm(larg+.06,larg-.04,Math.abs(f-.5)*2)*.9);};
/** coberta em cinza: a cor de cada fileira vem do vértice; `base` escurece o começo da pena */
export const rampa=(base=.55,fio=0)=>(q,x,rel,l,n)=>{let f=lerp(base,1,Math.max(sm(.35,.8,x),l<0?sm(.55,.9,rel):0));f*=.9+.1*n;if(fio)f=lerp(f,1-fio,sm(.22,.05,rel)*sm(.95,.6,x));return[f,f,f];};

const JEITO={
  passaro:{prim:[.85,.865,.885,.915,.95,.98,1,1,.985,.93],hz:14,amp:60,meio:12},
  tirano:{prim:[.80,.82,.85,.885,.925,.965,.99,1,.995,.95],hz:11,amp:58,meio:12},
  pombo:{prim:[.72,.745,.775,.81,.85,.89,.93,.97,1,.985],hz:8.5,amp:56,meio:10,flaps:5,ciclos:6},
  psita:{prim:[.66,.69,.725,.765,.81,.86,.91,.96,1,.98],hz:10,amp:46,meio:4,flaps:6,ciclos:7},
  corvo:{prim:[.87,.885,.905,.935,.97,1,1,.98,.90,.74],hz:5.5,amp:50,meio:10,flaps:5,ciclos:7,leque:2.4},
  gaviao:{prim:[.82,.84,.865,.90,.95,.99,1,.975,.86,.68],hz:4.6,amp:44,meio:8,flaps:4,ciclos:8,leque:2.6},
  urubu:{prim:[.90,.915,.935,.96,.985,1,1,.985,.95,.84],hz:2.8,amp:36,meio:9,flaps:2,ciclos:6,leque:3},
};

export function molde(o){
  const j=JEITO[o.jeito||'passaro'],E=o.px,[px0,py0]=o.pe,cm=([x,y])=>[(x-px0)/E,(py0-y)/E],M=o.medidas,LW=M.asa/10,T=M.tarso/10,e6=LW/6.42*(o.pena||1);
  // gira a cabeça para a posição neutra quando a foto a pegou baixa ou alta (graus, para cima)
  const G=o.cabeca,ang=(G?.ang||0)*PI/180,gira=(p,w=1)=>{if(!G)return p;const a=-ang*w,x=p[0]-G.eixo[0],y=p[1]-G.eixo[1];return[G.eixo[0]+x*Math.cos(a)-y*Math.sin(a),G.eixo[1]+x*Math.sin(a)+y*Math.cos(a)];};
  const i0=G?.de??8,i1=G?.ate??11,peso=k=>G?sm(i0,i1,k):0;
  const n=o.D.length,corpo=o.D.map((d,i)=>{const w=peso(i),a=cm(gira(d,w)),b=cm(gira(o.V[i],w)),m=Math.hypot(a[0]-b[0],a[1]-b[1])/2,f=lerp(o.gordo??.93,o.testa??.88,sm(8.5,11,i));return[a[0],a[1],b[0],b[1],m*f*(o.larg?.[i]??1)];});
  const conta=k=>curva(corpo,k/(n-1));
  // ponto da superfície que fica mais perto do olho traçado
  const alvo=cm(gira(o.olho.p)),cheio=o.cheio||.94,sup=(u,t)=>{const[Dz,Dy,Vz,Vy]=curva(corpo,u),k=Math.sign(Math.cos(t))*Math.abs(Math.cos(t))**cheio;return[(Dz+Vz)/2+(Dz-Vz)/2*k,(Dy+Vy)/2+(Dy-Vy)/2*k];};
  let ol=[1e9];for(let u=.55;u<1;u+=.002)for(let t=.5;t<2.3;t+=.02){const p=sup(u,t),d=Math.hypot(p[0]-alvo[0],p[1]-alvo[1]);if(d<ol[0])ol=[d,u,t];}
  const O=o.olho,r=O.r;
  // ---------- bico
  const B=o.bico,b=Object.fromEntries(['cima','boca','baixo','ponta'].map(k=>[k,cm(gira(B[k]))])),L=b.ponta[0]-b.cima[0],zi=b.cima[0]-.26*L,S=[0,.2,.38,.56,.74,.88,.97,1],w0=(M.bicoLarg/10)*(B.w||.5);
  {const h=M.bicoAlt/10*1.12*(B.altura??1),m=(b.cima[1]+b.baixo[1])/2,v=(b.boca[1]-b.baixo[1])/(b.cima[1]-b.baixo[1]);b.cima[1]=m+h/2;b.baixo[1]=m-h/2;b.boca[1]=b.baixo[1]+v*h;}
  // o rosto termina na base do bico, sem fresta
  corpo[n-1]=[b.cima[0]+.03*L,b.cima[1]+.015*L,b.cima[0]-.02*L,b.baixo[1]-.015*L,w0*1.02];
  // garganta e testa chegam ao bico numa curva só, sem beiço embaixo nem degrau em cima
  {const N=corpo[n-1],Q=corpo[n-5];for(let i=n-4;i<n-1;i++){const h=(n-1-i)/4,g=1-Math.pow(1-h,1.7),p=o.queixo??.8;corpo[i][2]=lerp(corpo[i][2],lerp(N[2],Q[2],h),p);corpo[i][3]=lerp(corpo[i][3],lerp(N[3],Q[3],g),p);corpo[i][4]=lerp(corpo[i][4],lerp(N[4],Q[4],Math.pow(h,.62)),.7);}}
  const meia=q=>Math.max(.012*w0,w0*(1-q**(B.fina||1.7))**(B.fio||1)),cv=B.curva||1.6,gon=B.gonis||1.5,bo=B.fenda||1.5,sobe=B.sobe||0;
  const topo=q=>lerp(b.cima[1],b.ponta[1],q**cv)+sobe*L*Math.sin(PI*Math.min(1,q*1.25))*(q<.8?1:0),meio=q=>lerp(b.boca[1],b.ponta[1]+(B.gancho||0)*L,q**bo)-(B.gancho?(B.gancho*L)*sm(.72,1,q):0);
  const comp=B.inf||.95,baixo=q=>lerp(b.baixo[1],lerp(b.boca[1],b.ponta[1]+(B.gancho||0)*L,comp**bo),q**gon);
  const supB=S.map(q=>[lerp(zi,b.ponta[0],q)-(B.retorno||0)*L*sm(.78,1,q),Math.max(topo(q),meio(q)+.004*L),meio(q),meia(q)]),infB=S.map(q=>{const y=meio(q*comp)+.004;return[lerp(zi,lerp(b.cima[0],b.ponta[0],comp),q),Math.min(baixo(q),y-.004),y,meia(q)*.94];});
  // ---------- asa, cauda, pernas
  const pu=cm(o.asa.punho),po=cm(o.asa.ponta),peitoZ=(()=>{let m=-1e9;for(let u=.3;u<.72;u+=.01){const s_=curva(corpo,u);if(Math.min(s_[1],s_[3])<=pu[1]&&Math.max(s_[1],s_[3])>=pu[1]-.3*LW)m=Math.max(m,s_[2]);}return m;})(),dl=Math.hypot(po[0]-pu[0],po[1]-pu[1]),dir=[(po[0]-pu[0])/dl,(po[1]-pu[1])/dl],sec=(M.sec||M.asa*.8)/M.asa,f=LW/6.42;
  const cb=cm(o.cauda.base),cp=cm(o.cauda.ponta),cl=Math.hypot(cp[0]-cb[0],cp[1]-cb[1]),TC=M.cauda/10,nr=o.cauda.n||12;
  // a base da cauda entra no corpo o bastante para a pena mais longa ter a medida real
  const P=o.perna||{},inc=(P.incl??(o.chao?14:40))*PI/180,q=(P.dedos||1)*T/1.59,rq=(P.grosso||1)*(.6*q+.4*f),x=(P.x||.62)*conta(5)[4]*.62,cal=[-T*Math.sin(inc),T*Math.cos(inc)+.07*rq],quadril=conta(4.4),jy=Math.max(cal[1]+.45*T,lerp(quadril[3],quadril[1],.30)),jz=lerp(cal[0],Math.max(cal[0]+.25*T,(quadril[0]+quadril[2])/2),.75);
  const eixo=(()=>{const a=conta(5.2),d=conta(1.6);return Math.atan2((a[1]+a[3]-d[1]-d[3])/2,(a[0]+a[2]-d[0]-d[2])/2)*180/PI;})();
  const pluma=(k,t,p,jj)=>{
    const w=peso(k),r0=[p.z*E+px0,py0-p.y*E];let xy=r0;if(G&&w){const a=ang*w,X=r0[0]-G.eixo[0],Y=r0[1]-G.eixo[1];xy=[G.eixo[0]+X*Math.cos(a)-Y*Math.sin(a),G.eixo[1]+X*Math.sin(a)+Y*Math.cos(a)];}
    const jt=(o.tremido??.09)*e6*E,Q={x:xy[0]+jj*jt,y:xy[1]+jj*jt*.8,k:k+jj*(o.ruidoPerfil??.3),t,lado:Math.abs(p.x)*E,r:H(k*31,t*17),r2:H(k*77,t*51),dorso:t<1.25,j:jj},asaSobre=t>.8&&t<1.2&&k>3.4&&k<7.9,v=o.cor(asaSobre?{...Q,t:.8,dorso:true}:Q),ob=Array.isArray(v)&&(v.length===2)&&(typeof v[0]!=='number'||v[0]>1||v[1]>1)?{cor:v[0],ponta:v[1]}:typeof v==='number'||Array.isArray(v)?{cor:v}:v;
    const co=cor(ob.cor),pt=ob.ponta==null?mix(co,co.map(z=>Math.min(1,z*1.14+.006)),1):cor(ob.ponta);
    const barriga=t>1.45||k<2&&t>1.2;let La=barriga?1.05:.92,Wa=barriga?.40:.56,cel=barriga?['solta1','solta2','flanco2','flanco1'][Math.floor(H(k*9,t*7)*4)]:Q.r>.5?'corpo1':'corpo3',lift=.055,sobre=0;
    if(k<1.6){La=.72;lift=.02;}
    // escapulares e lados do peito passam por cima do começo da asa
    if(t>.36&&t<1.2&&k>3.4&&k<8.2){cel='corpo2';La=1.0;Wa=.62;sobre=.42*sm(.36,.5,t)*sm(1.2,1,t)*sm(3.4,4.2,k)*sm(8.2,7.5,k)*(o.escapular??1);}
    else if(k>6.3&&k<8.8&&t>=.8&&t<1.75)sobre=.24*sm(6.3,7.1,k)*sm(8.8,8,k)*sm(.8,1,t)*sm(1.75,1.45,t)*(o.peitoral??1);
    const h=sm(7.6,10.4,k);La=lerp(La,.36,h);Wa=lerp(Wa,.15,h);if(k>13){const z=sm(13,15,k);La*=1-.5*z;Wa*=1-.4*z;}if(k>9.4)cel=H(k*13,t*29)>.5?'cabeca1':'cabeca2';if(k>8&&k<11&&t<1.4)La*=1.2;if(k>8)lift=.07;
    const R={amostras:ob.amostras,cor:co,ponta:pt,L:La*e6*(ob.L??1),W:Wa*e6*(ob.W??1),cel:ob.cel||cel,lift:ob.lift??lift,giro:0,sobre:sobre*f*(ob.sobre??1)};if(ob.L===0)R.L=0;return R;};
  const A=o.asa,ped=P.cor||[c(0x3b3e44),c(0x666a72)],dd=P.garra||1,dedo=(co,ra,an,dx,dz,un,tras)=>({c:co*q,r:ra*rq,ang:an,dx:dx*rq*1.1,dz:dz*rq,...(tras&&{tras:true}),unha:un*q*dd});
  return {
    chave:o.chave,nome:o.nome,cientifico:o.cientifico,semente:o.semente||7,claro:o.claro,...(o.chao&&{chao:true}),corpo,idx:{corpo:3,peito:5.4,p1:8,p2:9.2,cab:10.6,...o.idx},densidade:1.04*(o.densidade||1),dens1:.76*(o.dens1||1),passo:.34,rabada:9*f,pluma,cheio,escamas:o.escamas,desenho:o.desenho,padraoContinuo:o.padraoContinuo,
    asa:{externas:A.externas,comp:LW,dir,punho:(()=>{const d=Math.max(0,pu[0]-(peitoZ-(A.recuo??.27)*LW));return[pu[0]+dir[0]*d,pu[1]+dir[1]*d];})(),xPonta:(A.abre||.36)*f,camada:.013,ombro:[.02,.13],largP:(A.largP||.087)*LW,largS:.128*LW,largT:.143*LW,
      primarias:j.prim.map((v,i)=>[0,v,[.050,.046,.042,.038,.034,.028,.022,.015,.007,0][i]]),
      secundarias:Array.from({length:o.asa.sec||6},(_,i)=>[0,Math.min(sec,j.prim[0]-.015)-.015*i,.052+.0136*i*(5/((o.asa.sec||6)-1))]),
      terciarias:[0,1,2].map(i=>[0,Math.min(sec,j.prim[0]-.015)*[.90,.81,.70][i]*(A.terc||1),.138+.018*i]),leque:[-2,22,82],
      corMaior:cor(A.maior),corMaiorP:cor(A.maiorP??A.maior),corMedia:cor(A.media),corMenor:cor(A.menor),corForro:cor(A.forro??0x8f9896),corBase:cor(A.base??A.maiorP??A.maior)},corBraco:A.braco||[.3,.3,.3],
    cauda:{n:nr,dir:[(cp[0]-cb[0])/cl,(cp[1]-cb[1])/cl],base:cb,comp:TC,larg:o.cauda.larg||TC*.148,fechada:o.cauda.fechada??.75,perfil:o.cauda.perfil||(m=>1-.03*m*m),telha:o.cauda.telha??.30,pilha:2.2},
    bico:{charneira:[b.cima[0]-.12*L,b.boca[1]],quina:B.quina||.74,alto:B.alto||.82,res:40,sup:B.maxila??supB,inf:B.mandibula??infB,cor:B.cor,boca:q=>mix(c(B.dentro||0xc9706a),c(0x3a2424),sm(.35,.95,q)),lingua:c(0xb56a62),narina:B.narina===0?undefined:{s:.27,v:.95,r:.16*w0,...B.narina}},
    olho:{u:ol[1]*(n-1),t:ol[2],r,fundo:O.fundo??.64,frente:O.frente??-.05,livre:O.livre||1,pupila:O.pupila||.6,iris:.93,cPup:[.003,.003,.003],cIris1:c(O.iris?.[0]??0x160d08),cIris2:c(O.iris?.[1]??0x2a1a10),cAnel:c(0x0b0807),cEscl:c(0x120e0c),anelR:O.anel||1.2,anelFundo:O.anelFundo??.62,abre:.86,achata:.94,cBorda:c(O.borda??0x14110f),cAnelPele:c(O.pele??0x25211e),cPalpebra:c(O.palpebra??0x4a4540)},
    poleiro:o.chao?1000:(P.poleiro||.5*Math.min(1.6,Math.max(.8,q))),...(o.chao&&{recolhe:o.recolhe??[60,14,72]}),
    perna:{x,calX:.12*T,cal,joelho:[jz,jy,x*1.25],penas:P.penas??(o.chao?.42:0),coxaR:(P.coxa||1)*.42*Math.sqrt(f*q)*1.15,tarsoR:.078*rq,coxaL:.66*f,corCoxa:cor(P.calcao??0x808080),cor:(u,ox)=>mix(cor(ped[0]),cor(ped[1]),.5+.5*ox.y),corUnha:c(P.unha??0x26272b),dedo:{r:.075*rq},
      dedos:P.zigo?[dedo(.62,.08,-.30,-.05,-.03,.34,true),dedo(.80,.075,-.18,-.05,.03,.36),dedo(1.05,.08,.18,.05,.03,.38),dedo(.92,.075,.30,.05,-.03,.38,true)]:[dedo(.72,.080,.05,.025,-.03,.42,true),dedo(.74,.066,-.36,-.05,.02,.30),dedo(1.04,.070,0,0,.03,.34),dedo(.80,.064,.34,.05,.02,.29)]},
    ...(o.cerdas&&{cerdas:o.cerdas,crista:o.crista,tufo:o.tufo}),pintas:o.pintas,
    canto:{incl:2,...(SONS[o.chave]||{dur:2,s:[[.3,.5,.8],[.7,.95,1],[1.1,1.4,.9]]}),...o.canto},
    mov:{incl:eixo+3,cab:-eixo-4,cauda:3,amp:j.amp,meio:j.meio,hz:j.hz,...(j.flaps&&{flaps:j.flaps,ciclos:j.ciclos}),...(j.leque&&{leque:j.leque}),...o.mov},
    ...(o.anda&&{anda:{dur:.30*Math.sqrt(T/2),larg:1.15*T,apoio:.58,ergue:.36*T,baixa:.10*T,cabeca:.22*T,incl:3,joelho:.11*T,balanco:.8,...(o.anda.pula&&{apoio:.46,dur:.26*Math.sqrt(T/2),larg:1.0*T,baixa:.17*T,cabeca:0,incl:2,ergue:.42*T}),...o.anda},come:'auto'}),
    ficha:o.ficha
  };
}
