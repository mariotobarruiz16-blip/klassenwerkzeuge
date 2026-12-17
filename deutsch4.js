/* ===== DEUTSCH · 4. Schulstufe: zusätzliche Aufgabentypen =====
   Werden nur angezeigt, wenn „4. Klasse“ gewählt ist (Menge K4 in index.html).
   Inhalte: Fälle, Umstandsbestimmungen, das/dass, Verben und Adjektive als Nomen, Stammformen,
   Textsorten, Satzgefüge mit Bindewörtern, Berichte, Erzählungen und Meinungstexte. */
function deInit4(){
const cap=s=>s?s[0].toUpperCase()+s.slice(1):s, low=s=>s?s[0].toLowerCase()+s.slice(1):s;
const BLW=w=>`<i class="bl" style="width:${w}px"></i>`, LN=n=>`<div class="wr">${'<i></i>'.repeat(n)}</div>`;
const box=(t,b)=>`<div class="ec2">${t?`<div class="qq">${t}</div>`:''}${b}</div>`;
const NAMEN=['','Nominativ','Genitiv','Dativ','Akkusativ'],FRAGE=['','Wer oder was?','Wessen?','Wem?','Wen oder was?'];

/* ---------- Die vier Fälle (Fall, Satz mit unterstrichenem Satzglied) ---------- */
const FS=[
[1,'<u>Der Hund</u> bellt laut.'],[1,'<u>Die Lehrerin</u> liest eine Geschichte vor.'],[1,'<u>Mein Bruder</u> spielt Fußball.'],[1,'<u>Das Mädchen</u> malt ein Bild.'],[1,'<u>Die Kinder</u> laufen auf den Spielplatz.'],
[2,'Das ist das Fahrrad <u>meines Bruders</u>.'],[2,'Wir sehen das Haus <u>der Nachbarin</u>.'],[2,'Das ist der Schulranzen <u>des Mädchens</u>.'],[2,'Die Farbe <u>des Autos</u> ist rot.'],[2,'Der Hund <u>des Försters</u> ist sehr brav.'],
[3,'Ich gebe <u>dem Hund</u> einen Knochen.'],[3,'Die Lehrerin hilft <u>den Kindern</u>.'],[3,'Das Buch gehört <u>meiner Schwester</u>.'],[3,'Paul schenkt <u>seiner Oma</u> Blumen.'],[3,'Wir danken <u>dem Busfahrer</u>.'],
[4,'Ich sehe <u>den Vogel</u>.'],[4,'Mia liest <u>ein spannendes Buch</u>.'],[4,'Der Hund jagt <u>die Katze</u>.'],[4,'Wir besuchen <u>unseren Opa</u>.'],[4,'Er trägt <u>den schweren Rucksack</u>.'],[4,'Anna fragt <u>den Lehrer</u>.']];

/* ---------- Umstandsbestimmungen: z = Zeit, o = Ort, a = Art und Weise, g = Grund ---------- */
const AL={z:'Zeit (Wann?)',o:'Ort (Wo? Wohin?)',a:'Art und Weise (Wie?)',g:'Grund (Warum?)'};
const AS=[
['z','<u>Am Montag</u> gehen wir ins Schwimmbad.'],['z','Die Schule beginnt <u>um acht Uhr</u>.'],['z','<u>Im Winter</u> schneit es oft.'],['z','Wir essen <u>nach dem Unterricht</u> zu Mittag.'],['z','<u>Gestern</u> habe ich meine Oma besucht.'],
['o','Die Kinder spielen <u>im Garten</u>.'],['o','Der Zug fährt <u>nach Wien</u>.'],['o','<u>Auf dem Baum</u> sitzt ein Vogel.'],['o','Wir treffen uns <u>vor der Schule</u>.'],['o','Das Buch liegt <u>unter dem Tisch</u>.'],
['a','Der Hund läuft <u>sehr schnell</u>.'],['a','Sie singt <u>mit lauter Stimme</u>.'],['a','Er schreibt <u>ganz ordentlich</u>.'],['a','Die Katze schleicht <u>leise</u> ins Zimmer.'],['a','Wir lachen <u>laut</u>.'],
['g','<u>Wegen des Regens</u> bleiben wir zu Hause.'],['g','Paul hüpft <u>vor Freude</u> auf und ab.'],['g','Lena trägt eine Jacke <u>wegen der Kälte</u>.'],['g','<u>Wegen der Hitze</u> trinken wir viel Wasser.']];

/* ---------- das oder dass? ---------- */
const DS=[
['___ Wetter ist heute schön.','Das'],['Ich sehe ___ Haus am See.','das'],['Lena nimmt ___ Fahrrad.','das'],['Hast du ___ gesehen?','das'],['___ Kind spielt im Garten.','Das'],
['Das Auto, ___ dort steht, gehört meinem Vater.','das'],['Das Buch, ___ ich gelesen habe, war spannend.','das'],['Das Mädchen, ___ dort singt, heißt Mia.','das'],
['Ich weiß, ___ du recht hast.','dass'],['Paul sagt, ___ er müde ist.','dass'],['Es ist schön, ___ die Sonne scheint.','dass'],['Ich hoffe, ___ wir bald Ferien haben.','dass'],
['Mama meint, ___ wir zu spät kommen.','dass'],['Ich glaube, ___ es morgen regnet.','dass'],['Lena freut sich, ___ ihre Freundin kommt.','dass'],['Der Lehrer sagt, ___ wir leise sein sollen.','dass']];

/* ---------- Verben und Adjektive als Nomen (richtiger Satz, großgeschriebenes Wort) ---------- */
const NV=[
['Beim Lesen schlafe ich ein.','Lesen'],['Das Schwimmen macht mir Spaß.','Schwimmen'],['Im Dunkeln habe ich manchmal Angst.','Dunkeln'],['Wir wünschen dir alles Gute.','Gute'],['Er hat etwas Neues gekauft.','Neues'],
['Das Laufen fällt ihr leicht.','Laufen'],['Beim Essen spricht man nicht mit vollem Mund.','Essen'],['Ich habe viel Schönes erlebt.','Schönes'],['Zum Schreiben brauche ich einen Stift.','Schreiben'],['Das Singen im Chor macht Freude.','Singen'],
['Er hat nichts Böses getan.','Böses'],['Beim Spielen vergesse ich die Zeit.','Spielen'],['Das Lachen der Kinder ist schön.','Lachen'],['Zum Basteln brauchst du Schere und Kleber.','Basteln'],['Das Rechnen macht Lena Spaß.','Rechnen']];

/* ---------- Stammformen: Grundform | Mitvergangenheit | Partizip | hat/ist ---------- */
const ST=[
['gehen','ging','gegangen','ist'],['kommen','kam','gekommen','ist'],['sehen','sah','gesehen','hat'],['essen','aß','gegessen','hat'],['trinken','trank','getrunken','hat'],
['lesen','las','gelesen','hat'],['schreiben','schrieb','geschrieben','hat'],['fahren','fuhr','gefahren','ist'],['laufen','lief','gelaufen','ist'],['schlafen','schlief','geschlafen','hat'],
['sprechen','sprach','gesprochen','hat'],['finden','fand','gefunden','hat'],['geben','gab','gegeben','hat'],['nehmen','nahm','genommen','hat'],['singen','sang','gesungen','hat'],
['schwimmen','schwamm','geschwommen','ist'],['fliegen','flog','geflogen','ist'],['helfen','half','geholfen','hat'],['bringen','brachte','gebracht','hat'],['denken','dachte','gedacht','hat'],
['wissen','wusste','gewusst','hat'],['rufen','rief','gerufen','hat'],['werfen','warf','geworfen','hat'],['treffen','traf','getroffen','hat']];

/* ---------- Textsorten ---------- */
const TS=[
['Es war einmal ein armer Müller, der hatte drei Söhne. Als er starb, erbte der Jüngste nur eine kleine Katze.','Märchen'],
['Der listige Fuchs schmeichelte dem Raben, bis dieser vor Freude sein Stück Käse fallen ließ. Die Lehre: Trau nicht jedem Schmeichler.','Fabel'],
['Der Igel ist ein Säugetier. Auf seinem Rücken hat er etwa 6000 Stacheln. Im Winter hält er Winterschlaf.','Sachtext'],
['Liebe Oma, ich bin gut im Ferienlager angekommen. Das Wetter ist toll und das Essen schmeckt super. Viele liebe Grüße, deine Mia','Brief'],
['Man nehme 200 g Mehl, zwei Eier und etwas Milch. Zuerst verrührt man alles zu einem glatten Teig. Dann backt man kleine Palatschinken.','Rezept'],
['Der Regen tropft ans Fenster,<br>ich höre ihn so gern.<br>Die Wolken sind Gespenster,<br>sie ziehen in die Fern’.','Gedicht'],
['Ich werde am Samstag, dem 12. Mai, zehn Jahre alt und lade dich herzlich zu meiner Party ein. Wir feiern um 15 Uhr bei mir zu Hause. Bitte sag mir bis Mittwoch Bescheid.','Einladung'],
['Gestern fand in der Schule ein Sportfest statt. 120 Kinder nahmen daran teil. Die Schnellste im Laufen war Lena aus der 4a.','Bericht']];
const TSO=['Märchen','Fabel','Sachtext','Brief','Rezept','Gedicht','Einladung','Bericht'];

/* ---------- Satzgefüge: Satz 1 | Satz 2 | Bindewort | Ergebnis ---------- */
const SG4=[
['Ich bleibe zu Hause.','Ich bin krank.','weil','Ich bleibe zu Hause, weil ich krank bin.'],
['Wir gehen ins Freibad.','Es ist heiß.','wenn','Wir gehen ins Freibad, wenn es heiß ist.'],
['Paul spielt Fußball.','Es regnet.','obwohl','Paul spielt Fußball, obwohl es regnet.'],
['Mia lernt fleißig.','Sie bekommt eine gute Note.','damit','Mia lernt fleißig, damit sie eine gute Note bekommt.'],
['Ich putze die Zähne.','Ich gehe ins Bett.','bevor','Ich putze die Zähne, bevor ich ins Bett gehe.'],
['Lena liest ein Buch.','Ihr Bruder spielt draußen.','während','Lena liest ein Buch, während ihr Bruder draußen spielt.'],
['Wir warten.','Der Bus kommt.','bis','Wir warten, bis der Bus kommt.'],
['Ich freue mich.','Du kommst zu Besuch.','dass','Ich freue mich, dass du zu Besuch kommst.'],
['Der Hund bellt.','Er hört ein Geräusch.','weil','Der Hund bellt, weil er ein Geräusch hört.'],
['Wir fahren mit dem Rad.','Das Wetter ist schön.','wenn','Wir fahren mit dem Rad, wenn das Wetter schön ist.'],
['Tim ist müde.','Er hat lange geschlafen.','obwohl','Tim ist müde, obwohl er lange geschlafen hat.'],
['Anna übt Klavier.','Sie spielt beim Konzert gut.','damit','Anna übt Klavier, damit sie beim Konzert gut spielt.']];

/* ---------- Schreibanlässe ---------- */
const BER=['Schreibe einen Bericht über einen Ausflug oder ein Fest in deiner Schule. Beantworte: Wer? Was? Wann? Wo? Wie war es?','Schreibe einen kurzen Zeitungsbericht über ein Sportfest in der Schule.','Schreibe einen Bericht über einen Tag in der Schule, an dem etwas Besonderes passiert ist. Beantworte: Wer? Was? Wann? Wo?'];
const ERZ=['Das Geheimnis im Keller','Der verschwundene Schlüssel','Eine unglaubliche Reise','Der Tag, an dem alles anders war','Der sprechende Hund'];
const MEI=['Soll es in der Schule jeden Tag eine Bewegungspause geben?','Sind Haustiere gut für Kinder?','Sollen Kinder ein eigenes Handy haben?','Soll es mehr Ausflüge geben?','Ist ein gemeinsames Schulfrühstück eine gute Idee?'];

const G4={
dfall:['Die vier Fälle','Bestimme den Fall des unterstrichenen Satzglieds.',()=>{const v=pick(vr('dfall'));if(!v)return null;
  const x=pk('fa'+v,D===0?FS.filter(z=>z[0]===1||z[0]===4):FS),n=x[0],s=x[1],hint='<small class="oh">1. Fall: Wer oder was? · 2. Fall: Wessen? · 3. Fall: Wem? · 4. Fall: Wen oder was?</small>';
  if(v==='frage')return{q:'q'+s,wide:1,html:`<div class="ec2"><span class="dw">${s}</span>${hint}<span>Frage: ${BLW(130)}</span></div>`,a:FRAGE[n]};
  return{q:'b'+s,wide:1,html:`<div class="ec2"><span class="dw">${s}</span>${hint}<span>Fall: ${BLW(40)}. Fall (${BLW(90)})</span></div>`,a:`${n}. Fall (${NAMEN[n]})`}}],
dadv:['Wann? Wo? Wie? Warum?','Was sagt das unterstrichene Satzglied aus: Zeit, Ort, Art und Weise oder Grund?',()=>{
  const x=pk('ad',D===0?AS.filter(z=>z[0]!=='g'):AS),k=x[0],ops=D===0?'Zeit · Ort · Art und Weise':'Zeit · Ort · Art und Weise · Grund';
  return{q:'a'+x[1],wide:1,html:`<div class="ec2"><span class="dw">${x[1]}</span><small class="oh">${ops}</small><span>Antwort: ${BLW(170)}</span></div>`,a:AL[k]}}],
dass:['das oder dass?','Setze „das“ oder „dass“ ein.',()=>{const x=pk('ds',DS);
  return{q:'d'+x[0],wide:1,html:`<div class="ec2"><span class="dw">${x[0].replace('___',BLW(50))}</span><small class="oh">${D===0?'Ersatzprobe: Kannst du „dieses“ oder „welches“ sagen? Dann schreibst du „das“. Sonst: „dass“.':'das · dass'}</small></div>`,a:x[1]}}],
dnomver:['Verben und Adjektive als Nomen','Schreibe den Satz richtig auf. Achte auf Groß- und Kleinschreibung.',()=>{const x=pk('nv',NV),w=x[1],wrong=x[0].replace(w,`<u>${low(w)}</u>`);
  return{q:'n'+x[0],wide:1,html:`<div class="ec2"><span class="dw">${wrong}</span><small class="oh">Ein unterstrichenes Wort ist falsch geschrieben. Schreibe den Satz richtig.</small><i class="ln" style="width:100%"></i></div>`,a:x[0]}}],
dstamm:['Stammformen der Verben','Setze die Mitvergangenheit und das Partizip ein.',()=>{const A=D===0?ST.slice(0,10):ST,x=pk('sf',A);
  return{q:`${x[0]} – er ___ – er ${x[3]} ___`,a:`${x[1]} – ${x[2]}`}}],
dtextsorte:['Textsorten erkennen','Lies den Text. Was für eine Textsorte ist das?',()=>{const x=pk('ts',TS),o=D===0?[x[1],...TSO.filter(z=>z!==x[1]).sort(()=>Math.random()-.5).slice(0,2)].sort(()=>Math.random()-.5):TSO;
  return{q:'t'+x[0],wide:1,html:`<div class="ec2"><div class="txt">${x[0]}</div><small class="oh">${o.join(' · ')}</small><span>Textsorte: ${BLW(120)}</span></div>`,a:x[1]}}],
dsatzgef:['Sätze verbinden (Nebensatz)','Verbinde die beiden Sätze mit dem Bindewort. Das Verb im Nebensatz steht am Ende.',()=>{const x=pk('sg4',SG4);
  return{q:'g'+x[3],wide:1,html:`<div class="ec2"><span class="dw">${x[0]} ${x[1]}</span><small class="oh">Verbinde mit: <b>${x[2]}</b></small><i class="ln" style="width:100%"></i></div>`,a:x[3]}}],
dbericht:['Berichte, Erzählungen und Meinungen','Schreibe einen Text.',()=>{const v=pick(vr('dbericht'));if(!v)return null;const n=D===0?9:D===1?12:15;
  if(v==='bericht'){const s=pk('be',BER);return{q:'b'+s,wide:1,html:box(s,`<small class="oh">Ein Bericht ist sachlich und steht in der Vergangenheit. Schreibe nur, was wirklich passiert ist.</small><span>Überschrift: ${BLW(260)}</span>${LN(n)}`),a:'individuell'}}
  if(v==='erzaehl'){const s=pk('er',ERZ);return{q:'e'+s,wide:1,html:box(`Schreibe eine spannende Geschichte: „${s}“`,`<small class="oh">Einleitung · Hauptteil mit Höhepunkt · Schluss. Verwende wörtliche Rede und treffende Verben.</small>${LN(n)}`),a:'individuell'}}
  const s=pk('me',MEI);return{q:'m'+s,wide:1,html:box(s,`<small class="oh">Schreibe deine Meinung und nenne zwei Gründe: „Ich finde, dass … Erstens … Zweitens … Deshalb …“</small>${LN(D===0?7:n-2)}`),a:'individuell'}}]
};
G4.dbericht[3]=1;
Object.assign(G,G4);
Object.assign(VAR,{dfall:'best:Fall bestimmen|frage:Fragewort finden',dbericht:'bericht:Bericht|erzaehl:Erzählung|meinung:Meinung begründen'});
Object.assign(COLS,{dfall:1,dadv:1,dass:2,dnomver:1,dstamm:2,dtextsorte:1,dsatzgef:1,dbericht:1});
Object.assign(ICON,{dfall:'🎯',dadv:'📍',dass:'❗',dnomver:'🔠',dstamm:'📜',dtextsorte:'📚',dsatzgef:'🧷',dbericht:'📰'});
const grp=(n,k)=>{const g=GR.find(x=>x[0]===n);if(g)g[1]+=' '+k};
grp('Rechtschreiben','dass');grp('Wortarten','dnomver dstamm');grp('Sätze','dfall dadv dsatzgef');grp('Lesen','dtextsorte');grp('Texte verfassen','dbericht');
Object.keys(G4).forEach(k=>K4.add(k));
return Object.keys(G4);
}
