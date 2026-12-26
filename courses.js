// Courses and rounds. What changes with the subject a student picks. Checked 26 Dec 2026.
// [what we show, what to search for on a university's site]
const SUBJECTS={biz:['Business and management','business management'],fin:['Accounting and finance','finance'],eco:['Economics','economics'],cs:['Computer science, AI and data','computer science'],eng:['Engineering','engineering'],mat:['Mathematics and statistics','mathematics'],phy:['Physics, chemistry and earth sciences','physics chemistry'],bio:['Biology and life sciences','biology'],med:['Medicine','medicine'],den:['Dentistry','dentistry'],vet:['Veterinary medicine','veterinary medicine'],nur:['Nursing, pharmacy and health','health sciences'],psy:['Psychology','psychology'],law:['Law','law'],pol:['Politics and international relations','politics international relations'],soc:['Sociology and social sciences','social sciences'],hum:['History, philosophy and literature','humanities'],lan:['Languages','languages'],geo:['Geography, environment and agriculture','environment geography'],mda:['Media and journalism','media communication'],art:['Art, design and fashion','art design'],arc:['Architecture and planning','architecture'],mus:['Music, drama and film','music drama film'],edu:['Education and teaching','education'],hos:['Tourism, hospitality and sport','tourism hospitality sport']};
const CLINIC=['med','den','vet'];
// Round types. ed and rea come with promises, so the page warns about them.
const WHEN={next:'The next deadline I can make',ed:'Early Decision, where there is one',early:'Early Action or an early round',main:'Regular or main round',late:'The last date they accept'};
const WHENSAY={next:'Each university starts on its next open deadline. You can change any of them in your plan.',ed:'Early Decision is mostly American and it is binding. If you get in, you go. You can only do it at one university at a time.',early:'You apply sooner and hear sooner, and you are usually not tied to going. Some American universities limit where else you can apply early.',main:'The usual deadline for most students.',late:'Late and final rounds. Popular courses may already be full.'};
const RDEFS=[['What the rounds mean','https://www.commonapp.org/static/036088b1889f436e468a065c6a5933b7/Resource_FYTR_AppDictionary_ENG_2025.06.24_3.pdf'],['College Board on early rounds','https://bigfuture.collegeboard.org/plan-for-college/apply-to-college/facts-about-early-decision-and-early-action']];

// Tests that depend on the course. Price: [amount, currency].
const LNAT={near:[75,'GBP'],far:[120,'GBP'],src:['LNAT','https://lnat.ac.uk/what-is-lnat/do-i-need-to-sit-the-test/']};
const EU='AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE'.split(' ');
const UCATS=['UCAT','https://www.ucat.ac.uk/about-ucat/universities/'],UATS=['UAT-UK tests','https://esat-tmua.ac.uk/deadlines/'];
// Which subject needs which UAT-UK test. Oxford and Cambridge publish the full list. The others only say that some courses use it.
const UAT={'gb-ox':{eng:'ESAT',phy:'ESAT for physics',bio:'ESAT for biomedical sciences',cs:'TMUA',mat:'TMUA',eco:'TARA',biz:'TARA',psy:'TARA',pol:'TARA'},'gb-cam':{eng:'ESAT',phy:'ESAT',bio:'ESAT',vet:'ESAT',cs:'TMUA',eco:'TMUA',mat:'TMUA'}};
const UATMAY={imp:'ESAT or TMUA','gb-ucl':'ESAT, TMUA or TARA','gb-lse':'TMUA',war:'TMUA','gb-durham':'TMUA'};
const UATSUB=['eng','phy','bio','cs','mat','eco','fin','biz'];

// Official marks for one course group, where a university prints them. Index into each list.
const BYCOURSE={
unsw:{at:{biz:0,fin:0,phy:1,bio:1,mat:1,eng:2},say:['Commerce','Science','Engineering'],AU:[92,78,89],CN:[80,70,75],ib:[36,29,35],uec:[1,2,2],cbse:[85,75,81],isc:[85,75,81],state:[88,78,84],DE:[1.8,2.6,2],FR:[14.8,12,14.1],NO:[4.6,3.4,4.2],SE:[16.9,14.5,16.1],ZA:[72,62,70],BE:[79,71,77],DK:[9.8,7.9,9.4],eb:[85,67.5,81],FI:[5.6,3.6,5.1],IE:[475,380,455],IT:[93,82,89],NL:[8.6,6.8,8.2],PT:[16,12,15],ES:[9.2,8.2,9],CH:[5.6,4.2,5],CA:[85,76,82]},
mon:{at:{biz:0,fin:1,eco:1,eng:2,hum:3,pol:3,soc:3,lan:3},say:['Business','Commerce','Engineering','Arts'],AU:[77.5,87.5,85,75],CA:[80.1,86.3,84.8,78.5],CN:[65,70,75,65],ib:[27,31,30,26],cbse:[72.5,81,80,70],isc:[67.5,76,75,65],ID:[77,83,81,75],uec:[4.6,3,3.4,5],KR:[74,83,81,72],VN:[8.21,8.49,8.42,8.14]},
mcg:{at:{hum:0,pol:0,soc:0,eco:0,lan:0,biz:1,fin:1,phy:2,bio:2,mat:2,eng:3},say:['Arts','Management','Science','Engineering'],text:{ib:['33 to 36','35 to 38','35 to 39','33 to 42'],al:['AAA to ABB','A*AA to AAB','A*AA to ABB','']}}};

// One line about the course, or nothing if we have nothing checked to say.
function courseCheck(u,s){
 const k=s.sub;if(!k)return null;
 const name=SUBJECTS[k][0].toLowerCase(),late=s.yr==2027;
 if(u.cc=='GB'){
  if(k=='med'||k=='den')return u.med?{st:'todo',t:`You need the UCAT for medicine and dentistry here.${late?' Booking for 2027 entry closed on 16 September 2026.':' Booking for 2028 entry is explained from March 2027.'} Check that it offers ${name}.`,src:UCATS}:{st:'chk',t:`It is not on the UCAT list of medical and dental schools, so it may not offer ${name}.`,src:UCATS};
  if(k=='law'){if(u.lnat)return{st:'todo',t:`Law here needs the LNAT, a separate test. It costs £75 in the UK and EU and £120 elsewhere, and it is in your total.${late?{'gb-ox':' You had to sit it by 15 October 2026.','gb-cam':' You had to sit it by 15 October 2026.','gb-kcl':' Sit it by 31 December 2026.','gb-lse':' Sit it by 31 December 2026.','gb-ucl':' Sit it by 31 December 2026.','gb-bristol':' Sit it by 13 January 2027.','gb-durham':' Sit it by 13 January 2027.'}[u.id]||' Book by 20 January 2027 and sit it by 25 January.':''}`,src:LNAT.src};
   return u.grp?{st:'inf',tag:'No test',t:'It is not on the list of universities that use the LNAT.',src:LNAT.src}:null}
  const t=UAT[u.id]?.[k],m=!t&&UATSUB.includes(k)&&UATMAY[u.id];
  if(t||m)return{st:t?'todo':'chk',t:`${t?`You need a test for this: ${t}.`:`Some courses here use the ${m}. Check yours.`} It costs £78 in the UK and Ireland and £133 elsewhere, and it is not in your total.${late?` Booking for 2027 entry closed on ${t?'28 September':'21 December'} 2026.`:''}`,src:UATS}}
 if(u.cc=='US'&&['med','den','vet','law'].includes(k))return{st:'chk',t:`In the US, ${name} is a graduate degree. You take a bachelor’s in another subject first, then apply again.`};
 if(u.cc=='CA'&&['med','den','vet','law'].includes(k))return{st:'chk',t:`In Canada, ${name} usually comes after some years of another degree. Check whether it takes school leavers.`};
 if(u.id=='aal')return['biz','eco','fin'].includes(k)?{st:'inf',tag:'Noted',t:'Business and economics need an SAT of at least 1200.'}:['cs','eng','mat','phy'].includes(k)?{st:'inf',tag:'Noted',t:'Technology needs an SAT of at least 1350, with 700 in Maths.'}:null;
 if(u.id=='unsw'&&['biz','fin','law'].includes(k))return{st:'chk',t:'Business and Law ask for IELTS 7.0 here.'};
 if(u.id=='smu'&&k=='law')return{st:'chk',t:'Law asks for higher English scores here.'};
 if(u.id=='ntu'&&['biz','eco','fin'].includes(k))return{st:'chk',t:'Business and economics need maths in your final school year.'};
 if(u.id=='mcg'&&['biz','fin'].includes(k))return{st:'chk',t:'Management needs maths up to pre-calculus, and TOEFL 5.0 or Duolingo 130.'};
 if(u.id=='car'&&['law','nur','pol'].includes(k))return{st:'chk',t:'This subject asks for higher English scores here.'};
 if(u.id=='kr-yonsei'&&CLINIC.includes(k))return{st:'chk',t:'Medicine and dentistry need Korean at TOPIK level 5.'};
 return null}
// Dates that depend on the subject.
function datesFor(u,s){
 if(u.grp=='ucas'&&CLINIC.includes(s.sub))return[['2026-10-15','UCAS deadline for most medicine, dentistry and veterinary courses','main']];
 return u.dd?.[s.sub]||u.d}
