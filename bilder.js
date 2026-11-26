/* Zeichnungen (neuer Stil) – ersetzen das Emoji, wo vorhanden */
(function(){
let N=0;
const L=(a,b,x2=0,y2=1)=>{const id='g'+(++N);return[id,`<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`]};
const R=(a,b,c)=>{const id='g'+(++N);return[id,`<radialGradient id="${id}" cx=".35" cy=".35" r=".8"><stop offset="0" stop-color="${a}"/>${c?`<stop offset=".6" stop-color="${b}"/><stop offset="1" stop-color="${c}"/>`:`<stop offset="1" stop-color="${b}"/>`}</radialGradient>`]};
const SH=(rx=60,cy=186)=>`<ellipse cx="100" cy="${cy}" rx="${rx}" ry="8" fill="#000" opacity=".08"/>`;
const S=(fn)=>{const D=[];const g=(x)=>{D.push(x[1]);return`url(#${x[0]})`};const body=fn(g);return`<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"><defs>${D.join('')}</defs>${body}</svg>`};
const I={};

I.cat=S(g=>{const f=g(R('#ffc56b','#ee8f2c')),b=g(R('#ffbe5c','#e3801f'));return`${SH(58)}
<path d="M150 170 Q186 160 178 120 Q174 104 162 112 Q170 140 140 154Z" fill="#e3801f"/>
<path d="M58 182 Q50 120 100 112 Q150 120 142 182Z" fill="${b}"/><ellipse cx="100" cy="160" rx="22" ry="26" fill="#fff3e2"/>
<ellipse cx="78" cy="182" rx="15" ry="8" fill="#fff3e2"/><ellipse cx="122" cy="182" rx="15" ry="8" fill="#fff3e2"/>
<path d="M50 70 L46 20 Q48 14 54 18 L88 46Z" fill="#ee8f2c"/><path d="M150 70 L154 20 Q152 14 146 18 L112 46Z" fill="#ee8f2c"/>
<path d="M56 58 L54 30 L78 48Z" fill="#ffb3b3"/><path d="M144 58 L146 30 L122 48Z" fill="#ffb3b3"/>
<ellipse cx="100" cy="82" rx="56" ry="48" fill="${f}"/>
<path d="M88 36 Q92 46 88 54 M100 34 V52 M112 36 Q108 46 112 54" stroke="#d9781c" stroke-width="5" stroke-linecap="round" fill="none"/>
<ellipse cx="100" cy="102" rx="26" ry="18" fill="#fff3e2"/>
<ellipse cx="78" cy="80" rx="10" ry="12" fill="#3a2a1d"/><ellipse cx="122" cy="80" rx="10" ry="12" fill="#3a2a1d"/>
<circle cx="81" cy="75" r="4" fill="#fff"/><circle cx="125" cy="75" r="4" fill="#fff"/><circle cx="75" cy="85" r="2" fill="#fff"/><circle cx="119" cy="85" r="2" fill="#fff"/>
<ellipse cx="62" cy="100" rx="9" ry="5" fill="#ff8a8a" opacity=".5"/><ellipse cx="138" cy="100" rx="9" ry="5" fill="#ff8a8a" opacity=".5"/>
<path d="M94 95 Q100 92 106 95 Q100 103 94 95Z" fill="#e8607a"/>
<path d="M100 101 Q100 108 92 109 M100 101 Q100 108 108 109" stroke="#7a4a2a" stroke-width="2.5" fill="none" stroke-linecap="round"/>
<path d="M70 100 L38 94 M70 106 L40 110 M130 100 L162 94 M130 106 L160 110" stroke="#c9a27a" stroke-width="2" stroke-linecap="round"/>`});

I.apple=S(g=>{const a=g(R('#ff7a6b','#e5322d','#b51f22')),l=g(L('#8fd85a','#3f9a2f',1,1));return`${SH(56,184)}
<path d="M100 62 C70 40 26 54 28 106 C30 150 62 182 86 178 C94 176 98 172 100 172 C102 172 106 176 114 178 C138 182 170 150 172 106 C174 54 130 40 100 62Z" fill="${a}"/>
<path d="M100 66 Q98 46 104 26" stroke="#7a4a24" stroke-width="7" stroke-linecap="round" fill="none"/>
<path d="M106 40 Q130 14 160 28 Q140 58 106 40Z" fill="${l}"/><path d="M110 39 Q132 32 152 30" stroke="#2f7a22" stroke-width="2" fill="none"/>
<ellipse cx="62" cy="96" rx="12" ry="22" fill="#fff" opacity=".35" transform="rotate(20 62 96)"/><circle cx="72" cy="72" r="5" fill="#fff" opacity=".5"/>`});

I.schoolbag=S(g=>{const b=g(L('#5aa8ff','#2a6fd6')),f=g(L('#3f8ef0','#1f5bb8'));return`${SH(64)}
<path d="M76 46 Q76 18 100 18 Q124 18 124 46" stroke="#1f4f9e" stroke-width="9" fill="none" stroke-linecap="round"/>
<rect x="40" y="42" width="120" height="140" rx="26" fill="${b}"/>
<rect x="58" y="120" width="84" height="50" rx="14" fill="#1f5bb8"/><rect x="58" y="120" width="84" height="50" rx="14" fill="none" stroke="#9cc8ff" stroke-width="2" stroke-dasharray="5 4"/>
<path d="M40 70 Q40 42 66 42 H134 Q160 42 160 70 V104 Q100 118 40 104Z" fill="${f}"/>
<path d="M46 100 Q100 112 154 100" stroke="#9cc8ff" stroke-width="2" stroke-dasharray="5 4" fill="none"/>
<rect x="88" y="92" width="24" height="26" rx="5" fill="#ffd34d"/><rect x="94" y="98" width="12" height="14" rx="3" fill="#e6a800"/>
<rect x="66" y="132" width="40" height="8" rx="4" fill="#ffd34d" opacity=".9"/>
<path d="M54 52 Q60 46 72 46" stroke="#fff" stroke-width="5" opacity=".35" stroke-linecap="round" fill="none"/>`});

I.house=S(g=>{const r=g(L('#ff6f5c','#c9372c')),w=g(L('#fff6e3','#f3dfb8')),gl=g(L('#d8f1ff','#7cc4ef',1,1));return`
<ellipse cx="100" cy="182" rx="90" ry="12" fill="#7cc95a"/><rect x="128" y="34" width="18" height="40" rx="3" fill="#a5523d"/>
<rect x="44" y="88" width="112" height="90" fill="${w}"/>
<path d="M30 94 L100 30 L170 94 Q172 100 164 100 L36 100 Q28 100 30 94Z" fill="${r}"/>
<rect x="86" y="124" width="30" height="54" rx="4" fill="#9a5a34"/><circle cx="109" cy="152" r="3" fill="#ffd34d"/>
<rect x="56" y="114" width="22" height="22" rx="3" fill="${gl}" stroke="#fff" stroke-width="4"/><rect x="124" y="114" width="22" height="22" rx="3" fill="${gl}" stroke="#fff" stroke-width="4"/>
<line x1="67" y1="114" x2="67" y2="136" stroke="#fff" stroke-width="3"/><line x1="135" y1="114" x2="135" y2="136" stroke="#fff" stroke-width="3"/>
<circle cx="100" cy="72" r="10" fill="${gl}" stroke="#fff" stroke-width="3"/>
<path d="M40 92 L100 38" stroke="#fff" stroke-width="4" opacity=".3" stroke-linecap="round"/>
<circle cx="34" cy="168" r="10" fill="#5fb843"/><circle cx="168" cy="166" r="12" fill="#5fb843"/>`});

/* ---------- SCHULE ---------- */
I.book=S(g=>{const c=g(L('#ff7b6b','#d13a32',1,1));return`${SH(58)}
<rect x="52" y="154" width="104" height="22" rx="4" fill="#f3e6c8"/><path d="M56 160 H152 M56 166 H152 M56 172 H152" stroke="#d9c9a3" stroke-width="2"/>
<rect x="44" y="26" width="108" height="140" rx="10" fill="${c}"/><rect x="44" y="26" width="18" height="140" rx="8" fill="#b52d27"/>
<rect x="76" y="54" width="62" height="38" rx="6" fill="#fff6e8"/><path d="M86 66 H128 M86 78 H118" stroke="#e5a39e" stroke-width="5" stroke-linecap="round"/>
<path d="M72 36 Q110 32 140 36" stroke="#fff" stroke-width="5" opacity=".3" stroke-linecap="round" fill="none"/>`});

I['exercise book']=S(g=>{const c=g(L('#7fdc8c','#2e9e5b',1,1));return`${SH(56)}
<rect x="48" y="30" width="104" height="146" rx="8" fill="${c}"/>
<rect x="66" y="64" width="70" height="44" rx="5" fill="#fff"/><path d="M74 76 H128 M74 86 H128 M74 96 H112" stroke="#9fc9ff" stroke-width="3" stroke-linecap="round"/>
${[0,1,2,3,4,5].map(i=>`<rect x="${58+i*16}" y="20" width="7" height="20" rx="3.5" fill="#c9ccd1" stroke="#9aa0a8" stroke-width="1.5"/>`).join('')}
<path d="M58 160 H142" stroke="#1f7a43" stroke-width="3" opacity=".5"/>
<path d="M60 44 Q100 40 140 44" stroke="#fff" stroke-width="5" opacity=".3" stroke-linecap="round" fill="none"/>`});

I.pencil=S(g=>{const a=g(L('#ffe27a','#f7c948')),b=g(L('#f2b322','#d9961a'));return`${SH(62,176)}
<g transform="rotate(-38 100 100)"><rect x="46" y="86" width="104" height="10" fill="${a}"/><rect x="46" y="96" width="104" height="9" fill="#f5bd36"/><rect x="46" y="105" width="104" height="10" fill="${b}"/>
<rect x="150" y="86" width="16" height="29" fill="#c9ccd1"/><path d="M154 86 V115 M160 86 V115" stroke="#9aa0a8" stroke-width="2"/>
<path d="M166 86 H174 Q184 86 184 100.5 Q184 115 174 115 H166Z" fill="#f48aa4"/>
<path d="M46 86 L16 100.5 L46 115Z" fill="#f3d6a6"/><path d="M27 95 L16 100.5 L27 106Z" fill="#3a3a3a"/>
<path d="M52 89 H146" stroke="#fff" stroke-width="3" opacity=".5" stroke-linecap="round"/></g>`});

I.pen=S(g=>{const a=g(L('#5aa8ff','#1f5bb8'));return`${SH(60,176)}
<g transform="rotate(-38 100 100)"><rect x="50" y="88" width="112" height="24" rx="11" fill="${a}"/>
<rect x="120" y="78" width="44" height="8" rx="3" fill="#c9ccd1"/><rect x="160" y="88" width="10" height="24" rx="4" fill="#1f4f9e"/>
<rect x="44" y="90" width="14" height="20" rx="3" fill="#d5d8dd"/><path d="M44 90 L22 100 L44 110Z" fill="#c0c4ca"/><circle cx="23" cy="100" r="2.5" fill="#1f4f9e"/>
<path d="M62 93 H150" stroke="#fff" stroke-width="3" opacity=".45" stroke-linecap="round"/></g>`});

I.ruler=S(g=>{const a=g(L('#ffe9a8','#f5c94e'));return`${SH(70,172)}
<g transform="rotate(-22 100 100)"><rect x="14" y="78" width="172" height="44" rx="6" fill="${a}"/>
${Array.from({length:17},(_,i)=>`<line x1="${24+i*9.5}" y1="78" x2="${24+i*9.5}" y2="${i%2?90:98}" stroke="#8a6a1c" stroke-width="2.2" stroke-linecap="round"/>`).join('')}
${[0,2,4,6,8].map((n,k)=>`<text x="${24+k*19*2}" y="114" font-size="12" font-family="Arial" font-weight="700" fill="#8a6a1c" text-anchor="middle">${n}</text>`).join('')}
<path d="M20 82 H180" stroke="#fff" stroke-width="3" opacity=".5" stroke-linecap="round"/></g>`});

I.scissors=S(g=>{const m=g(L('#f1f3f6','#a9b0ba',1,1)),h=g(L('#ff6b6b','#d7353b'));return`${SH(60,182)}
<path d="M88 104 L176 40 L182 48 L100 114Z" fill="${m}"/><path d="M88 96 L176 160 L170 168 L80 108Z" fill="${m}"/>
<path d="M120 82 L176 42" stroke="#fff" stroke-width="2" opacity=".8"/>
<circle cx="92" cy="104" r="6" fill="#7a808a"/>
<path d="M84 98 Q66 90 54 76" stroke="${h}" stroke-width="12" stroke-linecap="round" fill="none"/><path d="M84 110 Q66 118 54 132" stroke="${h}" stroke-width="12" stroke-linecap="round" fill="none"/>
<circle cx="40" cy="64" r="22" fill="none" stroke="${h}" stroke-width="12"/><circle cx="40" cy="144" r="22" fill="none" stroke="${h}" stroke-width="12"/>
<path d="M26 52 Q34 44 46 46" stroke="#fff" stroke-width="3" opacity=".5" stroke-linecap="round" fill="none"/>`});

I['pencil case']=S(g=>{const a=g(L('#a68cf5','#6a4fcf'));return`${SH(76,178)}
<g transform="rotate(-12 70 70)"><rect x="58" y="28" width="14" height="60" rx="2" fill="#f7c948"/><path d="M58 28 L65 14 L72 28Z" fill="#f3d6a6"/></g>
<g transform="rotate(10 120 70)"><rect x="110" y="30" width="14" height="60" rx="2" fill="#4fb36b"/><path d="M110 30 L117 16 L124 30Z" fill="#f3d6a6"/></g>
<rect x="90" y="24" width="12" height="60" rx="5" fill="#ff7b7b"/>
<path d="M22 100 Q22 72 52 72 H148 Q178 72 178 100 V150 Q178 176 148 176 H52 Q22 176 22 150Z" fill="${a}"/>
<path d="M28 96 H172" stroke="#4a33a6" stroke-width="7" stroke-linecap="round"/><path d="M28 96 H172" stroke="#d9cdfd" stroke-width="2" stroke-dasharray="3 3"/>
<rect x="140" y="92" width="14" height="26" rx="5" fill="#ffd34d"/>
<path d="M40 112 Q36 140 46 160" stroke="#fff" stroke-width="5" opacity=".25" stroke-linecap="round" fill="none"/>`});

I.rubber=S(g=>{return`${SH(64,170)}
<g transform="rotate(-12 100 100)"><path d="M34 92 L54 72 H170 L150 92Z" fill="#ffc2cf"/><path d="M150 92 L170 72 V126 L150 146Z" fill="#e46b88"/>
<rect x="34" y="92" width="116" height="54" rx="4" fill="#f48aa4"/>
<path d="M92 92 L112 72 H170 L150 92Z" fill="#8fb8ff"/><rect x="92" y="92" width="58" height="54" fill="#4f86e8"/><path d="M150 92 L170 72 V126 L150 146Z" fill="#3a6cc9"/>
<path d="M100 104 H140 M100 116 H130" stroke="#fff" stroke-width="4" opacity=".6" stroke-linecap="round"/>
<path d="M42 100 V136" stroke="#fff" stroke-width="4" opacity=".4" stroke-linecap="round"/></g>`});

I.sharpener=S(g=>{const a=g(L('#7fb5ff','#2f6fde')),m=g(L('#f1f3f6','#a9b0ba'));return`${SH(60,176)}
<rect x="44" y="62" width="112" height="108" rx="14" fill="${a}"/><rect x="56" y="50" width="88" height="16" rx="4" fill="${m}"/><circle cx="134" cy="58" r="4" fill="#7a808a"/>
<circle cx="100" cy="116" r="30" fill="#1f4f9e"/><circle cx="100" cy="116" r="18" fill="#163a75"/><circle cx="100" cy="116" r="7" fill="#0b1f40"/>
<path d="M52 76 V152" stroke="#fff" stroke-width="5" opacity=".3" stroke-linecap="round"/>
<path d="M160 160 q14 -6 8 -18 q-8 -6 -12 4 q-2 10 10 8" fill="#f3d6a6" stroke="#d9a868" stroke-width="2"/><path d="M30 168 q-10 -8 0 -16 q10 0 6 10" fill="#f7c948" stroke="#d9a21a" stroke-width="2"/>`});

I.glue=S(g=>{const b=g(L('#ffe27a','#f2b322',1,0)),c=g(L('#ff7b6b','#d13a32',1,0));return`${SH(40,184)}
<rect x="66" y="66" width="68" height="114" rx="12" fill="${b}"/><rect x="74" y="98" width="52" height="54" rx="6" fill="#fff"/>
<path d="M84 114 H116 M84 126 H110 M84 138 H104" stroke="#e5484d" stroke-width="5" stroke-linecap="round"/>
<rect x="62" y="20" width="76" height="52" rx="12" fill="${c}"/><rect x="62" y="62" width="76" height="10" fill="#b52d27"/>
<path d="M72 30 V58 M74 80 V170" stroke="#fff" stroke-width="5" opacity=".35" stroke-linecap="round"/>`});

I['felt-tips']=S(g=>{return`${SH(66)}${[['#ff6b6b','#d7353b',44,-10],['#5fd27a','#2e9e5b',86,0],['#5aa8ff','#1f5bb8',128,10]].map(([a,b,x,r])=>{const gr=g(L(a,b,1,0)),wh=g(L('#ffffff','#dfe3ea',1,0));return`<g transform="rotate(${r} ${x+14} 110)">
<path d="M${x+8} 46 L${x+14} 24 L${x+20} 46Z" fill="${b}"/><rect x="${x}" y="44" width="28" height="36" rx="6" fill="${gr}"/><rect x="${x+20}" y="48" width="6" height="26" rx="3" fill="${b}"/>
<rect x="${x}" y="78" width="28" height="92" rx="7" fill="${wh}"/><rect x="${x}" y="150" width="28" height="22" rx="7" fill="${gr}"/>
<path d="M${x+6} 86 V144" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g>`}).join('')}`});

I['coloured pencils']=S(g=>{const C=[['#ff6b6b','#c9302c',-30],['#ffd34d','#e0a800',-10],['#5fd27a','#2e9e5b',10],['#5aa8ff','#1f5bb8',30]];return`${SH(60,186)}
${C.map(([a,b,r])=>{const gr=g(L(a,b,1,0));return`<g transform="rotate(${r} 100 178)"><rect x="90" y="52" width="20" height="120" fill="${gr}"/><path d="M90 52 L100 24 L110 52Z" fill="#f3d6a6"/><path d="M96 35 L100 24 L104 35Z" fill="${b}"/><path d="M95 58 V166" stroke="#fff" stroke-width="3" opacity=".45" stroke-linecap="round"/></g>`}).join('')}`});

I.paper=S(g=>{return`${SH(56,184)}
<g transform="rotate(-6 100 100)"><path d="M48 22 H128 L156 50 V178 H48Z" fill="#fff" stroke="#dfe3ea" stroke-width="3"/>
<path d="M128 22 V50 H156Z" fill="#e8ecf2"/>
${[66,82,98,114,130,146,162].map(y=>`<line x1="60" y1="${y}" x2="144" y2="${y}" stroke="#9fc9ff" stroke-width="2.5"/>`).join('')}
<line x1="72" y1="56" x2="72" y2="172" stroke="#ff9a9a" stroke-width="2.5"/></g>`});

I.paintbrush=S(g=>{const w=g(L('#d99a5c','#a8662e',1,0)),m=g(L('#f1f3f6','#a9b0ba',1,0));return`${SH(50,184)}
<g transform="rotate(35 100 100)"><rect x="90" y="70" width="20" height="120" rx="10" fill="${w}"/><path d="M95 80 V180" stroke="#fff" stroke-width="3" opacity=".35" stroke-linecap="round"/>
<rect x="86" y="44" width="28" height="32" rx="4" fill="${m}"/><path d="M86 56 H114" stroke="#9aa0a8" stroke-width="2"/>
<path d="M86 46 Q84 20 100 4 Q116 20 114 46Z" fill="#3b82f6"/><path d="M92 40 Q92 22 100 12" stroke="#9cc8ff" stroke-width="3" fill="none" stroke-linecap="round"/></g>
<path d="M44 150 q-8 14 0 18 q8 -4 0 -18" fill="#3b82f6"/>`});

I.school=S(g=>{const w=g(L('#ffe7c7','#f1c98f')),r=g(L('#ff6f5c','#c9372c')),gl=g(L('#d8f1ff','#7cc4ef',1,1));return`
<ellipse cx="100" cy="184" rx="94" ry="10" fill="#7cc95a"/>
<rect x="18" y="92" width="164" height="90" fill="${w}"/><path d="M10 96 L100 54 L190 96Z" fill="${r}"/>
<rect x="66" y="58" width="68" height="124" fill="#fff0d9"/><path d="M58 64 L100 30 L142 64Z" fill="${r}"/>
<line x1="100" y1="30" x2="100" y2="8" stroke="#7a808a" stroke-width="3"/><path d="M100 8 H122 L116 14 L122 20 H100Z" fill="#ffd34d"/>
<circle cx="100" cy="82" r="14" fill="#fff" stroke="#c9372c" stroke-width="4"/><path d="M100 82 V73 M100 82 L107 86" stroke="#333" stroke-width="2.5" stroke-linecap="round"/>
<path d="M84 182 V140 Q84 124 100 124 Q116 124 116 140 V182Z" fill="#9a5a34"/><line x1="100" y1="126" x2="100" y2="182" stroke="#7a4424" stroke-width="2"/>
${[[28,108],[28,142],[148,108],[148,142]].map(([x,y])=>`<rect x="${x}" y="${y}" width="24" height="22" rx="3" fill="${gl}" stroke="#fff" stroke-width="4"/>`).join('')}
<rect x="74" y="100" width="18" height="16" rx="2" fill="${gl}" stroke="#fff" stroke-width="3"/><rect x="108" y="100" width="18" height="16" rx="2" fill="${gl}" stroke="#fff" stroke-width="3"/>`});

I.teacher=S(g=>{const sk=g(R('#ffe0c4','#f2b98e')),bl=g(L('#5aa8ff','#2a6fd6'));return`
<rect x="14" y="20" width="172" height="104" rx="8" fill="#3d7a5a" stroke="#a8662e" stroke-width="7"/>
<text x="24" y="56" font-size="22" font-family="Comic Sans MS,Arial" fill="#fff" opacity=".9">ABC</text><text x="140" y="104" font-size="18" font-family="Comic Sans MS,Arial" fill="#fff" opacity=".85">1+2</text>
<path d="M44 200 Q46 146 100 142 Q154 146 156 200Z" fill="${bl}"/><path d="M88 144 L100 162 L112 144Z" fill="#fff"/>
<rect x="90" y="122" width="20" height="24" fill="#f2b98e"/>
<path d="M60 96 Q58 46 100 44 Q142 46 140 96 Q140 120 132 126 L68 126 Q60 120 60 96Z" fill="#7a4424"/>
<ellipse cx="100" cy="96" rx="34" ry="38" fill="${sk}"/><circle cx="100" cy="50" r="13" fill="#7a4424"/>
<path d="M66 84 Q80 58 100 62 Q122 58 134 84 Q130 66 100 60 Q70 62 66 84Z" fill="#7a4424"/>
<circle cx="86" cy="96" r="10" fill="none" stroke="#333" stroke-width="3"/><circle cx="114" cy="96" r="10" fill="none" stroke="#333" stroke-width="3"/><line x1="96" y1="96" x2="104" y2="96" stroke="#333" stroke-width="3"/>
<circle cx="86" cy="96" r="3.5" fill="#333"/><circle cx="114" cy="96" r="3.5" fill="#333"/>
<path d="M90 114 Q100 122 110 114" stroke="#c2504a" stroke-width="3.5" fill="none" stroke-linecap="round"/>
<ellipse cx="74" cy="110" rx="6" ry="4" fill="#ff8a8a" opacity=".5"/><ellipse cx="126" cy="110" rx="6" ry="4" fill="#ff8a8a" opacity=".5"/>`});

I.chair=S(g=>{const w=g(L('#e0a86b','#b06f33')),m=g(L('#c9ccd1','#7a808a',1,0));return`${SH(56,186)}
<rect x="58" y="22" width="84" height="56" rx="12" fill="${w}"/><path d="M68 32 H132" stroke="#fff" stroke-width="4" opacity=".35" stroke-linecap="round"/>
<rect x="64" y="76" width="8" height="40" fill="${m}"/><rect x="128" y="76" width="8" height="40" fill="${m}"/>
<path d="M44 116 H156 L146 136 H54Z" fill="#c98544"/><path d="M44 116 H156 L150 112 H50Z" fill="${w}"/>
<rect x="54" y="134" width="8" height="50" rx="3" fill="${m}"/><rect x="138" y="134" width="8" height="50" rx="3" fill="${m}"/>
<rect x="72" y="134" width="7" height="40" rx="3" fill="#8a9099"/><rect x="121" y="134" width="7" height="40" rx="3" fill="#8a9099"/>`});

I.computer=S(g=>{const s=g(L('#4a78d8','#1b2f6b',1,1)),b=g(L('#e6e9ee','#a9b0ba'));return`${SH(80,180)}
<rect x="36" y="34" width="128" height="94" rx="10" fill="#33373e"/><rect x="44" y="42" width="112" height="78" rx="4" fill="${s}"/>
<path d="M50 46 L100 46 L60 116 L50 116Z" fill="#fff" opacity=".12"/>
<rect x="60" y="62" width="44" height="8" rx="4" fill="#9cc8ff"/><rect x="60" y="78" width="70" height="8" rx="4" fill="#6fa3f0"/><rect x="60" y="94" width="54" height="8" rx="4" fill="#6fa3f0"/>
<path d="M18 140 L36 128 H164 L182 140 Q184 150 174 150 H26 Q16 150 18 140Z" fill="${b}"/><rect x="82" y="138" width="36" height="6" rx="3" fill="#8a9099"/>`});

I.clock=S(g=>{const r=g(L('#ff6f5c','#c9372c',1,1));return`${SH(56,186)}
<circle cx="100" cy="98" r="80" fill="${r}"/><circle cx="100" cy="98" r="66" fill="#fff"/>
${Array.from({length:12},(_,i)=>{const a=i*Math.PI/6,x1=100+56*Math.sin(a),y1=98-56*Math.cos(a),x2=100+(i%3?50:46)*Math.sin(a),y2=98-(i%3?50:46)*Math.cos(a);return`<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#33373e" stroke-width="${i%3?3:5}" stroke-linecap="round"/>`}).join('')}
<line x1="100" y1="98" x2="74" y2="78" stroke="#33373e" stroke-width="7" stroke-linecap="round"/><line x1="100" y1="98" x2="134" y2="70" stroke="#33373e" stroke-width="5" stroke-linecap="round"/>
<circle cx="100" cy="98" r="6" fill="#c9372c"/><path d="M52 56 Q70 36 96 32" stroke="#fff" stroke-width="5" opacity=".4" stroke-linecap="round" fill="none"/>`});

window.VOK_IMG=I;
})();
