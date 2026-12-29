// Uma pose só, controlada por parâmetros; cada clipe é uma curva desses parâmetros no tempo.
import {Vector3 as V,Quaternion as Q} from 'three';
const sm=(a,b,v)=>{v=Math.min(1,Math.max(0,(v-a)/(b-a)));return v*v*(3-2*v);},R=Math.PI/180,X=new V(1,0,0),Y=new V(0,1,0),Z=new V(0,0,1),ax=(e,g)=>new Q().setFromAxisAngle(e,g*R),I=new Q();
const PAD={abre:0,bate:0,torce:0,mao:0,dobraMao:0,inclina:0,rola:0,guina:0,sobe:0,frente:0,cab:[0,0,0],estica:0,avanca:0,bico:0,pisca:0,cauda:0,caudaLado:0,leque:0,patas:0,dedos:0,sopro:0,estende:0,relax:0,pernas:null};
export function criarPose(A){
  const{ossos,ix,abre,ret,AX,DO,nC,E,pes}=A,B=ossos.map(o=>new V(...o.pos)),pai=ossos.map(o=>o.pai==null?-1:ix[o.pai]),L0=B.map((b,i)=>pai[i]<0?b.clone():b.clone().sub(B[pai[i]])),esp={};
  for(const[n,a]of Object.entries(abre)){if(n[0]==='_')continue;const p=abre[a.pai],qp=p?p.q:I,pp=p?p.ps:B[ix[a.pai]],iq=qp.clone().invert();esp[n]={q:iq.clone().multiply(a.q),p:a.ps.clone().sub(pp).applyQuaternion(iq)};}
  const ladoQ=(q,l)=>l>0?q:new Q(q.x,-q.y,-q.z,q.w),ladoV=(v,l)=>l>0?v:new V(-v.x,v.y,v.z),umaQ=abre.umero.q,ulQ=abre.ulna.q;
  return(par)=>{const p={...PAD,...par},q=ossos.map(()=>new Q()),t=L0.map(v=>v.clone()),s=ossos.map(()=>1);
    const corpoQ=ax(Y,p.guina).multiply(ax(X,p.inclina)).multiply(ax(Z,p.rola));q[ix.corpo]=corpoQ;t[ix.corpo].y+=p.sobe;t[ix.corpo].z+=p.frente;s[ix.peito]=1+p.sopro*.012;
    const[cy,cp,cr]=p.cab,pes_=[['pescoco1',.28],['pescoco2',.32],['cabeca',.40]];for(const[n,w]of pes_){q[ix[n]]=ax(Y,cy*w).multiply(ax(X,cp*w)).multiply(ax(Z,cr*w));}
    // Em voo o urubu estende a base do pescoço sem apontar o bico para baixo.
    if(E.mov?.pescoco&&p.patas){
      const ang=E.mov.pescoco*p.patas;
      q[ix.pescoco1].multiply(ax(X,ang));
      q[ix.cabeca].multiply(ax(X,-ang));
    }
    if(p.estica){for(const n of['pescoco1','pescoco2','cabeca'])t[ix[n]].multiplyScalar(1+p.estica*.18);}
    // leva a cabeça para a frente sem girar
    if(p.avanca)for(const[n,w]of[['pescoco1',.15],['pescoco2',.4],['cabeca',.45]])t[ix[n]].z+=p.avanca*w;
    q[ix.mandibula]=ax(X,p.bico);for(const l of['_e','_d']){const e=abre['_eixo'+l];q[ix['palpebra'+l]]=new Q().setFromAxisAngle(new V(...e),(p.pisca-.0)*95*R);}
    q[ix.cauda]=ax(Y,p.caudaLado).multiply(ax(X,p.cauda));
    for(const r of ret)q[ix[r.n]]=new Q().setFromAxisAngle(nC,-r.k*p.leque*R);
    for(const l of[1,-1]){const sf=l>0?'_e':'_d',f=p.abre;for(const[n,e]of Object.entries(esp)){const i=ix[n+sf];if(i==null)continue;let qq=I.clone().slerp(e.q,f);
        if(n==='umero')qq=new Q().setFromAxisAngle(AX,p.bate*R).multiply(ax(X,p.torce)).multiply(qq);
        if(n==='mao'&&(p.mao||p.dobraMao)){const inv=ulQ.clone().invert();qq=new Q().setFromAxisAngle(AX.clone().applyQuaternion(inv),p.mao*R).multiply(new Q().setFromAxisAngle(DO.clone().applyQuaternion(inv),p.dobraMao*R)).multiply(qq);}
        q[i]=ladoQ(qq,l);t[i]=ladoV(ladoV(L0[i],l).clone().lerp(e.p,f),l);}
      const T=ix['tibia'+sf],a=p.patas;if(a||p.estende){const b=B[T].clone().sub(B[ix.corpo]).applyQuaternion(corpoQ).add(t[ix.corpo]);b.y+=A.esc*.75*a;const e=E.recolhe||[25,-95];t[T].lerp(b,Math.max(a,p.estende));q[T]=I.clone().slerp(corpoQ.clone().multiply(ax(X,e[0])),a);q[ix['tarso'+sf]]=ax(X,e[1]*a);if(e[2])q[ix['pe'+sf]]=ax(X,e[2]*a);if(p.estende)q[T].multiply(ax(X,-38*p.estende));}
      // Pé posto num ponto do chão: joelho e tornozelo se resolvem sozinhos. z e y em cm a partir do repouso, giro do pé e dobra dos dedos em graus.
      if(p.pernas){const F=p.pernas[l>0?0:1],bT=B[T],bC=B[ix['tarso'+sf]],bP=B[ix['pe'+sf]],K=bT.clone().sub(B[ix.corpo]).applyQuaternion(corpoQ).add(t[ix.corpo]);K.x=bT.x;K.z+=F.joelho||0;
        const ang=(y,z)=>Math.atan2(z,y),y1=bC.y-bT.y,z1=bC.z-bT.z,y2=bP.y-bC.y,z2=bP.z-bC.z,L1=Math.hypot(y1,z1),L2=Math.hypot(y2,z2),dy=bP.y+F.y-K.y,dz=bP.z+F.z-K.z,D=Math.hypot(dy,dz),d=Math.min(D,(L1+L2)*.9995);
        if(D>d)A.esticou=Math.max(A.esticou||0,D-d);
        // o tornozelo da ave dobra para trás
        const g=ang(dy,dz)+Math.acos(Math.max(-1,Math.min(1,(L1*L1+d*d-L2*L2)/(2*L1*d)))),cy_=K.y+Math.cos(g)*L1,cz_=K.z+Math.sin(g)*L1,g1=g-ang(y1,z1),g2=ang(bP.y+F.y-cy_,bP.z+F.z-cz_)-ang(y2,z2);
        t[T].copy(K);q[T]=ax(X,g1/R);q[ix['tarso'+sf]]=ax(X,(g2-g1)/R);q[ix['pe'+sf]]=ax(X,(F.giro||0)-g2/R);
        for(const D of pes[sf].dedos)for(let k=0;k<3;k++)q[ix[D.nomes[k]]]=ax(X,(F.dedos||0)*(D.sent>0?1:-1)*(k?1:.35)-(k===1&&D.sent>0?F.plano||0:0));continue;}
      for(const D of pes[sf].dedos)for(let k=0;k<3;k++){const g=-D.sent*D.ang/R*(k?1:.5);q[ix[D.nomes[k]]]=ax(X,g*p.dedos);}}
    // O apoio inclinado se desfaz quando a ave recolhe as pernas para voar.
    if(E.mov?.tronco){
      const apoio=1-p.patas;
      q[ix.raiz]=ax(X,-E.mov.apoio*apoio);
      for(const lado of ['_e','_d'])q[ix['pe'+lado]].multiply(ax(X,(E.mov.apoio-E.mov.tronco)*apoio));
    }
    return{q,t,s};};
}
const passo=(T,t,d=.09)=>{let r=T[0].slice(1);for(let i=1;i<T.length;i++){const k=sm(T[i][0],T[i][0]+d,t);r=r.map((v,j)=>v+(T[i][j+1]-v)*k);}return r;};
const pico=(t,c,l)=>Math.max(0,1-Math.abs(t-c)/l);
export function clipes(A){
  const{E}=A,tuc=E.chave.startsWith('tucano'),V0=E.voo=tuc?{incl:44,cab:-40,cauda:20,amp:46,meio:8,hz:4.6}:{incl:40,cab:-41,cauda:2,amp:58,meio:12,hz:9,...E.mov};
  const pisca=(t,T)=>Math.min(1,T.reduce((s,c)=>Math.max(s,pico(t,c,.085)*1.35),0)),sopro=t=>Math.sin(t*2*Math.PI/1.5);
  const bat=(f,ap=1)=>{const w=f*2*Math.PI,sub=Math.max(0,-Math.sin(w)),desce=Math.max(0,Math.sin(w));return{abre:1-.30*sub*ap,bate:V0.meio+V0.amp*Math.cos(w)*ap,torce:(13*desce-16*sub)*ap,mao:-22*Math.sin(w+.55)*ap*.8,dobraMao:-20*sub*ap,sobe:-.22*Math.cos(w)*ap*A.esc};};
  const vooBase={inclina:V0.incl,cab:[0,V0.cab,0],cauda:V0.cauda,leque:V0.leque||(tuc?2.2:1.6),patas:1,dedos:-.2,estica:tuc?.35:.1};
  const mistura=(a,b,k)=>{const r={};for(const n of new Set([...Object.keys(a),...Object.keys(b)])){const x=a[n]??PAD[n],y=b[n]??PAD[n];r[n]=Array.isArray(x)?x.map((v,i)=>v+(y[i]-v)*k):x+(y-x)*k;}return r;};
  const C=[];
  C.push({nome:'repouso',dur:12,fps:30,f:t=>{const manso=tuc||V0.hz<3,cab=passo(manso?[[0,0,0,0],[1.4,24,3,-6],[3.0,38,-4,8],[4.6,-10,6,0],[6.1,-42,0,-10],[7.9,-30,14,14],[9.4,12,-3,0],[10.9,0,0,0]]:[[0,0,0,0],[.9,32,-4,6],[1.9,50,2,-4],[3.1,8,8,12],[4.0,-28,-6,0],[5.2,-58,4,-10],[6.5,-34,16,8],[7.6,-6,-8,0],[8.8,40,0,14],[10.1,18,-3,-3],[11.1,0,0,0]],t,V0.hz<3?.5:tuc?.17:.10);
      const mexe=passo([[0,0],[3.05,1],[5.15,-.6],[7.6,.6],[10,0]],t,.25)[0];return{cab,sopro:sopro(t),sobe:.03*A.esc*sopro(t),rola:mexe*1.6,guina:mexe*3,cauda:(tuc?5:7)*(pico(t,2.0,.16)+pico(t,2.35,.18)*.6+pico(t,7.7,.2)),leque:.5*(pico(t,2.0,.25)+pico(t,7.7,.3)),pisca:pisca(t,[1.45,4.02,5.25,8.82,11.3])};}});
  if(tuc)C.push({nome:'canto',dur:4.5,fps:40,f:t=>{const env=sm(0,.35,t)*sm(4.5,4.05,t),g=[.30,2.06,3.78].reduce((s,c)=>s+sm(c-.14,c+.04,t)*sm(c+.48,c+.24,t),0);return{inclina:-7*env+5*g,cab:[0,-14*env+10*g,0],estica:.35*env-.2*g,bico:4*env+13*g,sopro:g*2.5,cauda:4*g,leque:.4*g,pisca:pisca(t,[1.2,3.1])};}});
  // canto com as sílabas medidas no som: [começo, fim, força]
  else{const{dur,s:L,incl=4,abre=0}=E.canto||{dur:2.2,s:[[.25,.46,.8],[.48,.71,.65],[.68,1.3,1]],abre:.035};
    C.push({nome:'canto',dur,fps:40,f:t=>{const env=sm(0,.22,t)*sm(dur,dur-.35,t),g=L.reduce((m,[a,b,q])=>Math.max(m,q*sm(a-.03,a+.04,t)*sm(b+.03,b-(b-a)*.35,t)),0),u=L.at(-1),c=sm(u[0],u[0]+.08,t)*sm(u[1],u[1]-.3,t);return{inclina:-9*env+incl*g,cab:[0,-9*env-3*g,0],estica:.3*env,bico:3*env+21*g,sopro:g*3,cauda:-4*env+12*c,leque:.9*c,abre:abre*c,pisca:pisca(t,[dur-.3])};}});}
  const lento=V0.hz<6,ciclos=V0.ciclos||(tuc?7:3),flaps=V0.flaps||(tuc?5:3),dv=ciclos/V0.hz;
  C.push({nome:'voo',dur:dv,fps:V0.hz*20,f:t=>{const n=t*V0.hz;if(n<flaps)return{...vooBase,...bat(n)};const k=(n-flaps)/(ciclos-flaps),e=sm(0,.3,k)*sm(1,.7,k),a=bat(0);return{...vooBase,...mistura(a,{abre:.93,bate:6,torce:0,mao:0,dobraMao:0,sobe:0},e)};}});
  C.push({nome:'planeio',dur:2,fps:20,f:t=>({...vooBase,abre:.97,bate:9+2*Math.sin(t*Math.PI),mao:3,leque:tuc?4:2.6})});
  const dd=lento?.75:.5,nd=Math.round(dd*V0.hz)-(tuc?1:1);
  C.push({nome:'decolagem',dur:dd,fps:60,f:t=>{const k=t/dd,ag=sm(0,.18,k)*sm(.36,.2,k),ab=sm(.16,.34,k),v=sm(.28,1,k),w=bat((k-.3)/.7*nd);const base=mistura({inclina:12*ag,sobe:-.75*ag*A.esc,cab:[0,-12*ag,0]},{...vooBase,inclina:V0.incl*.55+V0.incl*.45*v,cab:[0,V0.cab*(.55+.45*v),0],patas:sm(.42,.9,k)},v);const g=k<.3?{abre:ab,bate:(V0.meio+V0.amp)*sm(.16,.3,k),torce:0,mao:0,dobraMao:0}:w;return{...base,...g,sobe:(base.sobe||0)+(k>=.3?g.sobe||0:-.22*A.esc*sm(.2,.3,k)),leque:(tuc?4:3)*pico(k,.45,.4)+vooBase.leque*v,estende:.6*pico(k,.36,.16)};}});
  const dp=lento?.9:.6,np=Math.round(dp*V0.hz*.75);
  C.push({nome:'pouso',dur:dp,fps:60,f:t=>{const k=t/dp,fre=sm(0,.35,k)*sm(1,.72,k),fim=sm(.72,1,k),w=bat(k/.78*np*1.0,1-.25*fre),v=1-sm(0,.4,k);const base=mistura({inclina:-14*fre,cab:[0,12*fre,0],cauda:-20*fre,sobe:-.5*A.esc*pico(k,.84,.12)},vooBase,v);const g=k<.78?w:{abre:1-sm(.78,.97,k),bate:(V0.meio+V0.amp)*(1-sm(.78,.92,k)),sobe:-.22*A.esc*(1-fim)};return{...base,...g,sobe:(base.sobe||0)+(g.sobe||0),leque:(tuc?6:5)*fre+vooBase.leque*v,patas:1-sm(.1,.5,k),estende:.5*sm(.2,.5,k)*sm(.86,.66,k),dedos:.8*sm(.1,.45,k)*sm(.9,.74,k)-.2*v};}});
  if(E.anda){
    // Passo: o pé de apoio recua à velocidade da ave, o que o deixa parado no chão. `larg` é quanto ele recua, em cm; `apoio`, a parte do ciclo no chão.
    const{dur,larg,apoio,ergue,rolo=42,baixa,balanco=1,incl=0,cabeca=1,zc=0,dobra=38,joelho=0,pula=false}=E.anda,lugar=n=>A.ossos[A.ix[n]].pos,eixo=lugar('dedo3_2_e').map((v,i)=>v-lugar('pe_e')[i]);
    const pe=f=>{f-=Math.floor(f);let z,y=0,giro,dedos=0,plano;
      if(f<apoio){const s=f/apoio;z=larg*(.5-s);giro=rolo*sm(.70,1.06,s);plano=giro;}
      else{const u=(f-apoio)/(1-apoio),m=-larg/apoio*(1-apoio),u2=u*u,u3=u2*u;z=-larg/2*(2*u3-3*u2+1)+larg/2*(3*u2-2*u3)+m*(u3-2*u2+u)+m*(u3-u2);
        y=ergue*Math.sin(Math.PI*Math.min(1,u*1.02))**1.25;giro=rolo*(sm(.70,1.06,1)+.35*sm(0,.3,u))*sm(.86,.32,u)-14*sm(.5,.76,u)*sm(1,.86,u);
        plano=Math.max(0,giro)*sm(.22,0,u);dedos=dobra*sm(.05,.35,u)*sm(.92,.6,u);}
      // o calcanhar sobe girando sobre os dedos, que ficam onde estão
      const a=Math.max(0,giro)*R;return{z:z+zc+eixo[2]*(1-Math.cos(a))-eixo[1]*Math.sin(a),y:y+eixo[1]*(1-Math.cos(a))+eixo[2]*Math.sin(a),giro,dedos,plano,joelho:joelho*(.5-.5*Math.cos(2*Math.PI*(f-apoio/2)))};};
    const C2=2*Math.PI;
    C.push({nome:'andar',dur,fps:60,f:t=>{const f=t/dur,v=f*2%1,
        // a cabeça segura o lugar enquanto o corpo avança e depois salta à frente
        seg=v<.62?.5-v/.62:-.5+sm(.62,1,v);
        // de pulo em pulo: os dois pés juntos, e o corpo sobe enquanto estão no ar
        if(pula){const u=f<apoio?0:(f-apoio)/(1-apoio),ar=Math.sin(Math.PI*u),imp=Math.sin(Math.PI*Math.min(1,f/apoio));return{pernas:[pe(f),pe(f)],inclina:incl-3*ar+2*imp,sobe:-baixa*(.6+.9*imp)+ergue*.75*ar,cab:[0,-incl+2*ar,0],cauda:4*ar-2*imp,sopro:0};}
        return{pernas:[pe(f),pe(f+.5)],inclina:incl+.8*Math.cos(C2*2*f)*balanco,rola:1.6*Math.sin(C2*(f-apoio/2+.25))*balanco,guina:1.8*Math.sin(C2*f)*balanco,
          sobe:-baixa+.10*balanco*A.esc*Math.cos(C2*2*(f-apoio/2)),avanca:cabeca*seg,cab:[-1.8*Math.sin(C2*f)*balanco,-incl-.8*Math.cos(C2*2*f)*balanco,0],cauda:1.5*Math.sin(C2*2*f),sopro:sopro(t)*.5};}});
  }
  if(E.come==='auto')E.come=bicada(A);
  if(E.come){const{dur,q:T}=E.come,n=Object.keys(T[0][1]);
    C.push({nome:'comer',dur,fps:40,f:t=>{let i=0;while(i<T.length-2&&t>T[i+1][0])i++;const[a,x]=T[i],[b,y]=T[i+1],k=sm(a,b,t),o={pernas:[{z:0,y:0},{z:0,y:0}],pisca:pisca(t,[dur*.5])};for(const c of n)o[c]=Array.isArray(x[c])?x[c].map((v,j)=>v+(y[c][j]-v)*k):x[c]+(y[c]-x[c])*k;return o;}});}
  return C;
}
/** Bicada no chão: acha a inclinação que leva a ponta do bico até a terra e monta duas pinçadas. */
function bicada(A){
  const{E,ossos,ix}=A,pose=criarPose(A),b=E.bico.sup.at(-1),pai=ossos.map(o=>o.pai==null?-1:ix[o.pai]),B=ossos.map(o=>new V(...o.pos)),T=Math.hypot(E.perna.cal[0],E.perna.cal[1]);
  const par=m=>({inclina:34*m,cab:[0,44*m,0],sobe:-.16*T*m,estica:.35*Math.min(1.6,m),avanca:.12*T*m,pernas:[{z:0,y:0},{z:0,y:0}]});
  const alto=m=>{const p=pose(par(m)),v=new V(0,b[1],b[0]).sub(B[ix.cabeca]);for(let i=ix.cabeca;i>=0;i=pai[i])v.applyQuaternion(p.q[i]).add(p.t[i]);return v.y;};
  let m=0;while(m<2.1&&alto(m)>.02*T)m+=.02;const q=(f,bico=0)=>{const{pernas,...r}=par(m*f);return{...r,bico,cauda:-5*f};},z={...q(0)};
  return{dur:1.3,q:[[0,z],[.24,q(.9,4)],[.34,q(1,9)],[.43,q(.93)],[.58,q(.9,3)],[.67,q(1,9)],[.80,q(.86)],[1.12,{...z,inclina:-2,cab:[0,-3,0],bico:2}],[1.3,z]]};
}
export function assar(A,pose){
  const nomes=A.ossos.map(o=>o.nome),esc=.01;
  return clipes(A).map(c=>{const n=Math.round(c.dur*c.fps),T=[],Qs=nomes.map(()=>[]),Ps=nomes.map(()=>[]),Ss=nomes.map(()=>[]);
    for(let i=0;i<=n;i++){const t=c.dur*i/n,p=pose(c.f(['voo','andar'].includes(c.nome)&&i===n?0:t));T.push(t);p.q.forEach((q,k)=>{const L=Qs[k].at(-1);let v=q.toArray();if(L&&v.reduce((s,x,j)=>s+x*L[j],0)<0)v=v.map(x=>-x);Qs[k].push(v);Ps[k].push(p.t[k].toArray().map(x=>x*esc));Ss[k].push([p.s[k],p.s[k],p.s[k]]);});}
    // descarta quadros que a interpolação linear já acerta
    const enxuga=(v,tol)=>{const g=[0];let a=0;while(a<v.length-1){let b=Math.min(v.length-1,a+24);for(;b>a+1;b--){let ok=true;for(let i=a+1;i<b&&ok;i++){const f=(i-a)/(b-a);for(let j=0;j<v[0].length;j++)if(Math.abs(v[a][j]+(v[b][j]-v[a][j])*f-v[i][j])>tol){ok=false;break;}}if(ok)break;}g.push(b);a=b;}if(g.every(i=>v[i].every((x,j)=>Math.abs(x-v[0][j])<tol)))return[0];return g;};
    const tr=[];nomes.forEach((o,k)=>{for(const[v,tol,x]of[[Qs[k],.0012,{q:true}],[Ps[k],.00004,{}],[Ss[k],.0008,{escala:true}]]){if(x.escala&&v.every(e=>Math.abs(e[0]-1)<1e-5)&&o!=='peito')continue;const g=enxuga(v,c.nome==='andar'&&/^(tibia|tarso|pe_|dedo)/.test(o)?tol*.2:tol);// na perna, erro de quadro vira pé que escorrega
     tr.push({osso:o,t:g.map(i=>T[i]),v:g.flatMap(i=>v[i]),...x});}});
    return{nome:c.nome,trilhas:tr};});
}
