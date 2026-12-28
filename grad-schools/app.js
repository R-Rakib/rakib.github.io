const $=s=>document.querySelector(s), KEY="gradplan1";
let store={};try{store=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(store))}catch(e){}};
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const ext=(t,u)=>`<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>`;
const STAT=["Not started","Reading papers","Emailed","Replied","Applying","Not pursuing"];
const FUND={open:"Funding advertised",likely:"Signs of funding",unknown:"Funding not stated"};
const FIT={3:"Close match",2:"Good match",1:"Ambitious"};
$("#checked").textContent=CHECKED;

const day=864e5,ms=s=>Date.parse(s+"T00:00:00Z"),n0=new Date(),today=Date.UTC(n0.getFullYear(),n0.getMonth(),n0.getDate());
const fmt=s=>new Date(ms(s)).toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"});
const left=s=>{const d=Math.round((ms(s)-today)/day);return d<0?"closed":d===0?"today":d===1?"1 day left":d+" days left"};

// latest openings
$("#nchecked").textContent=fmt(NEWS_CHECKED);
const tl=()=>store.tl||(store.tl=[]),has=u=>tl().some(t=>t.key===u);
function drawN(){const L=$("#nl").value&&new RegExp($("#nl").value,"i"),all=$("#ns").value==="all";
 const s=NEWS.filter(x=>(!L||L.test(x.level))&&(all||!x.deadline||ms(x.deadline)>=today)).sort((a,b)=>(a.deadline||"9")<(b.deadline||"9")?-1:1);
 $("#news").innerHTML=s.map(x=>`<article class="n"><div><h3>${ext(x.title,x.url)}</h3><p>${esc(x.where)}</p></div><div class="nn">${esc(x.note)}</div><div><b>${x.deadline?fmt(x.deadline):"No single date"}</b><br>${x.deadline?left(x.deadline):"Check the page"}${x.added>"2026-12-28"&&today-ms(x.added)<14*day?'<br><span class="new">New</span>':""}</div><div>${x.deadline&&ms(x.deadline)>=today?`<button type="button" data-add="${esc(x.title)}"${has(x.title)?" disabled":""}>${has(x.title)?"On my timeline":"Add to my timeline"}</button>`:""}</div></article>`).join("")||"<p>Nothing open at this level. Choose another level or show closed ones.</p>"}
["#nl","#ns"].forEach(i=>$(i).addEventListener("input",drawN));
$("#news").addEventListener("click",e=>{const k=e.target.dataset.add;if(!k)return;const x=NEWS.find(v=>v.title===k);tl().push({id:Date.now(),key:k,title:x.title,to:x.deadline,from:""});save();drawN();drawT()});

// my timeline
let edit=null;
function drawT(){const t=[...tl()].sort((a,b)=>a.to<b.to?-1:1);$("#tx").hidden=!t.length;
 if(!t.length){$("#tl").innerHTML='<p class="empty">Nothing here yet. Add your first date above.</p>';return}
 const st=s=>s.from||s.to,lo=new Date(Math.min(...t.map(s=>ms(st(s))),today)),hi=new Date(Math.max(...t.map(s=>ms(s.to)),today));
 const A=Date.UTC(lo.getUTCFullYear(),lo.getUTCMonth(),1),M=Math.max(3,(hi.getUTCFullYear()-lo.getUTCFullYear())*12+hi.getUTCMonth()-lo.getUTCMonth()+1),B=Date.UTC(lo.getUTCFullYear(),lo.getUTCMonth()+M,1),pc=x=>(x-A)/(B-A)*100;
 const step=Math.ceil(M/12),mon=[...Array(M)].map((_,i)=>i%step?"<span></span>":`<span>${new Date(Date.UTC(lo.getUTCFullYear(),lo.getUTCMonth()+i,1)).toLocaleDateString("en-GB",{month:"short",timeZone:"UTC",...(i===0||(lo.getUTCMonth()+i)%12===0?{year:"numeric"}:{})})}</span>`).join("");
 $("#tl").innerHTML=`<div class="gantt" tabindex="0" role="region" aria-label="My timeline" style="--m:${M}"><div class="gi"><div class="g months"><span></span><div class="track">${mon}</div><span></span></div>`+t.map(s=>{const l=pc(ms(st(s))),r=pc(ms(s.to)+day),pos=l>55?`right:${Math.max(0,100-r)}%`:`left:${l}%`;
  return `<div class="g"><span class="tn">${esc(s.title)}</span><div class="track"><div class="now" style="left:${pc(today)}%"></div><div class="bar listed" style="left:${l}%;width:${r-l}%"></div><div class="lab" style="${pos}"><b>${s.from?fmt(s.from)+" to ":""}${fmt(s.to)}</b> <span>${left(s.to).replace("closed","past")}</span></div></div><span class="ed"><button type="button" class="plain" data-e="${s.id}" aria-label="Edit ${esc(s.title)}">Edit</button><button type="button" class="plain" data-x="${s.id}" aria-label="Remove ${esc(s.title)}">Remove</button></span></div>`}).join("")+"</div></div>"}
const reset=()=>{edit=null;$("#tf").reset();$("#ts").textContent="Add date";$("#tc").hidden=true};
$("#tf").addEventListener("submit",e=>{e.preventDefault();const v={title:$("#tt").value.trim(),from:$("#ta").value,to:$("#tb").value};if(!v.title)return;if(v.from&&v.from>v.to){$("#tm").textContent="The start date is after the end date. Change one of them.";return}if(v.from===v.to)v.from="";
 if(edit)Object.assign(tl().find(s=>s.id===edit),v);else tl().push({id:Date.now(),...v});$("#tm").textContent=(edit?"Updated ":"Added ")+v.title;reset();save();drawT();drawN()});
$("#tc").onclick=reset;
$("#tl").addEventListener("click",e=>{const d=e.target.dataset;if(d.x){store.tl=tl().filter(s=>s.id!=d.x);if(edit==d.x)reset();$("#tm").textContent="Removed";save();drawT();drawN()}if(d.e){const s=tl().find(s=>s.id==d.e);edit=s.id;$("#tt").value=s.title;$("#ta").value=s.from;$("#tb").value=s.to;$("#ts").textContent="Save change";$("#tc").hidden=false;$("#tt").focus()}});
$("#ics").onclick=()=>{const c=s=>s.replace(/-/g,""),nx=s=>new Date(ms(s)+day).toISOString().slice(0,10),x=s=>s.replace(/([\\;,])/g,"\\$1");const b=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//grad planner//EN",...tl().flatMap(s=>["BEGIN:VEVENT","UID:"+s.id+"@gradplanner","DTSTAMP:"+c(new Date().toISOString().slice(0,19)).replace(/:/g,"")+"Z","DTSTART;VALUE=DATE:"+c(s.from||s.to),"DTEND;VALUE=DATE:"+c(nx(s.to)),"SUMMARY:"+x(s.title),"END:VEVENT"]),"END:VCALENDAR"].join("\r\n");
 const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([b],{type:"text/calendar"}));a.download="my-timeline.ics";a.click()};
drawN();drawT();

// professors
[...new Set(PROFS.map(p=>p.country))].sort().forEach(c=>$("#fc").add(new Option(c,c)));STAT.forEach(s=>$("#fs").add(new Option(s,s)));
const stat=p=>store["s_"+p.id]||STAT[0];
function row(p){const q=encodeURIComponent(p.name+" "+p.uni);
 const L=[p.profile&&["University profile",p.profile],p.site&&["Website",p.site],[p.scholar?"Google Scholar":"Search Google Scholar",p.scholar||"https://scholar.google.com/scholar?q="+encodeURIComponent('author:"'+p.name+'"')],["Search ResearchGate","https://www.researchgate.net/search/researcher?q="+encodeURIComponent(p.name)],p.orcid&&["ORCID",p.orcid]].filter(Boolean);
 return `<details class="p" data-id="${p.id}"><summary><span class="nm">${esc(p.name)}</span><span class="un">${esc(p.uni)}, ${esc(p.country)}</span><span class="fit"><i style="--w:${p.fit/3*100}%"></i>${FIT[p.fit]}</span><span class="tag ${p.funding}">${FUND[p.funding]}</span><span class="st">${stat(p)}</span></summary>
 <div class="body"><div><p>${esc(p.title)}, ${esc(p.dept)}</p>${p.warn?`<p class="warn">${esc(p.warn)}</p>`:""}<h3>Why this match</h3><p>${esc(p.why)}</p><h3>Research areas</h3><p>${esc(p.interests.join(", "))}</p><h3>Funding</h3><p>${esc(p.fundNote)}</p><h3>Degrees to ask about</h3><p>${esc(p.degree.join(", "))}</p></div>
 <div><h3>Email</h3><p>${p.email?`<a href="mailto:${esc(p.email)}">${esc(p.email)}</a>`:"Not found. Look on the profile or ask the department."}</p><h3>Pages</h3><p class="links">${L.map(l=>ext(...l)).join("")}</p>
 <label>My status<select data-s="${p.id}">${STAT.map(s=>`<option${s===stat(p)?" selected":""}>${s}</option>`).join("")}</select></label><label>My notes<textarea rows="3" data-n="${p.id}">${esc(store["n_"+p.id])}</textarea></label>
 ${p.noDraft?"":`<button type="button" data-d="${p.id}">Draft an email</button>`}<p class="small" style="margin-top:.9rem">Sources: ${p.src.map(s=>ext(...s)).join("")}</p></div></div></details>`}
const shown=()=>{const q=$("#q").value.toLowerCase().trim();return PROFS.filter(p=>(!$("#fc").value||p.country===$("#fc").value)&&(!$("#ff").value||p.funding===$("#ff").value)&&(!$("#fs").value||stat(p)===$("#fs").value)&&(!q||JSON.stringify(p).toLowerCase().includes(q))).sort((a,b)=>b.fit-a.fit)};
function draw(){const s=shown();$("#profs").innerHTML=s.map(row).join("");$("#count").textContent=s.length?`${s.length} of ${PROFS.length} professors`:"No professors match. Clear a filter or try a broader word."}
["#q","#fc","#ff","#fs"].forEach(i=>$(i).addEventListener("input",draw));draw();
$("#profs").addEventListener("input",e=>{const t=e.target;if(t.dataset.s){store["s_"+t.dataset.s]=t.value;t.closest("details").querySelector(".st").textContent=t.value}if(t.dataset.n)store["n_"+t.dataset.n]=t.value;save()});
$("#csv").onclick=()=>{const c=v=>`"${String(v??"").replace(/"/g,'""')}"`,rows=[["Name","University","Country","Email","Research areas","Funding","Funding note","Profile","Status","Notes"],...shown().map(p=>[p.name,p.uni,p.country,p.email||"",p.interests.join("; "),FUND[p.funding],p.fundNote,p.profile||p.site||"",stat(p),store["n_"+p.id]])];
 const a=document.createElement("a");a.href=URL.createObjectURL(new Blob(["\ufeff"+rows.map(r=>r.map(c).join(",")).join("\r\n")],{type:"text/csv"}));a.download="professors.csv";a.click()};

// email draft
let cur;const fill=()=>{const last=cur.name.split(" ").pop(),deg=$("#dp").value;$("#ds").value=cur.subject||"Prospective graduate student in supply chain optimization";
$("#db").value=`Dear Professor ${last},

I am Riasad Rahman Rakib, a final-year Industrial and Production Engineering student at Rajshahi University of Engineering and Technology (RUET), Bangladesh, graduating in February 2027. ${cur.hook}

[Add one sentence here about a specific paper of theirs that you have read, and what it made you want to ask.]

Two pieces of my work are relevant. I built a two-stage clustered MILP in Gurobi for waste collection in Rajshahi, with modeled cost savings of 10.76% to 17.52% against fixed routes. I am also writing my thesis on resilient and sustainable network design for the garment sector.

Do you expect to take a student for ${deg} in the coming intakes? If so, I would be glad to send a short research proposal. My CV is attached.

Thank you for your time.

Riasad Rahman Rakib
Department of Industrial and Production Engineering, RUET`};
$("#profs").addEventListener("click",e=>{const d=e.target.dataset.d;if(!d)return;cur=PROFS.find(p=>p.id===d);$("#dt").textContent="Email to "+cur.name;$("#dn").textContent=(cur.email?"Send to "+cur.email+". ":"Find the address on the profile page first. ")+"Replace the bracketed line before sending.";$("#cs").textContent="";fill();$("#dlg").showModal()});
$("#dp").onchange=fill;
$("#copy").onclick=async()=>{const t="Subject: "+$("#ds").value+"\n\n"+$("#db").value;try{await navigator.clipboard.writeText(t);$("#cs").textContent="Email copied"}catch(e){$("#db").select();$("#cs").textContent="Select the text and copy it"}};

// funding
const FS={open:["Open now","open"],soon:["Next round not announced","likely"],closed:["Closed","closed"],later:["Needs work experience",""]},host=u=>new URL(u).hostname.replace("www.","");
$("#funds").innerHTML=FUNDING.map(f=>`<article class="f"><div><h3>${esc(f.name)}</h3><p>${esc(f.where)}<br>${esc(f.level)}</p><span class="tag ${FS[f.status][1]}">${FS[f.status][0]}</span></div><div><p><b>Covers</b><br>${esc(f.covers)}</p><p><b>When</b><br>${esc(f.when)}</p></div><div><p><b>You need</b><br>${esc(f.need)}</p>${f.note?`<p>${esc(f.note)}</p>`:""}<p class="small">${f.src.map(u=>ext(host(u),u)).join("")}</p></div></article>`).join("");

// costs
const COST=[["English test","Check the current fee"],["GRE, if needed","Check the current fee"],["Regina application fee","CAD 125"],["Other application fees","Set by each university"],["US SEVIS fee","USD 350"],["US visa application fee","USD 185"],["US visa integrity fee","USD 250 in law, reported as not yet collected in October 2026"],["Transcripts and courier","Depends on the university"],["Flight and first month","Your estimate"]];
$("#cost tbody").innerHTML=COST.map((c,i)=>`<tr><th>${c[0]}</th><td>${c[1]}</td><td><input type="number" min="0" aria-label="${c[0]}, how many" data-c="q${i}" value="${store["q"+i]??1}"></td><td><input type="number" min="0" aria-label="${c[0]}, cost in taka" data-c="c${i}" value="${store["c"+i]??""}" placeholder="0"></td></tr>`).join("");
const sum=()=>$("#total").textContent="BDT "+COST.reduce((a,_,i)=>a+(+$(`[data-c=q${i}]`).value||0)*(+$(`[data-c=c${i}]`).value||0),0).toLocaleString("en-IN");
$("#cost").addEventListener("input",e=>{store[e.target.dataset.c]=e.target.value;save();sum()});sum();

// departments
const NF=DEPTS.reduce((a,d)=>a+d.f.length,0);
$("#sum").textContent=`${DEPTS.length} departments in ${new Set(DEPTS.map(d=>d.country)).size} countries and territories, ${NF} faculty, ${PROFS.length} closest matches and ${FUNDING.length} funding routes for an engineer from Bangladesh.`;
[...new Set(DEPTS.map(d=>d.country))].sort().forEach(c=>$("#dc").add(new Option(c,c)));
function drawD(){const q=$("#dq").value.toLowerCase().trim(),su=$("#dsu").value&&new RegExp($("#dsu").value,"i"),c=$("#dc").value;let n=0,out="";
 DEPTS.forEach(d=>{if(c&&d.country!==c)return;const dm=q&&(d.uni+" "+d.dept+" "+d.country).toLowerCase().includes(q);
  const f=d.f.filter(p=>(!su||su.test(p.areas))&&(!q||dm||(p.name+" "+p.areas).toLowerCase().includes(q)));if(!f.length)return;n+=f.length;
  out+=`<details class="p d"${q||su?" open":""}><summary><span class="nm">${esc(d.uni)}</span><span class="un">${esc(d.dept)}, ${esc(d.country)}</span><span class="tag ${d.tag}">${esc(d.status)}</span><span class="st">${f.length} faculty</span></summary><div class="db"><p>${esc(d.note)}</p><p class="small">${ext("Department page",d.url)}${d.src.map(s=>ext(...s)).join("")}</p><ul class="fl">${f.map(p=>`<li><div><b>${esc(p.name)}</b><br>${esc(p.title)}</div><div>${esc(p.areas)||'<span class="small">Areas not listed</span>'}</div><div>${p.email?`<a href="mailto:${esc(p.email)}">${esc(p.email)}</a>`:'<span class="small">Email on profile</span>'}${p.title==="Lab professor"?"":"<br>"+ext("Search Scholar","https://scholar.google.com/scholar?q="+encodeURIComponent('author:"'+p.name+'" '+d.uni))}</div></li>`).join("")}</ul></div></details>`});
 $("#depts").innerHTML=out;$("#dcount").textContent=n?`${n} of ${NF} faculty`:"No faculty match. Clear a filter or try a broader word."}
["#dq","#dsu","#dc"].forEach(i=>$(i).addEventListener("input",drawD));drawD();
