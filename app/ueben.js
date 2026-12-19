/* Üben für die Mathe-Web-App von Vargvik.
   Aufgaben-Erzeugung übernommen aus der Mathetrainer Werkstatt (Stand 19.12.2026).
   Themen bisher: Brüche, Rechenregeln anwenden. Weitere folgen. */
(function(){
const zeichne=()=>"";
const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),eins=l=>l[r(0,l.length-1)];
const ggt=(a,b)=>b?ggt(b,a%b):a;
const kurz=(z,n)=>{const g=ggt(z,n);return [z/g,n/g];};
const bis=(a,z)=>Array.from({length:z-a+1},(_,i)=>a+i);
const q=(frage,richtig,falsch,warum,bild="")=>()=>({wahl:true,l:frage,r:richtig,frage,richtig,falsch,warum,bild});
const M=(s,satz,formel,ant,weg,tipp,x={})=>({mix:true,s,l:satz+formel,r:"",satz,formel,ant,weg,tipp,falle:{},bild:"",ein:"",...x});
const rund=x=>Math.round(x*1e6)/1e6,km=x=>String(rund(x)).replace(".",",").replace("-","−"),euro=c=>(c/100).toFixed(2).replace(".",",");
const zl=(w,x={})=>({art:"zahl",w:rund(w),...x}),kz=w=>zl(w,{komma:true}),bz=(z,n)=>{const [a,b]=kurz(z,n);return {art:"bruch",z:a,n:b,w:a/b};},gz=(g,z,n)=>{const [a,b]=kurz(z,n);return {art:"gem",g,z:a,n:b,w:g+a/b};};
const BZ=(z,n)=>`[${z}/${n}]`,kB=(z,n)=>{const [a,b]=kurz(z,n);return b===1?String(a):BZ(a,b);},kgv=(a,b)=>a*b/ggt(a,b);
const gek=(z,n)=>{const [a,b]=kurz(z,n);return b===n?BZ(z,n):`${BZ(z,n)} = ${kB(z,n)}`;};
const echt=(v,b)=>{let z,n;do{n=r(v,b);z=r(1,n-1);}while(ggt(z,n)>1);return [z,n];};
const misch2=l=>{l=[...l];for(let i=l.length-1;i>0;i--){const j=r(0,i);[l[i],l[j]]=[l[j],l[i]];}return l;};
const KU="Kürze, so weit es geht.",kleinster=k=>[2,3,5,7,11].find(p=>k%p===0)||k;
const strahl=(v,b,gross,klein,x,fmt)=>{const X=w=>14+212*(w-v)/(b-v);let o=`<path class="linie" d="M8 64H232"/>`;const N=Math.round((b-v)/klein);for(let i=0;i<=N;i++){const w=rund(v+i*klein),g=Math.abs(w/gross-Math.round(w/gross))<1e-6;o+=`<path class="hilf2" d="M${X(w).toFixed(1)} ${g?54:59}V${g?74:69}"/>`+(g?`<text class="kl2" x="${X(w).toFixed(1)}" y="92">${fmt(w)}</text>`:"");}
  const p=X(x).toFixed(1);return zeichne(100,o+`<path class="zeig" d="M${p} 46V33"/><path class="pf" d="M${p} 53l-5-9h10z"/><text class="fr" style="font-size:22px" x="${p}" y="27">?</text>`).replace("<svg","<svg class=\"breitbild\"");};
const FL={
"r-erweitern":n=>{const [z,m]=echt(3,n<3?9:15),k=r(2,n<3?6:9),f=n<2?r(0,1):r(0,3),weg=f<2?`${z} · ${k} = ${z*k} und ${m} · ${k} = ${m*k}`:`${z*k} : ${k} = ${z} und ${m*k} : ${k} = ${m}`,[F1_,w]=[[`${BZ(z,m)} = ${BZ("?",m*k)}`,z*k],[`${BZ(z,m)} = ${BZ(z*k,"?")}`,m*k],[`${BZ("?",m)} = ${BZ(z*k,m*k)}`,z],[`${BZ(z,"?")} = ${BZ(z*k,m*k)}`,m]][f];return M("r-erweitern","Welche Zahl fehlt?",F1_,zl(w),weg,`Schau, womit malgenommen oder geteilt wurde. Hier ist es die ${k}.`);},
"r-kuerzen":n=>{const [z,m]=echt(2,n<3?6:12),k=n<2?r(2,5):n<4?r(2,9):r(4,14);return M("r-kuerzen",KU,`${BZ(z*k,m*k)} =`,bz(z,m),`${z*k} : ${k} = ${z} und ${m*k} : ${k} = ${m}`,`Teile oben und unten durch die gleiche Zahl, zum Beispiel durch ${kleinster(k)}.`);},
"r-prozent":n=>{const f=n<2?0:r(0,2);if(f===0){const m=n<2?eins([100,100,10,2]):n<4?eins([4,5,10,20]):eins([20,25,50,4]),z=r(1,m-1),p=z*100/m;return M("r-prozent","Wie viel Prozent sind das?",`${BZ(z,m)} =`,zl(p),m===100?`${BZ(z,100)} = ${p} %`:`${BZ(z,m)} = ${BZ(p,100)} = ${p} %`,m===100?"Prozent heißt: von hundert.":`Mach unten 100 daraus: ${m} · ${100/m} = 100. Oben auch mal ${100/m}.`,{ein:"%"});}
  const p=r(2,98);return f===1?M("r-prozent","Wie viel Prozent sind das?",`${km(p/100)} =`,zl(p),`${km(p/100)} = ${BZ(p,100)} = ${p} %`,p%10?"Zwei Stellen nach dem Komma sind Hundertstel.":`${km(p/100)} ist das Gleiche wie ${km(p/100)}0. Das sind ${p} Hundertstel.`,{ein:"%"}):M("r-prozent","Schreibe als Kommazahl.",`${p} % =`,kz(p/100),`${p} % = ${BZ(p,100)} = ${km(p/100)}`,"Prozent heißt: geteilt durch 100.");},
"r-anteil":n=>{const e0=eins(["kg","€","m","km","g"]);if(n>3&&Math.random()<.4){const [p,m]=eins([[10,10],[20,5],[25,4],[50,2],[1,100]]),t=p===1?r(2,9):r(3,30);return M("r-anteil","Rechne aus.",`${p} % von ${m*t} ${e0} =`,zl(t),`${m*t} : ${m} = ${t}`,`${p} % sind ${BZ(1,m)}. Teile durch ${m}.`,{ein:e0});}
  const [z,m]=n<2?[1,r(2,8)]:echt(3,n<4?8:10),t=n<3?r(2,10):10*r(1,9),nl=m*t>=100;return M("r-anteil","Rechne aus.",`${BZ(z,m)} von ${m*t} ${e0} =`,zl(z*t),`${m*t} : ${m} = ${t}`+(z>1?`, dann ${t} · ${z} = ${z*t}`:""),nl?`Rechne ${m*t/10} : ${m} und häng die Null wieder an${z>1?`. Dann mal ${z}`:""}.`:`Erst durch ${m} teilen${z>1?`, dann mal ${z}`:""}.`,{ein:e0,falle:z>1?{[t]:`Das ist erst ${BZ(1,m)}. Jetzt noch mal ${z}.`}:{}});},
"r-bruchplus":n=>{let a,m,c,k,pl,z,N;do{pl=Math.random()<.5;if(n<3){m=k=r(4,12);a=r(1,m-1);c=r(1,m-1);}else if(n<4){m=r(2,8);k=m*r(2,4);a=r(1,m-1);c=r(1,k-1);if(Math.random()<.5)[a,m,c,k]=[c,k,a,m];}else if(n<5){[a,m]=echt(2,6);[c,k]=echt(2,6);}else{[a,m]=echt(2,7);[c,k]=echt(2,9);}N=kgv(m,k);z=a*N/m+(pl?1:-1)*c*N/k;}while(z<=0||z>=N||N>60||n>2&&(ggt(a,m)>1||ggt(c,k)>1)||n>3&&(m===k||m%k===0||k%m===0));
  const u=pl?"+":"−",A1=a*N/m,C1=c*N/k;return M("r-bruchplus",KU,`${BZ(a,m)} ${u} ${BZ(c,k)} =`,bz(z,N),(m===k?`${a} ${u} ${c} = ${z}, also `:`${BZ(A1,N)} ${u} ${BZ(C1,N)} = `)+gek(z,N),m===k?"Unten bleibt die Zahl gleich. Rechne nur oben.":`Mach zuerst beide Nenner gleich, zum Beispiel ${N}.`);},
"r-bruchmal":n=>{if(n<3){let z,m,k;do{[z,m]=echt(4,15);k=r(2,6);}while(z*k>=m);return M("r-bruchmal",KU,`${k} · ${BZ(z,m)} =`,bz(z*k,m),`${k} · ${z} = ${z*k}, also ${gek(z*k,m)}`,`Nimm nur oben mal: ${k} · ${z}. Unten bleibt ${m}.`);}
  if(n<5){const [a,m]=echt(2,9),[c,k]=echt(2,9);return M("r-bruchmal",KU,`${BZ(a,m)} · ${BZ(c,k)} =`,bz(a*c,m*k),`${a} · ${c} = ${a*c} und ${m} · ${k} = ${m*k}, also ${gek(a*c,m*k)}`,"Oben mal oben, unten mal unten.");}
  let z,m,k;do{[z,m]=echt(2,9);k=r(3,9);}while(z*k<m||z*k%m===0);const g=Math.floor(z*k/m);return M("r-bruchmal","Schreibe als gemischte Zahl und kürze.",`${k} · ${BZ(z,m)} =`,gz(g,z*k-g*m,m),`${BZ(z*k,m)} = ${g}${kB(z*k-g*m,m)}`,`Oben mal ${k}. Dann: Wie oft passt die ${m} ganz hinein?`);},
"r-bruchdurch":n=>{if(n<3&&Math.random()<.5){let t,k;do{t=r(1,5);k=r(2,5);}while(t*k>16);const m=eins([7,11,13,17,19].filter(p=>p>t*k));return M("r-bruchdurch",KU,`${BZ(t*k,m)} : ${k} =`,bz(t,m),`${t*k} : ${k} = ${t}, unten bleibt ${m}`,`Teile nur oben: ${t*k} : ${k}.`);}
  if(n<3){let z,m,k;do{[z,m]=echt(3,9);k=r(2,6);}while(z%k===0);return M("r-bruchdurch",KU,`${BZ(z,m)} : ${k} =`,bz(z,m*k),`${m} · ${k} = ${m*k}, also ${gek(z,m*k)}`,`Oben lässt es sich nicht teilen. Nimm unten mal ${k}.`);}
  if(n===5&&Math.random()<.4){let g,c,k;do{g=r(2,6);[c,k]=echt(2,7);}while(g*k>60||g*k%c===0);return M("r-bruchdurch",KU,`${g} : ${BZ(c,k)} =`,bz(g*k,c),`${g} · ${BZ(k,c)} = ${gek(g*k,c)}`,`Dreh den Bruch um und nimm mal: ${g} · ${BZ(k,c)}.`);}
  let a,m,c,k;do{[a,m]=echt(2,n<4?6:9);[c,k]=echt(2,n<4?6:9);}while(n<5&&a*k>=m*c||(a*k)%(m*c)===0||m*c>81);return M("r-bruchdurch",KU,`${BZ(a,m)} : ${BZ(c,k)} =`,bz(a*k,m*c),`${BZ(a,m)} · ${BZ(k,c)} = ${gek(a*k,m*c)}`,`Dreh den zweiten Bruch um (Kehrwert) und nimm mal: ${BZ(a,m)} · ${BZ(k,c)}.`);},
"r-gemischt":n=>{let g,h,a,m,c,k,pl,N,z,G;do{pl=n<3||Math.random()<.6;g=r(pl?1:4,pl?5:8);h=r(1,3);if(n<3){m=k=r(3,9);a=r(1,m-1);c=r(1,m-1);}else{[a,m]=echt(2,6);[c,k]=n<4?[r(1,m),m*2]:echt(2,6);}N=kgv(m,k);z=a*N/m+(pl?1:-1)*c*N/k;G=pl?g+h:g-h;if(n>4){if(z>N){z-=N;G++;}else if(z<0){z+=N;G--;}}}while(z<=0||z>=N||G<1||N>36||ggt(a,m)>1||ggt(c,k)>1);
  const u=pl?"+":"−";return M("r-gemischt",KU,`${g}${BZ(a,m)} ${u} ${h}${BZ(c,k)} =`,gz(G,z,N),(m===k?"":`${g}${BZ(a*N/m,N)} ${u} ${h}${BZ(c*N/k,N)} = `)+`${G}${BZ(z,N)}`+(kurz(z,N)[1]<N?` = ${G}${kB(z,N)}`:""),m===k?"Rechne Ganze und Brüche getrennt.":`Mach zuerst beide Nenner gleich: ${N}. Dann Ganze und Brüche getrennt.`);},
"r-kommabruch":n=>{if(Math.random()<.5){const w=eins([[50,25,75,10,30,70],[20,40,60,80,90],[15,35,45,5,55,85],[12.5,37.5,62.5,87.5],[12.5,37.5,62.5,87.5,24,36]][n-1]),N=w%1?1000:w%10?100:10,z=w*N/100;return M("r-kommabruch","Schreibe als Bruch und kürze.",`${km(w/100)} =`,bz(z,N),gek(z,N),`Schreib erst ${BZ(z,N)}. Dann kürzen.`);}
  const m=n<2?eins([10,100]):n<4?eins([2,4,5,10]):eins([4,5,8,20,25]);let z;do{z=r(1,m-1);}while(m<100&&ggt(z,m)>1);const g=n<2?0:r(1,5);return M("r-kommabruch","Schreibe als Kommazahl.",`${g||""}${BZ(z,m)} =`,kz(g+z/m),(10%m&&100%m?`${BZ(z*1000/m,1000)} = `:m===10||m===100?"":`${BZ(z*(10%m?100:10)/m,10%m?100:10)} = `)+km(z/m)+(g?`, mit den Ganzen ${km(g+z/m)}`:""),m===10||m===100?`Durch ${m}: Das Komma rückt ${m===10?"eine Stelle":"zwei Stellen"} nach links.`:"Mach unten 10, 100 oder 1000 daraus.");},
"r-kommamal":n=>{let a,d,b,e;do{[a,d,b,e]=n<2?[r(2,9),10,r(2,9),1]:n<3?[r(11,39),eins([10,100]),r(3,9),1]:n<4?[r(2,9),10,eins([10,20,50,100,200,400,800]),1]:n<5?[r(11,25),10,r(2,9),10]:[r(2,12),100,r(2,9),10];}while(a%10===0);const x=a*b/(d*e);return M("r-kommamal","Rechne aus.",`${km(a/d)} · ${km(b/e)} =`,kz(x),`${a} · ${b} = ${a*b}, mit Komma ${km(x)}`,`Rechne erst ohne Komma: ${a} · ${b}. Dann zähle die Stellen nach dem Komma: ${Math.log10(d*e)}.`);},
"r-kommadurch":n=>{const q0=r(2,9),d=r(2,9);if(n<3){const e=n<2?10:100,k=n<2?1:eins([1,10]);return M("r-kommadurch","Rechne aus.",`${km(q0*d*k/ e)} : ${d*k} =`,kz(q0/e),`${q0*d} : ${d} = ${q0}, mit Komma ${km(q0/e)}`,k>1?`Teile erst durch 10, dann durch ${d}.`:`Rechne erst ohne Komma: ${q0*d} : ${d}.`);}
  const e=n<4?10:eins([10,100]),q1=n<5?q0:10*q0;return M("r-kommadurch","Rechne aus.",`${km(q1*d/e)} : ${km(d/e)} =`,zl(q1,{komma:true}),`Beide mal ${e}: ${q1*d} : ${d} = ${q1}`,`Nimm beide Zahlen mal ${e}. Dann sind die Kommas weg.`);},
"r-geld":n=>{if(n<3){const c=n<2?eins([50,150,250,120,199,350]):eins([599,799,1250,225,1399,499]),k=n<2?r(2,5):eins([3,4,5,10]);return M("r-geld","Rechne aus.",`${euro(c)} € · ${k} =`,kz(c*k/100),c%100===99?`${km((c+1)/100)} · ${k} = ${km((c+1)*k/100)}, minus ${k} Cent: ${euro(c*k)} €`:`${euro(c*k)} €`,c%100===99?`Rechne mit ${km((c+1)/100)} € und zieh dann ${k} Cent ab.`:"Rechne Euro und Cent getrennt.",{ein:"€"});}
  const l=Array.from({length:n-1},()=>r(n<4?120:350,n<5?9999:60000)),s=l.reduce((a,b)=>a+b);return M("r-geld","Rechne schriftlich.",l.map(c=>euro(c)+" €").join(" + ")+" =",kz(s/100),`${euro(s)} €`,"Schreib die Zahlen untereinander, Komma unter Komma. Der Schmierzettel hilft.",{ein:"€"});},
"r-mal":n=>{const a=n<2?r(12,49):n<3?r(102,320):n<4?eins([11,19,21,29]):r(13,49),b=n<3?r(3,9):n<4?r(12,39):r(12,39),z0=Math.floor(b/10)*10;return M("r-mal","Rechne aus.",`${a} · ${b} =`,zl(a*b),b>9?`${a} · ${z0} = ${a*z0}`+(b>z0?` und ${a} · ${b-z0} = ${a*(b-z0)}, zusammen ${a*b}`:""):`${a-a%10} · ${b} = ${(a-a%10)*b}`+(a%10?` und ${a%10} · ${b} = ${a%10*b}, zusammen ${a*b}`:""),b>9&&b>z0?`Zerlege: ${a} · ${z0} und ${a} · ${b-z0}.`:b>9?`Rechne ${a} · ${b/10}, dann mal 10.`:a%10?`Zerlege: ${a-a%10} · ${b} und ${a%10} · ${b}.`:`Rechne ${a/10} · ${b}, dann mal 10.`);},
"r-durch":n=>{if(n>1&&Math.random()<.5){const d=r(3,9),a=r(11,n<4?30:70),c=r(2,12);return M("r-durch","Rechne aus.",`${a*d} : ${d} + ${c*d} : ${d} =`,zl(a+c),`${a} + ${c} = ${a+c}`,`Punkt vor Strich. Oder schneller: ${a*d+c*d} : ${d}.`);}
  const d=n<3?r(3,9):eins([11,12,15,20,22,25,30]),x=n<2?r(11,30):n<4?r(12,60):r(12,40);return M("r-durch","Rechne aus.",`${d*x} : ${d} =`,zl(x),`${x} · ${d} = ${d*x}`,`Wie oft passt die ${d} hinein? Probiere mit 10 · ${d} = ${10*d}.`);},
"r-plusminus":n=>{const m=n<2?200:n<4?900:5000,a=r(m/5,m),b=r(Math.round(m/9),a-2);return Math.random()<.5?M("r-plusminus","Rechne aus.",`${a} + ${b} =`,zl(a+b),(R1=>b-R1&&R1?`${a} + ${b-R1} = ${a+b-R1}, dann ${a+b-R1} + ${R1} = ${a+b}`:`${a} + ${b} = ${a+b}`)(b%(b>99?100:10)),`Erst die ${b>99?"Hunderter":"Zehner"}, dann der Rest.`):M("r-plusminus","Rechne aus.",`${a} − ${b} =`,zl(a-b),`${a-b} + ${b} = ${a}`,`Wie viel fehlt von ${b} bis ${a}?`);},
"r-potenz":n=>{const p=(a,k)=>Array(k).fill(a).join(" · ");if(n>2&&Math.random()<.5){const a=r(2,n<5?6:12),s=a*a;if(Math.random()<.5){const c=r(2,9);return M("r-potenz","Rechne aus.",`${c} · ${a}^2 =`,zl(c*s),`${a}^2 = ${s}, dann ${c} · ${s} = ${c*s}`,"Zuerst die Hochzahl.",{falle:{[(c*a)**2]:`Nur die ${a} wird hoch 2 genommen.`}});}const c=r(20,400);return M("r-potenz","Rechne aus.",`${c} + ${a}^2 =`,zl(c+s),`${a}^2 = ${s}, dann ${c} + ${s} = ${c+s}`,"Zuerst die Hochzahl.");}
  const [a,k]=n<2?[r(2,10),2]:n<3?eins([[11,2],[12,2],[2,3],[2,4],[3,3],[15,2]]):n<4?eins([[2,5],[4,3],[5,3],[3,4],[13,2],[20,2]]):eins([[2,6],[2,7],[25,2],[6,3],[5,4],[8,3],[2,9]]);return M("r-potenz","Rechne aus.",`${a}^${k} =`,zl(a**k),`${p(a,k)} = ${a**k}`,`${a}^${k} heißt ${p(a,k)}.`,{falle:{[a*k]:`Nicht ${a} · ${k}, sondern ${p(a,k)}.`}});},
"r-klammer":n=>{const a=r(2,9),b=r(2,9),c=r(2,9),d=r(2,12);const L=[()=>[`${a} · (${b} + ${c})`,a*(b+c),`${b} + ${c} = ${b+c}, dann ${a} · ${b+c} = ${a*(b+c)}`],()=>[`${d} + ${a} · ${b}`,d+a*b,`${a} · ${b} = ${a*b}, dann ${d} + ${a*b} = ${d+a*b}`],()=>[`${d} + ${a} · (${b} + ${c})`,d+a*(b+c),`${b+c} in der Klammer, ${a} · ${b+c} = ${a*(b+c)}, dann ${a*(b+c)} + ${d} = ${d+a*(b+c)}`],()=>{const x=a*b+r(2,9);return [`(${x} − ${a} · ${b}) · ${c}`,(x-a*b)*c,`${a} · ${b} = ${a*b}, ${x} − ${a*b} = ${x-a*b}, dann ${x-a*b} · ${c} = ${(x-a*b)*c}`];},()=>{const q1=r(2,8);return [`${q1*a} : (${a+b} − ${b}) + ${d}`,q1+d,`${a+b} − ${b} = ${a}, ${q1*a} : ${a} = ${q1}, dann ${q1} + ${d} = ${q1+d}`];}];
  const [f,x,w]=eins(n<2?L.slice(0,2):n<4?L.slice(0,3):L.slice(2))();return M("r-klammer","Klammer zuerst, dann Punkt vor Strich.",f+" =",zl(x),w,/\(/.test(f)?"Fang in der Klammer an.":"Zuerst mal, dann plus.");},
"r-einsetzen":n=>{const x=n<3?r(2,9):8,a=r(2,9),b=r(2,9),q1=x*x,c=a*x+r(1,50),d=x*r(2,9);const [f,w,g]=eins([()=>[`${c} + ${a} · x`,c+a*x,`${c} + ${a*x} = ${c+a*x}`],()=>[`${c} − ${a} · x`,c-a*x,`${c} − ${a*x} = ${c-a*x}`],()=>[`${a+9} · x + ${b} · x`,(a+9+b)*x,`${(a+9)*x} + ${b*x} = ${(a+9+b)*x}`],()=>[`${q1+c} − x^2`,c,`${q1+c} − ${q1} = ${c}`],()=>[`${d} : x + ${c}`,d/x+c,`${d/x} + ${c} = ${d/x+c}`]].slice(0,n<2?2:n<4?4:5))();return M("r-einsetzen",`Setze für x die Zahl ${x} ein.`,f+" =",zl(w),g,`Schreib überall ${x} statt x. Dann Punkt vor Strich.`);},
"r-strahl":n=>{if(n<2){const x=5*r(1,19);return M("r-strahl","Welche Zahl ist markiert?","",zl(x),`Ein kleiner Schritt ist 5. Die Zahl ist ${x}.`,"Ein kleiner Schritt ist 5.",{l:"s"+x,bild:strahl(0,100,20,5,x,km)});}
  if(n<4){const [v,b]=n<3?[-100,100]:eins([[-50,50],[-100,0]]),st=n<3?10:5;let x;do{x=v+st*r(1,(b-v)/st-1);}while(x%50===0);return M("r-strahl","Welche Zahl ist markiert?","",zl(x,{minus:true}),`Ein kleiner Schritt ist ${n<3?10:5}. Die Zahl ist ${km(x)}.`,`Ein kleiner Schritt ist ${n<3?10:5}. Links von der Null ist Minus.`,{l:"s"+x,bild:strahl(v,b,50,st,x,km),falle:{[-x]:"Schau, auf welcher Seite der Null sie steht."}});}
  const [v,b]=eins([[-1,1],[-2,0],[0,2]]);let x;do{x=rund(v+r(1,19)/10);}while(x%1===0);return M("r-strahl","Welche Zahl ist markiert?","",zl(x,{minus:true,komma:true}),`Ein kleiner Schritt ist 0,1. Die Zahl ist ${km(x)}.`,"Ein kleiner Schritt ist 0,1. Links von der Null ist Minus.",{l:"s"+x,bild:strahl(v,b,1,.1,x,km),falle:{[-x]:"Schau, auf welcher Seite der Null sie steht."}});},
"r-kreis":n=>{const m=n<2?eins([2,4]):n<4?eins([4,5,10]):eins([5,8,10,20]),z=m===8?2*r(1,3):r(1,m-(n<3?1:0));return M("r-kreis","Wie viel Prozent des Kreises sind gefärbt?","",zl(100*z/m),`${BZ(z,m)} = ${BZ(100*z/m,100)} = ${100*z/m} %`,`Der ganze Kreis ist 100 %. Ein Stück ist ${km(100/m)} %.`,{ein:"%",l:`k${z}/${m}`,bild:torte(z,m),falle:{[100-100*z/m]:"Das ist der weiße Teil."}});},
"r-tabelle":n=>{const [d,D,v,V,e0]=eins([["Kiste","Kisten","wiegt","wiegen","kg"],["Karte","Karten","kostet","kosten","€"]]),p=n<3?r(3,12):n<4?r(6,25):r(12,45),a=n<2?1:r(2,n<4?4:6);let b;do{b=n<3?a*r(2,5):r(2,10);}while(b===a);return M("r-tabelle",`${a} ${a===1?d:D} ${a===1?v:V} ${a*p} ${e0}. Wie viel ${V} ${b} ${b===1?d:D}?`,"",zl(b*p),a===1?`${p} · ${b} = ${b*p}`:`${a*p} : ${a} = ${p}, dann ${p} · ${b} = ${b*p}`,a===1?`Nimm mal ${b}.`:"Rechne zuerst aus, wie viel es bei einer ist.",{ein:e0});}
};
const FLN={"r-erweitern":"Brüche erweitern, Zahl fehlt","r-kuerzen":"Brüche kürzen","r-prozent":"Bruch, Komma, Prozent","r-anteil":"Bruchteil von etwas","r-bruchplus":"Brüche plus und minus","r-bruchmal":"Brüche mal","r-bruchdurch":"Brüche geteilt","r-gemischt":"Gemischte Zahlen","r-kommabruch":"Kommazahl und Bruch","r-kommamal":"Kommazahlen mal","r-kommadurch":"Kommazahlen geteilt","r-geld":"Geld rechnen","r-mal":"Mal mit großen Zahlen","r-durch":"Geteilt mit großen Zahlen","r-plusminus":"Plus und Minus bis 5000","r-potenz":"Hochzahlen ausrechnen","r-klammer":"Klammern, Punkt vor Strich","r-einsetzen":"Für x einsetzen","r-strahl":"Zahlenstrahl","r-kreis":"Prozent im Kreis","r-tabelle":"Von einem auf viele"};
const FLS=k=>bis(1,5).map(n=>()=>FL[k](n)),ohneProzent=n=>{let a;do{a=FL["r-anteil"](n);}while(/%/.test(a.l));return a;};
const bVergleich=n=>{let a,m,c,k,gleich=n>2&&Math.random()<.2;do{if(n===1){m=k=r(3,12);a=r(1,m-1);c=r(1,m-1);}else if(n===2){a=c=r(1,4);m=r(a+1,10);k=r(a+1,10);}else{[a,m]=echt(2,n<5?8:12);[c,k]=echt(2,n<5?8:12);}if(gleich){const f=r(2,4);c=a*f;k=m*f;}}while(!gleich&&(a*k===c*m||m===k&&n>1)||c>=k||kgv(m,k)>100);
  const A=BZ(a,m),C=BZ(c,k),gl=a*k===c*m,R0=gl?"Beide gleich groß":a*k>c*m?A:C,N=kgv(m,k),w=gl?`${A} lässt sich zu ${C} erweitern.`:m===k?"Gleicher Nenner: Der größere Zähler gewinnt.":a===c?"Gleicher Zähler: Je kleiner die Teile, desto weniger. Der kleinere Nenner gewinnt.":`Mach die Nenner gleich: ${BZ(a*N/m,N)} und ${BZ(c*N/k,N)}.`;
  return {...q("Welcher Bruch ist größer?",R0,[gl?A:a*k>c*m?C:A,gl?C:"Beide gleich groß"],w)(),s:"b-vergleich"};};
const zahlen=t=>(String(t).replace(/<[^>]*>/g," ").match(/\d+/g)||[]).map(Number),hoechst=t=>Math.max(0,...zahlen(t));
const bis100=(g,txt)=>(...a)=>{let x,i=0;do{x=g(...a)}while(++i<300&&hoechst(txt(x))>100);return x};
const mixTxt=a=>[a.formel,a.weg,a.ant&&a.ant.z,a.ant&&a.ant.n,a.ant&&Number.isInteger(a.ant.w)?a.ant.w:0].join(" ");
for(const k of ["r-klammer","r-erweitern","r-kuerzen"])FL[k]=bis100(FL[k],mixTxt);
const app=document.getElementById("app");
/* Bruch-Darstellung: [z/n] untereinander, ? als Kästchen */
const bruchHTML=s=>String(s).replace(/\[([^\/\]]+)\/([^\]]+)\]/g,(_,z,n)=>`<span class="br"><span>${z==="?"?"□":z}</span><span>${n==="?"?"□":n}</span></span>`).replace(/ ([+−·:=]) /g," $1&nbsp;");
/* Brüche mit großen Zahlen (Eila, 19.12.2026): querbeet Kürzen, Plus/Minus, Mal, Geteilt. Größte Zahl je Stufe: 30, 48, 72, 100, 144. */
const GL=[30,48,72,100,144],GD=[12,15,18,24,30];
const gross=n=>{const L=GL[n-1],art=r(0,3);
 if(art===0){let z,m,k;do{[z,m]=echt(2,12);k=r(3,24);}while(m*k>L||m*k<L/2);return M("r-gross",KU,`${BZ(z*k,m*k)} =`,bz(z,m),`${z*k} : ${k} = ${z} und ${m*k} : ${k} = ${m}`,`Teile oben und unten durch die gleiche Zahl. Fang zum Beispiel mit ${kleinster(k)} an.`);}
 if(art===1){let a,m,c,k,N,z,pl;do{pl=Math.random()<.5;m=r(4,GD[n-1]);k=r(4,GD[n-1]);a=r(1,m-1);c=r(1,k-1);N=kgv(m,k);z=a*N/m+(pl?1:-1)*c*N/k;}while(m===k||m%k===0||k%m===0||ggt(m,k)<2||N>L||N<L/3||z<=0||z>=N||ggt(a,m)>1||ggt(c,k)>1||kurz(z,N)[1]===1);
  const u=pl?"+":"−";return M("r-gross",KU,`${BZ(a,m)} ${u} ${BZ(c,k)} =`,bz(z,N),`${BZ(a*N/m,N)} ${u} ${BZ(c*N/k,N)} = ${gek(z,N)}`,`Such den kleinsten gemeinsamen Nenner. Hier ist es ${N}, nicht ${m*k}.`);}
 const geteilt=art===3;let a,m,c,k,b1,b2;do{[a,m]=[r(2,L),r(3,L)];[c,k]=[r(2,L),r(3,L)];b1=geteilt?c:k;b2=geteilt?k:c;}while(a>=m||c>=k||ggt(a,m)>1||ggt(c,k)>1||ggt(a,b1)<2||ggt(b2,m)<2||Math.max(m,k)<L/3||kurz(a*b2,m*b1)[1]===1||n<5&&a*b2>=m*b1||kurz(a*b2,m*b1)[1]>GD[n-1]||kurz(a*b2,m*b1)[0]>40);
 const g1=ggt(a,b1),g2=ggt(b2,m),zz=a*b2/(g1*g2),nn=m*b1/(g1*g2),mal=`${BZ(a,m)} · ${BZ(b2,b1)}`,kurzW=`Über Kreuz kürzen: ${a} und ${b1} durch ${g1}, ${b2} und ${m} durch ${g2}. ${BZ(a/g1,m/g2)} · ${BZ(b2/g2,b1/g1)} = ${kB(zz,nn)}`;
 return M("r-gross",KU,`${BZ(a,m)} ${geteilt?":":"·"} ${BZ(c,k)} =`,bz(a*b2,m*b1),(geteilt?`${mal}. `:"")+kurzW,(geteilt?"Erst Kehrwert vom zweiten Bruch, dann mal. ":"")+"Kürze vor dem Malnehmen über Kreuz, dann bleiben die Zahlen klein.");};
const UTHEMEN={
 brueche:{name:"Brüche",teile:[
  ["b-erweitern","Erweitern",FLS("r-erweitern")],["b-kuerzen","Kürzen",FLS("r-kuerzen")],["b-vergleichen","Vergleichen",bis(1,5).map(n=>()=>bVergleich(n))],
  ["b-bruchteil","Bruchteil von etwas",bis(1,5).map(n=>()=>ohneProzent(n))],["b-plusminus","Plus und Minus",FLS("r-bruchplus")],["b-mal","Mal",FLS("r-bruchmal")],
  ["b-geteilt","Geteilt",FLS("r-bruchdurch")],["b-gemischt","Gemischte Zahlen",FLS("r-gemischt")],
  ["b-alles","Alles gemischt",bis(1,5).map(n=>()=>eins([FL["r-erweitern"],FL["r-kuerzen"],bVergleich,ohneProzent,FL["r-bruchplus"],FL["r-bruchmal"],FL["r-bruchdurch"],FL["r-gemischt"]])(n))],
  ["b-gross","Brüche mit großen Zahlen",bis(1,5).map(n=>()=>gross(n))]]},
 rechenregeln:{name:"Rechenregeln anwenden",teile:[["punkt-vor-strich","Punkt vor Strich und Klammern",FLS("r-klammer")]]}
};
const TEIL={};for(const [tid,t] of Object.entries(UTHEMEN))for(const [id,name,stufen] of t.teile)TEIL[id]={id,name,stufen,thema:tid};
const st=(p,id)=>{const u=p.stand.ueben||(p.stand.ueben={});return u[id]||(u[id]={stufe:1,runden:0,geloest:0});};
const sterne=n=>`<span class="voll">${"★".repeat(n)}</span><span class="leer">${"★".repeat(5-n)}</span>`;
let U=null;

window.uebenSeite=function(){const p=ich();
 const gew=p.themen.map(t=>[t,UTHEMEN[t]]);
 app.innerHTML=`<button class="still zurueck" data-a="menue">‹ Menü</button><h1>Üben</h1><p class="leise">Deine Themen. Die Sterne zeigen deine Stufe, sie wächst mit.</p>
 ${gew.map(([tid,t])=>t?`<h2>${t.name}</h2>${t.teile.map(([id,n])=>{const s=st(p,id);return `<button class="karte teil" data-teil="${id}"><b>${n}${id==="b-gross"?`<small class="leise" style="display:block;font-weight:400;font-size:.85rem">Erst, wenn „Alles gemischt“ sitzt.</small>`:""}</b><span class="stufe" aria-label="Stufe ${s.stufe} von 5">${sterne(s.stufe)}</span></button>`;}).join("")}`:`<h2>${(THEMEN.find(x=>x[0]===tid)||[,tid])[1]}</h2><div class="meldung">Kommt bald.</div>`).join("")}
 <p class="leise" style="margin-top:18px">Andere Themen wählst du in den Einstellungen.</p>`;scrollTo(0,0);};

/* Tagesaufgabe (Eila, 19.12.2026): eine Aufgabe pro Tag aus den eigenen Themen, eine Stufe über der eigenen. Gleiche Aufgabe den ganzen Tag. Unten schaut eine Figur über die Kante (Platzhalter Zack, später der Otter). */
const heute=()=>{const d=new Date();return `${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`;};
function tagesaufgabe(p){const t=p.stand.tag;if(t&&t.datum===heute())return t;
 const teile=p.themen.flatMap(x=>UTHEMEN[x]?UTHEMEN[x].teile.map(y=>y[0]):[]).filter(id=>id!=="b-gross");if(!teile.length)return null;
 const id=eins(teile),stufe=Math.min(5,st(p,id).stufe+1);let a,i=0;do{a=TEIL[id].stufen[stufe-1]();}while(++i<30&&a.bild);
 p.stand.tag={datum:heute(),teil:id,stufe,a,erledigt:false,ersterVersuch:false,tage:(t&&t.tage)||0};sichere();return p.stand.tag;}
window.mixSeite=function(){const p=ich(),t=tagesaufgabe(p);
 app.innerHTML=`<button class="still zurueck" data-a="menue">‹ Menü</button><h1>Mathe-Mix</h1><p class="leise">Gemischt aus dem, was du schon gelernt hast.</p>
 ${t?`<button class="karte" data-a="tagStart"><b>Tagesaufgabe${t.erledigt?" ✓":""}</b><span>${t.erledigt?"Für heute geschafft. Morgen gibt es eine neue.":"Eine Aufgabe, etwas kniffliger. Jeden Tag eine neue."}</span></button>`:`<div class="meldung">Wähle in den Einstellungen ein Thema, dann gibt es hier jeden Tag eine Aufgabe.</div>`}`;scrollTo(0,0);};
function neueAufgabe(){if(U.tag)return U.tag.a;const T=TEIL[U.teil],s=U.stufe;let a,i=0;do{a=T.stufen[s-1]();}while(++i<40&&U.war.has(a.l));U.war.add(a.l);return a;}
function zeige(){const a=U.a=neueAufgabe();U.versuch=0;U.fertig=false;U.aktiv=0;U.zw=["","","",""];U.aktivZw=null;
 const mitZw=(U.stufe>=3||U.teil==="b-gross")&&a.mix&&/\[/.test(a.formel)&&(a.ant.art==="bruch"||a.ant.art==="gem");
 const zop=/ : | · /.test(a.formel)?"·":/ − /.test(a.formel)?"−":"+";
 const zf=i=>`<button class="feld" data-zw="${i}"></button>`;
 const art=a.wahl?"wahl":a.ant.art;U.f=art==="wahl"?[]:Array({zahl:1,bruch:2,gem:3}[art]).fill("");
 const feld=i=>`<button class="feld" data-feld="${i}"></button>`;
 const eingabe=art==="zahl"?feld(0):art==="bruch"?`<span class="brIn">${feld(0)}<i></i>${feld(1)}</span>`:art==="gem"?`<span class="gemIn">${feld(0)}<span class="brIn">${feld(1)}<i></i>${feld(2)}</span></span>`:"";
 app.innerHTML=`<div class="rkopf"><button class="still zurueck" data-a="${U.tag?"tagZurueck":"uAbbruch"}">‹ ${U.tag?"Zurück":"Beenden"}</button><span>${U.tag?"Tagesaufgabe":`${U.i+1} von ${U.n}`}</span></div>
 <div class="balken"><i style="width:${U.tag?0:100*U.i/U.n}%"></i></div>
 <div class="aufgabe"><div class="satz">${bruchHTML(a.wahl?a.frage:a.satz)}</div>${a.wahl?"":`<div class="formel">${bruchHTML(a.formel)}</div>${mitZw?`<div class="zwisch" id="zwisch" hidden><span class="brIn">${zf(0)}<i></i>${zf(1)}</span><b>${zop}</b><span class="brIn">${zf(2)}<i></i>${zf(3)}</span><b>=</b></div>`:""}<div class="eingabe">${eingabe}${a.ein?`<span class="einheit">${a.ein}</span>`:""}</div>`}<div id="rueck" class="rueck"></div></div>
 ${a.wahl?`<div class="optionen" id="tasten">${misch2([a.richtig,...a.falsch]).map(o=>`<button data-opt="${encodeURIComponent(o)}">${bruchHTML(o)}</button>`).join("")}</div><div class="unten"><button class="still" data-a="uTipp" disabled>Tipp</button><button class="still" data-a="uZettel">Schmierzettel</button></div>`:
 `<div class="tasten" id="tasten">${[1,2,3,4,5,6,7,8,9].map(z=>`<button data-uz="${z}">${z}</button>`).join("")}<button data-uz="weg" aria-label="Löschen">⌫</button><button data-uz="0">0</button><button data-uz="ok" class="ok" id="okTaste" aria-label="Prüfen">✓</button></div>
 <div class="unten${mitZw?" drei":""}"><button class="still" data-a="uTipp">Tipp</button>${mitZw?`<button class="still" data-a="uZw">Zwischen&shy;schritte</button>`:""}<button class="still" data-a="uZettel">Schmierzettel</button></div>`}
 <div id="zettel" hidden><canvas id="blatt"></canvas><button class="still" data-a="uLeeren">Zettel leeren</button></div>${U.tag?kanteHTML():""}`;
 felder();window.zettelAn&&zettelAn();}
function felder(){document.querySelectorAll("[data-feld]").forEach((b,i)=>{b.textContent=U.f[i]||"";b.classList.toggle("akt",U.aktivZw===null&&i===U.aktiv&&!U.fertig);});document.querySelectorAll("[data-zw]").forEach((b,i)=>{b.textContent=U.zw[i]||"";b.classList.toggle("akt",U.aktivZw===i&&!U.fertig);});}
function fertig(){U.fertig=true;felder();const t=document.getElementById("tasten");t.classList.add("fertig");
 const o=document.getElementById("okTaste");if(o){o.textContent="Weiter";o.dataset.uz="";o.dataset.a="uWeiter";}
 else{const u=document.querySelector(".unten");u.innerHTML=`<button class="knopf" data-a="uWeiter" style="grid-column:1/3;margin:0">Weiter</button>`;}}
function richtig(){const rb=document.getElementById("rueck");if(U.versuch===0)U.richtig++;U.loes++;rb.innerHTML=`<b class="gutText">Richtig!</b> <span class="leise">${bruchHTML(U.a.weg||U.a.warum||"")}</span>`;fertig();}
function falsch(hinweis){const rb=document.getElementById("rueck");U.versuch++;const a=U.a;
 if(U.versuch===1){rb.innerHTML=`<b class="fastText">Fast!</b> ${bruchHTML(hinweis||a.tipp||a.warum||"Schau noch mal genau hin.")}`;U.f=U.f.map(()=>"");U.aktiv=0;felder();return;}
 const loes=a.wahl?a.richtig:a.ant.art==="zahl"?String(a.ant.w):a.ant.art==="bruch"?`[${a.ant.z}/${a.ant.n}]`:`${a.ant.g}[${a.ant.z}/${a.ant.n}]`;
 if(!a.wahl){U.f=a.ant.art==="zahl"?[String(a.ant.w)]:a.ant.art==="bruch"?[String(a.ant.z),String(a.ant.n)]:[String(a.ant.g),String(a.ant.z),String(a.ant.n)];}
 rb.innerHTML=`<b>Es ist ${bruchHTML(loes)}.</b> <span class="leise">${bruchHTML(a.weg||a.warum||"")}</span>`;fertig();}
function pruefen(){const a=U.a,A=a.ant,f=U.f.map(Number);
 if(U.f.some(x=>x===""))return;
 if(A.art==="zahl"){if(f[0]===A.w)return richtig();return falsch(a.falle&&a.falle[f[0]]);}
 const [z,n,g]=A.art==="bruch"?[f[0],f[1],0]:[f[1],f[2],f[0]];
 if(n===0)return falsch("Unten darf keine 0 stehen.");
 const wert=g+z/n;
 if(A.art==="bruch"&&z===A.z&&n===A.n||A.art==="gem"&&g===A.g&&z===A.z&&n===A.n)return richtig();
 if(Math.abs(wert-A.w)<1e-9){document.getElementById("rueck").innerHTML=`<b class="fastText">Stimmt, aber da geht noch was.</b> Kürze, so weit es geht.`;return;}
 return falsch();}
function tagEnde(){const p=ich(),t=p.stand.tag;if(!t.erledigt){t.erledigt=true;t.ersterVersuch=U.richtig>0;t.tage=(t.tage||0)+1;sichere();}
 const f=FIGUREN.find(x=>x.id===eins(p.figuren));
 app.innerHTML=`${f&&f.bild?`<img class="figurEnde" src="${f.bild}" alt="${f.name}">`:""}<h1 style="text-align:center">Tagesaufgabe geschafft!</h1>
 <p style="text-align:center">${U.richtig?"Beim ersten Versuch richtig.":"Jetzt weißt du, wie es geht."}</p><p class="leise" style="text-align:center">Morgen gibt es eine neue.</p>
 <button class="knopf" data-a="menue">Zum Menü</button>`;U={nur:true};scrollTo(0,0);}
function ende(){if(U.tag)return tagEnde();const p=ich(),s=st(p,U.teil);s.runden++;s.geloest+=U.loes;let msg="";
 if(U.richtig>=8&&s.stufe<5){s.stufe++;msg=`Du steigst auf Stufe ${s.stufe}!`;}else if(U.richtig<=3&&s.stufe>1){s.stufe--;msg=`Wir gehen eine Stufe zurück, auf Stufe ${s.stufe}. So wird es wieder leichter.`;}
 sichere();const f=FIGUREN.find(x=>x.id===eins(p.figuren));const name=TEIL[U.teil].name;
 app.innerHTML=`${f&&f.bild?`<img class="figurEnde" src="${f.bild}" alt="${f.name}">`:""}<h1 style="text-align:center">Runde geschafft!</h1>
 <p style="text-align:center"><b>${U.richtig} von ${U.n}</b> beim ersten Versuch richtig.</p>${msg?`<p style="text-align:center">${msg}</p>`:""}
 <p class="leise" style="text-align:center">${name} · ${sterne(s.stufe)}</p>
 <button class="knopf" data-a="uNochmal">Noch eine Runde</button><button class="still" data-a="uListe">Anderes Thema</button><button class="still" data-a="menue">Zum Menü</button>`;
 const t=U.teil;U={teil:t,nur:true};scrollTo(0,0);}
function start(teil){const s=st(ich(),teil);U={teil,stufe:s.stufe,i:0,n:10,richtig:0,loes:0,war:new Set()};zeige();}

app.addEventListener("click",e=>{const b=e.target.closest("button");if(!b||b.disabled)return;const d=b.dataset;if(!ich())return;
 if(d.teil)return start(d.teil);
 if(d.a==="uNochmal"&&U)return start(U.teil);
 if(d.a==="tagStart"){const t=tagesaufgabe(ich());U={teil:t.teil,stufe:t.stufe,i:0,n:1,richtig:0,loes:0,war:new Set(),tag:t};return zeige();}
 if(d.a==="tagZurueck"){U=null;return mixSeite();}
 if(d.a==="uListe")return uebenSeite();
 if(d.a==="uAbbruch"){if(U&&U.i>0&&!confirm("Runde beenden? Diese Runde wird nicht gezählt."))return;U=null;return uebenSeite();}
 if(!U||U.nur)return;
 if(d.feld!==undefined&&!U.fertig){U.aktiv=+d.feld;U.aktivZw=null;return felder();}
 if(d.zw!==undefined&&!U.fertig){U.aktivZw=+d.zw;return felder();}
 if(d.a==="uZw"){const z=document.getElementById("zwisch");z.hidden=!z.hidden;document.querySelector(".aufgabe").classList.toggle("mitZw",!z.hidden);if(!z.hidden){U.aktivZw=0;}else U.aktivZw=null;felder();return;}
 if(d.uz){if(U.fertig)return;if(d.uz==="ok"&&U.aktivZw!==null){const l=U.zw.findIndex((x,i)=>x===""&&i>U.aktivZw);if(l>=0){U.aktivZw=l;return felder();}U.aktivZw=null;const leer0=U.f.findIndex(x=>x==="");U.aktiv=leer0>=0?leer0:0;return felder();}
   if(d.uz==="ok"){const leer=U.f.findIndex(x=>x==="");if(leer>=0&&U.f[U.aktiv]!==""){U.aktiv=leer;return felder();}return pruefen();}
   const L=U.aktivZw!==null?U.zw:U.f,ix=U.aktivZw!==null?U.aktivZw:U.aktiv;
   if(d.uz==="weg")L[ix]=L[ix].slice(0,-1);else if(L[ix].length<5)L[ix]=(L[ix]==="0"?"":L[ix])+d.uz;return felder();}
 if(d.opt!==undefined){if(U.fertig)return;const o=decodeURIComponent(d.opt);if(o===U.a.richtig){b.classList.add("gutOpt");return richtig();}b.disabled=true;b.classList.add("falschOpt");return falsch(U.versuch===0?U.a.warum:null);}
 if(d.a==="uWeiter"){U.i++;return U.i<U.n?zeige():ende();}
 if(d.a==="uTipp"){if(U.fertig)return;document.getElementById("rueck").innerHTML=`<b>Tipp:</b> ${bruchHTML(U.a.tipp||U.a.warum||"")}`;return;}
 if(d.a==="uZettel"){const z=document.getElementById("zettel");z.hidden=!z.hidden;if(!z.hidden)document.getElementById("blatt")._groesse();return;}
 if(d.a==="uLeeren"){document.getElementById("blatt")._groesse();return;}
});
document.addEventListener("keydown",e=>{if(!U||U.nur||!document.getElementById("tasten"))return;
 if(U.fertig){if(e.key==="Enter"){U.i++;U.i<U.n?zeige():ende();}return;}
 if(U.a.wahl)return;
 const L=U.aktivZw!==null?U.zw:U.f,ix=U.aktivZw!==null?U.aktivZw:U.aktiv;
 if(/^[0-9]$/.test(e.key)){if(L[ix].length<5)L[ix]=(L[ix]==="0"?"":L[ix])+e.key;felder();}
 else if(e.key==="Backspace"){L[ix]=L[ix].slice(0,-1);felder();}
 else if(e.key==="Tab"||e.key==="ArrowRight"||e.key==="ArrowDown"){e.preventDefault();U.aktiv=(U.aktiv+1)%U.f.length;felder();}
 else if(e.key==="Enter"){const leer=U.f.findIndex(x=>x==="");if(leer>=0){U.aktiv=leer;felder();}else pruefen();}});
})();
