{
const EMAIL='hello@skoenix.com';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const gb=v=>Math.round(v).toLocaleString('en-GB');
const copy=async(t,out,ok)=>{try{await navigator.clipboard.writeText(t);if(out)out.textContent=ok}catch(_){if(out)out.textContent='Copying is blocked here. Select the text and copy it instead.'}};

/* Old addresses such as /#data-ai and /#case-water keep working. */
const old=h=>{const m={'data-ai':'/services/data-ai/',technology:'/services/technology/',talent:'/services/talent/',advisory:'/services/advisory/',services:'/services/',industries:'/industries/',work:'/projects/',insights:'/insights/',leadership:'/team/',careers:'/careers/',contact:'/contact/',tools:'/tools/',maturity:'/tools/data-maturity/',roi:'/tools/reporting-cost/',demo:'/tools/dashboard/'};
 if(m[h])return m[h];if(h.startsWith('case-'))return '/projects/'+h.slice(5)+'/';if(h.startsWith('article-'))return '/insights/'+h.slice(8)+'/'};
if(!window.SK_PREVIEW&&location.pathname==='/'&&location.hash){const to=old(location.hash.slice(1));if(to)location.replace(to)}

/* Hero: three figures become one */
function hero(){const f=$('#agree');if(!f)return;const m=$('.mark'),now={sales:4.2,ops:4.05,fin:3.9};let run=0;
 f.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const v=+b.dataset.def,id=++run,from={...now},t0=performance.now();
  $$('button',f).forEach(x=>x.setAttribute('aria-pressed',x===b));m.classList.add('on');$$('[data-sum]',m).forEach(t=>t.textContent='£'+v.toFixed(2)+'m');
  $('#agreed').textContent='Agreed: “'+b.textContent.toLowerCase()+'”. All three reports now show the same figure.';
  const step=t=>{if(id!==run)return;const p=still?1:Math.max(0,Math.min(1,(t-t0)/600));for(const k in now){now[k]=from[k]+(v-from[k])*p;$$(`[data-n=${k}]`,m).forEach(n=>n.textContent='£'+now[k].toFixed(2)+'m')}if(p<1)requestAnimationFrame(step)};step(performance.now())})}

/* Charts */
const plots=new Set();const ro=new ResizeObserver(es=>es.forEach(e=>e.target._draw&&e.target._draw()));
function nice(a,b){const r=(b-a)||1,p=10**Math.floor(Math.log10(r/3)),s=[1,2,2.5,5,10].map(k=>k*p).find(k=>r/k<=4.2)||p*10;const lo=Math.floor(a/s)*s,o=[];for(let v=lo;v<b+s-1e-9;v+=s)o.push(+v.toFixed(6));return o}
function line(box,o){box._draw=()=>{const W=box.clientWidth,H=box.clientHeight;if(W<100)return;const all=[...o.a,...(o.b||[])],n=o.a.length,tk=nice(o.zero?0:Math.max(0,Math.min(...all)-(Math.max(...all)-Math.min(...all))*.2),Math.max(...all)),mn=tk[0],mx=tk[tk.length-1];
 const L=o.pad||46,R=14,T=26,B=30,x=i=>L+i*(W-L-R)/(n-1),y=v=>T+(H-T-B)*(1-(v-mn)/(mx-mn)),d=a=>a.map((v,i)=>(i?'L':'M')+x(i).toFixed(1)+' '+y(v).toFixed(1)).join('');
 const every=W<480?(n>8?3:2):1,end=o.a[n-1];
 box.innerHTML=`<svg role="img" aria-label="${esc(o.label)}">${o.go!=null?`<rect x="${x(o.go)}" y="${T}" width="${x(n-1)-x(o.go)}" height="${H-T-B}" fill="#fbe8ea"/><text x="${x(o.go)+(o.go?7:4)}" y="${T-9}">Go-live</text>`:''}${tk.map(t=>`<line x1="${L}" x2="${W-R}" y1="${y(t)}" y2="${y(t)}" stroke="#e6cfd3"/><text x="${L-8}" y="${y(t)+4}" text-anchor="end">${esc(o.tick(t))}</text>`).join('')}${o.x.map((l,i)=>i%every?'':`<text x="${x(i)}" y="${H-8}" text-anchor="middle">${esc(l)}</text>`).join('')}${o.b?`<path d="${d(o.b)}" fill="none" stroke="#a08c94" stroke-width="2"/>`:''}<path d="${d(o.a)}" fill="none" stroke="#e63946" stroke-width="3" stroke-linejoin="round"/>${o.b?'':`<circle cx="${x(n-1)}" cy="${y(end)}" r="6" fill="#e63946" stroke="#fff" stroke-width="2"/><text class="v" x="${x(n-1)}" y="${y(end)+(o.up?-14:-14)}" text-anchor="end">${esc(o.fmt(end))}</text>`}<line class="c" y1="${T}" y2="${H-B}" stroke="#1f0812" visibility="hidden"/><circle class="c" r="5" fill="#1f0812" stroke="#fff" stroke-width="2" visibility="hidden"/></svg><div class="tip"></div>`;
 const tip=$('.tip',box),[cl,cc]=$$('.c',box),svg=$('svg',box);const off=()=>{tip.style.display='none';cl.setAttribute('visibility','hidden');cc.setAttribute('visibility','hidden')};
 const at=e=>{const r=svg.getBoundingClientRect(),i=Math.max(0,Math.min(n-1,Math.round((e.clientX-r.left-L)/((W-L-R)/(n-1)))));cl.setAttribute('x1',x(i));cl.setAttribute('x2',x(i));cc.setAttribute('cx',x(i));cc.setAttribute('cy',y(o.a[i]));cl.setAttribute('visibility','visible');cc.setAttribute('visibility','visible');tip.textContent=o.tip(i);tip.style.display='block';const h=tip.offsetWidth/2;tip.style.left=Math.max(h,Math.min(W-h,x(i)))+'px';tip.style.top=Math.max(48,y(o.a[i]))+'px'};
 svg.onpointermove=at;svg.onpointerdown=at;svg.onpointerleave=off};box._draw();ro.observe(box)}
function kpis(r){$$('[data-kpi]',r).forEach(b=>{const k=JSON.parse(b.dataset.kpi),f=v=>k.pre+v+k.unit;line(b,{a:k.s,go:k.go,up:k.better==='up',x:k.s.map((_,i)=>''+(i+1)),fmt:f,tick:v=>k.pre+v+(k.unit==='%'||k.unit==='k'?k.unit:''),tip:i=>`${k.p} ${i+1}: ${f(k.s[i])}`,label:`${k.label}: from ${f(k.s[0])} to ${f(k.s[k.s.length-1])} over ${k.s.length} ${k.p.toLowerCase()}s`})})}

/* Projects filter */
function filter(){const p=$('#projs');if(!p)return;$('.filter').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$$('.filter button').forEach(x=>x.setAttribute('aria-pressed',x===b));$$('.proj',p).forEach(c=>c.hidden=b.dataset.f!=='All'&&c.dataset.s!==b.dataset.f)})}

/* Reporting cost */
function roi(r){$$('[data-roi]',r).forEach(el=>{let txt='';const calc=()=>{const v={};$$('input',el).forEach(i=>{v[i.dataset.k]=+i.value;$(`[data-o=${i.dataset.k}]`,el).textContent=i.dataset.pre+i.value+i.dataset.post});const h=v.people*v.hours*12*v.auto/100;$('[data-money]',el).textContent='£'+gb(h*v.rate);$('[data-hours]',el).textContent=gb(h);$('[data-fte]',el).textContent=(h/1650).toFixed(1);
  txt=`Manual reporting cost estimate\n${v.people} people, ${v.hours} hours each a month, £${v.rate} an hour, ${v.auto}% automatable\n£${gb(h*v.rate)} a year (${gb(h)} hours, ${(h/1650).toFixed(1)} full-time people)\nhttps://skoenix.com/tools/reporting-cost/`};
  el.addEventListener('input',calc);calc();const c=$('[data-copyroi]',el);if(c)c.onclick=()=>copy(txt,$('[data-copied]',el),'Copied')})}

/* Maturity */
function maturity(){const m=$('#mat');if(!m)return;const A=[['Reporting speed','advisory','Business advisory','Record one reporting cycle task by task and remove the waits.'],['Agreed definitions','data-ai','Data & AI','Agree your ten most disputed measures in plain English.'],['Data platform','data-ai','Data & AI','Bring your two most-used sources into one governed place.'],['Reliability','technology','Technology & cloud','Add tests and alerts to the loads your board pack depends on.'],['AI in use','data-ai','Data & AI','Choose one use with good data and a named owner, and put it into daily work.'],['Ownership','data-ai','Data & AI','Name one owner for each key data set, with authority to settle disputes.'],['Skills','talent','Talent solutions','Write down what your next data hire must deliver in six months.']];
 const show=()=>{const a=A.map((_,i)=>{const c=$(`[name=q${i}]:checked`,m);return c?+c.value:null}),n=a.filter(v=>v!=null).length,o=$('#matout');
  if(n<7){o.innerHTML=`<p class="big">${n} of 7</p><p>Your score appears here once you have answered all seven questions.</p>`;return}
  const s=Math.round(a.reduce((x,y)=>x+y,0)/21*100),lo=a.indexOf(Math.min(...a)),l=s<35?['Early days','Data lives in spreadsheets and in people’s heads. The first improvements will be quick and visible.']:s<60?['Pieces in place','You have the parts but not the joins. Shared definitions and automated reporting come next.']:s<85?['Solid','The foundations hold. The next gains come from governance, self-service and AI in daily use.']:['Ahead of most','Concentrate on scaling safely and measuring what the data work is worth.'],T=A[lo];
  o.innerHTML=`<p class="big">${s}</p><h2>${l[0]}</h2><p>${l[1]}</p><ul>${A.map((x,i)=>`<li><span>${x[0]}<b>${a[i]} of 3</b></span><i style="--p:${a[i]/3*100}%"></i></li>`).join('')}</ul>${s===100?'':`<p><strong>Fix first: ${T[0].toLowerCase()}.</strong> ${T[3]} <a href="/services/${T[1]}/">${esc(T[2])}</a> can help.</p>`}<p class="acts"><button class="btn inv" type="button" id="mcopy">Copy my result</button><span id="msaid" role="status"></span></p>`;
  $('#mcopy').onclick=()=>copy(`Data maturity: ${s} out of 100 (${l[0].toLowerCase()})\n${A.map((x,i)=>`${x[0]}: ${a[i]} of 3`).join('\n')}\nhttps://skoenix.com/tools/data-maturity/`,$('#msaid'),'Copied')};
 m.addEventListener('change',show);show()}

/* Demo dashboard */
function dash(){const D=$('#dash');if(!D)return;let sd=7;const rnd=()=>(sd=sd*16807%2147483647)/2147483647,R={North:1,Midlands:.82,South:1.25,Scotland:.58},G={North:1.02,Midlands:.97,South:1.07,Scotland:1.12},M=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],S=[.82,.78,.9,.93,.98,1,1.02,1.04,.97,1.03,1.18,1.42];
 const C=[['Home and living',.29],['Fashion',.24],['Electronics',.21],['Garden',.14],['Beauty',.12]],data={};
 Object.keys(R).forEach((r,ri)=>{const d=data[r]={cur:[],prev:[],ord:[],ordp:[],mg:[],mgp:[],cat:C.map((c,i)=>c[1]*(1+((ri*7+i*5)%6-2.5)*.07))};const t=d.cat.reduce((a,b)=>a+b);d.cat=d.cat.map(v=>v/t);S.forEach(s=>{const b=420*R[r]*s,p=b*(.95+rnd()*.08),c=p*G[r]*(.97+rnd()*.07);d.prev.push(p);d.cur.push(c);d.ord.push(c*1000/(94+rnd()*6));d.ordp.push(p*1000/(92+rnd()*6));d.mg.push(c*(.37+rnd()*.04));d.mgp.push(p*(.36+rnd()*.04))})});
 const names=Object.keys(R),sum=a=>a.reduce((x,y)=>x+y,0);
 const draw=reg=>{const rs=reg==='All regions'?names:[reg],S2=k=>M.map((_,i)=>sum(rs.map(r=>data[r][k][i]))),cur=S2('cur'),prev=S2('prev'),rv=sum(cur),rp=sum(prev),od=sum(S2('ord')),op=sum(S2('ordp')),mg=sum(S2('mg'))/rv*100,mp=sum(S2('mgp'))/rp*100,pc=(a,b)=>{const p=(a/b-1)*100;return `${p>=0?'Up':'Down'} ${Math.abs(p).toFixed(1)}% on last year`},m=v=>'£'+(v/1000).toFixed(2)+'m';
  $('#kpis').innerHTML=[['Revenue',m(rv),pc(rv,rp)],['Gross margin',mg.toFixed(1)+'%',`${mg>=mp?'Up':'Down'} ${Math.abs(mg-mp).toFixed(1)} points`],['Orders',gb(od),pc(od,op)],['Average order','£'+(rv*1000/od).toFixed(2),pc(rv/od,rp/op)]].map(k=>`<div><dt>${k[0]}</dt><dd>${k[1]}<span>${k[2]}</span></dd></div>`).join('');
  const cat=C.map((c,i)=>[c[0],sum(rs.map(r=>sum(data[r].cur)*data[r].cat[i]))]).sort((a,b)=>b[1]-a[1]);
  const gaps=cur.map((v,i)=>v-prev[i]),w=gaps.indexOf(Math.min(...gaps)),bh=names.map(r=>[r,sum(data[r].cur)/sum(data[r].prev)]).sort((a,b)=>a[1]-b[1])[0];
  $('#dsay').textContent=(reg==='All regions'?`${bh[0]} is the region to ask about: revenue there is ${bh[1]>=1?'up only':'down'} ${Math.abs((bh[1]-1)*100).toFixed(1)}%. `:`${reg} brings in ${Math.round(rv/sum(names.map(r=>sum(data[r].cur)))*100)}% of revenue. `)+`${cat[0][0]} sells most. ${gaps[w]<0?`${M[w]} fell furthest behind last year, by £${gb(-gaps[w])}k.`:`Every month beat last year; ${M[w]} was closest.`}`;
  const mxc=cat[0][1];$('#cats').innerHTML=cat.map(c=>`<div class="cat"><span>${c[0]}</span><b>${m(c[1])}</b><i style="--p:${(c[1]/mxc*100).toFixed(1)}%"></i></div>`).join('');
  $('#dtable').innerHTML=`<table><thead><tr><th>£ thousand</th>${M.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody><tr><th>This year</th>${cur.map(v=>`<td>${gb(v)}</td>`).join('')}</tr><tr><th>Last year</th>${prev.map(v=>`<td>${gb(v)}</td>`).join('')}</tr></tbody></table>`;
  line($('#dplot'),{a:cur,b:prev,x:M,zero:true,pad:50,tick:v=>gb(v),fmt:v=>gb(v),tip:i=>`${M[i]}: £${gb(cur[i])}k, last year £${gb(prev[i])}k`,label:`Monthly revenue for ${reg}, this year against last year`})};
 $('.filter',D).addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$$('.filter button',D).forEach(x=>x.setAttribute('aria-pressed',x===b));draw(b.dataset.r)});draw('All regions')}

/* Role brief */
function brief(){const b=$('#brief');if(!b)return;const R={
 de:['Data engineer',['Build and run reliable pipelines from our main systems','Add tests and alerts so failures are found before users see them','Document the platform so others can maintain it'],['Designs tables around the questions people ask','Explains what a pipeline does when a file arrives late, twice or empty','Uses version control and automated deployment as a matter of course']],
 ae:['Analytics engineer',['Turn raw data into a shared, tested model','Agree definitions with the teams who use them','Retire duplicate reports'],['Strong SQL and dimensional modelling','Can write a definition in plain English before writing code','Has replaced competing reports with a single model']],
 ds:['Data scientist',['Work with the business to choose problems worth modelling','Build, test and explain models that change a decision','Measure whether the model helped'],['Starts with the decision and a simple baseline','Can explain a model to someone who does not code','Has seen a model used in daily work, not only in a notebook']],
 ai:['AI engineer',['Take AI features from trial to daily use','Build evaluation sets from real questions','Monitor quality, cost and safety'],['Has shipped an AI feature to real users','Tests answers against known results','Carries document permissions through to the assistant']],
 bi:['BI developer',['Build dashboards with the people who will use them','Maintain one certified data set behind them','Train colleagues to answer their own questions'],['Asks what decision a report supports','Strong Power BI or Tableau, with sound data modelling','Can show reports that people still use a year later']],
 co:['Cloud or DevOps engineer',['Run our cloud platform as code','Make releases routine and reversible','Give each team sight of its own costs'],['Has automated releases for a production system','Explains trade-offs between cost, speed and resilience','Writes runbooks other people can follow']],
 se:['Cloud security engineer',['Review access and close the gaps that matter most','Build security checks into the release process','Prepare and rehearse incident response'],['Ranks risks instead of listing them','Knows identity and access management in a major cloud','Works with engineers rather than around them']]};
 const v=i=>$('#b-'+i).value.trim();const draw=()=>{const r=R[v('role')],dot=s=>s&&!/[.!?]$/.test(s)?s+'.':s;$('#b-out').textContent=`${r[0]}\n${v('type')}, ${v('place').toLowerCase()}\n\nWhy we are hiring\n${dot(v('why'))||'Say what is not working today.'}\n\nAfter six months\n${dot(v('goal'))||'Describe the result, not the tasks.'}\n\nWhat you will do\n${r[1].map(x=>'- '+x).join('\n')}\n\nWhat we will look for\n${r[2].map(x=>'- '+x).join('\n')}${v('stack')?`\n\nTools we use today\n${dot(v('stack'))} Experience with equivalents is just as welcome.`:''}`};
 b.addEventListener('input',draw);draw();$('#b-copy').onclick=()=>copy($('#b-out').textContent,$('#b-said'),'Copied')}

/* Forms: write an email the visitor sends */
function forms(r){$$('form[data-form]',r).forEach(f=>{const c=f.dataset.form==='contact',about=new URLSearchParams(location.search).get('about')||window.SK_ABOUT;if(c&&about){const i=['','data-ai','technology','talent','advisory'].indexOf(about);if(i>0)f.service.selectedIndex=i}
 f.addEventListener('submit',e=>{e.preventDefault();const d=Object.fromEntries([...new FormData(f)].map(([k,v])=>[k,String(v).trim()])),out=$('[data-out]',f),bad={name:!d.name,email:!/^\S+@\S+\.\S+$/.test(d.email),message:!d.message};
  for(const k in bad)f.elements[k].setAttribute('aria-invalid',bad[k]);const first=Object.keys(bad).find(k=>bad[k]);
  if(first){out.textContent={name:'Add your name.',email:'Check your email address, for example name@company.co.uk.',message:'Add a line or two about what you need.'}[first];f.elements[first].focus();return}
  const sub=(c?'Website enquiry from ':'Associate network: ')+d.name,body=`Name: ${d.name}\nEmail: ${d.email}\n${c?'Organisation':'Link'}: ${d.company||'not given'}\n${c?'About':'Specialism'}: ${d.service}\n\n${d.message}`;
  out.innerHTML=`<p><strong>Your message is ready. It is not sent until you send it from your email app.</strong> If nothing opened, copy it and email ${EMAIL}.</p><pre></pre><button type="button" class="copy">Copy the message</button> <span role="status"></span>`;$('pre',out).textContent=body;$('.copy',out).onclick=()=>copy(body,$('span',out),'Copied');
  location.href=`mailto:${EMAIL}?subject=${encodeURIComponent(sub)}&body=${encodeURIComponent(body)}`})});
 $$('[data-copy]',r).forEach(b=>b.onclick=()=>copy(b.dataset.copy,b,'Copied'))}

function init(){const r=$('#main');hero();kpis(r);filter();roi(r);maturity();dash();brief();forms(r)}
const bg=$('#burger'),mn=$('#menu'),shut=()=>{mn.classList.remove('open');bg.setAttribute('aria-expanded','false')};
bg.addEventListener('click',()=>bg.setAttribute('aria-expanded',mn.classList.toggle('open')));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&mn.classList.contains('open')){shut();bg.focus()}});
window.SKSite={init,shut,old};
if(!window.SK_PREVIEW)init();
}
