{
const $=i=>document.getElementById(i),KEY='unifeecheck4';
const names=new Intl.DisplayNames(['en'],{type:'region'}),money=new Intl.DisplayNames(['en'],{type:'currency'});
const HOME={};for(const [cur,list] of Object.entries(USES))for(const c of list.split(' '))HOME[c]=cur;
const INDIAN=['cbse','isc','state'],APS_TOO=['CN','VN'],SPEAK=['US','GB','IE','AU','NZ','CA'];
const NUM={eng12:[0,100],esch:[1,9],sat:[400,1600],srw:[200,800],ielts:[0,9],toefl:[1,6],det:[10,160]};
const blank=()=>({sub:'',yr:2027,when:'next',rd:{},crs:{},own:{},country:'',sys:'',show:'',card:3.5,marks:null,g:['','',''],eng12:null,esch:null,kind:'p',med:0,sat:null,srw:null,ielts:null,toefl:null,det:null,hard:false,on:[],where:[],qty:{}});
let S=blank(),undo=null;
// ---------- universities: ours, or one the student added ----------
const place=cc=>PLACE[cc]||names.of(cc);
const curList=[...new Set(['USD','EUR','GBP','INR',...Object.keys(SYM),...Object.keys(RATE).sort()])];
function find(id,s=S){if(BY[id])return BY[id];const o=s.own[id];if(!o)return null;
 return{id,n:o.n,p:place(o.cc),cc:o.cc,web:o.w,f:null,c:HOME[o.cc]||'USD',d:[],own:1,gen:1,w:'none',k:[],e:NOENG,s:o.w?[site(o.w)]:[]}}
const domain=u=>u.web||'';
// Fee, currency and date the student typed in for a place where we have none.
const typed=(u,s)=>s.own[u.id]||{};
const feeOf=(u,s)=>(s.country==u.cc?u.fh:u.f)??u.f??typed(u,s).f??0,curOf=(u,s)=>u.f==null?typed(u,s).c||u.c:u.c;
const noFee=(u,s)=>u.f==null&&typed(u,s).f==null&&!isEU(u,s);
// A US-only fee waiver helps only US students.
const waiver=(u,s)=>u.w=='us'?s.country=='US'?'hard':'no':u.w;
// ---------- application rounds ----------
const ROLL=-1;
const later=d=>d.replace(/^\d{4}/,y=>+y+1);
// For 2028 entry the real dates are not out, so last cycle's dates move on a year and are called expected.
function rounds(u,s){let l=datesFor(u,s);if(!l.length&&typed(u,s).d)return[[typed(u,s).d,'Your date','main']];
 return s.yr==2028?l.map(x=>[later(x[0]),x[1],x[2]]):l}
const WANT={ed:['ed','ed2'],early:['early','ea','rea','ea2'],main:['main'],late:null};
function round(u,s=S,t=today()){
 const l=rounds(u,s),open=l.filter(x=>x[0]>=t);if(!open.length||s.rd[u.id]==ROLL)return;
 const mine=l[s.rd[u.id]];if(mine&&mine[0]>=t)return mine;
 // Rolling admission has no date, so a regular or late choice there means no deadline.
 if(u.roll&&(s.when=='main'||s.when=='late')&&!open.some(x=>x[2]=='main'))return;
 if(s.when=='late')return open.at(-1);
 // Early Decision is a promise, so nobody is put into it unless they ask.
 const free=open.filter(x=>x[2]!='ed'&&x[2]!='ed2');
 if(s.when=='next')return free[0];
 for(const k of WANT[s.when])for(const x of open)if(x[2]==k)return x;
 return free.find(x=>x[2]=='main')||free[0]}
const closed=(u,s=S)=>rounds(u,s).length>0&&!round(u,s)&&!u.roll;

// ---------- money ----------
const shown=s=>s.show||HOME[s.country]||'USD';
const plainConvert=(amt,from,to)=>amt*RATE[to]/RATE[from];
// Foreign payments get the bank charge, payments in your own currency don't.
const cost=(amt,from,s,extra=0)=>plainConvert(amt*(1+extra/100)*(1+(from==HOME[s.country]?0:s.card)/100),from,shown(s));
const fmt=(v,s=S)=>{const cur=shown(s);return new Intl.NumberFormat(cur=='INR'?'en-IN':'en-US',{style:'currency',currency:cur,minimumFractionDigits:0,maximumFractionDigits:0}).format(v)};
const DAY=new Intl.DateTimeFormat('en-CA'),today=()=>DAY.format(new Date());
const days=(a,b)=>Math.round((Date.parse(b)-Date.parse(a))/864e5);
const nice=d=>new Date(d+'T00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'});
const middle=list=>{const a=Object.values(list).map(([v,c])=>plainConvert(v,c,'USD')).sort((x,y)=>x-y);return Math.round(a[a.length>>1])};
function testPrice(test,s){
 if(test=='det')return{p:DUOLINGO,sure:true};
 const list=test=='ielts'?IELTS:TOEFL;let p=list[s.country];
 if(test=='ielts'&&s.country=='IN'&&today()>='2027-01-01')p=[IELTS_IN_2027,'INR'];
 return p?{p,sure:true}:{p:[middle(list),'USD'],sure:false}}
const isEU=(u,s)=>u.euFree&&EUROPE.includes(s.country);
// UCAS, OUAC, uni-assist, Sweden and Finland share a fee between universities, so the first one on the list carries it.
function fees(list,s){const n={},ont=list.some(u=>u.grp=='ouac');
 return list.map(u=>{
  if(isEU(u,s))return 0;
  const k=u.id=='tor'&&ont?'ouac':u.grp,g=GROUPS[k];
  if(!g)return cost(feeOf(u,s)*(u.per?s.qty[u.id]||1:1),curOf(u,s),s,u.x);
  n[k]=(n[k]||0)+1;
  const extra=k=='ouac'?u.ev+(u.sf?.[s.sub]||0):0;
  return cost((n[k]==1?g.first:n[k]<=(g.n||1)?0:g.next)+extra,g.c,s)+(u.id=='gb-cam'&&!['GB','IE'].includes(s.country)?cost(60,'GBP',s):0)})}
// How the fee is worded under a university's name.
function feeSay(u,s,ont){
 if(isEU(u,s))return'Free for European citizens';
 const k=u.id=='tor'&&ont?'ouac':u.grp;
 if(k=='ouac')return GROUPS.ouac.say+`, plus CA$${u.ev} to check foreign papers`+(u.sf?.[s.sub]?` and CA$${u.sf[s.sub]} for this subject`:'');
 if(u.id=='gb-cam'&&!['GB','IE'].includes(s.country))return GROUPS.ucas.say+', plus £60 to Cambridge';
 if(k)return GROUPS[k].say;
 if(noFee(u,s))return'Fee not confirmed';
 const f=feeOf(u,s);if(!f)return'No application fee';
 return SYMB(curOf(u,s))+f.toLocaleString('en-US')+(u.per?(u.per=='course'||u.per=='programme'?' a ':' an ')+u.per:'')}
const SYMB=c=>SYM[c]||c+' ';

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
// If the student picked a subject and the university prints a figure for it, use that figure instead of the whole range.
function byCourse(u,s){const b=BYCOURSE[u.id],i=b?.at[s.sub];if(i==null)return;
 const t=b.text?.[s.sys]?.[i];if(t)return`${t}${s.sys=='ib'?' out of 42 without the bonus points':''} for ${b.say[i]}.`;
 const n=b[s.sys]?.[i];if(n!=null)return[n,n,`${mark(n,s)} for ${b.say[i]}.`]}
function rule(u,s){
 const c=byCourse(u,s);if(c)return{r:c};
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
 if(r===undefined)return{st:'chk',t:u.own?'We have not checked this university. Open its site.':u.gen?'We have not checked what marks it asks for from your certificate. Open its site.':'We could not confirm the rule for your certificate. Use the official page.'};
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
 if(e.any){const have=e.any.find(k=>s[k]!=null),t=`It takes ${e.say} if English is not your first language. `;
  if(have)return{st:'chk',n:1,t:t+`Compare your ${LABEL[have]} ${s[have]} with the score on its site.`};
  return SPEAK.includes(s.country)?{st:'chk',t:t+'Check if that applies to you.'}:{st:'todo',n:1,need:1,t:t+'We don’t have its score, so check its site.'}}
 if(!['ielts','toefl','det','told'].some(k=>e[k]))return{st:'chk',t:'We could not confirm the English rule for your certificate. Use the official page.'};
 if(inList(X.d,s.sys))return{st:'inf',t:X.dt};
 const more1=/courses ask for more|one of (several|three)/.test(e.x||'')?' Some courses ask for more.':'';
 const listed=inList(X.c,s.country),speak=SPEAK.includes(s.country),also=X.m?.[s.sys];
 if(listed&&!X.ask)return{st:'inf',t:X.ct+(X.cx?.[s.country]?' '+X.cx[s.country]:'')};
 if(speak&&(X.cs||listed))return{st:'chk',t:X.ct};
 if(X.only&&!inList(X.only,s.sys)&&!also)return{st:'chk',t:X.ot};
 const sch=SCHOOL[s.sys]&&own&&s.esch!=null&&(s.sys=='wa'?s.esch<=own:s.esch>=own);
 if(sch&&!X.help)return{st:'ok',n:1,track:s.kind=='p'&&s.sys=='ib',t:`Your school English covers it. It accepts ${SAYS[s.sys](own)}.${more1}`};
 const satOK=e.srw&&s.srw>=e.srw&&(!e.tot||s.sat>=e.tot);
 if(satOK&&!e.ask)return{st:'ok',n:1,t:`Your SAT Reading and Writing ${s.srw} covers ${e.srw}${e.tot?`, and your total covers ${e.tot}`:''}.`};
 const b12=s.sys=='state'&&e.b12s!=null?e.b12s:e.b12;
 if(INDIAN.includes(s.sys)&&b12&&s.eng12>=b12)return{st:'ok',n:1,track:s.kind=='p',t:`Your Class 12 English ${s.eng12}% covers ${b12}%.${more1}`};
 if(e.med&&e.auto&&s.med>=e.med&&!inList(X.always,s.sys))return{st:'ok',n:1,t:'Not needed, because your school teaches in English.'};
 const usual=e.soft?'Usual scores: ':'You need ';
 const more=[e.srw&&!e.ask?`SAT Reading and Writing ${e.srw}${e.tot?` with a total of ${e.tot}`:''}`:'',INDIAN.includes(s.sys)&&b12?`Class 12 English ${b12}%`:'',own&&!X.help?SAYS[s.sys](own):''].filter(Boolean);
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
 const r=u.sat,gone=s.yr==2027&&(round(u,s)?.[0]||'9')<'2027-03-06';
 if(!r)return!u.tp?null:u.tp=='N'||u.tp=='I'?{st:'inf',tag:'Not needed',t:TP[u.tp]}:u.tp!='A'?{st:'chk',t:TP[u.tp]}:s.sat!=null?{st:'ok',n:1,t:TP.A+` You have an SAT score of ${s.sat}.`}:{st:gone?'no':'todo',n:1,t:TP.A+(s.yr==2027?` The next SAT is on 6 March 2027${gone?', after this deadline':''}.`:'')};
 if(s.sat>=r.min&&s.sat!=null)return{st:'ok',n:1,t:r.t+` You have ${s.sat}.`};
 if(r.alt)return{st:'chk',t:r.t};
 return s.sat==null?{st:s.yr==2027?'no':'todo',n:1,t:r.t+(s.yr==2027?' The next SAT is on 6 March 2027, after this deadline.':'')}:{st:'no',n:1,t:r.t+` You entered ${s.sat}.`}}
function homeWarning(u,c){
 if(!c)return'';
 if(u.cc==c||(u.cc=='HK'&&c=='CN'))return`You may count as a ${['US','GB','CA','AU'].includes(u.cc)?'home':'local'} applicant here, so the fee, dates and requirements can differ. Follow the official page.`;
 if(u.cc=='IE'&&(EUROPE.includes(c)||c=='GB'))return'EU and UK applicants usually use a different application route in Ireland. Follow the official page.';
 if(u.cc=='NL'&&EUROPE.includes(c))return'These dates are for applicants from outside Europe. Yours can differ.';
 return''}

// ---------- cheapest English test plan ----------
const takes=(u,k)=>!!(u.e[k]||u.e.any?.includes(k));
function testPlan(list,s){
 const kinds=['det','ielts','toefl'];let best={tests:[],left:list,price:0};
 for(let m=1;m<8;m++){const set=kinds.filter((_,i)=>m>>i&1);
  const left=list.filter(u=>!set.some(k=>takes(u,k))),price=set.reduce((a,k)=>a+cost(...testPrice(k,s).p,s),0);
  const used=set.every(k=>list.some(u=>takes(u,k)));
  if(used&&(left.length<best.left.length||(left.length==best.left.length&&price<best.price)))best={tests:set,left,price}}
 best.aim=best.tests.map(k=>{const rest=best.tests.filter(x=>x!=k);
  // each university goes to the cheapest chosen test it accepts
  const mine=list.filter(u=>takes(u,k)&&!rest.some(o=>takes(u,o)&&cost(...testPrice(o,s).p,s)<cost(...testPrice(k,s).p,s)));
  return{k,score:Math.max(0,...mine.map(u=>u.e[k]||0)),n:mine.length,open:mine.filter(u=>!u.e[k]).length,...testPrice(k,s)}});
 return best}
const byDate=(a,b)=>(round(a.u||a)?.[0]||'9999').localeCompare(round(b.u||b)?.[0]||'9999')||(a.u||a).n.localeCompare((b.u||b).n);
function work(s){
 const picked=s.on.map(i=>find(i,s)).filter(Boolean).sort(byDate),f=fees(picked,s);
 const list=picked.map((u,i)=>({u,m:marksCheck(u,s),e:englishCheck(u,s),z:satCheck(u,s),x:courseCheck(u,s),fee:f[i]}));
 const sum=f.reduce((a,x)=>a+x,0);
 const all=testPlan(list.filter(x=>x.e.need).map(x=>x.u),s),sure=testPlan(list.filter(x=>x.e.need&&!x.e.maybe).map(x=>x.u),s);
 const sends=s.sat==null?[]:list.filter(x=>x.z&&x.u.sat&&!x.u.sat.alt&&s.sat>=x.u.sat.min),send=sends.length*cost(...SAT_SEND,s);
 const extra=list.some(x=>x.u.cc=='DE')&&APS[s.country]?cost(...APS[s.country],s):0;
 const law=s.sub=='law'&&list.some(x=>x.u.lnat)?cost(...LNAT[s.country=='GB'||EU.includes(s.country)?'near':'far'],s):0;
 const off=s.hard?list.filter(x=>waiver(x.u,s)=='hard'&&x.fee>0):[];
 const total=sum+all.price+send+extra+law,low=total-off.reduce((a,x)=>a+x.fee,0)-(all.price-sure.price);
 const checks=list.flatMap(x=>[x.m,x.e,x.z]).filter(c=>c&&c.n),done=checks.filter(c=>c.st=='ok').length;
 return{list,fees:sum,all,sure,sends,send,extra,law,off,total,low,done,of:checks.length}}

// ---------- drawing ----------
const esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const TAG={ok:'Met',no:'Not met',todo:'To do',chk:'Check',inf:'No cut-off',ex:'Extra step'};
const R4=r=>['ed','ed2'].includes(r?.[2]);
const line=(name,c)=>c?`<li><span class="st ${c.st=='inf'?'ok':c.st}">${c.tag?c.tag:c.track?'On track':c.st=='inf'&&name=='English'?'Not needed':TAG[c.st]}</span><span><b>${name}.</b> ${esc(c.t)}</span></li>`:'';
const left=n=>n==0?'today':n==1?'tomorrow':n+' days left';
function lamps(u){const x=round(u);if(!x)return`<div class="lights">${'<i class="lamp"></i>'.repeat(5)}<p>${closed(u)?'The deadline has passed.':u.own?'No date yet. Add yours below.':(u.roll||'No date confirmed')+'.'}</p></div>`;
 const n=days(today(),x[0]),lit=n<=7?5:n<=14?4:n<=30?3:n<=60?2:1;
 return`<div class="lights">${[1,2,3,4,5].map(i=>`<i class="lamp${i<=lit?' lit':''}"></i>`).join('')}<p>${esc(x[1])}${S.yr==2028&&x[1]!='Your date'?', expected around':''} ${nice(x[0])}, <b>${left(n)}</b></p></div>`}
const findCourse=u=>'https://www.google.com/search?q='+encodeURIComponent(`site:${domain(u)} bachelor ${S.crs[u.id]||(S.sub?SUBJECTS[S.sub][1]:'courses')}`);
// Round, course name, and the fee or date where we have none.
function inputs(u){const l=rounds(u,S),t=today(),now=round(u),o=typed(u,S),id=esc(u.id);
 const r=l.length>(u.roll?0:1)&&l.some(x=>x[0]>=t)?`<label for="r-${id}">Application round<select id="r-${id}" data-r="${id}">${l.map((x,i)=>`<option value="${i}"${x==now||now&&x[0]==now[0]&&x[1]==now[1]?' selected':''}${x[0]<t?' disabled':''}>${esc(x[1])}, ${nice(x[0])}${x[0]<t?' (passed)':''}</option>`).join('')}${u.roll?`<option value="${ROLL}"${now?'':' selected'}>Rolling, no fixed date</option>`:''}</select></label>`:'';
 const c=`<label for="k-${id}">Course name<input id="k-${id}" data-k="${id}" maxlength="80" value="${esc(S.crs[u.id]||'')}" placeholder="${S.sub?esc(SUBJECTS[S.sub][0]):'Optional'}"></label>`;
 const f=u.f==null&&!isEU(u,S)?`<label for="f-${id}">Application fee<span class="pair"><select id="c-c-${id}" data-c="${id}" aria-label="Currency">${curList.map(k=>`<option${k==curOf(u,S)?' selected':''}>${k}</option>`).join('')}</select><input id="f-${id}" data-f="${id}" type="number" inputmode="decimal" min="0" step="0.01" value="${o.f??''}"></span></label>`:'';
 const d=!datesFor(u,S).length?`<label for="d-d-${id}">Deadline<input id="d-d-${id}" data-d="${id}" type="date" value="${esc(o.d||'')}"></label>`:'';
 const q=u.per?`<label for="n-${id}">Number of ${u.per}s<input type="number" id="n-${id}" data-n="${id}" min="1" max="10" value="${S.qty[u.id]||1}"></label>`:'';
 return`<div class="set">${r}${c}${q}${f}${d}</div>`+(domain(u)?`<p class="find"><a href="${findCourse(u)}" target="_blank" rel="noopener">Search its site for ${S.crs[u.id]?'this course':S.sub?esc(SUBJECTS[S.sub][0].toLowerCase()):'courses'}</a></p>`:'')}
const SAY={hard:'Hardship fee waiver possible. ',no:'No fee waiver for international applicants. ',none:'No fee waiver found on its pages. ',q:''};
const papers=s=>s.sys&&s.sys!='other'&&!INDIAN.includes(s.sys)?`Your ${cert(s)[0]}, with marks for each subject. If it is not in English, add a certified translation.`:'';
function card({u,m,e,z,x,fee:f},ont){
 const open=$('d-'+u.id)?.open,ind=!S.sys||INDIAN.includes(S.sys),docs=[papers(S),...u.k.filter(t=>ind||!/Class 1|Class 9|CBSE|ISC|Applied Maths/.test(t))].filter(Boolean),w=homeWarning(u,S.country);
 const src=[...u.s,...(x?.src?[x.src]:[]),...(rounds(u,S).some(r=>/^(ed|ea|rea)/.test(r[2]))?RDEFS:[]),...(PAGE[u.id]?.(S.sys,S.country)||[])],all=rounds(u,S);
 const talk=LANG[u.cc]&&u.gen&&!u.en&&!u.e.none?`Many bachelor’s courses in ${place(u.cc)} are taught in ${LANG[u.cc]}. Check that yours is in a language you can study in.`:'';
 const shared=!isEU(u,S)&&f==0&&(u.grp||u.id=='tor'&&ont);
 return`<article class="glass u"><div class="head"><h3>${esc(u.n)}</h3><strong>${shared?'Shared':noFee(u,S)?'Add fee':f==0?'Free':fmt(f)}</strong><span>${esc(u.p)}. ${feeSay(u,S,ont)}.</span></div>
${lamps(u)}${w?`<p class="warn">${w}</p>`:''}${u.warn?`<p class="warn">${u.warn}</p>`:''}${talk?`<p class="note">${talk}</p>`:''}
${inputs(u)}
<ul class="req">${proofRows(u,S)}${line('Course',x)}${line('Marks',m)}${line('English',e)}${line('SAT',z)}</ul>
<details id="d-${esc(u.id)}"${open?' open':''}><summary>${u.own?'Official site':'What to prepare, waivers and sources'}</summary><div>
${u.own?'<p>This one comes from an open list of universities, so we have not checked its fee, dates or requirements. Everything you type here counts towards your total.</p>':`${docs.length?`<ul>${docs.map(t=>`<li>${t}</li>`).join('')}</ul>`:''}${!u.k.length?'<p>We have not found a full document list yet.</p>':''}
${feeOf(u,S)?`<p>${SAY[waiver(u,S)]}${u.t||''}</p>`:''}${u.cov?`<p>${u.cov}</p>`:''}
${all.length?`<p>${all.map(x=>`${esc(x[1])}: ${nice(x[0])}`).join('<br>')}</p>`:''}`}
${src.length?`<p>Official pages: ${src.map(x=>`<a href="${x[1]}" target="_blank" rel="noopener">${x[0]}</a>`).join(', ')}.${u.own?'':` Marks, English and documents were checked on ${u.ck||CHECKED}${u.old?`, partly from a copy saved on ${u.old}`:''}.`}</p>`:''}</div></details></article>`}
// ---------- where each fee and deadline was confirmed ----------
const link=(t,h)=>`<a href="${h}" target="_blank" rel="noopener">${t}</a>`;
const serviceOf=u=>SERVICE[u.grp]||(u.s.some(x=>x[1]==CA_GRID[1])?SERVICE.grid:u.st=='University of California'?SERVICE.uc:/^California State/.test(u.st||'')?SERVICE.csu:null);
// Returns [what, where, link, day], or [what] when nothing official confirmed it.
function proof(u,s){
 const c=SEEN[u.id]||{},v=serviceOf(u),home=s.country==u.cc&&u.fh!=null,all=rounds(u,s);
 const fee=noFee(u,s)||c.nofee&&!home?null:c.f&&!home&&!isEU(u,s)?['its own page',c.f,c.on]:v?.fee?[v.name,v.fee,v.on]:null;
 const date=!all.length&&!u.roll||c.none?null:c.d?['its own page',c.d,c.on]:v?.date&&(all.length||v==SERVICE.grid)?[v.name,v.date,v.on]:null;
 return{fee,date}}
function proofRows(u,s){
 if(u.own)return'';
 const{fee,date}=proof(u,s),own=u.web?` Check ${link('its site',site(u.web)[1])}.`:'',at=x=>`Read on ${link(x[0],x[1])} on ${x[2]}.`;
 const row=(ok,name,t)=>`<li><span class="st ${ok?'ok':'ex'}">${ok?'Confirmed':'Not confirmed'}</span><span><b>${name}.</b> ${t}</span></li>`;
 const late=s.yr==2028?' That is this year’s date. The 2028 one is not out yet.':'';
 if(fee&&date&&fee[0]==date[0]&&fee[2]==date[2])return row(1,'Fee and deadline',(fee[1]==date[1]?at(fee):`Read on ${fee[0].replace('own page','own pages')} (${link('fee',fee[1])}, ${link('deadline',date[1])}) on ${fee[2]}.`)+late);
 return row(fee,'Fee',fee?at(fee):typed(u,s).f!=null?`This is the amount you typed.${own}`:(SEEN[u.id]?.nofee&&u.f!=null?`We could not confirm this amount. The official page did not open, or two official pages do not agree.${own}`:`We found no amount on an official page.${own}`))
  +row(date,'Deadline',date?at(date)+late:typed(u,s).d&&!rounds(u,blankOwn(s,u)).length?`This is the date you typed.${own}`:`We found no official date for this year.${own}`)}
// The total stays at the bottom of the screen until the plan itself is in view.
let planSeen=false;
const bar=()=>{$('bar').hidden=$('plan').hidden||planSeen};
new IntersectionObserver(e=>{planSeen=e.at(-1).isIntersecting;bar()},{rootMargin:'0px 0px -80px'}).observe($('plan'));
// The same for each test that is in the total.
function testRows(r){
 const l=[...r.all.tests.map(k=>[LABEL[k]+' price',k=='ielts'&&S.country=='IN'&&today()>='2027-01-01'?null:PRICED[k+'.'+S.country]||PRICED[k],k]),...(r.send>0?[['SAT report price',PRICED.sat]]:[]),...(r.law>0?[['LNAT price',PRICED.lnat]]:[])];
 return l.length?`<ul class="req">${l.map(([n,x,k])=>`<li><span class="st ${x?'ok':'ex'}">${x?'Confirmed':'Not confirmed'}</span><span><b>${n}.</b> ${x?`Read on ${link(x[0],x[1])} on ${x[2]}.`:`We could not read an official price for your country, so this is ${k=='det'?'the last one we found':'from a guide'}. Check ${link('the test’s site',TESTSITE[k])} before you book.`}</span></li>`).join('')}</ul>`:''}
const TESTSITE={ielts:'https://ielts.org/',toefl:'https://www.ets.org/toefl.html',det:'https://englishtest.duolingo.com/'};
const blankOwn=(s,u)=>({...s,own:{...s.own,[u.id]:{}}});
const LANG={DE:'German',AT:'German',CH:'German, French or Italian',SE:'Swedish',FI:'Finnish or Swedish',NL:'Dutch',IT:'Italian',FR:'French',ES:'Spanish',BE:'Dutch or French',DK:'Danish',JP:'Japanese',KR:'Korean'};
const aimText=a=>LABEL[a.k]+(a.score?a.k=='det'?' '+a.score:' '+a.score.toFixed(1):'');
const listOf=l=>{const n=l.map(x=>esc((x.u||x).n));return n.length>1?n.slice(0,-1).join(', ')+' and '+n.at(-1):n[0]};
// Every chosen date in order, grouped by day.
function calendar(r){const g={};for(const x of r.list){const d=round(x.u);if(d)(g[d[0]]??=[]).push(`${esc(x.u.n)}${/^Your date|^UCAS|deadline$/i.test(d[1])?'':` (${esc(d[1].replace(/, (opens|opened|closes).*/i,'').replace(/,? closes$/,''))})`}`)}
 const k=Object.keys(g).sort();return k.length<2?'':`<details class="dates" id="d-dates"${$('d-dates')?.open?' open':''}><summary>All your dates in order</summary><ol>${k.map(d=>`<li><b>${nice(d)}</b> ${g[d].join(', ')}</li>`).join('')}</ol></details>`}
function planHTML(r){
 const parts=[['Application fees',r.fees],[r.all.tests.length?'English test: '+r.all.tests.map(k=>LABEL[k]).join(' and '):'English tests',r.all.price],['Official SAT reports',r.send],['LNAT law test',r.law],['APS certificate for Germany',r.extra]].filter(p=>p[1]>0),top=Math.max(...parts.map(p=>p[1]),1);
 const up=r.list.map(x=>[x.u,round(x.u)]).filter(x=>x[1])[0];
 const why=[r.off.length?'fee waivers at '+listOf(r.off):'',r.all.price>r.sure.price?'English waivers at '+listOf(r.list.filter(x=>x.e.maybe)):''].filter(Boolean);
 const mine=r.list.filter(x=>!homeWarning(x.u,S.country)),under=mine.filter(x=>x.m.st=='no'),step=mine.filter(x=>x.m.st=='ex'),late=r.list.filter(x=>closed(x.u)),uk=r.list.filter(x=>x.u.grp=='ucas'),ask=r.list.filter(x=>noFee(x.u,S)),bind=r.list.filter(x=>R4(round(x.u))),rea=r.list.filter(x=>round(x.u)?.[2]=='rea'),soon=r.list.filter(x=>/^ea/.test(round(x.u)?.[2])&&x.u.cc=='US');
 let tip='';
 if(r.all.tests.length){const guess=r.all.aim.some(a=>!a.sure),needN=r.list.filter(x=>x.e.need).length-r.all.left.length;
  tip=`<p class="note"><b>${r.all.aim.some(a=>a.score)?'Aim for':'Plan to take'} ${r.all.aim.map(aimText).join(' and ')}.</b> ${r.all.tests.length>1?'Together they are':'It is'} the cheapest way to cover ${needN==1?'the one university':'the '+needN+' universities'} on your list that may still need an English score.${r.all.price>r.sure.price||r.all.aim.map(aimText)+''!=r.sure.aim.map(aimText)+''?(r.sure.tests.length?` If your English waivers are approved, ${r.sure.aim.map(aimText).join(' and ')} would be enough.`:' If your English waivers are approved, you may not need one at all.'):''}${r.all.aim.some(a=>a.open)?' Some of them publish no score in the table we used, so check their sites for the exact number.':''}${guess?' We don’t have a confirmed price for your country, so this uses a typical one.':''}${S.country=='IN'&&r.all.tests.includes('ielts')&&today()<'2027-01-01'?` IELTS in India costs ₹19,000 now and is reported to rise to ₹20,900 on 1 January 2027.`:''}</p>`}
 if(r.all.left.length)tip+=`<p class="note">No test we price covers ${listOf(r.all.left)}. Check the official page.</p>`;
 const paid=l=>fmt(l.reduce((a,x)=>a+x.fee,0));
 if(step.length)tip+=`<p class="note alert"><b>Your certificate needs an extra step.</b> At ${listOf(step)}, ${S.sys=='other'?'your certificate':'the '+esc(cert(S)[0])} is not enough by itself. See each one below before you pay.</p>`;
 if(under.length)tip+=`<p class="note alert"><b>Think before you pay.</b> Your marks are under the published minimum at ${listOf(under)}. ${under.length==1?'That fee is':'Those fees are'} ${paid(under)} of your total.</p>`;
 if(APS_TOO.includes(S.country)&&r.list.some(x=>x.u.cc=='DE'))tip+='<p class="note">Germany also asks students from your country for an APS certificate. We could not confirm its price, so it is not in your total.</p>';

 const unk=r.list.filter(x=>x.u.e.unk);
 if(unk.length&&!r.all.tests.length&&!['ielts','toefl','det'].some(k=>S[k]!=null)&&!SPEAK.includes(S.country))tip+=`<p class="note">We have not checked the English rule at ${unk.length==1?listOf(unk):unk.length+' of these'}. If you need a test, IELTS costs about ${fmt(cost(...testPrice('ielts',S).p,S))} and is not in your total yet.</p>`;
 if(ask.length)tip=`<p class="note alert"><b>${ask.length==1?'One fee is':ask.length+' fees are'} missing from this total.</b> We could not confirm what ${listOf(ask)} ${ask.length==1?'charges':'charge'}. Type the fee in below and it will be added.</p>`+tip;
 if(bind.length>1)tip+=`<p class="note alert"><b>You have ${bind.length} Early Decision choices.</b> Early Decision is a promise to go, so you can only have one open at a time. Change the round at all but one of these: ${listOf(bind)}.</p>`;
 else if(bind.length)tip+=`<p class="note alert"><b>Early Decision at ${listOf(bind)} is binding.</b> If it says yes, you go and withdraw your other applications. Be sure you can afford it first.</p>`;
 if(rea.length&&(rea.length>1||bind.length||soon.length))tip+=`<p class="note alert"><b>Restrictive early action limits your other early applications.</b> Read the rule at ${listOf(rea)} before you apply early anywhere else.</p>`;
 if(uk.some(x=>x.u.id=='gb-ox')&&uk.some(x=>x.u.id=='gb-cam'))tip+='<p class="note alert">You can’t apply to both Oxford and Cambridge in the same year. Keep one.</p>';
 if(S.yr==2028)tip+='<p class="note">Dates for 2028 entry are not out yet. These are this year’s dates moved on by a year, so use them to plan. Fees can change too.</p>';
 if(uk.length>5)tip+=`<p class="note alert">UCAS lets you choose up to five UK courses. You have ${uk.length} UK universities here.</p>`;
 if(late.length)tip+=`<p class="note">The deadline has passed at ${listOf(late)}. Untick ${late.length==1?'it':'them'} if you didn’t apply${S.yr==2027?', or switch to 2028 entry':''}.</p>`;
 return`<h2>Your plan${S.country?' from '+esc(names.of(S.country)):''}</h2><div class="sum"><div><div class="big">${fmt(r.total)}</div>
<p>Estimated cost to apply to ${r.list.length} ${r.list.length==1?'university':'universities'}.</p>
${why.length?`<p class="note">Could fall to <b>${fmt(r.low)}</b> if you get ${why.join(', and ')}.</p>`:S.hard?'<p class="note">None of your universities offers a hardship waiver you could use.</p>':''}
${up?`<p class="next">Next deadline: <b>${esc(up[0].n)}, ${nice(up[1][0])}</b>, ${left(days(today(),up[1][0]))}.</p>`:''}
${calendar(r)}
<div class="acts"><button type="button" class="go" id="copy">Copy my plan</button><button type="button" class="plain" id="reset">Start again</button></div><textarea id="box" readonly hidden aria-label="Your plan as text"></textarea></div>
<div>${parts.map(([n,v])=>`<div class="row"><span>${n}</span><b>${fmt(v)}</b><div class="track"><i style="width:${v/top*100}%"></i></div></div>`).join('')}${testRows(r)}${tip}</div></div>`}
function text(r){return[`My application plan: ${fmt(r.total)} for ${r.list.length} universities`,...r.list.map(x=>{const d=round(x.u);return`${x.u.n}: ${S.crs[x.u.id]?S.crs[x.u.id]+', ':''}${noFee(x.u,S)?'fee not confirmed':x.u.grp&&!x.fee?'shared fee':fmt(x.fee)}, ${d?d[1]+' '+nice(d[0]):closed(x.u)?'deadline passed':x.u.roll||'no date yet'}`}),r.all.tests.length?`English test to take: ${r.all.aim.map(aimText).join(' and ')}, about ${fmt(r.all.price)}`:'',r.send?`Official SAT reports: ${fmt(r.send)}`:'',r.law?`LNAT law test: ${fmt(r.law)}`:'',r.extra?`APS certificate for Germany: ${fmt(r.extra)}`:'',`Includes a ${S.card}% bank charge on foreign payments. Check official pages before paying. Made with UniFeeCheck.`].filter(Boolean).join('\n')}
const price=u=>u.grp?GROUPS[u.grp].tile:u.f==null?'fee not confirmed':feeOf(u,S)?SYMB(u.c)+feeOf(u,S).toLocaleString('en-US'):'no fee';
// ---------- choosing universities ----------
const PAGE_SIZE=18;let shownN=PAGE_SIZE,dir=null,asked=false;
const flat=t=>t.normalize('NFD').replace(/[\u0300-\u036f’']/g,'').toLowerCase();
const plainText=t=>' '+flat(t).replace(/[^\p{L}\p{N}]+/gu,' ')+' ';
const byName=(a,b)=>a.ord.localeCompare(b.ord);
for(const u of UNIS){u.nm=plainText(u.n);u.key=plainText([u.n,u.p,place(u.cc),u.st,u.web].join(' '));u.ord=flat(u.n).replace(/^(the )?(university|technical university|college) (of|for) (the )?|^the /,'')}
// Two quick filters for long lists.
const KEEP={free:u=>!u.grp&&u.f!=null&&!feeOf(u,S),open:u=>!closed(u)};let keep=[];
// Best matches first: the whole word in the name, then anywhere, then the start of a word. Letters inside a word count only if nothing else fits.
// Among equals, the shortest names come first, with a small lift for the ones checked by hand: "Boston" finds Boston University before Boston Architectural College.
const COMMON=new Set('the of at in and for university college institute'.split(' '));
function search(list,words){
 const rank=u=>words.every(w=>u.nm.includes(` ${w} `))?0:words.every(w=>u.key.includes(` ${w} `))?1:words.every(w=>u.key.includes(' '+w))?2:words.every(w=>u.key.includes(w))?3:4;
 const more=u=>{const n=u.nm.trim().split(' ').filter(w=>!COMMON.has(w)&&!words.includes(w)).length;return u.e&&!u.gen?Math.max(n-1,.5)-.01:n};
 const l=list.map(u=>[rank(u),more(u),u]).filter(x=>x[0]<4).sort((a,b)=>a[0]-b[0]||a[1]-b[1]),top=l[0]?.[0];return l.filter(x=>top==3||x[0]<3).map(x=>x[2])}
// The open list of every other university is a big file, so it loads only when it is needed.
function needDirectory(){if(asked)return;asked=true;const t=document.createElement('script');t.src='directory.js';
 t.onload=()=>{dir=Object.entries(DIRECTORY).flatMap(([cc,l])=>l.split('\n').map(x=>{const[n,w]=x.split('|');return{id:'x-'+cc+'-'+w,n,cc,w,nm:plainText(n),key:plainText(n+' '+place(cc)+' '+w)}}));tiles()};
 t.onerror=()=>{asked=false};document.head.append(t)}
const tile=(id,n,t,on)=>`<label class="tile" for="c-${esc(id)}"><input type="checkbox" id="c-${esc(id)}" data-u="${esc(id)}"${on?' checked':''}><span>${esc(n)}<small>${esc(t)}</small></span></label>`;
function tiles(){
 const q=plainText($('q').value).trim(),words=q.split(' ').filter(Boolean);
 const on=S.on.map(i=>find(i)).filter(Boolean),rest=u=>!S.on.includes(u.id);
 const mine=UNIS.filter(u=>rest(u)&&(q||S.where.includes(u.cc))&&keep.every(k=>KEEP[k](u))).sort(byName),ours=q?search(mine,words):mine;
 const others=keep.length||!dir?[]:q?search(dir.filter(rest),words):dir.filter(u=>rest(u)&&S.where.includes(u.cc)&&(S.more||!(BYCC[u.cc]>12)));
 const any=q||S.where.length;if(any)needDirectory();
 const sub=u=>`${u.p}, ${u.own?'not checked by us':price(u)}${closed(u)?', deadline passed':''}`;
 let left=shownN;const a=ours.slice(0,left);left-=a.length;const b=others.slice(0,Math.max(left,q?6:0));
 // While someone searches, the matches come before their own list.
 const own=on.length?`<h4>Your list</h4>${on.map(u=>tile(u.id,u.n,sub(u),1)).join('')}`:'';
 $('tiles').innerHTML=(q?'':own)
  +(a.length?`<h4>${on.length?'Add more':'Tick the ones you like'}</h4>${a.map(u=>tile(u.id,u.n,sub(u))).join('')}`:'')
  +(b.length?`<h4>Not checked by us <small>From an open list. You can add the fee and date yourself. Some names may be old.</small></h4>${b.map(u=>tile(u.id,u.n,place(u.cc))).join('')}`:'')+(q?own:'');
 const hidden=ours.length-a.length+others.length-b.length,out=S.where.filter(c=>BYCC[c]>12),extra=!q&&!S.more&&dir&&!keep.length?dir.filter(u=>out.includes(u.cc)).length:0;
 const total=UNIS.length.toLocaleString('en-US');
 $('none').innerHTML=(any&&!ours.length&&!others.length&&(dir||keep.length)?q||keep.length?'No match. ':'':'')
  +(hidden>0?`<button type="button" class="plain" id="more">Show ${Math.min(hidden,PAGE_SIZE*2)} more of ${hidden.toLocaleString('en-US')}</button>`:'')
  +(extra&&!hidden?`<button type="button" class="plain" id="every">Show ${extra} we have not checked</button>`:'')
  +(q&&q.length>2&&!hidden?`<button type="button" class="plain" id="own">Add “${esc($('q').value.trim())}” yourself</button>`:'')
  +(!any?`We list ${total} universities in ${Object.keys(BYCC).length} places, with the fees and dates we could confirm. You can also add any other university in the world.`:'');
 $('keep').hidden=!any;document.querySelectorAll('#keep button').forEach(b=>b.setAttribute('aria-pressed',keep.includes(b.dataset.keep)));
 document.querySelectorAll('#chips button').forEach(b=>b.setAttribute('aria-pressed',S.where.includes(b.dataset.p)));
 $('other').value=''}
function results(keepFocus){
 const r=work(S),some=r.list.length>0,f=keepFocus&&document.activeElement?.id;
 $('plan').hidden=!some;bar();
 $('plan').innerHTML=some?planHTML(r):'';$('unis').innerHTML=r.list.map(x=>card(x,r.list.some(y=>y.u.grp=='ouac'))).join('');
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
 $('country').value=S.country;shape();$('sub').value=S.sub;$('yr').value=S.yr;$('when').value=S.when;$('whensay').textContent=WHENSAY[S.when];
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
 for(const k in NUM)b[k]=num(o[k],k=='esch'?eschRange(b):NUM[k]);b.marks=num(o.marks,markRange(b));b.g=[0,1,2].map(i=>o.g?.[i] in LET?o.g[i]:'');
 b.sub=SUBJECTS[o.sub]?o.sub:'';b.yr=o.yr==2028?2028:2027;b.when=WHEN[o.when]?o.when:'next';b.more=!!o.more;
 for(const[i,v]of Object.entries(o.own||{})){if(!v||typeof v!='object'||!BY[i]&&!(v.n&&(HOME[v.cc])))continue;const x=b.own[i]={};if(!BY[i])Object.assign(x,{n:String(v.n).slice(0,120),cc:v.cc,w:/^[a-z0-9.-]*$/.test(v.w||'')?v.w||'':''});if(num(v.f,[0,1e7])!=null)x.f=num(v.f,[0,1e7]);if(RATE[v.c])x.c=v.c;if(/^\d{4}-\d\d-\d\d$/.test(v.d))x.d=v.d}
 b.on=[...new Set(o.on||[])].filter(i=>find(i,b));b.where=(o.where||[]).map(p=>Object.keys(PLACE).find(c=>PLACE[c]==p)||p).filter(c=>HOME[c]);
 for(const i of b.on){if(o.qty?.[i])b.qty[i]=Math.round(num(o.qty[i],[1,10])||1);if(o.rd?.[i]>=ROLL)b.rd[i]=+o.rd[i];if(o.crs?.[i])b.crs[i]=String(o.crs[i]).slice(0,80)}return b}

// ---------- set up ----------
$('country').insertAdjacentHTML('beforeend',Object.keys(HOME).map(c=>[c,names.of(c)]).sort((a,b)=>a[1].localeCompare(b[1])).map(([c,n])=>opt(c,n)).join(''));
$('show').innerHTML=opt('','Your currency')+['USD','EUR','GBP','INR'].map(c=>opt(c,money.of(c))).join('');
const BYCC={};for(const u of UNIS)BYCC[u.cc]=(BYCC[u.cc]||0)+1;
$('chips').innerHTML=Object.keys(BYCC).sort((a,b)=>place(a).localeCompare(place(b))).map(c=>`<button type="button" data-p="${c}">${place(c)}<small>${BYCC[c].toLocaleString('en-US')}</small></button>`).join('');
$('other').innerHTML=opt('','Another country')+Object.keys(HOME).filter(c=>!BYCC[c]).map(c=>[c,names.of(c)]).sort((a,b)=>a[1].localeCompare(b[1])).map(([c,n])=>opt(c,n)).join('');
$('sub').innerHTML=opt('','Not sure yet')+Object.entries(SUBJECTS).map(([k,v])=>opt(k,v[0])).join('');
$('when').innerHTML=Object.entries(WHEN).map(([k,v])=>opt(k,v)).join('');
$('rates').innerHTML='Exchange rates are from the <a href="https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html">European Central Bank</a> on 24 December 2026, and an <a href="https://github.com/fawazahmed0/exchange-api">open rates project</a> for other currencies. Your plan shows if a test price was confirmed on the official site. The other IELTS and TOEFL prices come from <a href="https://bandladder.com/guides/ielts-exam-fee-2026">two</a> <a href="https://www.toeflmocktests.com/blog/toefl-fees-2026/">guides</a>. The Duolingo price of US$70 is before tax.';
if(PUBLIC)$('private').textContent+=' GitHub hosts this site and logs visitors’ IP addresses for security.';
if(COUNTER&&PUBLIC)$('private').textContent+=' We count visits, and visits where someone adds a university, with GoatCounter. It uses no cookies. It sees your browser, country, language, screen width and the page that sent you here, never your answers.';
$('cover').innerHTML=`We have ${UNIS.length.toLocaleString('en-US')} universities in ${Object.keys(BYCC).length} places, mostly from official national lists and the Common App’s own table. For many we only have the fee and dates, and the page says what we have not checked. Every other university comes from an <a href="https://github.com/Hipo/university-domains-list" target="_blank" rel="noopener">open list</a>, and you fill in its fee and date yourself.`;
const changed=focus=>{save();results(focus)};
$('start').addEventListener('submit',e=>e.preventDefault());
$('start').addEventListener('input',e=>{const{id,value}=e.target;
 if(id=='q'){shownN=PAGE_SIZE;return tiles()}
 if(id=='other'){if(value&&!S.where.includes(value))S.where.push(value);shownN=PAGE_SIZE;save();return tiles()}
 if(id=='sub'||id=='when'||id=='yr'){S[id]=id=='yr'?+value:value;if(id!='sub')S.rd={};$('whensay').textContent=WHENSAY[S.when];tiles()}
 else
 if(id=='country'){const keep=INTL.includes(S.sys)&&!ownCerts(S.country).includes(S.sys);S.country=value;newCert(!value?'':keep?S.sys:certsFor(value)[0])}
 else if(id=='sys')newCert(value);
 else if(id=='show'||id=='kind')S[id]=value;
 else if(/^g[012]$/.test(id))S.g[+id[1]]=value;
 else if(id=='med')S.med=+value;else if(id=='card')S.card=num(value,[0,15])??0;else if(id=='hard')S.hard=e.target.checked;
 else if(id=='marks')S.marks=num(value,markRange(S));
 else if(id=='esch')S.esch=num(value,eschRange(S));
 else if(id in NUM)S[id]=num(value,NUM[id]);
 else if(e.target.dataset.u){const u=e.target.dataset.u,x=dir?.find(d=>d.id==u);if(e.target.checked){if(x&&!S.own[u])S.own[u]={n:x.n,cc:x.cc,w:x.w};S.on=[...S.on,u];countPlan()}else S.on=S.on.filter(i=>i!=u);tiles();$('c-'+u)?.focus({preventScroll:true})}
 changed()});
$('start').addEventListener('focusout',e=>{const i=e.target.id;if(i in NUM||i=='marks')complain(e.target,e.target.value!==''&&S[i]==null)});
$('chips').addEventListener('click',e=>{const p=e.target.closest('button')?.dataset.p;if(!p)return;S.where=S.where.includes(p)?S.where.filter(x=>x!=p):[...S.where,p];S.more=false;shownN=PAGE_SIZE;$('q').value='';save();tiles()});
$('keep').addEventListener('click',e=>{const k=e.target.closest('button')?.dataset.keep;if(!k)return;keep=keep.includes(k)?keep.filter(x=>x!=k):[...keep,k];shownN=PAGE_SIZE;tiles()});
$('unis').addEventListener('change',e=>{const{n,r,k,f,c,d}=e.target.dataset,v=e.target.value,id=n||r||k||f||c||d;if(!id)return;
 if(n)S.qty[n]=Math.round(num(v,[1,10])||1);if(r)S.rd[r]=+v;if(k){if(v.trim())S.crs[k]=v.trim();else delete S.crs[k]}
 if(f||c||d){const o=S.own[id]??={};if(f){const x=num(v,[0,1e7]);if(x==null)delete o.f;else o.f=x;o.c??=find(id).c}if(c)o.c=v;if(d)o.d=v}
 changed(true)});
$('plan').addEventListener('click',async e=>{
 if(e.target.id=='copy'){const t=text(work(S));try{await navigator.clipboard.writeText(t);e.target.textContent='Copied';setTimeout(()=>{if($('copy'))$('copy').textContent='Copy my plan'},1800)}catch{$('box').value=t;$('box').hidden=false;$('box').select()}}
 if(e.target.id=='reset'){undo=S;S=blank();begin();$('none').innerHTML='Cleared. <button type="button" class="plain" id="undo">Undo</button>';$('start').scrollIntoView()}});
$('none').addEventListener('click',e=>{const i=e.target.id;if(i=='undo'&&undo){S=undo;undo=null;begin()}
 if(i=='more'){shownN+=PAGE_SIZE*2;tiles()}if(i=='every'){S.more=true;shownN+=PAGE_SIZE;tiles()}
 if(i=='own'){const n=$('q').value.trim().slice(0,120),cc=S.where.at(-1)||S.country||'US',id='x-'+cc+'-own-'+flat(n).replace(/[^a-z0-9]+/g,'-');S.own[id]={n,cc,w:''};S.on=[...new Set([...S.on,id])];countPlan();$('q').value='';tiles();changed()}});
function begin(){$('q').value='';fields();tiles();changed()}
const start=d=>{let o=null;try{o=JSON.parse(localStorage.getItem(KEY)||localStorage.getItem('unifeecheck3')||localStorage.getItem('unifeecheck2'))}catch{}S=load(d?.on?d:o);begin()};
window.claude?.hot?.snapshot?.(()=>S);
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data);
}
