// Atlas de penas 2048², pintado por código: cor (sRGB + alfa) e relevo. Nenhuma foto entra aqui.
export const LADO=2048;
const cel=(x,y,w,h)=>({x,y,w,h});
export const CEL={
  primaria:cel(0,0,256,1024),secundaria:cel(256,0,256,1024),terciaria:cel(512,0,256,1024),
  retriz:cel(768,0,256,1024),retrizFora:cel(1024,0,256,1024),primariaFora:cel(1280,0,256,1024),
  solta1:cel(1536,0,256,512),solta2:cel(1792,0,256,512),flanco1:cel(1536,512,256,512),flanco2:cel(1792,512,256,512),
  coberta1:cel(0,1024,256,512),coberta2:cel(256,1024,256,512),corpo1:cel(512,1024,256,512),corpo2:cel(768,1024,256,512),
  corpo3:cel(1024,1024,256,512),cabeca1:cel(1280,1024,256,512),cabeca2:cel(1536,1024,256,512),cerda:cel(1792,1024,256,512),
  escama:cel(0,1536,512,512),ruga:cel(512,1536,512,512),bico:cel(1024,1536,512,512),liso:cel(1536,1536,512,512)
};
const fr=v=>v-Math.floor(v),H=(a,b=0)=>fr(Math.sin(a*127.1+b*311.7)*43758.5453),sm=(a,b,v)=>{v=Math.min(1,Math.max(0,(v-a)/(b-a)));return v*v*(3-2*v);};
const N=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),u=sm(0,1,x-i),v=sm(0,1,y-j);return (H(i,j)*(1-u)+H(i+1,j)*u)*(1-v)+(H(i,j+1)*(1-u)+H(i+1,j+1)*u)*v;};
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
export function pintar(esp,pigmento){
  const fino=esp.detalheNatural;
  const n=LADO*LADO,cor=new Uint8Array(n*4),alt=new Float32Array(n);
  // pena: q = -1 (borda de ataque) .. 1; s = 0 (base) .. 1 (ponta)
  function pena(c,sem,o){
    const {raq=0,barba=5,ang=1,rasga=.05,solta=0,ponta=.16,base=.12,larg=.94,emarg=0,pinta,fio=1}=o,W=c.w/2;
    for(let j=0;j<c.h;j++)for(let i=0;i<c.w;i++){
      const s=1-(j+.5)/c.h,q=(i+.5)/W-1,r0=raq*(1-s*.55)+Math.sin(s*2.6)*.03,d=q-r0,l=d<0?-1:1,ad=Math.abs(d);
      const meia=l<0?larg+r0:larg-r0,px=ad*W;
      // coordenada ao longo da raque de onde sai a barba que passa neste ponto (barbas curvam para a ponta)
      const rel=Math.min(1,ad/meia),sai=s*c.h-px*ang*(1-.25*rel)+(fino?rel*(1.65*Math.sin(s*31+sem)+.67*Math.sin(s*69+l)):0),k=Math.floor(sai/barba),f=sai/barba-k,s0=Math.max(0,sai/c.h);
      const perf=Math.min(1,Math.pow(Math.max(0,s)/base,.55))*Math.pow(Math.max(0,1-Math.pow(Math.max(0,(s-(1-ponta))/ponta),2.1)),.5)*(l<0&&emarg?1-emarg*sm(.45,.62,s):1);
      const grupo=N(k*.13,sem+l*9),comp=1-rasga*(H(k,sem+l)*.6+grupo*.8);
      let a=sm(0,.035,perf*comp-rel*(1-0*s0));
      // fendas entre barbas
      if(H(Math.floor(k/7),sem*3+l)>.86&&k%7===3)a*=1-sm(.45,.75,rel);
      // borda solta: as barbas viram fios
      const zona=1-solta;if(solta&&rel>zona*perf){const t=(rel-zona*perf)/Math.max(.02,solta),larguraFio=.62*(1-t*.75)*fio;a*=sm(larguraFio+.22,larguraFio,Math.abs(f-.5)*2)*(H(k,sem+5)>t*.55?1:.0);}
      const pe=Math.max(0,1-ad*W/(2.6-1.7*s));if(s<.985)a=Math.max(a,sm(0,.5,pe)*(s<1-ponta*.35?1:0));
      const fioL=.5+.5*Math.cos((f-.5)*6.283),v=.9+.1*fioL-.05*H(k,sem+2)+.05*(grupo-.5);
      const p=pinta?pinta(q,s,rel,l,N(q*3+sem,s*9)):[1,1,1];
      // Sulcos finos seguem as barbas. A base é sombreada pelas penas sobrepostas.
      const fibrila=fino&&barba>=9?Math.cos(12.566*f+.53*grupo):0;
      const luz=v*(1+.028*fibrila)*(fino?.93+.07*sm(.12,.76,s):1)*(1-.10*sm(.6,1,rel)*(l>0?1:0)),o2=((c.y+j)*LADO+c.x+i),raque=sm(0,.6,pe);
      for(let m=0;m<3;m++)cor[o2*4+m]=255*Math.min(1,Math.max(0,p[m]*luz*(1-raque*(o.raqueEsc??.22))));
      cor[o2*4+3]=255*Math.min(1,a);
      alt[o2]=fibrila*.115+fioL*.55+raque*3.2+(1-rel*rel)*2.2+grupo*.5;
    }
  }
  const P=esp.pintas;
  pena(CEL.primaria,1,{raq:-.42,rasga:.04,ponta:.15,pinta:P.primaria,emarg:.12});
  pena(CEL.primariaFora,2,{raq:-.56,rasga:.04,ponta:.2,pinta:P.primariaFora??P.primaria,emarg:.3});
  pena(CEL.secundaria,3,{raq:-.28,rasga:.05,ponta:.09,pinta:P.secundaria});
  pena(CEL.terciaria,4,{raq:-.1,rasga:.06,ponta:.17,pinta:P.terciaria});
  pena(CEL.retriz,5,{raq:-.05,rasga:.07,ponta:.07,pinta:P.retriz,base:.3});
  pena(CEL.retrizFora,6,{raq:-.38,rasga:.06,ponta:.08,pinta:P.retriz,base:.3});
  pena(CEL.coberta1,7,{rasga:.07,ponta:.34,barba:4.5,pinta:P.coberta,raq:-.12});
  pena(CEL.coberta2,8,{rasga:.09,ponta:.4,barba:4.5,pinta:P.coberta,raq:.05});
  const c=q=>[1,1,1].map(()=>q),corpo=(q,s)=>c(.80+.2*sm(.2,.85,s));
  pena(CEL.corpo1,9,{rasga:.2,ponta:.46,barba:9,solta:.34,pinta:corpo,raqueEsc:.05});
  pena(CEL.corpo2,10,{rasga:.24,ponta:.5,barba:10,solta:.42,pinta:corpo,raqueEsc:.05,ang:1.3});
  pena(CEL.corpo3,11,{rasga:.22,ponta:.42,barba:9,solta:.38,pinta:corpo,raqueEsc:.05,ang:1.1});
  pena(CEL.cabeca1,12,{rasga:.42,ponta:.62,barba:17,solta:.6,pinta:corpo,ang:2.2,raqueEsc:.04});
  pena(CEL.cabeca2,13,{rasga:.46,ponta:.66,barba:20,solta:.68,pinta:corpo,ang:2.6,raqueEsc:.04});
  pena(CEL.solta1,14,{rasga:.42,ponta:.5,barba:15,solta:.72,pinta:corpo,ang:1.9,raqueEsc:.03});
  pena(CEL.solta2,15,{rasga:.44,ponta:.55,barba:17,solta:.8,pinta:corpo,ang:2.2,raqueEsc:.03});
  pena(CEL.flanco1,16,{rasga:.34,ponta:.45,barba:13,solta:.55,pinta:corpo,ang:1.5,raqueEsc:.04});
  pena(CEL.flanco2,17,{rasga:.36,ponta:.5,barba:14,solta:.62,pinta:corpo,ang:1.7,raqueEsc:.04});
  const cheio=(c,fn)=>{for(let j=0;j<c.h;j++)for(let i=0;i<c.w;i++){const [v,h,a=1]=fn((i+.5)/c.w,(j+.5)/c.h),o=((c.y+j)*LADO+c.x+i);cor[o*4]=cor[o*4+1]=cor[o*4+2]=255*Math.min(1,v);cor[o*4+3]=255*a;alt[o]=h;}};
  cheio(CEL.cerda,(x,y)=>{const m=.5+.12*Math.sin(y*2.2);return[1,0,sm(.13*y+.02,0,Math.abs(x-m))];});
  // Nas espécies sem cerdas, a mesma célula pode receber a plumagem contínua.
  if(pigmento){
    if(esp.cerdas)throw Error('A plumagem contínua precisa da célula de cerdas livre');
    const c=CEL.cerda;
    for(let j=0;j<c.h;j++)for(let i=0;i<c.w;i++){
      const desvio=2.4*(N(i*.38,j*.16)-.5);
      const u=limitar(1-(j-1+desvio)/(c.h-3)),t=Math.PI*limitar((i-1+desvio)/(c.w-3));
      const rgb=pigmento(u,t),k=(c.y+j)*LADO+c.x+i;
      const ruido=N(i*.43,j*.18);
      for(let a=0;a<3;a++){
        const v=rgb[a]*(.84+.28*ruido);
        cor[4*k+a]=255*Math.min(1,v<=.0031308?12.92*v:1.055*v**(1/2.4)-.055);
      }
      cor[4*k+3]=255;alt[k]=ruido*.9;
    }
    function limitar(v){return Math.max(0,Math.min(1,v));}
  }
  // tarso: escudos largos na frente, reticulado atrás
  cheio(CEL.escama,(x,y)=>{const nl=9,l=Math.floor(y*nl),fy=y*nl-l,co=2+(l%2),fx=fr(x*6+(l%2)*.5+.15*N(x*9,y*9)),b=Math.min(sm(0,.13,fy),sm(1,.9,fy),.35+.65*Math.min(sm(0,.1,fx),sm(1,.9,fx)));return[.62+.38*b+.1*(N(x*30,y*30)-.5),b*9+N(x*40,y*40)*1.2];});
  cheio(CEL.ruga,(x,y)=>{const a=N(x*22+3*N(x*7,y*7),y*22),b=N(x*50,y*50+9),v=1-Math.abs(a*2-1);return[.78+.25*(1-v)+.06*b,(1-v)*7+b*2];});
  cheio(CEL.bico,(x,y)=>{const f=N(x*70,y*3),g=N(x*18+7,y*2.5),m=N(x*14,y*14);return[.9+.06*f+.06*(g-.5)+.05*m,f*.7+g*1.1+(fino?.38*N(x*140,y*8):0)];});
  cheio(CEL.liso,()=>[1,0]);
  // mapa normal, sem atravessar a borda da célula
  const nor=new Uint8Array(n*4);nor.fill(255);
  for(const c of Object.values(CEL))for(let j=0;j<c.h;j++)for(let i=0;i<c.w;i++){const X=v=>c.x+Math.min(c.w-1,Math.max(0,v)),Y=v=>c.y+Math.min(c.h-1,Math.max(0,v)),A=(x,y)=>alt[Y(y)*LADO+X(x)];
    const gx=(A(i+1,j)-A(i-1,j))*.5,gy=(A(i,j+1)-A(i,j-1))*.5,k=1/Math.hypot(gx,gy,1.6),o=((c.y+j)*LADO+c.x+i)*4;nor[o]=127.5*(1-gx*k)+.5;nor[o+1]=127.5*(1+gy*k)+.5;nor[o+2]=127.5*(1+1.6*k)+.5;}
  return{cor,nor};
}
export {sm,N,H,mix};
