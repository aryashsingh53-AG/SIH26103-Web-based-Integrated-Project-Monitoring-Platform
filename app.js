const KEY="sih26103-projects";
const day=864e5, today=()=>Date.now();
const seed=()=>{const d=n=>new Date(today()+n*day).toISOString().slice(0,10);return[
 {id:1,name:"Smart Water Pipeline Upgrade",dept:"Public Works",start:d(-200),end:d(60),budget:480,spent:320,progress:72,ms:[["Survey and design",1,d(-150)],["Procurement",1,d(-90)],["Trenching phase 1",1,d(-20)],["Trenching phase 2",0,d(20)],["Commissioning",0,d(60)]]},
 {id:2,name:"District Hospital Digitisation",dept:"Health",start:d(-120),end:d(90),budget:210,spent:140,progress:38,ms:[["Vendor selection",1,d(-90)],["Pilot ward rollout",1,d(-30)],["Full rollout",0,d(50)],["Staff training",0,d(85)]]},
 {id:3,name:"Rural Road Connectivity Phase 3",dept:"Rural Development",start:d(-300),end:d(-10),budget:900,spent:905,progress:100,ms:[["Land clearance",1,d(-250)],["Base layer",1,d(-150)],["Surfacing",1,d(-30)]]},
 {id:4,name:"Solar Street Lighting",dept:"Energy",start:d(-150),end:d(30),budget:150,spent:60,progress:35,ms:[["Site selection",1,d(-120)],["Panel installation",0,d(-5)],["Grid linking",0,d(30)]]}
]};
let data=load(),sel=null;
function load(){try{const s=localStorage.getItem(KEY);if(s)return JSON.parse(s)}catch(e){}return seed()}
function persist(){try{localStorage.setItem(KEY,JSON.stringify(data))}catch(e){}}
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const fmtD=s=>new Date(s).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"});

function planned(p){const a=new Date(p.start).getTime(),b=new Date(p.end).getTime();return Math.max(0,Math.min(100,(today()-a)/(b-a)*100))}
function status(p){
  if(p.progress>=100)return["Completed","s-done"];
  const late=today()>new Date(p.end).getTime(), gap=planned(p)-p.progress;
  if(late||gap>20)return["Delayed","s-late"];
  if(gap>8||p.spent>p.budget)return["At risk","s-risk"];
  return["On track","s-on"];
}
function render(){
  const total=data.reduce((a,p)=>a+p.budget,0),spent=data.reduce((a,p)=>a+p.spent,0);
  const st=data.map(p=>status(p)[0]),c=k=>st.filter(x=>x===k).length;
  const avg=data.length?Math.round(data.reduce((a,p)=>a+p.progress,0)/data.length):0;
  $("kpis").innerHTML=[[data.length,"Projects"],[avg+"%","Average progress"],[c("On track"),"On track"],[c("At risk"),"At risk"],[c("Delayed"),"Delayed"],[`<span style="font-size:inherit;color:inherit">₹${spent}L of ${total}L</span>`,"Budget spent"]]
    .map(([n,l],i)=>`<div class="kpi"><b${i===5?' class="sm"':""}>${n}</b><span>${l}</span></div>`).join("");
  const q=$("q").value.toLowerCase(),f=$("fs").value;
  const list=data.filter(p=>(p.name+p.dept).toLowerCase().includes(q)&&(!f||status(p)[0]===f));
  $("rows").innerHTML=list.length?list.map(p=>{const[s,cl]=status(p);
    return `<tr tabindex="0" data-id="${p.id}"><td><b>${esc(p.name)}</b></td><td>${esc(p.dept)}</td><td>${fmtD(p.end)}</td>
    <td><div class="meter" title="${p.progress}% done, ${Math.round(planned(p))}% planned"><i style="width:${p.progress}%"></i><em style="left:${planned(p)}%"></em></div><small>${p.progress}%</small></td>
    <td>${Math.round(p.spent/p.budget*100)}%</td><td><span class="pill ${cl}">${s}</span></td></tr>`}).join("")
    :`<tr><td colspan="6" class="empty">No projects match. Clear the filter or add a project.</td></tr>`;
  timeline();chart();detail();
}
function chart(){
  const g={};data.forEach(p=>{g[p.dept]=g[p.dept]||{b:0,s:0};g[p.dept].b+=p.budget;g[p.dept].s+=p.spent});
  const k=Object.keys(g);if(!k.length){$("chart").innerHTML='<div class="empty">No data yet.</div>';return}
  const max=Math.max(...k.map(x=>Math.max(g[x].b,g[x].s))),h=34,W=520;
  $("chart").innerHTML=`<div class="scroll"><svg viewBox="0 0 ${W} ${k.length*h+22}" width="100%" role="img" aria-label="Budget versus spent by department">`+
  k.map((d,i)=>{const y=i*h+4,bw=g[d].b/max*300,sw=g[d].s/max*300;
   return `<text x="0" y="${y+12}">${esc(d)}</text><rect x="130" y="${y}" width="${bw}" height="11" fill="var(--line)" rx="2"/><rect x="130" y="${y+13}" width="${sw}" height="11" fill="${g[d].s>g[d].b?"var(--bad)":"var(--brand)"}" rx="2"/><text x="${135+Math.max(bw,sw)}" y="${y+16}">₹${g[d].s}L / ${g[d].b}L</text>`}).join("")+
  `</svg></div><div class="legend">Grey = allocated budget. Colour = spent (red if over budget).</div>`;
}
function detail(){
  const p=data.find(x=>x.id===sel);if(!p){$("detail").innerHTML='<h2>Project details</h2><div class="empty">Select a project to update progress, spending and milestones.</div>';return}
  const[s,cl]=status(p);
  $("detail").innerHTML=`<h2>${esc(p.name)} <span class="pill ${cl}">${s}</span></h2>
  <div class="legend" style="margin:0 0 10px">${esc(p.dept)} · ${fmtD(p.start)} to ${fmtD(p.end)}</div>
  <div class="field">Progress: <b id="pv">${p.progress}%</b><input type="range" id="pr" min="0" max="100" value="${p.progress}"></div>
  <div class="field">Spent so far (₹ lakh, budget ${p.budget})<input type="number" id="sp" min="0" value="${p.spent}"></div>
  <ul class="ms">${p.ms.map((m,i)=>`<li class="${m[1]?"done":""}"><input type="checkbox" data-m="${i}" ${m[1]?"checked":""} id="m${i}"><label for="m${i}"><span>${esc(m[0])}</span></label><small>${m[2]?fmtD(m[2]):""}</small></li>`).join("")||'<li>No milestones added.</li>'}</ul>
  <div class="actions"><button class="btn danger" id="del">Delete project</button></div>`;
  $("pr").oninput=e=>{p.progress=+e.target.value;$("pv").textContent=p.progress+"%"};
  $("pr").onchange=()=>{persist();render()};
  $("sp").onchange=e=>{p.spent=Math.max(0,+e.target.value||0);persist();render()};
  $("detail").querySelectorAll("[data-m]").forEach(cb=>cb.onchange=()=>{
    p.ms[+cb.dataset.m][1]=cb.checked?1:0;
    p.progress=Math.round(p.ms.filter(m=>m[1]).length/p.ms.length*100);persist();render()});
  $("del").onclick=()=>{if(confirm("Delete this project?")){data=data.filter(x=>x.id!==p.id);sel=null;persist();render()}};
}
$("q").oninput=$("fs").onchange=render;
$("add").onclick=()=>{["name","dept","start","end","budget","ms"].forEach(k=>$("f-"+k).value="");$("f-start").value=new Date().toISOString().slice(0,10);$("dlg").showModal()};
$("cancel").onclick=()=>$("dlg").close();
$("save").onclick=()=>{
  const n=$("f-name").value.trim(),s=$("f-start").value,e=$("f-end").value,b=+$("f-budget").value;
  if(!n||!s||!e||e<=s||!(b>0)){alert("Enter a name, an end date after the start date, and a budget above 0.");return}
  const ms=$("f-ms").value.split("\n").map(x=>x.trim()).filter(Boolean).map(x=>[x,0,""]);
  data.push({id:Date.now(),name:n,dept:$("f-dept").value.trim()||"General",start:s,end:e,budget:b,spent:0,progress:0,ms});
  persist();$("dlg").close();
render();
};
$("exp").onclick=()=>{
  const rows=[["Project","Department","Start","End","Budget (lakh)","Spent (lakh)","Progress %","Status"],...data.map(p=>[p.name,p.dept,p.start,p.end,p.budget,p.spent,p.progress,status(p)[0]])];
  const csv=rows.map(r=>r.map(v=>`"${String(v).replace(/"/g,'""')}"`).join(",")).join("\n");
  const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));a.download="projects.csv";a.click();
};
render();

function timeline(){
  const el=$("tl");
  if(!data.length){el.innerHTML='<div class="empty">No projects yet. Choose Add project to start the plan.</div>';return}
  const a=Math.min(...data.map(p=>+new Date(p.start)))-14*day, b=Math.max(...data.map(p=>+new Date(p.end)),today())+30*day, span=b-a;
  const pos=x=>(x-a)/span*100;
  let ticks="",m=new Date(a);m.setDate(1);m.setMonth(m.getMonth()+1);
  const step=span/day>500?3:span/day>250?2:1;let i=0;
  for(;+m<b;m.setMonth(m.getMonth()+1),i++){if(i%step===0)ticks+=`<span style="left:${pos(+m)}%">${m.toLocaleDateString("en-IN",{month:"short",year:"2-digit"})}</span>`}
  const t=pos(today());
  el.innerHTML=`<div class="scroll"><div style="min-width:560px"><div class="tl-axis"><div></div><div class="tl-ticks">${ticks}<i class="tl-flag" style="left:${t}%">TODAY</i></div></div>`+
  data.map(p=>{const[s,cl]=status(p),l=pos(+new Date(p.start)),w=pos(+new Date(p.end))-l;
    return `<div class="tl-row${p.id===sel?" on":""}" data-id="${p.id}" tabindex="0" title="${esc(p.name)}: ${p.progress}% done, ${Math.round(planned(p))}% planned">
    <div class="tl-name">${esc(p.name)}<small>${esc(p.dept)} · ${s}</small></div>
    <div class="tl-track"><i class="tl-today" style="left:${t}%"></i><div class="tl-bar ${cl}" style="left:${l}%;width:${w}%"><div class="tl-fill" style="width:${p.progress}%"></div></div></div></div>`}).join("")+`</div></div>`;
}
const pick=e=>{const r=e.target.closest("[data-id]");if(r&&(e.type==="click"||e.key==="Enter")){sel=+r.dataset.id;render()}};
document.addEventListener("click",pick);document.addEventListener("keydown",pick);
$("tb-date").textContent=new Date().toLocaleDateString("en-IN",{day:"2-digit",month:"short",year:"numeric"});
document.body.classList.add("boot");setTimeout(()=>document.body.classList.remove("boot"),1400);
render();
