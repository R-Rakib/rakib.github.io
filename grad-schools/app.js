const $=s=>document.querySelector(s), KEY="gradplan1";
let store={};try{store=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(store))}catch(e){}};
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const ext=(t,u)=>`<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>`;
const STAT=["Not started","Reading papers","Emailed","Replied","Applying","Not pursuing"];
const FUND={open:"Funding advertised",likely:"Signs of funding",unknown:"Funding not stated"};
const FIT={3:"Close match",2:"Good match",1:"Ambitious"};
$("#checked").textContent=CHECKED;

// windows chart
const A=Date.UTC(2027,0,1),B=Date.UTC(2028,0,1),day=864e5,ms=s=>Date.parse(s+"T00:00:00Z"),pc=t=>Math.min(100,Math.max(0,(t-A)/(B-A)*100));
const n=new Date(),today=Date.UTC(n.getFullYear(),n.getMonth(),n.getDate());
const fmt=s=>new Date(ms(s)).toLocaleDateString("en-GB",{day:"numeric",month:"long",timeZone:"UTC"});
$("#gantt").innerHTML=`<div class="gi"><div class="g months"><span></span><div class="track">${"Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ").map(m=>`<span>${m}</span>`).join("")}</div></div>`+
WINDOWS.map(w=>{const l=pc(ms(w.from)),r=pc(ms(w.to)),d=Math.round((ms(w.to)-today)/day),st=ms(w.from)>today;
 const left=d<0?"closed":st?`${fmt(w.from)} to ${fmt(w.to)}`:`${fmt(w.to)}, ${d===0?"closes today":d+(d===1?" day":" days")+" left"}`;
 const pos=l>45?`right:${100-r}%`:`left:${l}%`;
 return `<div class="g">${ext(w.name,w.url)}<div class="track"><div class="bar ${w.kind}" style="left:${l}%;width:${r-l}%"></div><div class="lab" style="${pos}"><b>${left}</b> <span>${esc(w.note)}</span></div></div></div>`}).join("")+`</div>`;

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
const FS={open:["Open now","open"],soon:["Opening soon","likely"],closed:["Closed, plan for next round","closed"],later:["After work experience",""]},host=u=>new URL(u).hostname.replace("www.","");
$("#funds").innerHTML=FUNDING.map(f=>`<article class="f"><div><h3>${esc(f.name)}</h3><p>${esc(f.where)}<br>${esc(f.level)}</p><span class="tag ${FS[f.status][1]}">${FS[f.status][0]}</span></div><div><p><b>Covers</b><br>${esc(f.covers)}</p><p><b>When</b><br>${esc(f.when)}</p></div><div><p><b>You need</b><br>${esc(f.need)}</p>${f.note?`<p>${esc(f.note)}</p>`:""}<p class="small">${f.src.map(u=>ext(host(u),u)).join("")}</p></div></article>`).join("");

// costs
const COST=[["English test","Check the current fee"],["GRE, if needed","Check the current fee"],["Regina application fee","CAD 125"],["Other application fees","Set by each university"],["US SEVIS fee","USD 350"],["US visa application fee","USD 185"],["US visa integrity fee","USD 250 in law, reported as not yet collected in October 2026"],["Transcripts and courier","Depends on the university"],["Flight and first month","Your estimate"]];
$("#cost tbody").innerHTML=COST.map((c,i)=>`<tr><th>${c[0]}</th><td>${c[1]}</td><td><input type="number" min="0" aria-label="${c[0]}, how many" data-c="q${i}" value="${store["q"+i]??1}"></td><td><input type="number" min="0" aria-label="${c[0]}, cost in taka" data-c="c${i}" value="${store["c"+i]??""}" placeholder="0"></td></tr>`).join("");
const sum=()=>$("#total").textContent="BDT "+COST.reduce((a,_,i)=>a+(+$(`[data-c=q${i}]`).value||0)*(+$(`[data-c=c${i}]`).value||0),0).toLocaleString("en-IN");
$("#cost").addEventListener("input",e=>{store[e.target.dataset.c]=e.target.value;save();sum()});sum();

// plan
$("#steps").innerHTML=PLAN.map(p=>`<li><label><input type="checkbox" data-p="${p.id}"${store[p.id]?" checked":""}><b>${p.by}</b><span>${esc(p.text)}</span></label></li>`).join("");
$("#steps").addEventListener("change",e=>{store[e.target.dataset.p]=e.target.checked;save()});

// departments
const NF=DEPTS.reduce((a,d)=>a+d.f.length,0);
$("#sum").textContent=`${DEPTS.length} departments with ${NF} faculty, ${PROFS.length} closest matches, and ${FUNDING.length} funding routes for an engineer from Bangladesh.`;
[...new Set(DEPTS.map(d=>d.country))].sort().forEach(c=>$("#dc").add(new Option(c,c)));
function drawD(){const q=$("#dq").value.toLowerCase().trim(),su=$("#dsu").value&&new RegExp($("#dsu").value,"i"),c=$("#dc").value;let n=0,out="";
 DEPTS.forEach(d=>{if(c&&d.country!==c)return;const dm=q&&(d.uni+" "+d.dept+" "+d.country).toLowerCase().includes(q);
  const f=d.f.filter(p=>(!su||su.test(p.areas))&&(!q||dm||(p.name+" "+p.areas).toLowerCase().includes(q)));if(!f.length)return;n+=f.length;
  out+=`<details class="p d"${q||su?" open":""}><summary><span class="nm">${esc(d.uni)}</span><span class="un">${esc(d.dept)}, ${esc(d.country)}</span><span class="tag ${d.tag}">${esc(d.status)}</span><span class="st">${f.length} faculty</span></summary><div class="db"><p>${esc(d.note)}</p><p class="small">${ext("Department page",d.url)}${d.src.map(s=>ext(...s)).join("")}</p><ul class="fl">${f.map(p=>`<li><div><b>${esc(p.name)}</b><br>${esc(p.title)}</div><div>${esc(p.areas)||'<span class="small">Areas not listed</span>'}</div><div>${p.email?`<a href="mailto:${esc(p.email)}">${esc(p.email)}</a>`:'<span class="small">Email on profile</span>'}<br>${ext("Search Scholar","https://scholar.google.com/scholar?q="+encodeURIComponent('author:"'+p.name+'" '+d.uni))}</div></li>`).join("")}</ul></div></details>`});
 $("#depts").innerHTML=out;$("#dcount").textContent=n?`${n} of ${NF} faculty`:"No faculty match. Clear a filter or try a broader word."}
["#dq","#dsu","#dc"].forEach(i=>$(i).addEventListener("input",drawD));drawD();
