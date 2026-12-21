/* Geld zählen: Münzen und Scheine als Bilder (siehe geldbilder.js); Größen im Verhältnis zu den echten Münzen/Scheinen */
const GD={1:16.25,2:18.75,5:21.25,10:19.75,20:22.25,50:24.25,100:23.25,200:25.75},GN0={5:[79,41],10:[84,44],20:[88,47],50:[92,51],100:[97,54],200:[101,54]},GN=Object.fromEntries(Object.entries(GN0).map(([k,[w,h]])=>[k,[Math.round(w*1.3),Math.round(h*1.3)]]));
const coinSvg=(c,x,y)=>{const d=GD[c]*2.1,X=(x-d/2).toFixed(1),Y=(y-d/2).toFixed(1);return`<g stroke="none"><ellipse cx="${(x+.5).toFixed(1)}" cy="${(y+d*.47).toFixed(1)}" rx="${(d*.42).toFixed(1)}" ry="${(d*.08).toFixed(1)}" fill="#000" fill-opacity=".13"/><image href="${GIMG['c'+c]}" x="${X}" y="${Y}" width="${d.toFixed(1)}" height="${d.toFixed(1)}"/></g>`};
const noteSvg=(c,x,y)=>{const [w,h]=GN[c],X=(x-w/2).toFixed(1),Y=(y-h/2).toFixed(1);return`<g><image href="${GIMG['n'+c]}" x="${X}" y="${Y}" width="${w}" height="${h}" preserveAspectRatio="none"/><rect x="${X}" y="${Y}" width="${w}" height="${h}" rx="1.5" stroke="#777" stroke-width=".7"/></g>`};
/* Schwer: alles durcheinander und teilweise übereinander. Jeder Wert bleibt erkennbar: bei Münzen die Mitte,
   bei Scheinen die große Zahl oben rechts oder „… EURO“ unten links. */
const gdim=i=>i.t==='n'?{w:GN[i.v][0],h:GN[i.v][1]}:{w:GD[i.v]*2.1,h:GD[i.v]*2.1};
const gpt=(p,u,v)=>{const c=Math.cos(p.a),s=Math.sin(p.a);return[p.x+u*c-v*s,p.y+u*s+v*c]};
const ghit=(p,[x,y])=>{const c=Math.cos(p.a),s=Math.sin(p.a),dx=x-p.x,dy=y-p.y;return p.t==='c'?dx*dx+dy*dy<(p.w/2+.5)**2:Math.abs(dx*c+dy*s)<p.w/2+1&&Math.abs(dy*c-dx*s)<p.h/2+1};
const gkey=p=>{const grid=(u0,u1,v0,v1)=>{const o=[];for(let i=0;i<=5;i++)for(let j=0;j<=4;j++)o.push(gpt(p,(u0+(u1-u0)*i/5)*p.w,(v0+(v1-v0)*j/4)*p.h));return o};
  if(p.t==='n')return p.v===5?[grid(-.49,-.08,.2,.47)]:[grid(.08,.4,-.46,-.1),grid(-.49,-.08,.2,.47)];
  const o=[];for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++)if(i*i+j*j<=16)o.push(gpt(p,i/4*.37*p.w,j/4*.37*p.w));return[o]};
const gfl=p=>{const o=[];if(p.t==='n')for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++)o.push(gpt(p,i/7*p.w,j/7*p.h));return o};
const gwirr=(L,W,P)=>{const items=L.map(i=>({...i,...gdim(i)})).sort((a,b)=>(a.t==='c')-(b.t==='c')||Math.random()-.5);
  const area=items.reduce((a,i)=>a+i.w*i.h,0),Wb=W,Wi=Math.round(Math.min(Wb,Math.max(190,Math.sqrt(area)*1.9)));W=Wi;let H=Math.max(area*1.3/W,Math.max(...items.map(i=>i.h))*1.9+2*P);
  for(let tryNo=0;tryNo<200;tryNo++){const done=[];
    for(const it of items){let best=null,score=-1,n=0;
      for(let k=0;k<400&&n<30;k++){const p={...it,a:(Math.random()-.5)*(it.t==='n'?.5:.7),x:0,y:0},c=Math.abs(Math.cos(p.a)),s=Math.abs(Math.sin(p.a)),ex=p.t==='c'?p.w/2:(p.w*c+p.h*s)/2,ey=p.t==='c'?p.h/2:(p.w*s+p.h*c)/2;
        p.x=P+ex+Math.random()*(W-2*P-2*ex);p.y=P+ey+Math.random()*(H-2*P-2*ey);
        const free=done.map(d=>d.free.filter(g=>!g.some(q=>ghit(p,q))));if(free.some(f=>!f.length))continue;const rest=done.map(d=>d.rest.filter(q=>!ghit(p,q)));if(rest.some((r,i)=>done[i].t==='n'&&r.length<25))continue;n++;
        let cov=0,all=0;for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++){const q=gpt(p,i/7*p.w,j/7*p.h);all++;if(done.some(d=>ghit(d,q)))cov++}
        const sc=Math.min(cov/all,.3)+Math.random()*.08;if(sc>score){score=sc;best={p,free,rest}}}
      if(!best)break;best.free.forEach((f,i)=>{done[i].free=f;done[i].rest=best.rest[i]});done.push({...best.p,free:gkey(best.p),rest:gfl(best.p)})}
    if(done.length===items.length)return{H:Math.ceil(H),items:done.map(d=>({...d,x:d.x+(Wb-Wi)/2}))};
    if(tryNo%3===2)H+=10}
  return null};
const geldBild=(L,wirr)=>{const W=300,P=8,G=8,rows=[];
  const frame=(H,out)=>sv(W,H,`<rect x="1" y="1" width="${W-2}" height="${H-2}" rx="10" stroke="#5aa5a0" stroke-width="2"/>${out}`);
  const m=wirr&&gwirr(L,W,P);
  if(m)return frame(m.H,m.items.map(p=>{const d=p.t==='c'?`<circle cx="${(p.x+1.5).toFixed(1)}" cy="${(p.y+2).toFixed(1)}" r="${(p.w/2).toFixed(1)}" stroke="none" fill="#000" fill-opacity=".22"/>`:`<rect x="${(p.x-p.w/2+1.5).toFixed(1)}" y="${(p.y-p.h/2+2).toFixed(1)}" width="${p.w}" height="${p.h}" stroke="none" fill="#000" fill-opacity=".22"/>`;
    return`<g transform="rotate(${(p.a*180/Math.PI).toFixed(1)} ${p.x.toFixed(1)} ${p.y.toFixed(1)})">${d}${p.t==='n'?noteSvg(p.v,p.x,p.y):coinSvg(p.v,p.x,p.y)}</g>`}).join(''));
  let cur=[],cw=0;
  L.forEach(i=>{const w=i.t==='n'?GN[i.v][0]:GD[i.v]*2.1,h=i.t==='n'?GN[i.v][1]:GD[i.v]*2.1;if(cur.length&&(cur[0].t!==i.t||cw+G+w>W-2*P)){rows.push(cur);cur=[];cw=0}cw+=(cur.length?G:0)+w;cur.push({...i,w,h})});if(cur.length)rows.push(cur);
  let y=P,out='';rows.forEach(r=>{const rh=Math.max(...r.map(i=>i.h)),tw=r.reduce((a,i)=>a+i.w,0)+G*(r.length-1);let x=(W-tw)/2;
    r.forEach(i=>{const cx=x+i.w/2+rnd(-2,2),cy=y+rh/2+rnd(-3,3);out+=i.t==='n'?noteSvg(i.v,cx,cy):coinSvg(i.v,cx,cy);x+=i.w+G});y+=rh+G});
  const H=y+P-G;return frame(H,out)};
