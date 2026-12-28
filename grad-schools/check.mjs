// Run: node grad-schools/check.mjs   Checks the data files before publishing.
import fs from "node:fs";import vm from "node:vm";
const dir=new URL(".",import.meta.url).pathname,ctx=vm.createContext({});
for(const f of ["data.js","news.js","departments.js"])vm.runInContext(fs.readFileSync(dir+f,"utf8"),ctx,{filename:f});
const {PROFS,FUNDING,NEWS,NEWS_CHECKED,DEPTS}=vm.runInContext("({PROFS,FUNDING,NEWS,NEWS_CHECKED,DEPTS})",ctx),bad=[],D=/^\d{4}-\d\d-\d\d$/,U=/^https:\/\//,E=/^[^\s@]+@[^\s@]+\.[a-z]+$/i;
const need=(o,k,w)=>k.forEach(x=>o[x]===undefined&&bad.push(`${w}: missing ${x}`)),dup=(a,w)=>a.forEach((x,i)=>a.indexOf(x)!==i&&bad.push(`${w}: duplicate ${x}`));
if(!D.test(NEWS_CHECKED))bad.push("NEWS_CHECKED");
NEWS.forEach(x=>{need(x,["added","title","where","level","deadline","note","url"],x.title);if(!D.test(x.added)||(x.deadline&&!D.test(x.deadline))||!U.test(x.url))bad.push(x.title+": date or url")});
PROFS.forEach(p=>{need(p,["id","name","title","uni","dept","country","degree","fit","interests","why","funding","fundNote","src"],p.name);if(!["open","likely","unknown"].includes(p.funding)||(p.email&&!E.test(p.email))||p.src.some(s=>!U.test(s[1]))||(!p.noDraft&&!p.hook))bad.push(p.name+": value")});
FUNDING.forEach(f=>{need(f,["name","where","level","status","covers","need","when","note","src"],f.name);if(!["open","soon","closed","later"].includes(f.status)||f.src.some(u=>!U.test(u)))bad.push(f.name+": value")});
DEPTS.forEach(d=>d.f.forEach(p=>{if(!p.name||p.areas===undefined||(p.email&&!E.test(p.email)))bad.push(d.uni+": "+p.name)}));
dup(NEWS.map(x=>x.title),"news");dup(PROFS.map(x=>x.id),"profs");dup(FUNDING.map(x=>x.name),"funding");dup(DEPTS.map(x=>x.uni),"departments");
if(bad.length){console.error(bad.join("\n"));process.exit(1)}
console.log(`ok: ${NEWS.length} openings, ${PROFS.length} professors, ${FUNDING.length} funding routes, ${DEPTS.length} departments, ${DEPTS.reduce((a,d)=>a+d.f.length,0)} faculty`);
