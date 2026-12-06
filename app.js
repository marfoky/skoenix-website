{
const SK = window.SK, $ = s => document.querySelector(s), view = $('#view');
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const svc = id => SK.services.find(s => s.id === id);
let db = null, me = null, sample = null;
const EMAIL = 'skoenixconsultinguk@gmail.com';
const STATIC = !(window.claude && window.claude.use);
if(STATIC) document.documentElement.classList.add('static');

/* ---------- shared pieces ---------- */
const mark = (fill='#e63946') => `<svg viewBox="0 0 1059 722" fill="${fill}" aria-hidden="true"><use href="#sx"/></svg>`;
const sideArt = () => `<svg viewBox="0 0 600 400" preserveAspectRatio="xMaxYMid slice" style="position:absolute;right:-6%;top:0;height:100%;width:52%;opacity:.045;pointer-events:none" aria-hidden="true"><g fill="var(--ink)" transform="translate(40 40) scale(.45)"><use href="#sx"/></g></svg>`;
const phead = (crumb, title, lede, kicker='') => `<section class="phead">${sideArt()}<div class="wrap">${crumb?`<a class="crumb" href="#${crumb[0]}">← ${esc(crumb[1])}</a>`:''}${kicker?`<span class="kicker">${esc(kicker)}</span>`:''}<h1>${title}</h1>${lede?`<p class="lede mute">${lede}</p>`:''}</div></section>`;
const cta = (h='Start with one conversation.', p='Tell us the decision you want to make faster. In 30 minutes we’ll tell you honestly whether data can help, and what it would take.') =>
 `<section class="band dark flowband"><canvas class="flow" aria-hidden="true"></canvas><div class="wrap" style="position:relative;display:grid;grid-template-columns:minmax(0,1.4fr) auto;gap:32px;align-items:end"><div><h2>${h}</h2><p class="lede mute" style="margin-top:18px">${p}</p></div><div style="display:flex;gap:12px;flex-wrap:wrap"><a class="btn" href="#contact">Book a discovery call</a><button class="btn line" type="button" data-chat><span>Ask Skoenix</span></button></div></div></section>`;
const spark = k => { const s=k.series, mn=Math.min(...s), mx=Math.max(...s), W=240, H=56, x=i=>i*W/(s.length-1), y=v=>H-4-(v-mn)/((mx-mn)||1)*(H-8);
 const d=s.map((v,i)=>(i?'L':'M')+x(i).toFixed(1)+' '+y(v).toFixed(1)).join('');
 return `<svg class="spark" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true"><line x1="${x(k.go)}" x2="${x(k.go)}" y1="0" y2="${H}" stroke="var(--line)" stroke-dasharray="3 3"/><path d="${d}" fill="none" stroke="#e63946" stroke-width="2.5" vector-effect="non-scaling-stroke" pathLength="1" class="draw"/></svg>`; };
const caseCard = c => `<a class="case-card reveal" href="#${c.id}"><span class="tag">${esc(c.client==='ProcureBay'?'ProcureBay':c.sector)} · ${esc(c.service)}</span><span class="big">${esc(c.stat[0])}</span><span class="mute">${esc(c.stat[1])}</span>${spark(c.kpi)}<h3>${esc(c.title)}</h3><span class="arrow" style="align-self:flex-start;margin-top:auto">Read the case</span></a>`;
const articleCard = a => `<a class="article-card reveal" href="#${a.id}"><span class="tag">${esc(a.tag)} · ${esc(a.read)} read</span><h3>${esc(a.title)}</h3><p class="mute">${esc(a.dek)}</p></a>`;
const person = t => `<article class="person reveal"><img src="${t.img}" alt="${esc(t.name)}"><div><h3>${esc(t.name)}</h3><p class="role">${esc(t.role)}</p><p class="bio">${esc(t.bio)}</p><div class="chips">${t.tags.map(x=>`<span>${esc(x)}</span>`).join('')}</div></div></article>`;
const SAMPLE = '<p class="sample">Case studies are illustrative and awaiting client confirmation. Figures will be updated before publication.</p>';

/* ---------- pages ---------- */
const pages = {
home: () => `
<section class="hero"><div class="wrap">
 <div>
  <span class="kicker">Data, AI and advisory consultancy</span>
  <h1>Decisions you can defend. <em>Data you can trust.</em></h1>
  <p class="lede mute">Skoenix Global designs and builds modern data platforms, analytics and AI for organisations in the UK and beyond — and provides the specialists to run them.</p>
  <form class="ask" id="heroAsk"><input id="heroQ" placeholder="Ask Skoenix: e.g. How do we speed up month-end reporting?" aria-label="Ask Skoenix a question"><button type="submit">Ask</button></form>
  <div class="prompts"><button type="button">Which service fits us?</button><button type="button">Are we ready for Microsoft Fabric?</button><button type="button">Book a discovery call</button></div>
 </div>
 <div class="hero-art"><canvas class="stream" aria-hidden="true"></canvas>${heroArt()}</div>
</div>
<div class="wrap"><div class="proof"><span><b>Microsoft Fabric certified</b> · DP-600 &amp; DP-700</span><span><b>Team experience</b> · Tesla, PwC, Deloitte, GE Capital, Grundfos, MTN</span><span><b>Azure · AWS · GCP</b></span><span><b>Registered</b> · England &amp; Wales</span></div></div>
</section>

<section class="band dark flowband"><canvas class="flow" aria-hidden="true"></canvas><div class="wrap" style="position:relative">
 <div class="grid g2" style="align-items:end;margin-bottom:48px"><h2>Most organisations already have the data they need.</h2><p class="lede mute">It sits in finance systems, spreadsheets, CRMs and sensors that don't talk to each other. Reports take days, numbers disagree, and AI stays a slide in the strategy deck. We close that gap.</p></div>
 <div class="stats">
  <div class="stat reveal"><b data-count="15+">15+</b><span>years of finance leadership on the team, including Tesla EMEA</span></div>
  <div class="stat reveal"><b data-count="20%">20%</b><span>less downtime from smart-water analytics our team delivered</span></div>
  <div class="stat reveal"><b data-count="1.1m+">1.1m+</b><span>transactions behind a credit-risk model our AI lead built</span></div>
  <div class="stat reveal"><b data-count="£2.4m">£2.4m</b><span>R&amp;D tax incentives secured with an AI-driven model</span></div>
 </div>
 <p class="mute" style="font-size:13px;margin-top:22px">Team track record from current and previous roles.</p>
</div></section>

<section class="band"><div class="wrap">
 <div class="grid g2" style="align-items:end;margin-bottom:40px"><div><span class="kicker">Capabilities</span><h2>Four practices, one thread: data.</h2></div><p class="lede mute">Use one practice or all four. Every engagement is led by people who still build what they recommend.</p></div>
 <div>${SK.services.map(s=>`<a class="svc-row reveal" href="#${s.id}"><h3>${esc(s.name)}</h3><p class="mute">${esc(s.card)}</p><span class="go" aria-hidden="true">→</span></a>`).join('')}</div>
</div></section>

<section class="band dark"><div class="wrap">
 <div class="grid g2" style="align-items:end;margin-bottom:40px"><div><span class="kicker">Try it yourself</span><h2>See what data could do for you, before you call us.</h2></div><p class="lede mute">Three free tools built by our team. No sign-up, no sales call required.</p></div>
 <div class="feature-grid">
  <a class="feature" href="#maturity"><span class="kicker" style="margin:0">5 minutes</span><h3>Data maturity check</h3><p class="mute">Seven questions. A score out of 100, your weakest area, and where to start.</p><span class="arrow">Take the check</span></a>
  <a class="feature" href="#roi"><span class="kicker" style="margin:0">Calculator</span><h3>Reporting ROI estimator</h3><p class="mute">Estimate the hours and money manual reporting costs you each year.</p><span class="arrow">Estimate savings</span></a>
  <a class="feature" href="#demo"><span class="kicker" style="margin:0">Interactive</span><h3>Live demo dashboard</h3><p class="mute">Explore the kind of executive dashboard we build, with sample retail data.</p><span class="arrow">Open the demo</span></a>
 </div>
</div></section>

<section class="band"><div class="wrap">
 <div style="display:flex;justify-content:space-between;align-items:end;gap:20px;flex-wrap:wrap;margin-bottom:36px"><div><span class="kicker">Our work</span><h2>Selected work</h2></div><a class="arrow" href="#work">All case studies</a></div>
 <div class="grid g3">${['case-procurebay-spend','case-procurebay-tracking','case-finance'].map(id=>caseCard(SK.cases.find(c=>c.id===id))).join('')}</div>${SAMPLE}
</div></section>

<section class="band soft"><div class="wrap">
 <div style="display:flex;justify-content:space-between;align-items:end;gap:20px;flex-wrap:wrap;margin-bottom:36px"><div><span class="kicker">Leadership</span><h2>Practitioners first.</h2></div><a class="arrow" href="#leadership">Meet the team</a></div>
 <div class="team">${SK.team.map(person).join('')}</div>
</div></section>

<section class="band"><div class="wrap">
 <div style="display:flex;justify-content:space-between;align-items:end;gap:20px;flex-wrap:wrap;margin-bottom:36px"><div><span class="kicker">Insights</span><h2>Thinking from the team</h2></div><a class="arrow" href="#insights">All insights</a></div>
 <div class="grid g3">${SK.articles.slice(0,3).map(articleCard).join('')}</div>
</div></section>
${cta()}`,

services: () => phead(null,'Services','Four practices that work alone or together — from the data platform to the people who run it.','What we do') +
 `<section class="band"><div class="wrap">${SK.services.map(s=>`<a class="svc-row reveal" href="#${s.id}"><h3>${esc(s.name)}</h3><p class="mute">${esc(s.card)}</p><span class="go" aria-hidden="true">→</span></a>`).join('')}</div></section>` + engagement() + cta(),

service: id => { const s = svc(id); const rel = SK.cases.filter(c=>c.service===s.name);
 return phead(['services','All services'], esc(s.headline), esc(s.intro), s.name) +
 `<section class="band"><div class="wrap grid g2" style="align-items:start">
   <div><span class="kicker">You might need us if</span><ul style="list-style:none;padding:0;margin:0">${s.signs.map(x=>`<li style="padding:16px 0;border-top:1px solid var(--line);font-size:19px">${esc(x)}</li>`).join('')}</ul></div>
   <div class="tool" style="background:var(--soft);border:0"><span class="kicker">${id==='talent'?'How it works':'Tools we use'}</span><p style="font-size:18px">${esc(s.tools)}</p><div style="margin-top:26px;display:flex;gap:12px;flex-wrap:wrap"><a class="btn" href="#contact">${esc(s.cta)}</a><button class="btn line" type="button" data-chat="${esc('Tell me more about '+s.name)}"><span>Ask about ${esc(s.short)}</span></button></div></div>
 </div></section>
 <section class="band soft"><div class="wrap"><span class="kicker">${id==='talent'?'Roles we place':'What we deliver'}</span><h2 style="margin-bottom:40px">${id==='talent'?'Specialists across the data stack.':'Defined offers, clear outcomes.'}</h2>
  <div class="grid g3">${s.offers.map(o=>`<div class="card reveal"><h3>${esc(o[0])}</h3><p class="mute">${esc(o[1])}</p></div>`).join('')}</div></div></section>
 ${rel.length?`<section class="band"><div class="wrap"><span class="kicker">Related work</span><div class="grid g3" style="margin-top:20px">${rel.map(caseCard).join('')}</div>${SAMPLE}</div></section>`:''}
 ${engagement()}${cta()}`; },

industries: () => phead(null,'Industries','We go deep where we have delivered. Each sector page below reflects real experience on our team.','Where we work') +
 `<section class="band"><div class="wrap grid g3">${SK.industries.map(i=>`<div class="card reveal"><h3>${esc(i.name)}</h3><p class="mute">${esc(i.line)}</p><ul style="margin:6px 0 0;padding-left:18px;font-size:15px">${i.items.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`).join('')}</div></section>` + cta(),

work: () => phead(null,'Our work','How we turn data into decisions: the challenge, what we did, and the KPIs that moved.','Case studies') +
 `<section class="band"><div class="wrap"><div class="seg" id="wf" style="display:inline-flex;flex-wrap:wrap;margin-bottom:32px">${['All',...SK.services.map(s=>s.name)].map((n,i)=>`<button type="button" data-s="${esc(n)}" aria-pressed="${i===0}">${esc(n)}</button>`).join('')}</div><div class="grid g3 full" id="wl">${SK.cases.map(caseCard).join('')}</div>${SAMPLE}</div></section>` + cta(),

case: id => { const c = SK.cases.find(x=>x.id===id); const others = SK.cases.filter(x=>x.id!==id && (x.client===c.client || x.service===c.service)).slice(0,3);
 return phead(['work','All case studies'], esc(c.title), esc(c.clientLine), c.sector+' · '+c.service) +
 `<section class="band dark tight flowband"><canvas class="flow" aria-hidden="true"></canvas><div class="wrap" style="position:relative"><div class="stats case-stats" style="border-top:0">${c.results.map(r=>`<div class="stat"><b>${esc(r[0])}</b><span>${esc(r[1])}</span></div>`).join('')}<div class="stat"><b style="font-size:clamp(28px,3vw,40px)">${esc(c.duration)}</b><span>from kick-off to results</span></div></div></div></section>
 <section class="band"><div class="wrap">
  <div style="display:flex;justify-content:space-between;align-items:end;gap:16px;flex-wrap:wrap;margin-bottom:18px"><div><span class="kicker">KPI measurement</span><h2 style="font-size:clamp(26px,3vw,38px)">${esc(c.kpi.label)}</h2></div><p class="mute" style="font-size:14px">${c.kpi.period==='week'?'Weekly':'Monthly'} · shaded area after go-live · ${c.kpi.better==='up'?'higher is better':'lower is better'}</p></div>
  <div class="fig kpi-fig" id="kfig"><svg id="kchart"></svg><div class="tip" id="ktip"></div></div>
 </div></section>
 <section class="band soft"><div class="wrap grid g2" style="align-items:start">
  <div><span class="kicker">The challenge</span><p style="font-size:21px;line-height:1.55">${esc(c.challenge)}</p><p class="mute" style="margin-top:24px;font-size:15px"><b style="color:var(--ink)">Technology:</b> ${esc(c.tech)}</p></div>
  <div><span class="kicker">What we did</span><ol style="padding-left:1.2em;margin:0;font-size:17px">${c.approach.map(x=>`<li style="padding:10px 0;border-bottom:1px solid var(--line)">${esc(x)}</li>`).join('')}</ol></div>
 </div><div class="wrap">${SAMPLE}</div></section>
 ${others.length?`<section class="band"><div class="wrap"><span class="kicker">${c.client==='ProcureBay'?'More work with ProcureBay and related projects':'Related work'}</span><div class="grid g3" style="margin-top:18px">${others.map(caseCard).join('')}</div></div></section>`:''}` + cta('Facing something similar?'); },

insights: () => phead(null,'Insights','Practical thinking on data, AI, finance and talent from the people who do the work.','Insights') +
 `<section class="band"><div class="wrap grid g2">${SK.articles.map(articleCard).join('')}</div></section>` + cta(),

article: id => { const a = SK.articles.find(x=>x.id===id); let first = true;
 const body = []; let list = [];
 const flush = () => { if(list.length){ body.push('<ul>'+list.map(l=>`<li>${esc(l)}</li>`).join('')+'</ul>'); list=[]; } };
 a.body.forEach(p => { if(p.startsWith('- ')){ list.push(p.slice(2)); return; } flush();
  if(p.startsWith('## ')) body.push(`<h2>${esc(p.slice(3))}</h2>`);
  else { body.push(`<p${first?' class="dropcap"':''}>${esc(p)}</p>`); first=false; } }); flush();
 const more = SK.articles.filter(x=>x.id!==id).slice(0,3);
 return phead(['insights','All insights'], esc(a.title), esc(a.dek), a.tag+' · '+a.read+' read') +
 `<section class="band"><article class="article">${body.join('')}<p style="font:15px Inter,sans-serif;color:var(--mute);border-top:1px solid var(--line);padding-top:18px">By the Skoenix Global team</p></article></section>
 <section class="band soft"><div class="wrap"><span class="kicker">Read next</span><div class="grid g3" style="margin-top:16px">${more.map(articleCard).join('')}</div></div></section>` + cta(); },

leadership: () => phead(null,'Practitioners first.','Our leaders have run finance at Tesla, delivered at PwC and Deloitte, engineered data at Grundfos and designed products for MTN. Every engagement is led by people who still build.','Leadership') +
 `<section class="band"><div class="wrap team">${SK.team.map(person).join('')}</div></section>` + cta(),

careers: () => phead(null,'Do your best technical work with clients who value it.','We work with experienced data engineers, data scientists, cloud specialists and finance professionals as associates on client projects.','Careers') +
 `<section class="band"><div class="wrap grid g3">${[['Real problems','Work on platforms and models that go into production, not proofs of concept that stall.'],['Senior peers','Collaborate with practitioners from Tesla, PwC, Grundfos and MTN.'],['Flexible engagement','Project-based associate work that fits around your goals.']].map(x=>`<div class="card"><h3>${x[0]}</h3><p class="mute">${x[1]}</p></div>`).join('')}</div>
 <div class="wrap" style="margin-top:56px"><div class="tool" style="max-width:760px"><h3 style="margin-bottom:18px">Join our associate network</h3>${formHTML('careers')}</div></div></section>`,

contact: () => phead(null,'Let’s talk about the decision you want to make.','Tell us what you need. We reply within one working day to arrange a free 30-minute discovery call.','Contact') +
 `<section class="band"><div class="wrap grid g2" style="align-items:start">
  <div class="tool">${formHTML('contact')}</div>
  <div><div class="ai-only"><h3 style="margin-bottom:14px">Prefer to talk it through first?</h3><p class="mute" style="margin-bottom:20px">Our assistant can answer questions about our services and arrange a call for you.</p><button class="btn line" type="button" data-chat="I'd like to book a discovery call"><span>Ask Skoenix</span></button>
  <hr class="rule" style="margin:36px 0"></div>
  <p style="margin-bottom:10px"><b>Email</b><br><a href="mailto:skoenixconsultinguk@gmail.com">skoenixconsultinguk@gmail.com</a></p><p style="font-size:15px" class="mute">Skoenix Global Ltd<br>Registered in England &amp; Wales · Company no. 16177349</p></div>
 </div></section>`,

tools: () => phead(null,'Free tools','See where you stand and what you could gain — built by our consultants, free to use.','Tools') +
 `<section class="band dark"><div class="wrap feature-grid">
  <a class="feature" href="#maturity"><h3>Data maturity check</h3><p class="mute">A score out of 100 across seven areas, with a recommended starting point.</p><span class="arrow">Take the check</span></a>
  <a class="feature" href="#roi"><h3>Reporting ROI estimator</h3><p class="mute">The annual cost of manual reporting, and what automation could return.</p><span class="arrow">Estimate savings</span></a>
  <a class="feature" href="#demo"><h3>Live demo dashboard</h3><p class="mute">An interactive executive dashboard on sample data.</p><span class="arrow">Open the demo</span></a></div></section>`,

maturity: () => phead(['tools','All tools'],'How data-mature is your organisation?','Answer seven questions. You’ll get a score, your strongest and weakest areas, and a recommended first step.','Data maturity check') +
 `<section class="band"><div class="wrap"><div class="tool" id="mat">${SK.maturity.map((m,i)=>`<div class="q"><h4>${i+1}. ${esc(m.q)}</h4><div class="opts" data-q="${i}">${m.a.map((a,j)=>`<button type="button" data-v="${j}" aria-pressed="false">${esc(a)}</button>`).join('')}</div></div>`).join('')}
 <div id="matOut" class="q" aria-live="polite"><p class="mute">Answer all seven questions to see your score.</p></div></div></div></section>`,

roi: () => phead(['tools','All tools'],'What is manual reporting costing you?','Move the sliders to match your organisation. Figures are an estimate based on your inputs.','Reporting ROI estimator') +
 `<section class="band"><div class="wrap roi">
  <div>${[['people','People who build reports',1,60,8,''],['hours','Hours each spends per month on manual reporting',2,80,20,''],['rate','Average loaded cost per hour',15,120,38,'£'],['auto','Share of that work automation can remove',20,90,60,'%']].map(r=>`<div class="range"><label for="r-${r[0]}">${r[1]} <output id="o-${r[0]}"></output></label><input type="range" id="r-${r[0]}" min="${r[2]}" max="${r[3]}" value="${r[4]}" data-unit="${r[5]}"></div>`).join('')}
  <p class="mute" style="font-size:14px">Typical automation removes 50–70% of manual reporting effort. Your result will depend on data quality and scope.</p></div>
  <div class="res" aria-live="polite"><div><b id="v-hours"></b><span>hours returned to your team each year</span></div><div><b id="v-money"></b><span>estimated annual value of that time</span></div><div><b id="v-fte"></b><span>full-time-equivalent people freed for analysis</span></div><a class="btn" href="#contact" style="align-self:flex-start">Discuss your estimate</a></div>
 </div></section>`,

demo: () => phead(['tools','All tools'],'Live demo dashboard','The kind of executive view we build in Power BI and Fabric. Filter by region, hover the chart, compare against last year.','Interactive demo') +
 `<section class="band"><div class="wrap"><p class="sample" style="margin:0 0 16px">Sample data for a fictional retailer, Harbourline Retail. Not a real company.</p><div class="dash">
  <div class="dash-top"><strong>Harbourline Retail — Trading performance, FY2026</strong><div class="seg" id="seg">${['All','North','Midlands','South','Scotland'].map((r,i)=>`<button type="button" data-r="${r}" aria-pressed="${i===0}">${r}</button>`).join('')}</div></div>
  <div class="kpis" id="kpis"></div>
  <div class="dash-body"><div><strong style="font-size:15px">Monthly revenue, £k</strong> <span class="mute" style="font-size:13px">— this year vs last year (dashed)</span><div class="fig" id="fig"><svg id="chart"></svg><div class="tip" id="tip"></div></div></div>
  <div><strong style="font-size:15px">Revenue by category</strong><div id="cats" style="margin-top:8px"></div></div></div>
 </div></div></section>` + cta('Want this for your own data?','We build dashboards like this on your systems, typically in four to eight weeks.')
};

function engagement(){ return `<section class="band soft"><div class="wrap"><span class="kicker">How an engagement runs</span><h2 style="margin-bottom:40px">Clear steps, working results early.</h2>
 <div class="grid g4">${[['Discover','A free 30-minute call, then a short written summary of what we heard.'],['Scope','A fixed proposal: deliverables, milestones, team and price.'],['Deliver','Two-week sprints with a working demo at the end of each.'],['Hand over','Documentation, training and optional ongoing support.']].map(s=>`<div class="card reveal"><h3>${s[0]}</h3><p class="mute">${s[1]}</p></div>`).join('')}</div></div></section>`; }

function heroArt(){ return `<svg viewBox="0 0 520 460" preserveAspectRatio="xMidYMid meet" role="img" aria-label="The Skoenix mark: three streams of data converging into one forward stroke">
 <defs><pattern id="gridp" width="26" height="26" patternUnits="userSpaceOnUse"><path d="M26 0H0V26" fill="none" stroke="var(--line)" stroke-width="1"/></pattern></defs>
 <rect width="520" height="460" fill="url(#gridp)"/>
 <g transform="translate(-40 70) scale(.5)">
  <path class="bar-in" fill="#e63946" d="M-200 0H336L496 206H-200Z"/>
  <path class="bar-in" style="animation-delay:.1s" fill="var(--ink)" d="M-200 258H536L619 364 549 464H-200Z"/>
  <path class="bar-in" style="animation-delay:.2s" fill="#e63946" d="M-200 516H513L367 722H-200Z"/>
  <path fill="#e63946" d="M387 0H648L795 189 920 14 1051 184 927 360 1059 530 935 705 802 535 670 722H418L670 364Z"/>
 </g>
 <polyline points="30,420 90,395 150,402 210,370 270,376 330,340 390,330 450,296 500,280" fill="none" stroke="var(--ink)" stroke-width="2"/>
 ${[[30,420],[150,402],[270,376],[390,330],[500,280]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="var(--bg)" stroke="var(--ink)" stroke-width="2"/>`).join('')}
 </svg>`; }

function formHTML(kind){ const c = kind==='contact';
 return `<form class="grid" data-form="${kind}" novalidate style="gap:16px">
  <div class="grid g2" style="gap:16px"><label class="field">Name<input name="name" required autocomplete="name"></label><label class="field">Work email<input name="email" type="email" required autocomplete="email"></label></div>
  <div class="grid g2" style="gap:16px"><label class="field">${c?'Organisation':'LinkedIn or portfolio link'}<input name="company"></label>
  <label class="field">${c?'Area of interest':'Specialism'}<select name="service">${(c?['Data & AI','Technology & cloud','Talent solutions','Business advisory','Not sure yet']:['Data engineering','Data science / AI','Cloud & DevOps','Finance & advisory','Design']).map(o=>`<option>${o}</option>`).join('')}</select></label></div>
  <label class="field">${c?'How can we help?':'The work you want next'}<textarea name="message" required></textarea></label>
  <div><button class="btn" type="submit">${c?'Send enquiry':'Join the network'}</button></div><p role="status" class="mute" data-out></p></form>`; }

/* ---------- router ---------- */
const routes = r => {
 if(!r || r==='home') return ['home', pages.home()];
 if(svc(r)) return ['services', pages.service(r)];
 if(r.startsWith('case-') && SK.cases.some(c=>c.id===r)) return ['work', pages.case(r)];
 if(r.startsWith('article-') && SK.articles.some(a=>a.id===r)) return ['insights', pages.article(r)];
 if(['maturity','roi','demo'].includes(r)) return ['tools', pages[r]()];
 if(pages[r] && !['service','case','article'].includes(r)) return [r, pages[r]()];
 return ['home', pages.home()];
};
const titles = {home:'Skoenix Global',services:'Services',industries:'Industries',work:'Our work',insights:'Insights',leadership:'Leadership',careers:'Careers',contact:'Contact',tools:'Tools'};
function render(){
 const r = (location.hash||'').slice(1); const [nav, html] = routes(r);
 view.innerHTML = html;
 document.title = (r && titles[r]) ? titles[r]+' — Skoenix Global' : 'Skoenix Global';
 document.querySelectorAll('.menu a').forEach(a=>{ if(a.getAttribute('href')==='#'+nav) a.setAttribute('aria-current','page'); else a.removeAttribute('aria-current'); });
 $('#menu').classList.remove('open'); $('#burger').setAttribute('aria-expanded','false');
 window.scrollTo(0,0);
 observe(); bindPage(r);
}
const io = 'IntersectionObserver' in window ? new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } }),{rootMargin:'0px 0px -8% 0px'}) : null;
function observe(){ document.querySelectorAll('.reveal').forEach(el=> io ? io.observe(el) : el.classList.add('in')); }

/* ---------- page behaviours ---------- */
function bindPage(r){
 const ha = $('#heroAsk'); if(ha){ ha.addEventListener('submit', e=>{ e.preventDefault(); const v=$('#heroQ').value.trim(); if(v){ openChat(); ask(v); $('#heroQ').value=''; } });
  view.querySelectorAll('.prompts button').forEach(b=>b.addEventListener('click',()=>{ openChat(); ask(b.textContent); })); }
 view.querySelectorAll('form[data-form]').forEach(bindForm);
 if(r==='maturity') bindMaturity();
 if(r==='roi') bindRoi();
 if(r==='demo') bindDemo();
 if(r.startsWith('case-')) bindKpi(SK.cases.find(c=>c.id===r));
 if(r==='work') bindWork();
 startFlows(); countUps();
}

function bindForm(f){ const out = f.querySelector('[data-out]');
 f.addEventListener('submit', async e=>{ e.preventDefault(); const d = Object.fromEntries(new FormData(f)); Object.keys(d).forEach(k=>d[k]=String(d[k]).trim());
  if(!d.name || !/^\S+@\S+\.\S+$/.test(d.email) || !d.message){ out.textContent='Please add your name, a valid email and a short message.'; return; }
  out.textContent='Sending…';
  if(STATIC){ const body=`Name: ${d.name}\nEmail: ${d.email}\n${f.dataset.form==='contact'?'Organisation':'Link'}: ${d.company||'-'}\nArea: ${d.service}\n\n${d.message}`;
   location.href='mailto:'+EMAIL+'?subject='+encodeURIComponent((f.dataset.form==='contact'?'Website enquiry: ':'Associate network: ')+d.name)+'&body='+encodeURIComponent(body);
   out.textContent='Your email app should open with your message ready to send. If it doesn’t, email us at '+EMAIL+'.'; return; }
  try{ await saveEnquiry({...d, source:f.dataset.form}); out.textContent='Thank you, '+d.name+'. Your message has reached the Skoenix team — we’ll reply within one working day.'; f.reset(); }
  catch(_){ out.textContent='We couldn’t send this from here. Please email us at '+EMAIL+'.'; } }); }

function bindMaturity(){ const ans = {}; const recs = [ ['advisory','Business advisory'],['data-ai','Data & AI'],['data-ai','Data & AI'],['technology','Technology & cloud'],['data-ai','Data & AI'],['data-ai','Data & AI'],['talent','Talent solutions'] ];
 const areas = ['Reporting speed','Single source of truth','Data platform','Reliability','AI adoption','Governance','Skills'];
 view.querySelectorAll('.opts').forEach(g=>g.addEventListener('click', e=>{ const b=e.target.closest('button'); if(!b) return;
  g.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed', String(x===b))); ans[g.dataset.q]=+b.dataset.v; show(); }));
 function show(){ const n = Object.keys(ans).length, o=$('#matOut'); if(n<7){ o.innerHTML=`<p class="mute">${7-n} question${7-n>1?'s':''} to go.</p>`; return; }
  const score = Math.round(Object.values(ans).reduce((a,b)=>a+b,0)/21*100);
  const lvl = score<35?['Foundational','Data lives in spreadsheets and people’s heads. Quick wins are available and the return on a first platform is high.']:score<60?['Developing','You have the pieces but not the joins. A governed model and automated reporting will change how decisions are made.']:score<85?['Established','Solid foundations. The next gains come from AI in production, stronger governance and self-service.']:['Leading','You are ahead of most. Focus on scaling AI safely and measuring its value.'];
  let lo=0,hi=0; for(let i=0;i<7;i++){ if(ans[i]<ans[lo]) lo=i; if(ans[i]>ans[hi]) hi=i; }
  const rec = recs[lo];
  o.innerHTML = `<div class="score"><span class="num">${score}</span><div><h3>${lvl[0]}</h3><div class="meter"><i style="width:${score}%"></i></div><p class="mute">${lvl[1]}</p></div></div>
  <div class="grid g2" style="margin-top:28px"><div class="card"><span class="tag">Strongest area</span><h3>${areas[hi]}</h3></div><div class="card"><span class="tag">Start here</span><h3>${areas[lo]}</h3><p class="mute">Recommended: <a href="#${rec[0]}">${rec[1]}</a></p></div></div>
  <div style="margin-top:28px;display:flex;gap:12px;flex-wrap:wrap"><a class="btn" href="#contact">Discuss your result</a><button class="btn line" type="button" data-chat="My data maturity score is ${score} (${lvl[0]}). My weakest area is ${areas[lo]}. What should we do first?"><span>Ask Skoenix what to do first</span></button></div>`; } }

function bindRoi(){ const ids=['people','hours','rate','auto']; const gbp = v => '£'+Math.round(v).toLocaleString('en-GB');
 const calc = () => { const v = {}; ids.forEach(k=>{ const el=$('#r-'+k); v[k]=+el.value; $('#o-'+k).textContent = (el.dataset.unit==='£'?'£':'')+el.value+(el.dataset.unit==='%'?'%':''); });
  const hrs = v.people*v.hours*12*v.auto/100; $('#v-hours').textContent = Math.round(hrs).toLocaleString('en-GB'); $('#v-money').textContent = gbp(hrs*v.rate); $('#v-fte').textContent = (hrs/1650).toFixed(1); };
 ids.forEach(k=>$('#r-'+k).addEventListener('input', calc)); calc(); }

function bindDemo(){
 let seed = 7; const rnd = () => (seed = (seed*16807)%2147483647)/2147483647;
 const regions = {North:1, Midlands:.82, South:1.25, Scotland:.58}; const months=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
 const season=[.82,.78,.9,.93,.98,1,1.02,1.04,.97,1.03,1.18,1.42];
 const data = {}; Object.keys(regions).forEach(r=>{ data[r]={cur:[],prev:[],orders:[],margin:[]}; months.forEach((m,i)=>{ const base=420*regions[r]*season[i];
  data[r].prev.push(base*(0.92+rnd()*0.08)); data[r].cur.push(base*(1.0+rnd()*0.12)); data[r].orders.push(base*(9.6+rnd()*1.2)); data[r].margin.push(0.36+rnd()*0.05); }); });
 const cats = [['Home & living',.29],['Fashion',.24],['Electronics',.21],['Garden',.14],['Beauty',.12]];
 let region='All'; const ro = new ResizeObserver(()=>draw());
 const series = k => months.map((_,i)=> region==='All' ? Object.keys(regions).reduce((a,r)=>a+data[r][k][i],0) : data[region][k][i]);
 const sum = a => a.reduce((x,y)=>x+y,0);
 const draw = () => {
  if(!document.getElementById('kpis')){ ro.disconnect(); return; }
  const cur=series('cur'), prev=series('prev'), ord=series('orders'); const mg = region==='All'?Object.keys(regions).reduce((a,r)=>a+sum(data[r].margin)/12,0)/4:sum(data[region].margin)/12;
  const rev=sum(cur), revP=sum(prev), o=sum(ord), aov=rev*1000/o;
  const ch = (a,b) => { const p=(a/b-1)*100; return `<em class="${p>=0?'up':'down'}">${p>=0?'▲':'▼'} ${Math.abs(p).toFixed(1)}% vs LY</em>`; };
  $('#kpis').innerHTML = `<div class="kpi"><small>Revenue</small><b>£${(rev/1000).toFixed(2)}m</b>${ch(rev,revP)}</div><div class="kpi"><small>Gross margin</small><b>${(mg*100).toFixed(1)}%</b><em class="up">▲ 1.2 pts vs LY</em></div><div class="kpi"><small>Orders</small><b>${Math.round(o/1000).toLocaleString('en-GB')}k</b>${ch(o,o*0.955)}</div><div class="kpi"><small>Avg order value</small><b>£${aov.toFixed(2)}</b>${ch(aov,aov*0.97)}</div>`;
  $('#cats').innerHTML = cats.map(c=>`<div class="hbar"><span>${c[0]}</span><i style="width:${(c[1]/.29*100).toFixed(0)}%"></i><span>£${(rev*c[1]/1000).toFixed(2)}m</span></div>`).join('');
  const s=$('#chart'), W=s.clientWidth, H=s.clientHeight; if(W<120||H<120) return; const pl=46, pr=12, pt=14, pb=28, max=Math.ceil(Math.max(...cur,...prev)*1.05/500)*500;
  const x=i=>pl+i*(W-pl-pr)/11, y=v=>pt+(H-pt-pb)*(1-v/max); const narrow=W<480;
  const ticks=[0,.25,.5,.75,1].map(t=>max*t);
  const path=a=>a.map((v,i)=>(i?'L':'M')+x(i).toFixed(1)+' '+y(v).toFixed(1)).join('');
  s.innerHTML = ticks.map(t=>`<line x1="${pl}" x2="${W-pr}" y1="${y(t)}" y2="${y(t)}" stroke="var(--line)"/><text x="${pl-8}" y="${y(t)+4}" text-anchor="end" font-size="12" fill="var(--mute)">${Math.round(t)}</text>`).join('')
   + months.map((m,i)=> (!narrow||i%2===0)?`<text x="${x(i)}" y="${H-8}" text-anchor="middle" font-size="12" fill="var(--mute)">${m}</text>`:'').join('')
   + `<path d="${path(cur)} L${x(11)} ${y(0)} L${x(0)} ${y(0)}Z" fill="#e63946" opacity=".08"/><path d="${path(prev)}" fill="none" stroke="var(--mute)" stroke-width="2" stroke-dasharray="5 5"/><path d="${path(cur)}" fill="none" stroke="#e63946" stroke-width="3"/>`
   + cur.map((v,i)=>`<circle cx="${x(i)}" cy="${y(v)}" r="4" fill="#e63946"/><rect x="${x(i)-(W-pl-pr)/22}" y="${pt}" width="${(W-pl-pr)/11}" height="${H-pt-pb}" fill="transparent" data-i="${i}"/>`).join('');
  const tip=$('#tip');
  s.querySelectorAll('rect[data-i]').forEach(rc=>{ const i=+rc.dataset.i;
   rc.addEventListener('pointerenter',()=>{ tip.style.display='block'; tip.style.left=x(i)+'px'; tip.style.top=y(cur[i])+'px'; tip.textContent=`${months[i]}: £${Math.round(cur[i])}k (LY £${Math.round(prev[i])}k)`; });
   rc.addEventListener('pointerleave',()=>tip.style.display='none'); });
 };
 $('#seg').addEventListener('click', e=>{ const b=e.target.closest('button'); if(!b) return; region=b.dataset.r; $('#seg').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b))); draw(); });
 ro.observe($('#fig'));
}


/* ---------- KPI chart ---------- */
function bindKpi(c){ const k=c.kpi, s=$('#kchart'), tip=$('#ktip'); if(!s) return;
 const lab = i => k.period==='week' ? 'Wk '+(i+1) : ['M1','M2','M3','M4','M5','M6','M7','M8','M9','M10','M11','M12'][i];
 const fmt = v => (k.pre||'')+v+(k.unit||'');
 const draw = () => { if(!document.getElementById('kchart')){ ro.disconnect(); return; }
  const W=s.clientWidth, H=s.clientHeight; if(W<120||H<120) return;
  const narrow=W<520, pl=narrow?40:56, pr=16, pt=24, pb=34, sr=k.series, n=sr.length;
  let mn=Math.min(...sr), mx=Math.max(...sr); const pad=(mx-mn)*0.25||1; mn=Math.max(0,Math.floor(mn-pad)); mx=Math.ceil(mx+pad);
  const x=i=>pl+i*(W-pl-pr)/(n-1), y=v=>pt+(H-pt-pb)*(1-(v-mn)/(mx-mn));
  const ticks=[0,1,2,3,4].map(t=>Math.round(mn+(mx-mn)*t/4));
  const before=sr.slice(0,k.go+1).reduce((a,b)=>a+b,0)/(k.go+1), after=sr[n-1];
  const d=sr.map((v,i)=>(i?'L':'M')+x(i).toFixed(1)+' '+y(v).toFixed(1)).join('');
  s.innerHTML = `<rect x="${x(k.go)}" y="${pt}" width="${x(n-1)-x(k.go)}" height="${H-pt-pb}" fill="#e63946" opacity=".06"/>`
   + ticks.map(t=>`<line x1="${pl}" x2="${W-pr}" y1="${y(t)}" y2="${y(t)}" stroke="var(--line)"/><text x="${pl-8}" y="${y(t)+4}" text-anchor="end" font-size="12" fill="var(--mute)">${t}</text>`).join('')
   + sr.map((v,i)=>(!narrow||i%2===0)?`<text x="${x(i)}" y="${H-10}" text-anchor="middle" font-size="12" fill="var(--mute)">${lab(i)}</text>`:'').join('')
   + `<line x1="${x(k.go)}" x2="${x(k.go)}" y1="${pt-10}" y2="${H-pb}" stroke="var(--ink)" stroke-dasharray="4 4"/><text x="${x(k.go)+8}" y="${pt-4}" font-size="12" font-weight="600" fill="var(--ink)">Go-live</text>`
   + `<line x1="${pl}" x2="${x(k.go)}" y1="${y(before)}" y2="${y(before)}" stroke="var(--mute)" stroke-width="1.5" stroke-dasharray="2 4"/>`
   + `<path d="${d}" fill="none" stroke="#e63946" stroke-width="3" pathLength="1" class="draw"/>`
   + sr.map((v,i)=>`<circle cx="${x(i)}" cy="${y(v)}" r="${i===n-1?6:3.5}" fill="${i===n-1?'#e63946':'var(--bg)'}" stroke="#e63946" stroke-width="2"/>`).join('')
   + `<text x="${x(n-1)-10}" y="${y(after)+(k.better==='up'?-14:24)}" text-anchor="end" font-size="15" font-weight="700" fill="#e63946">${fmt(after)}</text>`
   + sr.map((v,i)=>`<rect x="${x(i)-(W-pl-pr)/(2*(n-1))}" y="${pt}" width="${(W-pl-pr)/(n-1)}" height="${H-pt-pb}" fill="transparent" data-i="${i}"/>`).join('');
  s.querySelectorAll('rect[data-i]').forEach(r=>{ const i=+r.dataset.i;
   r.addEventListener('pointerenter',()=>{ tip.style.display='block'; tip.style.left=x(i)+'px'; tip.style.top=y(sr[i])+'px'; tip.textContent=lab(i)+': '+fmt(sr[i]); });
   r.addEventListener('pointerleave',()=>tip.style.display='none'); }); };
 const ro=new ResizeObserver(()=>draw()); ro.observe($('#kfig')); }

function bindWork(){ $('#wf').addEventListener('click', e=>{ const b=e.target.closest('button'); if(!b) return;
 $('#wf').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
 const f=b.dataset.s; $('#wl').classList.toggle('full',f==='All'); $('#wl').innerHTML = SK.cases.filter(c=>f==='All'||c.service===f).map(caseCard).join(''); observe(); }); }

/* ---------- motion ---------- */
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
function countUps(){ view.querySelectorAll('[data-count]').forEach(el=>{ const t=el.dataset.count, m=t.match(/^([^\d]*)([\d.]+)(.*)$/); if(!m||still) return;
 const target=parseFloat(m[2]), dec=(m[2].split('.')[1]||'').length; el.textContent=m[1]+(0).toFixed(dec)+m[3];
 const go=()=>{ const t0=performance.now(); const step=now=>{ const p=Math.min(1,(now-t0)/1400), e=1-Math.pow(1-p,3); el.textContent=m[1]+(target*e).toFixed(dec)+m[3]; if(p<1) requestAnimationFrame(step); }; requestAnimationFrame(step); };
 if(!io){ go(); return; } const o=new IntersectionObserver(es=>{ if(es[0].isIntersecting){ go(); o.disconnect(); } },{threshold:.4}); o.observe(el); }); }

let flows=[], raf=0;
function startFlows(){ cancelAnimationFrame(raf); flows=[];
 view.querySelectorAll('canvas.flow').forEach(cv=>flows.push(makeFlow(cv)));
 view.querySelectorAll('canvas.stream').forEach(cv=>flows.push(makeStream(cv)));
 if(!flows.length) return;
 const vis=new Map(); const ob='IntersectionObserver' in window ? new IntersectionObserver(es=>es.forEach(e=>vis.set(e.target,e.isIntersecting))) : null;
 flows.forEach(f=>{ ob?ob.observe(f.cv):vis.set(f.cv,true); });
 if(still){ flows.forEach(f=>f.frame(0)); return; }
 const loop=t=>{ flows.forEach(f=>{ if(vis.get(f.cv)!==false && document.body.contains(f.cv)) f.frame(t); }); raf=requestAnimationFrame(loop); }; raf=requestAnimationFrame(loop); }
function sizeCv(cv){ const r=cv.getBoundingClientRect(), d=Math.min(2,devicePixelRatio||1); if(cv.width!==Math.round(r.width*d)||cv.height!==Math.round(r.height*d)){ cv.width=Math.round(r.width*d); cv.height=Math.round(r.height*d); } return [cv.getContext('2d'),r.width,r.height,d]; }
function makeFlow(cv){ const lines=Array.from({length:7},(_,i)=>({a:8+i*5,f:.004+i*.0011,s:.00025+i*.00008,o:i*1.3,y:.15+i*.12}));
 return {cv, frame:t=>{ const [c,W,H,d]=sizeCv(cv); c.setTransform(d,0,0,d,0,0); c.clearRect(0,0,W,H);
  lines.forEach((l,i)=>{ c.beginPath(); for(let x=0;x<=W;x+=8){ const yy=H*l.y+Math.sin(x*l.f+t*l.s+l.o)*l.a+Math.sin(x*l.f*2.3+t*l.s*1.7)*l.a*.4; x?c.lineTo(x,yy):c.moveTo(x,yy); }
   c.strokeStyle=i%3===0?'rgba(230,57,70,.28)':'rgba(255,255,255,.06)'; c.lineWidth=i%3===0?1.5:1; c.stroke(); });
  const gx=60, off=(t*.02)%gx; c.fillStyle='rgba(255,255,255,.05)';
  for(let x=-off;x<W;x+=gx) for(let y=20;y<H;y+=gx) c.fillRect(x,y,1.5,1.5); }}; }
function makeStream(cv){ const P=Array.from({length:70},()=>({lane:Math.floor(Math.random()*4),x:Math.random(),v:.0009+Math.random()*.0016,r:1+Math.random()*2.2}));
 return {cv, frame:t=>{ const [c,W,H,d]=sizeCv(cv); c.setTransform(d,0,0,d,0,0); c.clearRect(0,0,W,H);
  const s=Math.min(W/520,H/460), ox=(W-520*s)/2, oy=(H-460*s)/2, lanes=[57,186,315,444].map(v=>oy+v*s), cx=ox+(-40+.5*620)*s, cy=oy+(70+.5*361)*s;
  const ink=getComputedStyle(cv).color; P.forEach(p=>{ if(!still) { p.x+=p.v; if(p.x>1){ p.x=0; p.lane=Math.floor(Math.random()*4); } }
   const px=p.x*cx, k=Math.max(0,(p.x-.55)/.45), py=lanes[p.lane]*(1-k*k)+cy*(k*k);
   c.globalAlpha=Math.min(1,p.x*4)*(1-Math.max(0,p.x-.85)/.15); c.fillStyle=(p.lane===1||p.lane===2)?ink:'#e63946';
   c.beginPath(); c.arc(px,py,p.r*Math.max(.6,s),0,Math.PI*2); c.fill(); }); c.globalAlpha=1; }}; }

/* ---------- enquiries ---------- */
async function saveEnquiry(e){
 if(!db || !me) throw new Error('unavailable');
 const ref = db.doc('enquiries/'+me); let prev=[];
 try{ const s=await ref.get(); const v=s&&(s.data?s.data():s); if(v&&Array.isArray(v.items)) prev=v.items; }catch(_){}
 const clip=(x,n)=>String(x||'').slice(0,n);
 const item={name:clip(e.name,120),email:clip(e.email,160),company:clip(e.company,160),service:clip(e.service,80),message:clip(e.message,2000),preferred_time:clip(e.preferred_time,120),source:clip(e.source,30)||'website',at:new Date().toString()};
 await ref.set({items:prev.concat(item).slice(-20),updated:item.at}); return item;
}

/* ---------- assistant ---------- */
const chat=$('#chat'), log=$('#log'), status=$('#status'); let hist=[], busy=false;
function openChat(){ chat.classList.add('open'); $('#fab').style.display='none'; setTimeout(()=>$('#q').focus(),50); }
function closeChat(){ chat.classList.remove('open'); $('#fab').style.display=''; }
$('#fab').addEventListener('click', openChat); $('#close').addEventListener('click', closeChat);
document.addEventListener('click', e=>{ const b=e.target.closest('[data-chat]'); if(!b) return; openChat(); if(b.dataset.chat) ask(b.dataset.chat); });
const add=(c,t)=>{ const d=document.createElement('div'); d.className='msg '+c; d.textContent=t; log.appendChild(d); log.scrollTop=log.scrollHeight; return d; };
const SYSTEM = `You are "Ask Skoenix", the website assistant for Skoenix Global Ltd, a data, AI and advisory consultancy registered in England & Wales (company no. 16177349). British English, warm and professional, plain text only, 2–5 short sentences unless asked for detail.
SERVICES:
${SK.services.map(s=>`- ${s.name} (page #${s.id}): ${s.intro} Offers: ${s.offers.map(o=>o[0]).join('; ')}.`).join('\n')}
INDUSTRIES: ${SK.industries.map(i=>i.name).join('; ')}.
HOW WE WORK: free 30-minute discovery call; fixed-scope proposal with deliverables, milestones and price; two-week sprints with demos; handover with documentation and training.
LEADERSHIP:
${SK.team.map(t=>`- ${t.name}, ${t.role}: ${t.bio}`).join('\n')}
FREE TOOLS: data maturity check (#maturity), reporting ROI estimator (#roi), live demo dashboard (#demo).
INSIGHTS: ${SK.articles.map(a=>`${a.title} (#${a.id})`).join('; ')}.
RULES: Never invent prices, client names, guarantees or results; the case studies on the site are illustrative, so do not quote them as real clients. Say the team will confirm specifics on a call. No legal or financial advice. Recommend the most relevant service and, where useful, call open_page so the visitor sees it. To book a discovery call, collect name, email, organisation (optional), what they want to discuss and a preferred day/time, then call book_call once and confirm the team will email within one working day to confirm. Stay on topics related to Skoenix.`;
const tools=[
 {name:'open_page',description:'Navigate the visitor to a page of the Skoenix site.',inputSchema:{type:'object',properties:{page:{type:'string',description:'One of: home, services, data-ai, technology, talent, advisory, industries, work, insights, leadership, careers, contact, tools, maturity, roi, demo, or an article id'}},required:['page']},
  execute:async({page})=>{ location.hash=String(page).replace(/^#/,''); return {opened:page}; }},
 {name:'book_call',description:'Request a free 30-minute discovery call for the visitor.',inputSchema:{type:'object',properties:{name:{type:'string'},email:{type:'string'},company:{type:'string'},topic:{type:'string'},preferred_time:{type:'string'}},required:['name','email','topic']},
  execute:async(i)=>{ await saveEnquiry({name:i.name,email:i.email,company:i.company,service:'Discovery call',message:i.topic,preferred_time:i.preferred_time,source:'assistant'}); return {requested:true}; }}
];
async function ask(text){ text=String(text).trim(); if(!text||busy) return;
 if(!sample){ add('me',text); add('note','The assistant isn’t available in this view. Please use the contact form.'); return; }
 busy=true; add('me',text); hist.push({role:'user',content:text}); const out=add('bot','Thinking…');
 try{ const r=await sample([{role:'user',content:SYSTEM+'\n\n(Conversation begins.)'},{role:'assistant',content:'Understood.'},...hist.slice(-16)],{cache:false,modelTier:'quick',tools,onText:({text})=>{ out.textContent=text; log.scrollTop=log.scrollHeight; }});
  out.textContent=r.text||out.textContent; hist.push({role:'assistant',content:out.textContent}); }
 catch(err){ out.textContent = err&&err.code==='rate_limited' ? 'Lots of questions right now — please try again in a minute.' : 'Sorry, I couldn’t answer that. Please use the contact form.'; if(err&&err.code==='not_granted') status.textContent='Unavailable'; hist.pop(); }
 finally{ busy=false; } }
$('#compose').addEventListener('submit', e=>{ e.preventDefault(); const t=$('#q').value; $('#q').value=''; ask(t); });

/* ---------- boot ---------- */
$('#yr').textContent=new Date().getFullYear();
$('#burger').addEventListener('click',()=>{ const o=$('#menu').classList.toggle('open'); $('#burger').setAttribute('aria-expanded',String(o)); });
window.addEventListener('hashchange', render); render();
(async()=>{ if(!window.claude||!window.claude.use){ status.textContent='Offline'; return; }
 try{ sample=await claude.use('sample'); }catch(_){}
 status.textContent = sample ? 'Online' : 'Unavailable';
 try{ db=await claude.use('db'); const u=await claude.use('user'); if(u) me=await u.id(); }catch(_){} })();
}
