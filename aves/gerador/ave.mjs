// Constrói uma ave em centímetros: frente +Z, cima +Y, esquerda da ave +X, topo do poleiro em y=0 entre os pés.
import {Vector3 as V,Quaternion as Q,Matrix4 as M} from 'three';
import {CEL,LADO,sm,H,mix} from './atlas.mjs';
const PI=Math.PI,cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),lerp=(a,b,t)=>a+(b-a)*t;
export const MAT={pluma:0,pele:1,bico:2,olho:3};
export function curva(T,t){const n=T.length-1,x=cl(t)*n,i=Math.min(n-1,Math.floor(x)),f=x-i,a=T[Math.max(0,i-1)],b=T[i],c=T[i+1],d=T[Math.min(n,i+2)];return b.map((_,k)=>.5*(2*b[k]+(c[k]-a[k])*f+(2*a[k]-5*b[k]+4*c[k]-d[k])*f*f+(3*b[k]-a[k]-3*c[k]+d[k])*f*f*f));}
const lin=h=>[16,8,0].map(b=>{const c=((h>>b)&255)/255;return c<=.04045?c/12.92:((c+.055)/1.055)**2.4;});
export const hex=lin;
class Malha{constructor(){this.p=[];this.n=[];this.uv=[];this.c=[];this.j=[];this.w=[];this.i=[];}
  v(p,n,uv,c,js){this.p.push(p.x,p.y,p.z);const l=Math.hypot(n.x,n.y,n.z)||1;this.n.push(n.x/l,n.y/l,n.z/l);this.uv.push(uv[0],uv[1]);this.c.push(c[0],c[1],c[2],c[3]??1);const a=[0,0,0,0],b=[0,0,0,0];js=js.filter(x=>x[1]>.004).sort((x,y)=>y[1]-x[1]).slice(0,4);const s=js.reduce((t,x)=>t+x[1],0);js.forEach((x,k)=>{a[k]=x[0];b[k]=x[1]/s;});this.j.push(...a);this.w.push(...b);return this.p.length/3-1;}
  grade(nu,nv,fn,inv=false,fecha=false){const b=this.p.length/3;for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++)fn(i/nu,j/nv,i,j);for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const a=b+i*(nv+1)+j,c=a+nv+1;inv?this.i.push(a,a+1,c,c,a+1,c+1):this.i.push(a,c,a+1,c,c+1,a+1);}}
}
const uvc=(c,u,v)=>[(c.x+1.5+u*(c.w-3))/LADO,(c.y+1.5+(1-v)*(c.h-3))/LADO];

export function construir(E){
  // ---------- superfície do corpo: contornos dorsal e ventral traçados das fotos ----------
  const S=E.corpo,nS=S.length-1,dRabo=new V(0,E.cauda.dir[1],E.cauda.dir[0]).normalize(),sec=u=>curva(S,u);
  const bruto=(u,t)=>{const[Dz,Dy,Vz,Vy,w]=sec(u),cz=(Dz+Vz)/2,cy=(Dy+Vy)/2,c=Math.cos(t),s=Math.sin(t),e=E.cheio||.92,k=Math.sign(c)*Math.abs(c)**e;return new V(w*Math.sign(s)*Math.abs(s)**e,cy+(Dy-cy)*k,cz+(Dz-cz)*k);};
  const P=(u,t)=>{if(u>=0)return bruto(Math.min(u,1),t);return bruto(0,t).addScaledVector(dRabo,-u*E.rabada);};
  const Pu=(u,t)=>P(u+.004,t).sub(P(u-.004,t)).divideScalar(.008),Pt=(u,t)=>P(u,t+.01).sub(P(u,t-.01)).divideScalar(.02);
  const Nn=(u,t)=>{const n=Pu(u,t).cross(Pt(u,t));return n.normalize();};// para fora
  {const n=Nn(.5,PI/2);if(n.x<0)throw Error('normal invertida');}
  const eixo=u=>{const[Dz,Dy,Vz,Vy]=sec(u);return new V(0,(Dy+Vy)/2,(Dz+Vz)/2);};
  // ---------- ossos ----------
  const ossos=[],ix={};const osso=(nome,pai,pos)=>{ix[nome]=ossos.length;ossos.push({nome,pai,pos:[pos.x,pos.y,pos.z]});return ix[nome];};
  const U=E.idx,ue=k=>eixo(k/nS);
  osso('raiz',null,new V());osso('corpo','raiz',ue(U.corpo));osso('peito','corpo',ue(U.peito));osso('pescoco1','peito',ue(U.p1));osso('pescoco2','pescoco1',ue(U.p2));osso('cabeca','pescoco2',ue(U.cab));osso('cauda','corpo',ue(.35));
  const pesoCorpo=u=>{const k=u*nS,L=[['corpo',U.corpo+.6],['peito',(U.peito+U.p1)/2],['pescoco1',(U.p1+U.p2)/2],['pescoco2',U.cab],['cabeca',99]],r=[];let resto=1;
    if(k<1.1){const q=sm(1.1,-.6,k)*.85;r.push([ix.cauda,q]);resto-=q;}
    let ac=0;for(const[n,f]of L){const q=n==='cabeca'?1:sm(f+1.05,f-1.05,k),p=Math.max(0,q-ac);ac=Math.max(ac,q);r.push([ix[n],p*resto]);}return r;};
  // ---------- lençol da asa dobrada: x(z,y) por fora do corpo ----------
  const A=E.asa,LW=A.comp,dA=new V(0,A.dir[1],A.dir[0]).normalize(),nA=new V(0,-dA.z,dA.y);if(nA.y<0)nA.negate();
  const W0=new V(0,A.punho[1],A.punho[0]),ab=(a,b)=>W0.clone().addScaledVector(dA,a*LW).addScaledVector(nA,b*LW);
  const g={h:LW/70,z0:1e9,y0:1e9,z1:-1e9,y1:-1e9};for(const a of[-.35,1.15])for(const b of[-.3,.55]){const p=ab(a,b);g.z0=Math.min(g.z0,p.z);g.z1=Math.max(g.z1,p.z);g.y0=Math.min(g.y0,p.y);g.y1=Math.max(g.y1,p.y);}
  g.nz=Math.ceil((g.z1-g.z0)/g.h)+1;g.ny=Math.ceil((g.y1-g.y0)/g.h)+1;let X=new Float32Array(g.nz*g.ny).fill(-1);
  for(let i=0;i<=700;i++)for(let j=0;j<=260;j++){const p=P(i/700,j/260*PI),a=Math.round((p.z-g.z0)/g.h),b=Math.round((p.y-g.y0)/g.h);if(a>=0&&b>=0&&a<g.nz&&b<g.ny)X[b*g.nz+a]=Math.max(X[b*g.nz+a],p.x);}
  {const fixo=X.map(v=>v>=0?1:0),x0=A.xPonta;let Y=X.map(v=>v>=0?v:x0);const borra=(k,livre)=>{for(let q=0;q<k;q++){const Z=Y.slice();for(let b=0;b<g.ny;b++)for(let a=0;a<g.nz;a++){const o=b*g.nz+a;if(!livre&&fixo[o])continue;const e=Y[b*g.nz+Math.max(0,a-1)],d=Y[b*g.nz+Math.min(g.nz-1,a+1)],c=Y[Math.max(0,b-1)*g.nz+a],f=Y[Math.min(g.ny-1,b+1)*g.nz+a];Z[o]=(e+d+c+f)/4*(livre?1:.993)+(livre?0:.007*x0);}Y=Z;}};
    borra(220,false);const B=Y.slice();borra(70,true);Y=Y.map((v,i)=>fixo[i]?Math.min(Math.max(v,B[i]),v+.22*E.asa.comp/11.2):v);borra(14,true);X=Y;}
  const len=(z,y)=>{const a=cl((z-g.z0)/g.h,0,g.nz-1.001),b=cl((y-g.y0)/g.h,0,g.ny-1.001),i=a|0,j=b|0,f=a-i,h=b-j,q=(m,n)=>X[(j+n)*g.nz+i+m];return(q(0,0)*(1-f)+q(1,0)*f)*(1-h)+(q(0,1)*(1-f)+q(1,1)*f)*h;};
  const lenN=(z,y)=>{const e=g.h*1.2;return new V(1,-(len(z,y+e)-len(z,y-e))/(2*e),-(len(z+e,y)-len(z-e,y))/(2*e)).normalize();};
  const noLen=(p,off)=>{const q=new V(len(p.z,p.y),p.y,p.z);return q.addScaledVector(lenN(p.z,p.y),off);};
  // ---------- rêmiges ----------
  const nP=A.primarias.length,nS2=A.secundarias.length,nT=A.terciarias.length,R=[];const esc=LW/11.2;
  A.primarias.forEach(([comp,tipA,tipB],i)=>R.push({n:'p'+(i+1),pai:'mao',tipo:i>=nP-(A.externas??2)?'primariaFora':'primaria',larg:A.largP*(i>nP-3?.88:1),a0:[.012+.15*i/(nP-1),.012+.012*(1-i/(nP-1))],a1:[tipA,tipB],r:nP-1-i,k:i/(nP-1),grupo:'P'}));
  A.secundarias.forEach(([comp,tipA,tipB],i)=>R.push({n:'s'+(i+1),pai:'ulna',tipo:'secundaria',larg:A.largS,a0:[lerp(.0,.2,i/(nS2-1)),lerp(.0,.125,i/(nS2-1))],a1:[tipA,tipB],r:nP+3+i,k:i/(nS2+nT-1),grupo:'S'}));
  A.terciarias.forEach(([comp,tipA,tipB],i)=>R.push({n:'t'+(i+1),pai:i<1?'ulna':'umero',tipo:'terciaria',larg:A.largT,a0:[.225+.025*i,.142+.012*i],a1:[tipA,tipB],r:nP+nS2+4+i*1.6,k:(i+nS2)/(nS2+nT-1),grupo:'T'}));
  const quadro=(dir,nor)=>{const d=dir.clone().normalize(),n=nor.clone().addScaledVector(d,-nor.dot(d)).normalize(),l=new V().crossVectors(d,n);return new Q().setFromRotationMatrix(new M().makeBasis(d,n,l));};
  // asa aberta, no referencial do corpo em repouso: x para fora, eixo do corpo, dorso
  const o6=ue(5.2),o2=ue(1.6),AX=o6.clone().sub(o2).normalize(),DO=new V(0,AX.z,-AX.y);if(DO.y<0)DO.negate();const LAT=new V(1,0,0);
  const ombroF=noLen(ab(A.ombro[0],A.ombro[1]),0),ombro=new V(ombroF.x*.58,ombroF.y,ombroF.z);
  const ab3=(l,f,u=0)=>ombro.clone().addScaledVector(LAT,l*LW).addScaledVector(AX,f*LW).addScaledVector(DO,u*LW);
  const J={umero:{f:[ombro,noLen(ab(.27,.155),-.1*esc)],s:[ombro,ab3(.2,-.15)]},ulna:{f:[noLen(ab(.27,.155),-.1*esc),noLen(ab(-.01,.02),-.1*esc)],s:[ab3(.2,-.15),ab3(.52,.03)]},mao:{f:[noLen(ab(-.01,.02),-.1*esc),noLen(ab(.17,.01),-.1*esc)],s:[ab3(.52,.03),ab3(.70,-.02)]}};
  const abre={},reg=(nome,pai,pf,qf,ps,qs)=>{// pose aberta como transformação de mundo em relação à de ligação
    abre[nome]={pai,pf:pf.clone(),ps:ps.clone(),q:qs.clone().multiply(qf.clone().invert())};};
  for(const lado of[1,-1]){const sf=lado>0?'_e':'_d',mx=p=>new V(p.x*lado,p.y,p.z);
    osso('umero'+sf,'peito',mx(J.umero.f[0]));osso('ulna'+sf,'umero'+sf,mx(J.ulna.f[0]));osso('mao'+sf,'ulna'+sf,mx(J.mao.f[0]));
    for(const r of R)osso(r.n+sf,r.pai+sf,mx(noLen(ab(...r.a0),0)));}
  for(const k of['umero','ulna','mao']){const pai={umero:'peito',ulna:'umero',mao:'ulna'}[k];reg(k,pai,J[k].f[0],quadro(J[k].f[1].clone().sub(J[k].f[0]),lenN(J[k].f[0].z,J[k].f[0].y)),J[k].s[0],quadro(J[k].s[1].clone().sub(J[k].s[0]),DO));}
  for(const r of R){const a=noLen(ab(...r.a0),0),t=noLen(ab(...r.a1),0),qf=quadro(t.clone().sub(a),lenN((a.z+t.z)/2,(a.y+t.y)/2));let anc,ang;
    if(r.grupo==='P'){anc=ab3(lerp(.53,.70,r.k),lerp(.02,-.02,r.k));ang=lerp(A.leque[1],A.leque[2],Math.pow(r.k,.92));}
    else if(r.grupo==='S'){const q=r.k*(nS2+nT-1)/(nS2-1);anc=ab3(lerp(.51,.25,q),lerp(.015,-.15,q));ang=lerp(A.leque[1]-4,A.leque[0],q);}
    else{const q=+r.n[1];anc=ab3(.262-.05*q,-.152+.012*q);ang=A.leque[0]-3*q;}
    ang*=PI/180;const dir=AX.clone().multiplyScalar(-Math.cos(ang)).addScaledVector(LAT,Math.sin(ang)).addScaledVector(DO,-.03);
    const roll=.1;const nor=DO.clone().addScaledVector(new V().crossVectors(dir,DO),-roll);
    reg(r.n,r.pai,a,qf,anc,quadro(dir,nor));}
  // ---------- cauda ----------
  const C=E.cauda,dC=new V(0,C.dir[1],C.dir[0]).normalize(),nC=new V(0,dC.z,-dC.y);if(nC.y<0)nC.negate();const cB=new V(0,C.base[1],C.base[0]);
  const ret=[];for(let i=0;i<C.n;i++){const k=(i-(C.n-1)/2),l=Math.sign(k)||1,m=Math.abs(k)-.5;ret.push({n:'r'+(i+1),k,l,m});osso('r'+(i+1),'cauda',cB.clone().add(new V(k*C.larg*.07,0,0)));}
  // ---------- mandíbula, olhos, pálpebras ----------
  const B=E.bico;osso('mandibula','cabeca',new V(0,B.charneira[1],B.charneira[0]));
  const O=E.olho,uo=O.u/nS,olho=l=>{const n=Nn(uo,O.t),p=P(uo,O.t).addScaledVector(n,-O.r*O.fundo);n.applyAxisAngle(new V(0,1,0),O.frente||-.12);return{p:new V(p.x*l,p.y,p.z),n:new V(n.x*l,n.y,n.z).normalize()};};
  for(const l of[1,-1]){const s=l>0?'_e':'_d',o=olho(l);osso('olho'+s,'cabeca',o.p);osso('palpebra'+s,'cabeca',o.p);}
  // ---------- pernas ----------
  const G=E.perna,Rp=E.poleiro,pes={};
  for(const l of[1,-1]){const s=l>0?'_e':'_d',pe=new V(l*G.x,G.dedo.r*.9,0),cal=new V(l*(G.x+G.calX),G.cal[1],G.cal[0]),joe=new V(l*G.joelho[2],G.joelho[1],G.joelho[0]);
    osso('tibia'+s,'raiz',joe);osso('tarso'+s,'tibia'+s,cal);osso('pe'+s,'tarso'+s,pe);
    const dedos=G.dedos.map((d,i)=>{const rr=Rp+d.r*.75,seg=d.c/3,sent=d.tras?-1:1,pt=(s_,off=0)=>{const a=s_/rr*sent;return new V(pe.x+l*(d.dx+Math.sin(d.ang)*s_),-Rp+(rr+off)*Math.cos(a),(d.dz||0)+(rr+off)*Math.sin(a)*Math.cos(d.ang));};
      const nomes=[0,1,2].map(q=>{const n='dedo'+(i+1)+'_'+(q+1)+s;osso(n,q?'dedo'+(i+1)+'_'+q+s:'pe'+s,pt(q*seg));return n;});return{d,pt,seg,nomes,sent,ang:seg/rr};});pes[s]={l,pe,cal,joe,dedos};}

  // =============== MALHAS ===============
  function lod(nv){
    const K=[1,2.15,4][nv],m=Array.from({length:4},()=>new Malha()),pl=m[0],pele=m[1],bico=m[2],mo=m[3];let semente=1;const rnd=()=>H(semente++,E.semente+nv*77);
    const refl=(p,l)=>l>0?p:new V(-p.x,p.y,p.z);
    // corpo de base, com a cor da plumagem escurecida (só aparece nas frestas)
    // As faixas finas ficam no atlas do nível intermediário, sob as penas de contorno.
    const desenho=nv===1&&E.desenho;
    const nu=[96,40,24][nv],nt=[56,24,18][nv];
    pl.grade(nu,nt,(a,b)=>{const u=a,t=b*2*PI,p=P(u,t),n=Nn(u,t),tt=t>PI?2*PI-t:t,f=E.pluma(u*nS,tt,p,0),esq=nv===2?1:E.claro||lerp(.62,.86,sm(U.peito,U.p1,u*nS));if(desenho){
        const luz=desenho(u*nS,tt)?1:esq;
        pl.v(p,n,uvc(CEL.cerda,tt/PI,u),[luz,luz,luz],pesoCorpo(u));
        return;
      }
      pl.v(p.addScaledVector(n,nv===2?.03*esc:-.02*esc),n,f.L?uvc(CEL.liso,.5,.5):uvc(CEL.ruga,.5+(p.z%2)/5,.5+(p.y%2)/5),f.cor.map(v=>v*esq),pesoCorpo(u));});
    // penas de contorno, cada uma moldada à superfície
    if(nv<2){const dens=E.densidade*(nv?E.dens1||1.02:1);let u=-.02,fila=0;while(u<1){const f0=E.pluma(u*nS,1.5,P(Math.max(0,u),1.5),0),v=Pu(Math.max(.005,u),1.5).length(),L0=Math.max(f0.L,E.perna.dedo.r*2)*K;
        let per=0,ant=P(Math.max(u,0),0);for(let q=1;q<=24;q++){const p=P(Math.max(u,0),q/24*PI);per+=p.distanceTo(ant);ant=p;}
        const n=Math.max(3,Math.round(per/(f0.W*K)*1.75*dens));
        for(let j=0;j<=n;j++)for(const l of[1,-1]){const t=cl((j+(fila%2?.5:0)+(rnd()-.5)*.5)/n,0,1)*PI,uu=u+(rnd()-.5)*.35*L0*.3/v;if(uu>.997||desenho&&desenho(uu*nS,t))continue;
          const p0=P(uu,t),f=E.pluma(uu*nS,t,p0,rnd()-.5);if(!f.L)continue;
          // olho e base do bico ficam livres
          const oo=olho(1);if(p0.distanceTo(oo.p)<O.r*(O.livre||1.05))continue;
          const escama=nv&&E.escamas&&uu*nS>8.2&&uu*nS<10.2;
          const L=f.L*(escama?1:nv?(uu*nS<1.4?1.05:1.65):1)*(.88+.24*rnd()),Wd=f.W*(escama?1.35:K)*(.9+.2*rnd()),Vu=Pu(cl(uu,.004,1),t).length(),Vt=Math.max(.15*esc,Pt(uu,t).length()),ns=nv?2:(f.amostras??(L>1.4*esc?4:3)),nc=nv?2:2,giro=(rnd()-.5)*.22+(f.giro||0),cel=CEL[f.cel],lift=(f.lift??.07)*L,b0=pl.p.length/3,pes_=pesoCorpo(uu),tom=.94+.12*rnd();
          for(let i=0;i<=ns;i++){const s=i/ns,us=uu-L*s/Vu,pesF=uu*nS>U.peito?pesoCorpo(cl(us,0,1)):pes_;for(let k=0;k<=nc;k++){const q=k/nc*2-1,tq=t+(q*Wd*.5+giro*L*s)/Vt,p=P(us,tq),nn=Nn(cl(us,.002,.998),tq);p.addScaledVector(nn,(.012*esc+(f.sobre||0)*Math.min(1,.15+s*1.6)+lift*Math.pow(s,.8)+.05*Wd*(1-q*q)));
              const lat=Pt(cl(us,.002,.998),tq).normalize();nn.addScaledVector(lat,q*.28).addScaledVector(Pu(cl(us,.004,.996),tq).normalize(),-.10*s);
              const ao=E.claro?E.claro+(1-E.claro)*Math.min(1,s*1.5):.78+.22*Math.min(1,s*1.5),cor=f.ponta?mix(f.cor,f.ponta,sm(.55,.95,s)):f.cor;
              // Faixas que atravessam penas vizinhas seguem a superfície, sem o ruído da raiz.
              const pigmento=E.padraoContinuo?.(us*nS,tq)?E.pluma(us*nS,tq,P(us,tq),0).cor:cor;
              pl.v(refl(p,l),refl(nn,l),uvc(cel,(q+1)/2,s),pigmento.map(c=>c*ao*tom),pesF);}}
          for(let i=0;i<ns;i++)for(let k=0;k<nc;k++){const a=b0+i*(nc+1)+k,c=a+nc+1;l>0?pl.i.push(a,a+1,c,c,a+1,c+1):pl.i.push(a,c,a+1,c,c+1,a+1);}
        }
        u+=L0*(E.passo||.36)/v;fila++;}}
    // ---- asa: cartão moldado ao lençol; lado de baixo (q<0) é a borda de ataque
    const cartao=(o)=>{for(const l of[1,-1]){const s0=l>0?'_e':'_d',b0=pl.p.length/3,{a0,a1,larg,off,off1=off,cel,ns,nc,osso:js,cor=[1,1,1],arco=.05,curv=0,inv=false,ao0=.72}=o,c=CEL[cel],A0=ab(...a0),A1=ab(...a1),D=A1.clone().sub(A0),Lg=D.length();D.divideScalar(Lg);let T=new V(0,-D.z,D.y);if(T.y<0&&Math.abs(T.y)>.01)T.negate();
        if(T.dot(nA)<0)T.negate();
        for(let i=0;i<=ns;i++){const s=i/ns;for(let k=0;k<=nc;k++){const q=k/nc*2-1,cen=A0.clone().addScaledVector(D,Lg*s).addScaledVector(T,curv*Lg*Math.sin(s*PI)),pt=cen.addScaledVector(T,q*larg*.5),n=lenN(pt.z,pt.y),x=len(pt.z,pt.y),p=new V(x,pt.y,pt.z).addScaledVector(n,lerp(off,off1,s)+arco*larg*(1-q*q)-(o.tomba||0)*larg*q);
            n.addScaledVector(T,q*.2);const ao=lerp(E.claro?1-(1-ao0)*.35:ao0,1,Math.min(1,s*1.8));pl.v(refl(p,l),refl(n,l),uvc(c,(q+1)/2,s),cor.map(v=>v*ao),js.map(([n_,w])=>[ix[n_+s0],w]));}}
        for(let i=0;i<ns;i++)for(let k=0;k<nc;k++){const a=b0+i*(nc+1)+k,d=a+nc+1;l>0?pl.i.push(a,a+1,d,d,a+1,d+1):pl.i.push(a,d,a+1,d,d+1,a+1);}}};
    const ns=[9,4,1][nv],nc=[4,2,1][nv],ca=A.camada*esc,base=.13*esc;
    for(const r of R){if(nv===2&&r.grupo==='P'&&r.r%2)continue;const lg=r.larg*(nv===2?1.6:1);cartao({a0:r.a0,a1:r.a1,larg:lg,off:base+ca*r.r*.9+(nv===2&&r.grupo==='T'?.2*esc:0),off1:base+ca*r.r*1.0+(nv===2&&r.grupo==='T'?.2*esc:0),cel:r.tipo,ns,nc,osso:[[r.n,1]],tomba:.03,arco:.012,curv:r.grupo==='P'?-.012:.008});}
    if(nv===2)for(const[b0,b1,of]of[[.035,.05,.3],[.11,.11,.42]])cartao({a0:[-.05,b0],a1:[.40,b1],larg:.16*LW,off:of*esc,cel:'coberta1',ns:2,nc:1,osso:[['ulna',1]],arco:0,cor:[b0<.1?A.corMaior:0,A.corMedia,A.corBase,A.corMenor].find(Array.isArray)});
    if(nv<2){
      const dirDe=r=>{const d=[r.a1[0]-r.a0[0],r.a1[1]-r.a0[1]],h=Math.hypot(...d);return d.map(v=>v/h);};
      const fila=(sub,rec,comp,larg,off,tipo,mult,corF)=>{for(let q=0;q<sub.length;q++)for(let x=0;x<mult;x++){const r=sub[q],r2=sub[Math.min(sub.length-1,q+1)],f=x/mult,d=dirDe(r),e=Math.pow(1-(r.grupo==='P'?.5*r.k:0),1),j=(H(q*7+x,off*991)-.5)*.012,re=rec(r),a=[lerp(r.a0[0],r2.a0[0],f)-re+j,lerp(r.a0[1],r2.a0[1],f)+j*.5],L=comp*(.92+.16*H(q+x*3,off*77))*e;
          cartao({a0:a,a1:[a[0]+d[0]*L,a[1]+d[1]*L],larg:larg*LW,off:base+ca*r.r*.9+off*esc*.4,off1:base+ca*r.r+off*esc,cel:tipo+(1+(q+x)%2),ns:nv?2:5,nc:nv?2:4,osso:f?[[r.n,1-f],[r2.n,f]]:[[r.n,1]],cor:(typeof corF==='function'?corF(r):corF)||[1,1,1],tomba:.03,arco:.045,ao0:.6});}};
      const PR=R.filter(r=>r.grupo==='P'),ST=R.filter(r=>r.grupo!=='P'),mu=1,g1=nv?1.5:1;
      fila(PR,r=>.012,.235,.062*g1,.03,'coberta',1,A.corMaiorP);
      fila(ST,r=>.015,.29,.082*g1,.05,'coberta',1,A.corMaior);
      fila(ST,r=>.06+.03*r.k,.19,.068*g1,.10,'coberta',mu,A.corMedia);
      const cm=A.corMenor;
      for(let q=0;q<(nv?3:6);q++){const h=q*(nv?1.7:1);fila(ST,r=>.055+(.010+.026*r.k)*h+.035*r.k,.115-.007*h,.052*g1,.14+.026*h,'coberta',mu,cm);}
      fila(PR.slice(0,5),r=>.045,.12,.05*g1,.09,'coberta',mu,cm);
      // álula
      for(let q=0;q<3;q++)cartao({a0:[-.005+.012*q,.0-.012*q],a1:[.13+.05*(2-q)*.6,-.022-.006*q],larg:.045*LW,off:base+ca*(nP+3)-.01*q*esc,cel:'primaria',ns:nv?2:5,nc:2,osso:[['mao',1]]});
      // forro da asa: por dentro, invisível com a asa dobrada
      const fo=(sub,rec,comp,larg,off)=>{for(const r of sub){const d=dirDe(r),re=Math.min(rec(r),r.a0[0]-.012),tm=.84+.3*H(r.r*3.1,off*501+7);cartao({a0:[r.a0[0]-re,r.a0[1]],a1:[r.a0[0]-re+d[0]*comp,r.a0[1]+d[1]*comp],larg:larg*LW,off:-.05*esc-off*esc-(r.r%3)*.012*esc,off1:-.07*esc-off*esc-(r.r%3)*.02*esc,cel:'corpo'+(1+Math.round(r.r)%2),ns:nv?1:4,nc:nv?2:4,osso:[[r.n,1]],cor:A.corForro.map(v=>v*tm*1.1),arco:-.05,ao0:.8});}};
      const sf=ST.filter(r=>r.k<.62);fo(PR,r=>-.03,.14,.05*g1,0);if(!nv)fo(PR,r=>-.015,.085,.045,.03);fo(sf,r=>.02,.24,.10*g1,0);fo(ST.slice(0,-3).filter(r=>r.k>=.62),r=>-.012,.16,.034,.01);fo(sf,r=>.09+.03*r.k,.2,.1*g1,.01);if(!nv)fo(sf,r=>.15+.06*r.k,.15,.09,.02);
    }
    // esporão do punho
    if(A.esporao&&nv<2){const[cp,re,co]=A.esporao,b=J.mao.f[0],n=lenN(b.z,b.y),f=new V(0,-dA.y,-dA.z).addScaledVector(nA,.35).addScaledVector(n,.25).normalize(),x=new V().crossVectors(f,n).normalize(),y=new V().crossVectors(x,f);for(const l of[1,-1])bico.grade(nv?3:8,nv?5:10,(u,v)=>{const a=v*2*PI,o=x.clone().multiplyScalar(Math.cos(a)).addScaledVector(y,Math.sin(a)),p=b.clone().addScaledVector(f,cp*(u*1.25-.25)).addScaledVector(n,.25*cp*u*u).addScaledVector(o,re*Math.sqrt(1-u*.995));bico.v(refl(p,l),refl(o,l),uvc(CEL.bico,v,u),co,[[ix['mao'+(l>0?'_e':'_d')],1]]);});}
    // braço
    {const seg=[['umero',J.umero.f],['ulna',J.ulna.f],['mao',J.mao.f]];for(const[k,[a,b]]of seg)for(const l of[1,-1]){const s=l>0?'_e':'_d',d=b.clone().sub(a),n=lenN(a.z,a.y),t=new V().crossVectors(d,n).normalize(),n2=new V().crossVectors(t,d).normalize(),rr=.11*esc;if(nv<2)pl.grade(4,nv?4:8,(u,v)=>{const an=v*2*PI,o=t.clone().multiplyScalar(Math.cos(an)).addScaledVector(n2,Math.sin(an)*.55),p=a.clone().addScaledVector(d,lerp(-.03,.95,u)).addScaledVector(o,rr*(u===0||u===1?.4:1));pl.v(refl(p,l),refl(o,l),uvc(CEL.liso,.5,.5),((A.corBase||A.corMenor).map((v,i)=>v*(E.corBraco?.[i]??.2)*(k==='umero'?1.3:1))),[[ix[k+s],1]]);},l<0);}}
    // ---- cauda
    for(const r of ret){if(nv===2&&r.m%2&&C.n>8)continue;const L=C.comp*C.perfil(r.m/(C.n/2-1)),W=C.larg*(nv===2?1.7:1),b0=pl.p.length/3,ns_=[9,4,1][nv],nc_=[4,2,1][nv],cel=CEL[r.m>=C.n/2-1.5?'retrizFora':'retriz'],an=r.k*C.fechada*PI/180,d=dC.clone().applyAxisAngle(nC,-an*1),w=new V().crossVectors(d,nC).normalize();if(w.x*1<0)w.negate();
      // Desnível gradual entre penas de caudas longas, inclusive de perfil.
      if(C.degrau)d.addScaledVector(nC,-C.degrau*r.m).normalize();
      const org=cB.clone().add(new V(r.k*C.larg*.07,0,0)).addScaledVector(nC,-r.m*.022*esc*(C.pilha||1));
      for(let i=0;i<=ns_;i++){const s=i/ns_;for(let k=0;k<=nc_;k++){const q=k/nc_*2-1,p=org.clone().addScaledVector(d,L*s).addScaledVector(w,q*W*.5*lerp(.75,1,sm(0,.35,s))).addScaledVector(nC,.05*W*(1-q*q)-.012*L*s*s-Math.abs(r.k*C.larg*.07+q*W*.5)*C.telha),n=nC.clone().addScaledVector(w,q*.18+Math.sign(r.k)*C.telha);const lead=r.l>0?1-(q+1)/2:(q+1)/2;pl.v(p,n,uvc(cel,lead,s),(C.tonalidade?.(r.m,s)??[1,1,1]).map(v=>v*lerp(.7,1,Math.min(1,s*3))),[[ix[r.n],1]]);}}
      for(let i=0;i<ns_;i++)for(let k=0;k<nc_;k++){const a=b0+i*(nc_+1)+k,c=a+nc_+1;pl.i.push(a,a+1,c,c,a+1,c+1);}}
    // ---- bico: B.sup / B.inf = [z, y_quina(cúlmen ou gônis), y_tômio, meia-largura]
    const casca=(T,sup,js)=>{const na=[B.res||44,18,6][nv],nb=[36,10,5][nv],serra=nv?0:B.serra||0;
      const pt=(s,v)=>{const[z,yq,yt,w]=curva(T,s),a=v*PI,x=Math.cos(a),h=Math.sin(a),e=lerp(B.quina,1,sm(.0,.12,s)*0+0),dente=serra*(h<.12?1:0)*(Math.abs(((s*(B.dentes||1))%1)-.5)*2-.5)*sm(.12,.2,s)*sm(1,.85,s);return new V(w*Math.sign(x)*Math.abs(x)**B.quina,lerp(yt+dente*(sup?-1:1),yq,h**(B.alto||.85)),z);};
      const nrm=(s,v)=>{const e=.006,a=pt(cl(s+e),v).sub(pt(cl(s-e),v)),b=pt(s,cl(v+e)).sub(pt(s,cl(v-e))),n=new V().crossVectors(a,b);const c=curva(T,s),d=pt(s,v).sub(new V(0,(c[1]+c[2])/2,c[0]));if(n.dot(d)<0)n.negate();return n.lengthSq()<1e-9?new V(0,0,1):n;};
      bico.grade(na,nb,(s,v0)=>{const v=lerp(v0,.5-.5*Math.cos(v0*PI),nv?0:.9),p=pt(s,v),n=nrm(s,v);bico.v(p,n,uvc(CEL.bico,v,s),B.cor(s,Math.sin(v*PI),sup,p),js);},!sup);
      // céu da boca / assoalho
      bico.grade(na,nv?2:6,(s,v)=>{const[z,yq,yt,w]=curva(T,s),x=(v*2-1),y=lerp(yt,yq,.38*(1-x*x)*sm(1,.8,s));bico.v(new V(-x*w*.985,y,z),new V(0,sup?-1:1,0),uvc(CEL.bico,v,s),B.boca(s).map(q=>q*(1-.93*Math.abs(x)**5)),js);},!sup);};
    casca(B.sup,true,[[ix.cabeca,1]]);casca(B.inf,false,[[ix.mandibula,1]]);
    if(nv===0){// língua e narinas
      const[z0,,y0,w0]=curva(B.inf,.05),[z1,,y1]=curva(B.inf,.72);bico.grade(12,6,(s,v)=>{const a=v*2*PI,w=w0*.42*Math.pow(1-s,.45),p=new V(Math.cos(a)*w,lerp(y0,y1,s)-.1*w0+Math.sin(a)*w*.25,lerp(z0,z1,s));bico.v(p,new V(Math.cos(a),Math.sin(a)*2,0),uvc(CEL.ruga,v,s),B.lingua,[[ix.mandibula,1]]);});
      if(B.narina)for(const l of[1,-1]){const{s,v,r}=B.narina,[z,yq,yt,w]=curva(B.sup,s),c=new V(l*w*Math.cos(v)**B.quina,lerp(yt,yq,Math.sin(v)**(B.alto||.85)),z),nn=new V(l*.8,.6,0).normalize();const tz=curva(B.sup,s+.05)[0]>z?new V(l*-.12,-.12,1).normalize():new V(0,0,1),ty=new V().crossVectors(nn,tz);bico.grade(2,12,(a,b)=>{const q=b*2*PI,p=c.clone().addScaledVector(tz,Math.cos(q)*r*a).addScaledVector(ty,Math.sin(q)*r*.5*a).addScaledVector(nn,.012*esc);bico.v(p,nn,uvc(CEL.liso,.5,.5),[.002,.002,.002],[[ix.cabeca,1]]);},false);}}
    // ---- olhos
    for(const l of[1,-1]){const s=l>0?'_e':'_d',{p:c,n}=olho(l),r=O.r,qz=new Q().setFromUnitVectors(new V(0,0,1),n);
      const nr=[1.0],an=[0,.5*O.pupila,O.pupila,O.pupila,O.pupila+.06,(O.pupila+O.iris)/2,O.iris-.08,O.iris,O.iris,1.35,1.75],co=[O.cPup,O.cPup,O.cPup,O.cIris1,O.cIris1,O.cIris2,O.cIris2,O.cAnel,O.cEscl,O.cEscl,O.cEscl],rad=[32,14,6][nv],b0=mo.p.length/3;
      an.forEach((a,i)=>{for(let k=0;k<=rad;k++){const f=k/rad*2*PI,d=new V(Math.sin(a)*Math.cos(f),Math.sin(a)*Math.sin(f),Math.cos(a)).applyQuaternion(qz),risco=(i>3&&i<7)?.8+.4*H(k%rad,i>4?3:5):1;
        // Fibras radiais da íris e limbo mais escuro, sem vértices extras.
        const iris=E.detalheNatural&&i>=3&&i<=7?(.8+.4*H(k%rad,12))*(i===7?.55:i===3?.7:1):1;mo.v(c.clone().addScaledVector(d,r*(1+.05*Math.max(0,1-a/O.iris))),d,uvc(CEL.liso,.5,.5),co[i].map(v=>v*risco*iris),[[ix['olho'+s],1]]);}});
      for(let i=0;i<an.length-1;i++)for(let k=0;k<rad;k++){const a=b0+i*(rad+1)+k,d=a+rad+1;mo.i.push(a,d,a+1,a+1,d,d+1);}
      if(nv<2){// anel de pele: duas voltas, enrugado
        const abR=O.anelR,nA2=[28,14][nv];pele.grade(nv?3:8,nA2,(u,v)=>{const f=v*2*PI,rr=r*lerp(O.abre||.8,abR,u),z=r*(Math.sqrt(Math.max(.02,1-Math.min(.98,(O.abre||.8)**2)))*1.0+.16*Math.sin(u*PI)-lerp(0,O.anelFundo,u**1.4)),y=Math.sin(f)*(O.achata||.94),d=new V(Math.cos(f)*rr,y*rr,z).applyQuaternion(qz),nn=new V(Math.cos(f)*(u-.45)*1.7,y*(u-.45)*1.7,1).applyQuaternion(qz);pele.v(c.clone().add(d),nn,uvc(CEL.ruga,.2+.3*rr/r/abR*Math.cos(f)+.3,.5+.3*rr/r/abR*Math.sin(f)),u<.18?O.cBorda:mix(O.cBorda,O.cAnelPele,sm(.15,.4,u)),[[ix.cabeca,1]]);},false);
        // pálpebra superior: calota que gira sobre o olho
        const ex=new V(1,0,0).applyQuaternion(qz),hz=new V(0,1,0).applyQuaternion(qz);pele.grade(8,12,(u,v)=>{const a=lerp(-.15,1.1,u),f=lerp(-1.45,1.45,v),d0=new V(Math.sin(f),Math.cos(f)*Math.cos(a),-Math.cos(f)*Math.sin(a)).applyQuaternion(qz);pele.v(c.clone().addScaledVector(d0,r*1.075),d0,uvc(CEL.ruga,v,u),O.cPalpebra,[[ix['palpebra'+s],1]]);},true);
        abre['_eixo'+s]=[ex.x,ex.y,ex.z];}
    }
    // ---- pernas
    for(const s of['_e','_d']){const{l,pe,cal,joe,dedos}=pes[s];
      const tubo=(mm,pts,na,nb,cor,cl_,pesos,inv)=>{const n=pts.length-1;mm.grade(na,nb,(u,v)=>{const q=curva(pts,u),q2=curva(pts,cl(u+.01)),q1=curva(pts,cl(u-.01)),d=new V(q2[0]-q1[0],q2[1]-q1[1],q2[2]-q1[2]).normalize(),x=new V(1,0,0).addScaledVector(d,-d.x).normalize(),y=new V().crossVectors(d,x),a=v*2*PI,o=x.multiplyScalar(Math.cos(a)).addScaledVector(y,Math.sin(a));mm.v(new V(q[0],q[1],q[2]).addScaledVector(o,q[3]),o,uvc(cl_,(v*2)%1.0001,(u*(cl_===CEL.escama?1:1))%1.0001),typeof cor==='function'?cor(u,o):cor,pesos(u));},inv);};
      const tb=ix['tibia'+s],ta=ix['tarso'+s],pp=ix['pe'+s];
      // calção de penas
      const T=[[joe.x,joe.y,joe.z,G.coxaR],[lerp(joe.x,cal.x,.35),lerp(joe.y,cal.y,.35),lerp(joe.z,cal.z,.35)+.1*esc,G.coxaR*.86],[lerp(joe.x,cal.x,.75),lerp(joe.y,cal.y,.75),lerp(joe.z,cal.z,.75),G.coxaR*.42],[cal.x,cal.y,cal.z,G.tarsoR*1.25]];if(G.penas)T.forEach((q,i)=>{const f=[0,.35,.7,1][i]*G.penas;q[0]=lerp(joe.x,cal.x,f);q[1]=lerp(joe.y,cal.y,f);q[2]=lerp(joe.z,cal.z,f);q[3]=[G.coxaR,G.coxaR*.84,G.coxaR*.5,G.tarsoR*1.35][i];});
      const pT=u=>u<.35?[[ix.corpo,1-sm(-.05,.35,u)],[tb,sm(-.05,.35,u)]]:[[tb,1-.5*sm(.85,1,u)],[ta,.5*sm(.85,1,u)]];
      tubo(pl,T,nv?5:12,nv?7:14,G.corCoxa.map(v=>v*.7),CEL.liso,pT,false);
      if(nv<2)for(let i=0;i<(nv?5:13);i++){const u=i/(nv?5:13),q=curva(T,u),nn=nv?6:Math.round(lerp(18,9,u)),d=new V(...curva(T,cl(u+.02))).sub(new V(...curva(T,cl(u-.02)))).normalize();for(let j=0;j<nn;j++){const a=(j+(i%2)*.5+rnd()*.4)/nn*2*PI,x=new V(1,0,0).addScaledVector(d,-d.x).normalize(),y=new V().crossVectors(d,x),o=x.clone().multiplyScalar(Math.cos(a)).addScaledVector(y,Math.sin(a)),w=new V().crossVectors(d,o),L=G.coxaL*lerp(1,.62,u)*(nv?1.5:1),W=L*.55,b0=pl.p.length/3,cel=CEL[rnd()>.5?'flanco1':'corpo2'],p0=new V(q[0],q[1],q[2]).addScaledVector(o,q[3]*.98);
          const u2=cl(u+L/T.length/(joe.distanceTo(cal))*T.length),q2=curva(T,u2);
          for(let e=0;e<=2;e++)for(let k=0;k<=2;k++){const f=e/2,z=k-1,qq=curva(T,lerp(u,u2,f)),p=new V(qq[0],qq[1],qq[2]).addScaledVector(o,qq[3]+.05*L*f+.02*(1-z*z)*esc).addScaledVector(d,u2>=1?f*L*.35:0).addScaledVector(w,z*W*.5),n=o.clone().addScaledVector(w,z*.4);pl.v(p,n,uvc(cel,(z+1)/2,f),G.corCoxa.map(c=>c*(.68+.32*Math.min(1,f*1.5))),pT(lerp(u,u2,f*.7)));}
          for(let e=0;e<2;e++)for(let k=0;k<2;k++){const a_=b0+e*3+k,c=a_+3;pl.i.push(a_,c,a_+1,c,c+1,a_+1);}}}
      if(G.penas)tubo(pele,[0,.33,.66,1].map((f,i)=>{const e=lerp(G.penas-.1,1,f);return[lerp(joe.x,cal.x,e),lerp(joe.y,cal.y,e),lerp(joe.z,cal.z,e),G.tarsoR*[1.25,1.1,1.05,1.4][i]];}),[14,5,2][nv],[14,7,4][nv],(u,o)=>G.cor(-1+u,o),CEL.escama,u=>[[tb,1-.5*sm(.85,1,u)],[ta,.5*sm(.85,1,u)]],false);
      // tarso
      const meio=new V().lerpVectors(cal,pe,.5);tubo(pele,[[cal.x,cal.y,cal.z,G.tarsoR*1.28],[lerp(cal.x,pe.x,.12),lerp(cal.y,pe.y,.12),lerp(cal.z,pe.z,.12),G.tarsoR*1.02],[meio.x,meio.y,meio.z,G.tarsoR*.9],[lerp(cal.x,pe.x,.88),lerp(cal.y,pe.y,.88),lerp(cal.z,pe.z,.88),G.tarsoR],[pe.x,pe.y,pe.z,G.tarsoR*1.3]],[22,6,2][nv],[14,7,4][nv],G.cor,CEL.escama,u=>u<.1?[[tb,.5-u*5],[ta,.5+u*5]]:u>.9?[[ta,1-(u-.9)*5],[pp,(u-.9)*5]]:[[ta,1]],false);
      for(const D of dedos){const{d,pt,seg,nomes}=D,gr=d.r,nn=[22,8,3][nv],c=d.c,un=d.unha,at=sq=>{const k=sq/seg,i=cl(Math.floor(k),0,2)|0;const f=k-i;return i<2&&f>.8?[[ix[nomes[i]],1-(f-.8)*2.5],[ix[nomes[i+1]],(f-.8)*2.5]]:i>0&&f<.2?[[ix[nomes[i-1]],.5-f*2.5],[ix[nomes[i]],.5+f*2.5]]:[[ix[nomes[i]],1]];};
        const anel=(mm,sq,rr,cor,cel,v0,js,cen)=>{const p=cen||pt(sq),t=pt(sq+.02).sub(pt(sq-.02)).normalize(),x=new V(1,0,0).addScaledVector(t,-t.x).normalize(),y=new V().crossVectors(t,x);return{p,x,y,rr,cor,cel,v0,js};};
        const aneis=[];for(let i=0;i<=nn;i++){const sq=c*i/nn,k=(sq/seg)%1,alm=1+.16*Math.cos((k)*2*PI);aneis.push(anel(pele,Math.max(.001,sq),gr*lerp(1.12,.72,i/nn)*alm*(i===nn?.75:1),G.corDedo??G.cor,CEL.escama,(i/nn*1.0),at(sq)));}
        const b0=pele.p.length/3,rad=[12,6,4][nv];for(const a of aneis)for(let k=0;k<=rad;k++){const f=k/rad*2*PI,o=a.x.clone().multiplyScalar(Math.cos(f)).addScaledVector(a.y,Math.sin(f));pele.v(a.p.clone().addScaledVector(o,a.rr),o,uvc(a.cel,k/rad,a.v0),typeof a.cor==='function'?a.cor(.5,o):a.cor,a.js);}
        for(let i=0;i<aneis.length-1;i++)for(let k=0;k<rad;k++){const a=b0+i*(rad+1)+k,e=a+rad+1;D.sent>0?pele.i.push(a,e,a+1,a+1,e,e+1):pele.i.push(a,e,a+1,a+1,e,e+1);}
        // unha curva
        const p0=pt(c),tg=pt(c).sub(pt(c-.03)).normalize(),fora=pt(c,.1).sub(p0).normalize(),nu_=[9,4,2][nv],b1=bico.p.length/3,rad2=[8,5,3][nv];
        for(let i=0;i<=nu_;i++){const f=i/nu_,a=f*1.5,R0=un/1.5,p=p0.clone().addScaledVector(tg,Math.sin(a)*R0-.06*un).addScaledVector(fora,-(1-Math.cos(a))*R0+.12*gr),t=tg.clone().multiplyScalar(Math.cos(a)).addScaledVector(fora,-Math.sin(a)),x=new V(1,0,0).addScaledVector(t,-t.x).normalize(),y=new V().crossVectors(t,x);for(let k=0;k<=rad2;k++){const z=k/rad2*2*PI,o=x.clone().multiplyScalar(Math.cos(z)*.75).addScaledVector(y,Math.sin(z));bico.v(p.clone().addScaledVector(o,gr*.72*Math.pow(1-f,.75)),o,uvc(CEL.bico,k/rad2,f),G.corUnha,[[ix[nomes[2]],1]]);}}
        for(let i=0;i<nu_;i++)for(let k=0;k<rad2;k++){const a=b1+i*(rad2+1)+k,e=a+rad2+1;bico.i.push(a,e,a+1,a+1,e,e+1);}}
    }
    // cerdas do bico (bem-te-vi)
    if((nv===0||nv===1&&E.crista)&&E.cerdas)for(const l of[1,-1])for(const[z,y,x,dz,dy,dx,L,lg=.035]of E.cerdas){const p=new V(l*x,y,z),d=new V(l*dx,dy,dz).normalize(),w=(E.crista?new V(1,0,0):new V(0,1,0)).cross(d).normalize().multiplyScalar(lg),b0=pl.p.length/3;for(let i=0;i<=3;i++){const s=i/3,c=p.clone().addScaledVector(d,L*s).add(new V(0,-.18*L*s*s,0));for(const q of[-1,1])pl.v(c.clone().addScaledVector(w,q),new V(l,.3,0),uvc(E.tufo?CEL.cabeca1:CEL.cerda,(q+1)/2,s),[.01,.009,.008],[[ix.cabeca,1]]);}for(let i=0;i<3;i++){const a=b0+i*2;pl.i.push(a,a+1,a+2,a+2,a+1,a+3);}}
    return{partes:Object.fromEntries(m.map((x,i)=>[i,x])),tri:m.reduce((s,x)=>s+x.i.length/3,0)};
  }
  const pigmento=E.desenho?(u,t)=>E.pluma(u*nS,t,P(u,t),0).cor:null;
  return{pigmento,ossos,ix,abre,R,ret,pes,AX,DO,dC,nC,lod,E,LW,esc,CEL};
}
