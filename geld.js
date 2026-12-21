/* Geld zählen: Münzen und Scheine als Bilder (siehe geldbilder.js); Größen im Verhältnis zu den echten Münzen/Scheinen */
const GD={1:16.25,2:18.75,5:21.25,10:19.75,20:22.25,50:24.25,100:23.25,200:25.75},GN0={5:[79,41],10:[84,44],20:[88,47],50:[92,51],100:[97,54],200:[101,54]},GN=Object.fromEntries(Object.entries(GN0).map(([k,[w,h]])=>[k,[Math.round(w*1.3),Math.round(h*1.3)]]));
const coinSvg=(c,x,y)=>{const d=GD[c]*2.1,X=(x-d/2).toFixed(1),Y=(y-d/2).toFixed(1);return`<g stroke="none"><ellipse cx="${(x+.5).toFixed(1)}" cy="${(y+d*.47).toFixed(1)}" rx="${(d*.42).toFixed(1)}" ry="${(d*.08).toFixed(1)}" fill="#000" fill-opacity=".13"/><image href="${GIMG['c'+c]}" x="${X}" y="${Y}" width="${d.toFixed(1)}" height="${d.toFixed(1)}"/></g>`};
const noteSvg=(c,x,y)=>{const [w,h]=GN[c],X=(x-w/2).toFixed(1),Y=(y-h/2).toFixed(1);return`<g><image href="${GIMG['n'+c]}" x="${X}" y="${Y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice"/><rect x="${X}" y="${Y}" width="${w}" height="${h}" rx="1.5" stroke="#777" stroke-width=".7"/></g>`};
const geldBild=L=>{const W=300,P=8,G=8,rows=[];let cur=[],cw=0;
  L.forEach(i=>{const w=i.t==='n'?GN[i.v][0]:GD[i.v]*2.1,h=i.t==='n'?GN[i.v][1]:GD[i.v]*2.1;if(cur.length&&(cur[0].t!==i.t||cw+G+w>W-2*P)){rows.push(cur);cur=[];cw=0}cw+=(cur.length?G:0)+w;cur.push({...i,w,h})});if(cur.length)rows.push(cur);
  let y=P,out='';rows.forEach(r=>{const rh=Math.max(...r.map(i=>i.h)),tw=r.reduce((a,i)=>a+i.w,0)+G*(r.length-1);let x=(W-tw)/2;
    r.forEach(i=>{const cx=x+i.w/2+rnd(-2,2),cy=y+rh/2+rnd(-3,3);out+=i.t==='n'?noteSvg(i.v,cx,cy):coinSvg(i.v,cx,cy);x+=i.w+G});y+=rh+G});
  const H=y+P-G;return sv(W,H,`<rect x="1" y="1" width="${W-2}" height="${H-2}" rx="10" stroke="#5aa5a0" stroke-width="2"/>${out}`)};
