/* Drucken mit Ausweichlösung: Wenn der Browser (z. B. in einem eingebetteten Fenster) window.print() blockiert,
   wird die aktuelle Ansicht als eigene Seite zum Öffnen/Herunterladen angeboten. Aufruf: kwPrint() */
(function(){
  let printed=false;
  window.addEventListener('beforeprint',()=>{printed=true});
  function css(){
    let out='';
    for(const sh of document.styleSheets){
      try{out+=[...sh.cssRules].map(r=>r.cssText).join('\n')+'\n'}
      catch(e){if(sh.href)out+='@import url("'+sh.href+'");\n'}
    }
    return out;
  }
  function docHTML(){
    const c=document.body.cloneNode(true);
    c.querySelectorAll('script,#kwpd').forEach(s=>s.remove());
    return '<!DOCTYPE html><html lang="de"'+(document.documentElement.dataset.theme?' data-theme="'+document.documentElement.dataset.theme+'"':'')+'><head><meta charset="utf-8"><title>'+
      (document.title||'Druck').replace(/</g,'&lt;')+'</title><style>'+css()+'\n@media screen{body{background:#fff}}</style></head><body class="'+(document.body.className||'')+'">'+c.innerHTML+
      '<script>window.addEventListener("load",function(){setTimeout(function(){window.print()},500)})<\/script></body></html>';
  }
  const fname=()=>(document.title||'Druck').replace(/[^\wäöüÄÖÜß -]+/g,'').trim().replace(/\s+/g,'-')+'-'+new Date().toISOString().slice(0,10)+'.html';
  // In einem eingebetteten Fenster (z. B. Sachunterricht in der Startseite) gibt es den Download nur über die äußere Seite.
  function claudes(){
    const out=[];let w=window;
    for(let i=0;i<5;i++){try{if(w.claude&&w.claude.use)out.unshift(w.claude)}catch(e){}if(w===w.parent)break;w=w.parent}
    return out;
  }
  let dlP=null;
  function getDL(){
    if(!dlP)dlP=(async()=>{for(const c of claudes()){try{const d=await c.use('downloads');if(d)return d}catch(e){}}return null})();
    return dlP;
  }
  let snap='';
  function blobURL(){return URL.createObjectURL(new Blob([snap],{type:'text/html'}))}
  function dialog(){
    let d=document.getElementById('kwpd');
    if(!d){
      d=document.createElement('div');d.id='kwpd';d.className='noprint';
      d.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;z-index:99999;padding:16px;font-family:system-ui,sans-serif';
      const b='display:block;width:100%;margin:6px 0;padding:11px 14px;border-radius:10px;border:1px solid #888;font:inherit;cursor:pointer;';
      d.innerHTML='<div style="background:#fff;color:#222;border-radius:14px;padding:20px;max-width:430px;width:100%;box-shadow:0 8px 30px rgba(0,0,0,.3)">'+
        '<h3 style="margin:0 0 8px">🖨️ Drucken</h3><p style="margin:0 0 12px;font-size:14px;color:#555">Hier im Fenster kann der Browser nicht direkt drucken. Öffne die Seite separat – das Druckfenster erscheint dann automatisch (dort auch „Als PDF speichern“).</p>'+
        '<button id="kwdl" style="'+b+'background:#2f6f4f;color:#fff;border-color:#2f6f4f">📥 Herunterladen und öffnen</button>'+
        '<button id="kwtab" style="'+b+'background:#fff">↗️ In neuem Tab öffnen</button>'+
        '<button id="kwx" style="'+b+'background:transparent;border-color:transparent">Schließen</button>'+
        '<p id="kwmsg" style="font-size:13px;color:#555;margin:6px 0 0"></p></div>';
      document.body.appendChild(d);
      d.addEventListener('click',e=>{if(e.target===d||e.target.id==='kwx')d.style.display='none'});
      d.querySelector('#kwdl').addEventListener('click',async()=>{
        const m=d.querySelector('#kwmsg'),fn=fname(),ok='Die Datei ist in deinen Downloads. Öffne sie – das Druckfenster erscheint von selbst.';
        const dl=await getDL();
        if(dl){try{await dl.save({filename:fn,data:snap});m.textContent=ok}catch(e){m.textContent=e&&e.code==='declined'?'Download abgebrochen.':'Download hier nicht möglich – bitte „In neuem Tab öffnen“ versuchen.'}return}
        const u=blobURL(),a=document.createElement('a');a.href=u;a.download=fn;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000);m.textContent=ok});
      d.querySelector('#kwtab').addEventListener('click',()=>{
        const u=blobURL();let w=null;try{w=window.open(u,'_blank')}catch(e){}
        d.querySelector('#kwmsg').textContent=w?'Die Seite wurde in einem neuen Tab geöffnet.':'Neuer Tab wurde blockiert – bitte „herunterladen“ verwenden.'});
    }
    d.querySelector('#kwmsg').textContent='';d.style.display='flex';
  }
  window.kwPrint=function(){
    printed=false;snap=docHTML();getDL();
    try{window.print()}catch(e){}
    setTimeout(()=>{if(!printed)dialog()},500);
  };
})();

