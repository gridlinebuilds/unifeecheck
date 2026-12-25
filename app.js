{
const $=i=>document.getElementById(i),KEY='unifeecheck3';
const names=new Intl.DisplayNames(['en'],{type:'region'}),money=new Intl.DisplayNames(['en'],{type:'currency'});
const HOME={};for(const [cur,list] of Object.entries(USES))for(const c of list.split(' '))HOME[c]=cur;
const INDIAN=['cbse','isc','state'],APS_TOO=['CN','VN'],SPEAK=['US','GB','IE','AU','NZ','CA'];
const NUM={eng12:[0,100],esch:[1,9],sat:[400,1600],srw:[200,800],ielts:[0,9],toefl:[1,6],det:[10,160]};
const blank=()=>({country:'',sys:'',show:'',card:3.5,marks:null,g:['','',''],eng12:null,esch:null,kind:'p',med:0,sat:null,srw:null,ielts:null,toefl:null,det:null,hard:false,on:[],where:[],qty:{}});
let S=blank(),undo=null;

// ---------- money ----------
const shown=s=>s.show||HOME[s.country]||'USD';
const plainConvert=(amt,from,to)=>amt*RATE[to]/RATE[from];
// Foreign payments get the bank charge, payments in your own currency don't.
const cost=(amt,from,s,extra=0)=>plainConvert(amt*(1+extra/100)*(1+(from==HOME[s.country]?0:s.card)/100),from,shown(s));
const fmt=(v,s=S)=>{const cur=shown(s);return new Intl.NumberFormat(cur=='INR'?'en-IN':'en-US',{style:'currency',currency:cur,minimumFractionDigits:0,maximumFractionDigits:0}).format(v)};
const today=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata'}).format(new Date());
const days=(a,b)=>Math.round((Date.parse(b)-Date.parse(a))/864e5);
const nice=d=>new Date(d+'T00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'});
const nextDate=(u,t=today())=>u.d.find(x=>x[0]>=t);
const middle=list=>{const a=Object.values(list).map(([v,c])=>plainConvert(v,c,'USD')).sort((x,y)=>x-y);return Math.round(a[a.length>>1])};
function testPrice(test,s){
 if(test=='det')return{p:DUOLINGO,sure:true};
 const list=test=='ielts'?IELTS:TOEFL;let p=list[s.country];
 if(test=='ielts'&&s.country=='IN'&&today()>='2027-01-01')p=[IELTS_IN_2027,'INR'];
 return p?{p,sure:true}:{p:[middle(list),'USD'],sure:false}}
const isEU=(u,s)=>u.euFree&&EUROPE.includes(s.country);
// UCAS and uni-assist charge once for several universities, so only the first one on the list carries the fee.
function fees(list,s){const seen={};
 return list.map(u=>{const k=u.grp;if(!k)return isEU(u,s)?0:cost(u.f*(u.per?s.qty[u.id]||1:1),u.c,s,u.x);
  seen[k]=(seen[k]||0)+1;return seen[k]==1?cost(GROUPS[k].first,u.c,s):cost(GROUPS[k].next,u.c,s)})}

// ---------- marks ----------
const cert=s=>CERT[s.sys]||[];
const isG3=s=>cert(s)[1]&&cert(s)[2]=='g3',isNum=s=>typeof cert(s)[2]=='number';
const LET={'A*':6,A:5,B:4,C:3,D:2,E:1,S:0};
const split=t=>t.match(/[A-S]\*?/g);
const GRADES=/^([A-ES]\*?){3}~?$/;
const plain=(n,s)=>cert(s)[6]?n.toFixed(1):n;
const mark=(n,s)=>plain(n,s)+(cert(s)[5]||'');
const NEED={UNI:'This certificate is not enough by itself. You also need a year of credits from a recognised university.',FND:'This certificate is not enough by itself. You need a foundation year first, or a qualification such as A-levels or the IB.'};
const AQ=' You also need grade 4 or 5 in three AP exams, or three good A-level passes.';
const better=(a,b,s)=>cert(s)[6]?a<=b:a>=b;
function rule(u,s){
 const R=REQ[u.id]||{};let r=R[s.sys];
 if(r===undefined)r=u.a&&u.a[s.sys];
 if(r===undefined)r=R._any;
 return{r,ref:R._ref}}
function gradeState(min,s,avg){ // 1 enough, 0 not enough, .5 close, null not filled in
 if(s.g.some(x=>!x))return null;
 const a=s.g.map(x=>LET[x]).sort((x,y)=>y-x),b=split(min).map(x=>LET[x]).sort((x,y)=>y-x),sum=l=>l.reduce((p,q)=>p+q,0);
 return b.every((x,i)=>a[i]>=x)?1:sum(a)>=sum(b)?(avg?1:.5):0}
function marksCheck(u,s){
 if(!s.sys)return{st:'chk',t:'Choose your school certificate to see this.'};
 const{r,ref}=rule(u,s),pred=s.kind=='p',you=isG3(s)?` You entered ${s.g.join(', ')}.`:s.marks!=null?` You entered ${mark(s.marks,s)}.`:'';
 if(r===undefined)return{st:'chk',t:'We could not confirm the rule for your certificate. Use the official page.'};
 if(r===0)return{st:'inf',t:R0(u,s)};
 if(r.ex)return{st:'ex',n:1,t:r.ex};
 if(r in NEED)return{st:'ex',n:1,t:NEED[r]};
 if(typeof r=='string'&&!GRADES.test(r))return{st:'chk',t:r};
 if(typeof r=='string'){const avg=r.endsWith('~'),min=r.replace('~',''),g=gradeState(min,s,avg),t=(avg?`Three passes with an average of grade ${min[0]}.`:/^(.\*?)\1\1$/.test(min)?`Grade ${split(min)[0]} or better in three subjects.`:`${min} in three subjects.`)+(ref?' That is the reference level, not a cut-off.':'');
  return g==null?{st:'todo',n:1,t:t+' Enter your grades to compare.'}:g==1?{st:'ok',n:1,t:t+you,track:pred}:{st:g||ref?'chk':'no',n:1,t:t+you}}
 if(Array.isArray(r)&&typeof r[0]=='string'){const[lo,hi,soft]=r,g=gradeState(lo,s),h=gradeState(hi,s),t=`${lo} to ${hi}, depending on the course.`+(soft?' That is the expected level, not a cut-off.':'');
  return g==null?{st:'todo',n:1,t:t+' Enter your grades to compare.'}:h==1?{st:'ok',n:1,t:t+you,track:pred}:g?{st:'chk',n:1,t:t+you+' That is enough for some courses.'}:{st:soft?'chk':'no',n:1,t:t+you}}
 if(r.sat){if(s.sat==null)return{st:'todo',n:1,t:r.t};const hi=r.hi||r.sat;
  return s.sat>=hi?{st:'chk',n:1,t:r.t+` Your SAT ${s.sat} covers the SAT part.`}:s.sat>=r.sat?{st:'chk',n:1,t:r.t+` Your SAT ${s.sat} is enough for some courses.`}:{st:r.ref?'chk':'no',n:1,t:r.t+` You entered SAT ${s.sat}.`}}
 if(r.aq){const base=r.t||(r.n?`At least ${mark(r.n,s)}.`:'Good passes in your school exam.');
  return r.n&&s.marks!=null&&!better(s.marks,r.n,s)?{st:'no',n:1,t:base+AQ+you}:{st:'ex',n:1,t:base+AQ+(r.n?you:'')}}
 // numbers, bands and the older object form
 const o=typeof r=='number'?{min:r}:Array.isArray(r)?{min:r[0],hi:r[1],t:r[2]}:r;
 if(o.min==null)return{st:o.hard?'chk':'inf',t:o.t};
 const band=o.hi!=null&&o.hi!=o.min,soft=ref||o.ref;
 const t=o.t||(band?`${plain(o.min,s)} to ${mark(o.hi,s)}, depending on the course.`:soft?`${mark(o.min,s)} is the reference figure, not a cut-off.`:`${mark(o.min,s)} or better.`);
 if(s.marks==null)return{st:'todo',n:1,t:t+' Enter your marks to compare.'};
 if(better(s.marks,band?o.hi:o.min,s))return o.final&&pred?{st:'chk',n:1,t:t+you+' That is predicted, so it can’t count yet.'}:{st:'ok',n:1,t:t+you,track:pred};
 if(band&&better(s.marks,o.min,s))return{st:'chk',n:1,t:t+you+' That is enough for some courses.'};
 return{st:soft?'chk':'no',n:1,t:t+you}}
const R0=(u,s)=>(REQ[u.id]||{})[s.sys]===0?'Your certificate is accepted. No minimum figure published.':'No minimum published.';

// ---------- English ----------
const LABEL={ielts:'IELTS',toefl:'TOEFL',det:'Duolingo'};
const SCHOOL={ib:['IB English A grade, 1 to 7',1,7],al:['IGCSE or GCSE English grade, 9 to 1',1,9],wa:['WASSCE English, A1 = 1 to F9 = 9',1,9]};
const SAYS={ib:n=>`IB English A at ${n}`,al:n=>`IGCSE or GCSE English at ${n}${n==6?' (B)':n==4?' (C)':''}`,wa:n=>`WASSCE English at ${n<=1?'A1':n<=3?'B'+n:n<=6?'C'+n:n}`};
const inList=(l,c)=>!!c&&(l||'').split(' ').includes(c);
function accepts(e){
 const l=['ielts','toefl','det'].filter(k=>e[k]).map(k=>LABEL[k]+' '+(k=='det'?e[k]:e[k].toFixed(1))+(k=='toefl'&&e.told?` (${e.told} on the old scale)`:''));
 if(e.told&&!e.toefl)l.splice(1,0,`TOEFL ${e.told} on the old scale`);
 return l.length>1?l.slice(0,-1).join(', ')+' or '+l.at(-1):l[0]}
// need: a test must be taken. maybe: only if a waiver is refused.
function englishCheck(u,s){
 const e=u.e,x=e.x?' '+e.x:'',X=EXEMPT[u.id]||{},own=X[s.sys];
 if(e.none)return{st:'inf',t:e.none};
 if(e.unk)return{st:'chk',t:e.unk};
 if(u.cc==s.country&&SPEAK.includes(u.cc))return{st:'chk',t:'You are applying in your own country, so a test is unlikely. Confirm it on the official page.'};
 if(e.free&&inList(e.free,s.sys))return{st:'inf',t:'No separate English test for your board.'+(e.fx?' '+e.fx:'')};
 for(const k of['ielts','toefl','det'])if(e[k]&&s[k]!=null&&s[k]>=e[k])return{st:'ok',n:1,t:`Your ${LABEL[k]} ${s[k]} covers ${k=='det'?e[k]:e[k].toFixed(1)}.`+x};
 if(!['ielts','toefl','det','told'].some(k=>e[k]))return{st:'chk',t:'We could not confirm the English rule for your certificate. Use the official page.'};
 if(inList(X.d,s.sys))return{st:'inf',t:X.dt};
 const listed=inList(X.c,s.country),speak=SPEAK.includes(s.country),also=X.m?.[s.sys];
 if(listed&&!X.ask)return{st:'inf',t:X.ct+(X.cx?.[s.country]?' '+X.cx[s.country]:'')};
 if(speak&&(X.cs||listed))return{st:'chk',t:X.ct};
 if(X.only&&!inList(X.only,s.sys)&&!also)return{st:'chk',t:X.ot};
 const sch=SCHOOL[s.sys]&&own&&s.esch!=null&&(s.sys=='wa'?s.esch<=own:s.esch>=own);
 if(sch&&!X.help)return{st:'ok',n:1,track:s.kind=='p'&&s.sys=='ib',t:`Your school English covers it. It accepts ${SAYS[s.sys](own)}.`};
 const satOK=e.srw&&s.srw>=e.srw&&(!e.tot||s.sat>=e.tot);
 if(satOK&&!e.ask)return{st:'ok',n:1,t:`Your SAT Reading and Writing ${s.srw} covers ${e.srw}${e.tot?`, and your total covers ${e.tot}`:''}.`};
 if(INDIAN.includes(s.sys)&&e.b12&&s.eng12>=e.b12)return{st:'ok',n:1,track:s.kind=='p',t:`Your Class 12 English ${s.eng12}% covers ${e.b12}%.`};
 if(e.med&&e.auto&&s.med>=e.med&&!inList(X.always,s.sys))return{st:'ok',n:1,t:'Not needed, because your school teaches in English.'};
 const usual=e.soft?'Usual scores: ':'You need ';
 const more=[e.srw&&!e.ask?`SAT Reading and Writing ${e.srw}${e.tot?` with a total of ${e.tot}`:''}`:'',INDIAN.includes(s.sys)&&e.b12?`Class 12 English ${e.b12}%`:'',own&&!X.help?SAYS[s.sys](own):''].filter(Boolean);
 const ask=usual+accepts(e)+(more.length?`. ${more.join(', or ')} also works`:'')+'.';
 if(speak&&!X.c&&!X.only)return{st:'chk',t:'Many universities don’t ask students from English-speaking countries for a test. We could not confirm that here, so check before you book one. '+ask};
 if(listed)return{st:'chk',n:1,need:1,maybe:1,t:X.ct+' Otherwise '+ask[0].toLowerCase()+ask.slice(1)};
 if(also)return{st:'chk',n:1,need:1,maybe:1,t:also+' Otherwise '+ask[0].toLowerCase()+ask.slice(1)};
 if(e.soft&&['ielts','toefl','det'].some(k=>e[k]&&s[k]!=null))return{st:'chk',n:1,t:'Your score is under the usual range, but there is no cut-off. '+ask};
 if(satOK)return{st:'chk',n:1,need:1,maybe:1,t:`Your SAT Reading and Writing ${s.srw} lets you ask for a waiver. It is not automatic. `+ask};
 if(sch)return{st:'chk',n:1,need:1,maybe:1,t:'Your school English grade supports a waiver request. It is not automatic. '+ask};
 if(e.med&&!e.auto&&s.med>=e.med)return{st:'chk',n:1,need:1,maybe:1,t:(e.medt||'Your English-medium schooling lets you ask for a waiver. It is not automatic.')+' '+ask};
 const low=['ielts','toefl','det'].find(k=>e[k]&&s[k]!=null);
 return{st:low?'no':'todo',n:1,need:1,t:(low?`Your ${LABEL[low]} ${s[low]} is under the minimum. `:'')+ask+x}}
function satCheck(u,s){
 const r=u.sat;if(!r)return null;
 if(s.sat>=r.min&&s.sat!=null)return{st:'ok',n:1,t:r.t+` You have ${s.sat}.`};
 if(r.alt)return{st:'chk',t:r.t};
 return s.sat==null?{st:'no',n:1,t:r.t+' The next SAT is on 6 March 2027, after this deadline.'}:{st:'no',n:1,t:r.t+` You entered ${s.sat}.`}}
function homeWarning(u,c){
 if(!c)return'';
 if(u.cc==c||(u.cc=='HK'&&c=='CN'))return`You may count as a ${['US','GB','CA','AU'].includes(u.cc)?'home':'local'} applicant here, so the fee, dates and requirements can differ. Follow the official page.`;
 if(u.id=='tcd'&&(EUROPE.includes(c)||c=='GB'))return'EU and UK applicants usually use a different application route in Ireland. Follow the official page.';
 if(['rug','vu'].includes(u.id)&&EUROPE.includes(c))return'These dates are for applicants from outside Europe. Yours can differ.';
 return''}

// ---------- cheapest English test plan ----------
function testPlan(list,s){
 const kinds=['det','ielts','toefl'];let best={tests:[],left:list,price:0};
 for(let m=1;m<8;m++){const set=kinds.filter((_,i)=>m>>i&1);
  const left=list.filter(u=>!set.some(k=>u.e[k])),price=set.reduce((a,k)=>a+cost(...testPrice(k,s).p,s),0);
  const used=set.every(k=>list.some(u=>u.e[k]));
  if(used&&(left.length<best.left.length||(left.length==best.left.length&&price<best.price)))best={tests:set,left,price}}
 best.aim=best.tests.map(k=>{const rest=best.tests.filter(x=>x!=k);
  // each university goes to the cheapest chosen test it accepts
  const mine=list.filter(u=>u.e[k]&&!rest.some(o=>u.e[o]&&cost(...testPrice(o,s).p,s)<cost(...testPrice(k,s).p,s)));
  return{k,score:Math.max(...mine.map(u=>u.e[k])),n:mine.length,...testPrice(k,s)}});
 return best}
const byDate=(a,b)=>(nextDate(a.u||a)?.[0]||'2027-12-31').localeCompare(nextDate(b.u||b)?.[0]||'2027-12-31')||(a.u||a).n.localeCompare((b.u||b).n);
function work(s){
 const picked=UNIS.filter(u=>s.on.includes(u.id)).sort(byDate),f=fees(picked,s);
 const list=picked.map((u,i)=>({u,m:marksCheck(u,s),e:englishCheck(u,s),z:satCheck(u,s),fee:f[i]}));
 const sum=f.reduce((a,x)=>a+x,0);
 const all=testPlan(list.filter(x=>x.e.need).map(x=>x.u),s),sure=testPlan(list.filter(x=>x.e.need&&!x.e.maybe).map(x=>x.u),s);
 const sends=s.sat==null?[]:list.filter(x=>x.z&&!x.u.sat.alt&&s.sat>=x.u.sat.min),send=sends.length*cost(...SAT_SEND,s);
 const extra=list.some(x=>x.u.cc=='DE')&&APS[s.country]?cost(...APS[s.country],s):0;
 const off=s.hard?list.filter(x=>x.u.w=='hard'):[];
 const total=sum+all.price+send+extra,low=total-off.reduce((a,x)=>a+x.fee,0)-(all.price-sure.price);
 const checks=list.flatMap(x=>[x.m,x.e,x.z]).filter(c=>c&&c.n),done=checks.filter(c=>c.st=='ok').length;
 return{list,fees:sum,all,sure,sends,send,extra,off,total,low,done,of:checks.length}}

// ---------- drawing ----------
const esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const TAG={ok:'Met',no:'Not met',todo:'To do',chk:'Check',inf:'No cut-off',ex:'Extra step'};
const line=(name,c)=>c?`<li><span class="st ${c.st=='inf'?'ok':c.st}">${c.track?'On track':c.st=='inf'&&name=='English'?'Not needed':TAG[c.st]}</span><span><b>${name}.</b> ${esc(c.t)}</span></li>`:'';
const left=n=>n==0?'today':n==1?'tomorrow':n+' days left';
function lamps(u){const x=nextDate(u);if(!x)return`<div class="lights">${'<i class="lamp"></i>'.repeat(5)}<p>${u.roll||'The deadline has passed.'}</p></div>`;
 const n=days(today(),x[0]),lit=n<=7?5:n<=14?4:n<=30?3:n<=60?2:1;
 return`<div class="lights">${[1,2,3,4,5].map(i=>`<i class="lamp${i<=lit?' lit':''}"></i>`).join('')}<p>${x[1]} ${nice(x[0])}, <b>${left(n)}</b></p></div>`}
const SAY={hard:'Hardship fee waiver possible. ',no:'No fee waiver for international applicants. ',none:'No fee waiver found on its pages. '};
const papers=s=>s.sys&&s.sys!='other'&&!INDIAN.includes(s.sys)?`Your ${cert(s)[0]}, with marks for each subject. If it is not in English, add a certified translation.`:'';
function card({u,m,e,z,fee:f}){
 const open=$('d-'+u.id)?.open,ind=!S.sys||INDIAN.includes(S.sys),docs=[papers(S),...u.k.filter(t=>ind||!/Class 1|Class 9|CBSE|ISC|Applied Maths/.test(t))].filter(Boolean),w=homeWarning(u,S.country);
 const src=[...u.s,...(PAGE[u.id]?.(S.sys,S.country)||[])];
 return`<article class="glass u"><div class="head"><h3>${u.n}</h3><strong>${u.grp&&f==0?'Shared':fmt(f)}</strong><span>${u.p}</span><span>${isEU(u,S)?'Free for European citizens':u.grp?GROUPS[u.grp].say:SYM[u.c]+u.f+(u.per?(u.per=='course'?' a ':' an ')+u.per:'')}</span></div>
${lamps(u)}${w?`<p class="warn">${w}</p>`:''}${u.warn?`<p class="warn">${u.warn}</p>`:''}
${u.per?`<label for="n-${u.id}">Number of ${u.per}s<input type="number" id="n-${u.id}" data-n="${u.id}" min="1" max="10" value="${S.qty[u.id]||1}"></label>`:''}
<ul class="req">${line('Marks',m)}${line('English',e)}${line('SAT',z)}</ul>
<details id="d-${u.id}"${open?' open':''}><summary>What to prepare, waivers and sources</summary><div>
${docs.length?`<ul>${docs.map(t=>`<li>${t}</li>`).join('')}</ul>`:''}${!u.k.length?'<p>We could not find a full document list on its public pages.</p>':''}
<p>${SAY[u.w]}${u.t||''}</p>${u.cov?`<p>${u.cov}</p>`:''}
${u.d.length?`<p>${u.d.map(x=>`${x[1]}: ${nice(x[0])}`).join('<br>')}</p>`:''}
<p>Official pages: ${src.map(x=>`<a href="${x[1]}" target="_blank" rel="noopener">${x[0]}</a>`).join(', ')}. Checked ${u.ck||CHECKED}${u.old?`, partly from a copy saved on ${u.old}`:''}.</p></div></details></article>`}
const aimText=a=>`${LABEL[a.k]}${a.k=='det'?' '+a.score:' '+a.score.toFixed(1)}`;
const listOf=l=>{const n=l.map(x=>(x.u||x).n);return n.length>1?n.slice(0,-1).join(', ')+' and '+n.at(-1):n[0]};
function planHTML(r){
 const parts=[['Application fees',r.fees],[r.all.tests.length?'English test: '+r.all.tests.map(k=>LABEL[k]).join(' and '):'English tests',r.all.price],['Official SAT reports',r.send],['APS certificate for Germany',r.extra]].filter(p=>p[1]>0),top=Math.max(...parts.map(p=>p[1]),1);
 const up=r.list.map(x=>[x.u,nextDate(x.u)]).filter(x=>x[1])[0];
 const why=[r.off.length?'fee waivers at '+listOf(r.off):'',r.all.price>r.sure.price?'English waivers at '+listOf(r.list.filter(x=>x.e.maybe)):''].filter(Boolean);
 const mine=r.list.filter(x=>!homeWarning(x.u,S.country)),under=mine.filter(x=>x.m.st=='no'),step=mine.filter(x=>x.m.st=='ex'),late=r.list.filter(x=>x.u.d.length&&!nextDate(x.u)),uk=r.list.filter(x=>x.u.grp=='ucas');
 let tip='';
 if(r.all.tests.length){const guess=r.all.aim.some(a=>!a.sure),needN=r.list.filter(x=>x.e.need).length-r.all.left.length;
  tip=`<p class="note"><b>Aim for ${r.all.aim.map(aimText).join(' and ')}.</b> ${r.all.tests.length>1?'Together they are':'It is'} the cheapest way to cover ${needN==1?'the one university':'the '+needN+' universities'} on your list that may still need an English score.${r.all.price>r.sure.price||r.all.aim.map(aimText)+''!=r.sure.aim.map(aimText)+''?(r.sure.tests.length?` If your English waivers are approved, ${r.sure.aim.map(aimText).join(' and ')} would be enough.`:' If your English waivers are approved, you may not need one at all.'):''}${guess?' We don’t have a confirmed price for your country, so this uses a typical one.':''}${S.country=='IN'&&r.all.tests.includes('ielts')&&today()<'2027-01-01'?` IELTS in India costs ₹19,000 now and is reported to rise to ₹20,900 on 1 January 2027.`:''}</p>`}
 if(r.all.left.length)tip+=`<p class="note">No test we price covers ${listOf(r.all.left)}. Check the official page.</p>`;
 const paid=l=>fmt(l.reduce((a,x)=>a+x.fee,0));
 if(step.length)tip+=`<p class="note alert"><b>Your certificate needs an extra step.</b> At ${listOf(step)}, ${S.sys=='other'?'your certificate':'the '+esc(cert(S)[0])} is not enough by itself. See each one below before you pay.</p>`;
 if(under.length)tip+=`<p class="note alert"><b>Think before you pay.</b> Your marks are under the published minimum at ${listOf(under)}. ${under.length==1?'That fee is':'Those fees are'} ${paid(under)} of your total.</p>`;
 if(APS_TOO.includes(S.country)&&r.list.some(x=>x.u.cc=='DE'))tip+='<p class="note">Germany also asks students from your country for an APS certificate. We could not confirm its price, so it is not in your total.</p>';
 if(uk.length>5)tip+=`<p class="note alert">UCAS lets you choose up to five UK courses. You have ${uk.length} UK universities here.</p>`;
 if(late.length)tip+=`<p class="note">The deadline has passed at ${listOf(late)}. Untick ${late.length==1?'it':'them'} if you didn’t apply.</p>`;
 return`<h2>Your plan${S.country?' from '+esc(names.of(S.country)):''}</h2><div class="sum"><div><div class="big">${fmt(r.total)}</div>
<p>Estimated cost to apply to ${r.list.length} ${r.list.length==1?'university':'universities'}.</p>
${why.length?`<p class="note">Could fall to <b>${fmt(r.low)}</b> if you get ${why.join(', and ')}.</p>`:S.hard?'<p class="note">None of your universities offers a hardship waiver you could use.</p>':''}
${up?`<p class="next">Next deadline: <b>${up[0].n}, ${nice(up[1][0])}</b>, ${left(days(today(),up[1][0]))}.</p>`:''}
<div class="acts"><button type="button" class="go" id="copy">Copy my plan</button><button type="button" class="plain" id="reset">Start again</button></div><textarea id="box" readonly hidden aria-label="Your plan as text"></textarea></div>
<div>${parts.map(([n,v])=>`<div class="row"><span>${n}</span><b>${fmt(v)}</b><div class="track"><i style="width:${v/top*100}%"></i></div></div>`).join('')}${tip}</div></div>`}
function text(r){return[`My application plan: ${fmt(r.total)} for ${r.list.length} universities`,...r.list.map(x=>{const d=nextDate(x.u);return`${x.u.n}: ${x.u.grp&&!x.fee?'shared fee':fmt(x.fee)}, ${d?d[1]+' '+nice(d[0]):x.u.roll||'deadline passed'}`}),r.all.tests.length?`English test to take: ${r.all.aim.map(aimText).join(' and ')}, about ${fmt(r.all.price)}`:'',r.send?`Official SAT reports: ${fmt(r.send)}`:'',r.extra?`APS certificate for Germany: ${fmt(r.extra)}`:'',`Includes a ${S.card}% bank charge on foreign payments. Check official pages before paying. Made with UniFeeCheck.`].filter(Boolean).join('\n')}
const price=u=>u.grp?GROUPS[u.grp].tile:SYM[u.c]+u.f;
function tiles(){
 const q=$('q').value.trim().toLowerCase(),show=UNIS.filter(u=>q?(u.n+' '+u.p).toLowerCase().includes(q):S.where.includes(u.p)||S.on.includes(u.id)).sort(byDate);
 $('tiles').innerHTML=show.map(u=>`<label class="tile" for="c-${u.id}"><input type="checkbox" id="c-${u.id}" data-u="${u.id}"${S.on.includes(u.id)?' checked':''}><span>${u.n}<small>${u.p}, ${price(u)}${u.d.length&&!nextDate(u)?', deadline passed':''}</small></span></label>`).join('');
 $('none').textContent=show.length?'':q?`No match. We cover ${UNIS.length} universities so far.`:`${UNIS.length} universities in ${new Set(UNIS.map(u=>u.p)).size} places so far.`;
 document.querySelectorAll('#chips button').forEach(b=>b.setAttribute('aria-pressed',S.where.includes(b.dataset.p)))}
function results(keepFocus){
 const r=work(S),some=r.list.length>0,f=keepFocus&&document.activeElement?.id;
 $('plan').hidden=$('bar').hidden=!some;
 $('plan').innerHTML=some?planHTML(r):'';$('unis').innerHTML=r.list.map(card).join('');
 $('obig').textContent=some?fmt(r.total):'Your total';$('osub').textContent=some?(r.of?`${r.done} of ${r.of} requirements ready`:'no requirements to compare yet'):'appears here';
 $('water').style.height=(some&&r.of?10+r.done/r.of*70:8)+'%';
 $('orb').setAttribute('aria-label',some?`${fmt(r.total)} in total. ${$('osub').textContent}.`:'Nothing entered yet');
 $('btxt').textContent=some?`${fmt(r.total)} for ${r.list.length}`:'';
 if(f&&$(f))$(f).focus();return r}

// ---------- the form changes with the country and certificate ----------
const opt=(v,t)=>`<option value="${esc(v)}">${esc(t)}</option>`;
function shape(){
 const list=certsFor(S.country),c=cert(S),ind=INDIAN.includes(S.sys),sch=SCHOOL[S.sys],g=isG3(S),n=isNum(S);
 $('sys').innerHTML=opt('','Choose a certificate')+list.map(k=>opt(k,CERT[k][0])).join('');$('sys').value=S.sys;
 $('lmarks').hidden=!n;$('lg3').hidden=!g;$('leng').hidden=!ind;$('lesch').hidden=!sch;
 if(n){$('tmarks').textContent=c[1];Object.assign($('marks'),{min:c[2],max:c[3],step:c[4]})}
 if(g){$('tg3').textContent=c[1];const L=S.sys=='al'?['A*','A','B','C','D','E']:['A','B','C','D','E','S'];['g0','g1','g2'].forEach((i,k)=>{$(i).innerHTML=opt('','Grade')+L.map(x=>opt(x,x)).join('');$(i).value=L.includes(S.g[k])?S.g[k]:''})}
 if(sch){$('tesch').textContent=sch[0];Object.assign($('esch'),{min:sch[1],max:sch[2]})}
 $('about').textContent=!S.sys?'Choose your country and certificate first. The questions change to match.':n||g||ind?'Leave anything blank if you don’t have it yet. Predicted marks are fine.':`No university here publishes one figure for ${S.sys=='other'?'this certificate':'the '+c[0]}, so we don’t ask for your marks. You’ll see each rule in your plan.`;
 $('lkind').hidden=!(n||g||ind);
 $('show').options[0].textContent=HOME[S.country]?money.of(HOME[S.country]):'Your currency'}
function fields(){
 $('country').value=S.country;shape();
 for(const k of['show','kind'])$(k).value=S[k];$('med').value=S.med;$('hard').checked=S.hard;$('card').value=S.card;$('marks').value=S.marks??'';
 for(const k in NUM)$(k).value=S[k]??''}
// A quiet line under the field, so a wrong number never blocks the rest of the form.
function complain(el,bad){el.nextElementSibling?.remove();el.toggleAttribute('aria-invalid',bad);if(bad){el.setAttribute('aria-invalid','true');el.insertAdjacentHTML('afterend',`<small class="oops" role="alert">Enter a number from ${el.min} to ${el.max}.</small>`)}}
function newCert(k){for(const i of['marks','eng12','esch'])complain($(i),false);S.sys=k;S.marks=null;S.g=['','',''];S.eng12=null;S.esch=null;for(const i of['marks','eng12','esch'])$(i).value='';shape()}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
const num=(v,[lo,hi])=>{v=parseFloat(v);return isFinite(v)&&v>=lo&&v<=hi?v:null};
const markRange=s=>isNum(s)?[cert(s)[2],cert(s)[3]]:[0,-1];
const eschRange=s=>SCHOOL[s.sys]?SCHOOL[s.sys].slice(1):[0,-1];
function load(o){const b=blank();if(!o||typeof o!='object')return b;
 b.country=HOME[o.country]?o.country:'';b.sys=certsFor(b.country).includes(o.sys)?o.sys:'';b.show=RATE[o.show]?o.show:'';b.card=num(o.card,[0,15])??3.5;b.kind=o.kind=='f'?'f':'p';b.med=[0,3,4].includes(o.med)?o.med:0;b.hard=!!o.hard;
 for(const k in NUM)b[k]=num(o[k],k=='esch'?eschRange(b):NUM[k]);b.marks=num(o.marks,markRange(b));b.g=[0,1,2].map(i=>o.g?.[i] in LET?o.g[i]:'');const ids=UNIS.map(u=>u.id),ps=UNIS.map(u=>u.p);
 b.on=(o.on||[]).filter(i=>ids.includes(i));b.where=(o.where||[]).filter(p=>ps.includes(p));
 for(const u of UNIS)if(u.per&&o.qty?.[u.id])b.qty[u.id]=Math.round(num(o.qty[u.id],[1,10])||1);return b}

// ---------- set up ----------
$('country').insertAdjacentHTML('beforeend',Object.keys(HOME).map(c=>[c,names.of(c)]).sort((a,b)=>a[1].localeCompare(b[1])).map(([c,n])=>opt(c,n)).join(''));
$('show').innerHTML=opt('','Your currency')+['USD','EUR','GBP','INR'].map(c=>opt(c,money.of(c))).join('');
$('chips').innerHTML=[...new Set(UNIS.map(u=>u.p))].sort().map(p=>`<button type="button" data-p="${p}">${p}</button>`).join('');
$('rates').innerHTML='Exchange rates are from the <a href="https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html">European Central Bank</a> on 24 December 2026, and an <a href="https://github.com/fawazahmed0/exchange-api">open rates project</a> for other currencies. IELTS and TOEFL prices come from <a href="https://bandladder.com/guides/ielts-exam-fee-2026">two</a> <a href="https://www.toeflmocktests.com/blog/toefl-fees-2026/">guides</a>. India’s were also checked with <a href="https://www.idp.com/india/ielts/book-a-test/">IDP</a> and <a href="https://www.in.ets.org/toefl/test-takers/ibt/register/fees.html">ETS</a>. The Duolingo price of US$70 is before tax.';
const changed=focus=>{save();results(focus)};
$('start').addEventListener('submit',e=>e.preventDefault());
$('start').addEventListener('input',e=>{const{id,value}=e.target;
 if(id=='q')return tiles();
 if(id=='country'){const keep=INTL.includes(S.sys)&&!ownCerts(S.country).includes(S.sys);S.country=value;newCert(!value?'':keep?S.sys:certsFor(value)[0])}
 else if(id=='sys')newCert(value);
 else if(id=='show'||id=='kind')S[id]=value;
 else if(/^g[012]$/.test(id))S.g[+id[1]]=value;
 else if(id=='med')S.med=+value;else if(id=='card')S.card=num(value,[0,15])??0;else if(id=='hard')S.hard=e.target.checked;
 else if(id=='marks')S.marks=num(value,markRange(S));
 else if(id=='esch')S.esch=num(value,eschRange(S));
 else if(id in NUM)S[id]=num(value,NUM[id]);
 else if(e.target.dataset.u){const u=e.target.dataset.u;S.on=e.target.checked?[...S.on,u]:S.on.filter(x=>x!=u)}
 changed()});
$('start').addEventListener('focusout',e=>{const i=e.target.id;if(i in NUM||i=='marks')complain(e.target,e.target.value!==''&&S[i]==null)});
$('chips').addEventListener('click',e=>{const p=e.target.dataset.p;if(!p)return;S.where=S.where.includes(p)?S.where.filter(x=>x!=p):[...S.where,p];save();tiles()});
$('unis').addEventListener('change',e=>{const n=e.target.dataset.n;if(n){S.qty[n]=Math.round(num(e.target.value,[1,10])||1);changed(true)}});
$('plan').addEventListener('click',async e=>{
 if(e.target.id=='copy'){const t=text(work(S));try{await navigator.clipboard.writeText(t);e.target.textContent='Copied';setTimeout(()=>{if($('copy'))$('copy').textContent='Copy my plan'},1800)}catch{$('box').value=t;$('box').hidden=false;$('box').select()}}
 if(e.target.id=='reset'){undo=S;S=blank();begin();$('none').innerHTML='Cleared. <button type="button" class="plain" id="undo">Undo</button>';$('start').scrollIntoView()}});
$('none').addEventListener('click',e=>{if(e.target.id=='undo'&&undo){S=undo;undo=null;begin()}});
function begin(){$('q').value='';fields();tiles();changed()}
const start=d=>{let o=null;try{o=JSON.parse(localStorage.getItem(KEY)||localStorage.getItem('unifeecheck2'))}catch{}S=load(d?.on?d:o);begin()};
window.claude?.hot?.snapshot?.(()=>S);
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data);
}
