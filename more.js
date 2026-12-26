// Universities added in version 4, mostly from official national lists. Checked 26 Dec 2026.
// These have a confirmed fee route and dates. Where a mark or English rule was not checked, the page says so.
// Each row: name | website | anything special
const rows=t=>t.trim().split('\n').map(r=>r.split('|').map(x=>x.trim()));
const PLACE={GB:'United Kingdom',CA:'Canada',SE:'Sweden',FI:'Finland',DE:'Germany',US:'United States',NL:'Netherlands',AU:'Australia',NZ:'New Zealand',DK:'Denmark',CH:'Switzerland',JP:'Japan',KR:'South Korea',AE:'United Arab Emirates',IE:'Ireland',HK:'Hong Kong',SG:'Singapore',FR:'France',IT:'Italy',BE:'Belgium',ES:'Spain',AT:'Austria'};
const NOENG={unk:'We have not checked its English scores yet. Open its site.'};
const slug=(cc,w)=>cc.toLowerCase()+'-'+w.replace(/\.(ac\.uk|edu\.au|edu\.hk|edu\.sg|ac\.nz|ac\.jp|ac\.kr|edu|com|org|[a-z]{2})$/,'').replace(/[^a-z0-9]+/g,'-');
const site=w=>['University site','https://'+(w.split('/')[0].split('.').length>2&&!/\.(ac|edu|co)\.[a-z]{2}$/.test(w.split('/')[0])?'':'www.')+w+'/'];
const add=(cc,n,w,o)=>UNIS.push({id:slug(cc,w),n,p:PLACE[cc],cc,web:w,w:'none',k:[],e:NOENG,gen:1,ck:'26 Dec 2026',...o,s:[site(w),...(o.s||[])]});

// ---------- United Kingdom: every university that recruits through UCAS ----------
const UCAS_S=[['UCAS fee','https://www.ucas.com/applying/applying-to-university/filling-in-your-ucas-application'],['UCAS dates','https://www.ucas.com/applying/applying-to-university/dates-and-deadlines-for-uni-applications']];
const UCAS_D=[['2027-01-13','UCAS deadline','main'],['2027-06-30','Late applications, if places remain','late']];
const OCT=[['2026-10-15','UCAS deadline','main']];
const UCAS_K=['UCAS form with your personal statement','A reference from your school','Predicted grades from your school'];
// U = on the UCAT list of medical and dental schools, L = on the LNAT list for law, O = closes in October for every course
for(const[n,w,f='']of rows(`
University of Aberdeen|abdn.ac.uk|U
Abertay University|abertay.ac.uk
Aberystwyth University|aber.ac.uk
Anglia Ruskin University|aru.ac.uk|U
Arden University|arden.ac.uk
Arts University Bournemouth|aub.ac.uk
Arts University Plymouth|aup.ac.uk
Aston University|aston.ac.uk|U
Bangor University|bangor.ac.uk|U
University of Bath|bath.ac.uk
Bath Spa University|bathspa.ac.uk
University of Bedfordshire|beds.ac.uk
Birkbeck, University of London|bbk.ac.uk
University of Birmingham|birmingham.ac.uk|U
Birmingham City University|bcu.ac.uk
Birmingham Newman University|newman.ac.uk
Bournemouth University|bournemouth.ac.uk
BPP University|bpp.com
University of Bradford|bradford.ac.uk
University of Brighton|brighton.ac.uk|U
University of Bristol|bristol.ac.uk|UL
Brunel University of London|brunel.ac.uk|U
University of Buckingham|buckingham.ac.uk
Buckinghamshire New University|bucks.ac.uk
University of Cambridge|cam.ac.uk|ULO
Canterbury Christ Church University|canterbury.ac.uk|U
Cardiff Metropolitan University|cardiffmet.ac.uk
University of Chester|chester.ac.uk|U
University of Chichester|chi.ac.uk
City St George’s, University of London|citystgeorges.ac.uk|U
Courtauld Institute of Art|courtauld.ac.uk
Coventry University|coventry.ac.uk
University for the Creative Arts|uca.ac.uk
University of Cumbria|cumbria.ac.uk|U
De Montfort University|dmu.ac.uk
University of Derby|derby.ac.uk
University of Dundee|dundee.ac.uk|U
Durham University|durham.ac.uk|L
University of East Anglia (UEA)|uea.ac.uk|U
University of East London|uel.ac.uk
Edge Hill University|edgehill.ac.uk|U
University of Edinburgh|ed.ac.uk|U
Edinburgh Napier University|napier.ac.uk
University of Essex|essex.ac.uk
University of Exeter|exeter.ac.uk|U
Falmouth University|falmouth.ac.uk
University of Glasgow|gla.ac.uk|UL
Glasgow Caledonian University|gcu.ac.uk
Glasgow School of Art|gsa.ac.uk
University of Gloucestershire|glos.ac.uk
Goldsmiths, University of London|gold.ac.uk
University of Greater Manchester (formerly Bolton)|greatermanchester.ac.uk|U
University of Greenwich|gre.ac.uk
Harper Adams University|harper-adams.ac.uk
Hartpury University|hartpury.ac.uk
Heriot-Watt University|hw.ac.uk
University of Hertfordshire|herts.ac.uk|U
University of the Highlands and Islands|uhi.ac.uk
University of Huddersfield|hud.ac.uk
University of Hull|hull.ac.uk|U
Hult International Business School|hult.edu
Keele University|keele.ac.uk|U
University of Kent|kent.ac.uk|U
King’s College London|kcl.ac.uk|UL
Kingston University|kingston.ac.uk
University of Lancashire (formerly UCLan)|lancashire.ac.uk|U
Lancaster University|lancaster.ac.uk|U
University of Law|law.ac.uk
University of Leeds|leeds.ac.uk|U
Leeds Arts University|leeds-art.ac.uk
Leeds Beckett University|leedsbeckett.ac.uk
Leeds Trinity University|leedstrinity.ac.uk
University of Leicester|le.ac.uk|U
University of Lincoln|lincoln.ac.uk|U
Lincoln Bishop University|lincolnbishop.ac.uk
University of Liverpool|liverpool.ac.uk|U
Liverpool Hope University|hope.ac.uk
Liverpool Institute for Performing Arts|lipa.ac.uk
Liverpool John Moores University|ljmu.ac.uk
London Interdisciplinary School|lis.ac.uk
London Metropolitan University|londonmet.ac.uk
London School of Economics (LSE)|lse.ac.uk|L
London South Bank University|lsbu.ac.uk
Loughborough University|lboro.ac.uk
University of Manchester|manchester.ac.uk|U
Manchester Metropolitan University|mmu.ac.uk
Middlesex University|mdx.ac.uk
Newcastle University|ncl.ac.uk|U
University of Northampton|northampton.ac.uk
Northeastern University London|nulondon.ac.uk
Northumbria University|northumbria.ac.uk
Norwich University of the Arts|norwichuni.ac.uk
University of Nottingham|nottingham.ac.uk|U
Nottingham Trent University|ntu.ac.uk
University of Oxford|ox.ac.uk|ULO
Oxford Brookes University|brookes.ac.uk
University of Plymouth|plymouth.ac.uk|U
Plymouth Marjon University|marjon.ac.uk
University of Portsmouth|port.ac.uk|U
Queen Margaret University|qmu.ac.uk
Queen Mary University of London|qmul.ac.uk|U
Queen’s University Belfast|qub.ac.uk|U
Ravensbourne University London|ravensbourne.ac.uk
University of Reading|reading.ac.uk
Regent’s University London|regents.ac.uk
Richmond American University London|richmond.ac.uk
Robert Gordon University|rgu.ac.uk
University of Roehampton|roehampton.ac.uk
Royal Agricultural University|rau.ac.uk
Royal Holloway, University of London|royalholloway.ac.uk
Royal Veterinary College|rvc.ac.uk
University of Salford|salford.ac.uk
University of Sheffield|sheffield.ac.uk|U
Sheffield Hallam University|shu.ac.uk
Scotland’s Rural College (SRUC)|sruc.ac.uk
University of South Wales|southwales.ac.uk
University of Southampton|southampton.ac.uk|U
Southampton Solent University|solent.ac.uk
University of St Andrews|st-andrews.ac.uk|U
St Mary’s University, Twickenham|stmarys.ac.uk|U
University of Staffordshire|staffs.ac.uk
University of Stirling|stir.ac.uk
University of Strathclyde|strath.ac.uk
University of Suffolk|uos.ac.uk
University of Sunderland|sunderland.ac.uk|U
University of Surrey|surrey.ac.uk|U
University of Sussex|sussex.ac.uk|U
Swansea University|swansea.ac.uk|U
Teesside University|tees.ac.uk
Ulster University|ulster.ac.uk
University College Birmingham|ucb.ac.uk
University College London (UCL)|ucl.ac.uk|UL
University of the Arts London (UAL)|arts.ac.uk
UWE Bristol|uwe.ac.uk
University of Wales Trinity Saint David|uwtsd.ac.uk
University of West London|uwl.ac.uk
University of the West of Scotland|uws.ac.uk
University of Westminster|westminster.ac.uk
University of Winchester|winchester.ac.uk
University of Wolverhampton|wlv.ac.uk
University of Worcester|worc.ac.uk|U
Wrexham University|wrexham.ac.uk
University of York|york.ac.uk|U
York St John University|yorksj.ac.uk`))
 add('GB',n,w,{grp:'ucas',f:34.5,c:'GBP',d:f.includes('O')?OCT:UCAS_D,med:f.includes('U'),lnat:f.includes('L'),k:UCAS_K,s:UCAS_S});

// ---------- Ontario: one application centre, OUAC ----------
const OUAC_S=[['OUAC fees','https://www.ouac.on.ca/guide/undergrad-fees/'],['OUAC dates','https://www.ouac.on.ca/guide/undergrad-dates/']];
// ev: fee to check documents from outside Ontario
const ONT={
algomau:['Algoma University',50],brocku:['Brock University',75],carleton:['Carleton University',85,{d:[['2027-04-01','International deadline','main']],s:[['Dates','https://admissions.carleton.ca/deadlines/']]}],uoguelph:['University of Guelph',95],uhearst:['Université de Hearst',200],lakeheadu:['Lakehead University',75],laurentian:['Laurentian University',75],
mcmaster:['McMaster University',95,{sf:{eng:50,nur:30}}],nipissingu:['Nipissing University',80],ocadu:['OCAD University',90],uontario:['Université de l’Ontario français',70],ontariotechu:['Ontario Tech University',80],
uottawa:['University of Ottawa',93,{d:[['2027-01-15','Recommended date','main']],cov:'Most programmes close in May, but they can fill earlier. Send documents by 15 February, or within 30 days of applying.',s:[['Dates','https://www.uottawa.ca/study/undergraduate-studies/application-deadlines']]}],
queensu:['Queen’s University',95],torontomu:['Toronto Metropolitan University (TMU)',90,{d:[['2027-02-01','Guaranteed consideration','main']],s:[['Dates','https://www.torontomu.ca/international/admissions/how-to-apply/program-status-international/']]}],trentu:['Trent University',70],
uwaterloo:['University of Waterloo',95,{sf:{eng:60,arc:60},d:[['2027-02-01','Application deadline','main']],dd:{eng:[['2027-01-15','Engineering deadline','main']]},k:['Documents by 15 February, or 1 February for engineering'],s:[['Dates','https://uwaterloo.ca/future-students/admissions/deadlines']]}],
uwo:['Western University',125],wlu:['Wilfrid Laurier University',95],uwindsor:['University of Windsor',75],
yorku:['York University',90,{sf:{biz:50,fin:50},d:[['2027-03-24','International deadline','main']],dd:Object.fromEntries(['biz','fin'].map(k=>[k,[['2027-01-15','Schulich BBA deadline','main'],['2027-03-24','Other programmes','late']]])),s:[['Dates','https://futurestudents.yorku.ca/requirements/deadlines']]}]};
for(const[w,[n,ev,o={}]]of Object.entries(ONT))add('CA',n,w+'.ca',{grp:'ouac',f:159,c:'CAD',ev,d:[],roll:'Each Ontario university sets its own date. Many close in January',...o,s:[...(o.s||[]),...OUAC_S]});

// ---------- Sweden: UniversityAdmissions.se ----------
const SE_S=[['Dates','https://www.universityadmissions.se/en/key-dates-and-deadlines/autumn-semester-dates/'],['English','https://www.universityadmissions.se/en/entry-requirements/english-language-requirements/'],['Fee and exemptions','https://www.universityadmissions.se/en/fees-scholarships-residence-permit/who-is-required-to-pay-fees/']];
for(const[n,w]of rows(`
Blekinge Institute of Technology|bth.se
Chalmers University of Technology|chalmers.se
Dalarna University|du.se
University of Gothenburg|gu.se
Halmstad University|hh.se
Jönköping University|ju.se
Karlstad University|kau.se
Karolinska Institutet|ki.se
Konstfack|konstfack.se
Kristianstad University|hkr.se
KTH Royal Institute of Technology|kth.se
Linköping University|liu.se
Linnaeus University|lnu.se
Luleå University of Technology|ltu.se
Lund University|lu.se
Malmö University|mau.se
Mid Sweden University|miun.se
Mälardalen University|mdu.se
Örebro University|oru.se
Stockholm University|su.se
Swedish University of Agricultural Sciences|slu.se
Södertörn University|sh.se
Umeå University|umu.se
University of Borås|hb.se
University of Gävle|hig.se
University of Skövde|his.se
University West|hv.se
Uppsala University|uu.se`))
 add('SE',n,w,{grp:'swe',euFree:1,f:900,c:'SEK',d:[['2027-01-15','First round','main'],['2027-04-15','Second round, fewer courses','late']],w:'no',cov:'Pay by 1 February for the first round, or 23 April for the second. Results for the first round come on 8 April.',e:{ielts:6.5,toefl:4.5,told:90,x:'IELTS needs 5.5 in every part.'},s:SE_S});

// ---------- Finland: one national fee, one joint application ----------
const FI_S=[['National fee','https://www.helsinki.fi/en/admissions-and-education/apply-bachelors-and-masters-programmes/apply-bachelors-programmes'],['Joint application dates','https://www.oulu.fi/en/bachelors-admissions-deadlines']];
for(const[n,w]of rows(`
Åbo Akademi University|abo.fi
Hanken School of Economics|hanken.fi
LUT University|lut.fi
Tampere University|tuni.fi
University of Eastern Finland|uef.fi
University of Helsinki|helsinki.fi
University of Jyväskylä|jyu.fi
University of Lapland|ulapland.fi
University of Oulu|oulu.fi
University of Turku|utu.fi
University of Vaasa|uwasa.fi
Arcada University of Applied Sciences|arcada.fi
Centria University of Applied Sciences|centria.fi
Diaconia University of Applied Sciences|diak.fi
Haaga-Helia University of Applied Sciences|haaga-helia.fi
Häme University of Applied Sciences|hamk.fi
Jamk University of Applied Sciences|jamk.fi
Kajaani University of Applied Sciences|kamk.fi
Karelia University of Applied Sciences|karelia.fi
LAB University of Applied Sciences|lab.fi
Lapland University of Applied Sciences|lapinamk.fi
Laurea University of Applied Sciences|laurea.fi
Metropolia University of Applied Sciences|metropolia.fi
Novia University of Applied Sciences|novia.fi
Oulu University of Applied Sciences|oamk.fi
Satakunta University of Applied Sciences|samk.fi
Savonia University of Applied Sciences|savonia.fi
Seinäjoki University of Applied Sciences|seamk.fi
Turku University of Applied Sciences|turkuamk.fi
Vaasa University of Applied Sciences|vamk.fi
Xamk University of Applied Sciences|xamk.fi`))
 add('FI',n,w,{grp:'fin',euFree:1,f:100,c:'EUR',w:'no',d:w=='helsinki.fi'?[['2027-01-19','SAT or ACT route, opens 5 January, closes','main'],['2027-03-23','School-leaving exam route, opens 9 March, closes','late']]:[['2027-01-21','Joint application, opens 7 January, closes','main']],cov:'Some courses have their own dates outside the joint application.',s:FI_S});

// ---------- Germany: members of uni-assist ----------
const DE_S=[['uni-assist members','https://www.uni-assist.de/en/tools/uni-assist-universities/'],['uni-assist fees','https://www.uni-assist.de/en/how-to-apply/pay-all-fees/handling-fees/']];
for(const[n,w]of rows(`
Anhalt University of Applied Sciences|hs-anhalt.de
Ansbach University of Applied Sciences|hs-ansbach.de
TH Aschaffenburg|th-ab.de
Aalen University|hs-aalen.de
TH Augsburg|tha.de
University of Augsburg|uni-augsburg.de
Bauhaus-Universität Weimar|uni-weimar.de
University of Bayreuth|uni-bayreuth.de
Berlin School of Economics and Law (HWR)|hwr-berlin.de
Berliner Hochschule für Technik (BHT)|bht-berlin.de
HTW Berlin|htw-berlin.de
Bielefeld University|uni-bielefeld.de
Bielefeld University of Applied Sciences (HSBI)|hsbi.de
TH Bingen|th-bingen.de
Bochum University of Applied Sciences|hochschule-bochum.de
TH Brandenburg|th-brandenburg.de
BTU Cottbus-Senftenberg|b-tu.de
University of Bremen|uni-bremen.de
City University of Applied Sciences Bremen|hs-bremen.de
Hochschule Bremerhaven|hs-bremerhaven.de
Bucerius Law School|law-school.de
Burg Giebichenstein Halle|burg-halle.de
Charité Berlin|charite.de
TU Chemnitz|tu-chemnitz.de
Coburg University|hs-coburg.de
University of Cologne|uni-koeln.de
TH Köln|th-koeln.de
Hochschule Darmstadt (h_da)|h-da.de
TU Dortmund|tu-dortmund.de
Fachhochschule Dortmund|fh-dortmund.de
TU Dresden|tu-dresden.de
HTW Dresden|htw-dresden.de
University of Duisburg-Essen|uni-due.de
Heinrich Heine University Düsseldorf|hhu.de
Hochschule Düsseldorf|hs-duesseldorf.de
Eberswalde University for Sustainable Development|hnee.de
KU Eichstätt-Ingolstadt|ku.de
Emden/Leer University of Applied Sciences|hs-emden-leer.de
FH Erfurt|fh-erfurt.de
FH Aachen|fh-aachen.de
Flensburg University of Applied Sciences|hs-flensburg.de
Goethe University Frankfurt|uni-frankfurt.de
Frankfurt University of Applied Sciences|frankfurt-university.de
European University Viadrina|europa-uni.de
TU Bergakademie Freiberg|tu-freiberg.de
Free University of Berlin|fu-berlin.de
Fulda University of Applied Sciences|hs-fulda.de
Hochschule Geisenheim|hs-geisenheim.de
Justus Liebig University Giessen|uni-giessen.de
TH Mittelhessen (THM)|thm.de
University of Greifswald|uni-greifswald.de
Martin Luther University Halle-Wittenberg|uni-halle.de
HafenCity University Hamburg|hcu-hamburg.de
HAW Hamburg|haw-hamburg.de
Hochschule Hamm-Lippstadt|hshl.de
Leibniz University Hannover|uni-hannover.de
Hochschule Hannover|hs-hannover.de
Harz University of Applied Sciences|hs-harz.de
Heilbronn University|hs-heilbronn.de
University of Hildesheim|uni-hildesheim.de
Hof University|hof-university.de
Humboldt University of Berlin|hu-berlin.de
TU Ilmenau|tu-ilmenau.de
TH Ingolstadt|thi.de
Jade University|jade-hs.de
RPTU Kaiserslautern-Landau|rptu.de
Kaiserslautern University of Applied Sciences|hs-kl.de
University of Kassel|uni-kassel.de
Kempten University|hs-kempten.de
Kiel University|uni-kiel.de
Kiel University of Applied Sciences|fh-kiel.de
University of Koblenz|uni-koblenz.de
Koblenz University of Applied Sciences|hs-koblenz.de
Landshut University|haw-landshut.de
Leipzig University|uni-leipzig.de
HTWK Leipzig|htwk-leipzig.de
Leuphana University Lüneburg|leuphana.de
LMU Munich|lmu.de
University of Lübeck|uni-luebeck.de
TH Lübeck|th-luebeck.de
Otto von Guericke University Magdeburg|ovgu.de
Magdeburg-Stendal University of Applied Sciences|h2.de
Mainz University of Applied Sciences|hs-mainz.de
University of Marburg|uni-marburg.de
Merseburg University of Applied Sciences|hs-merseburg.de
Munich University of Applied Sciences (HM)|hm.edu
Hochschule Neubrandenburg|hs-nb.de
Neu-Ulm University of Applied Sciences|hnu.de
Hochschule Niederrhein|hs-niederrhein.de
Nordhausen University of Applied Sciences|hs-nordhausen.de
TH Nürnberg|th-nuernberg.de
Offenburg University|hs-offenburg.de
University of Oldenburg|uni-oldenburg.de
University of Osnabrück|uni-osnabrueck.de
Osnabrück University of Applied Sciences|hs-osnabrueck.de
Ostfalia University of Applied Sciences|ostfalia.de
OTH Amberg-Weiden|oth-aw.de
OTH Regensburg|oth-regensburg.de
TH OWL|th-owl.de
Paderborn University|uni-paderborn.de
University of Passau|uni-passau.de
University of Potsdam|uni-potsdam.de
FH Potsdam|fh-potsdam.de
University of Regensburg|uni-regensburg.de
RheinMain University of Applied Sciences|hs-rm.de
Hochschule Rhein-Waal|hochschule-rhein-waal.de
Bonn-Rhein-Sieg University of Applied Sciences|h-brs.de
TH Rosenheim|th-rosenheim.de
University of Rostock|uni-rostock.de
Hochschule Ruhr West|hochschule-ruhr-west.de
Saarland University|uni-saarland.de
htw saar|htwsaar.de
South Westphalia University of Applied Sciences|fh-swf.de
Stralsund University of Applied Sciences|hochschule-stralsund.de
TU Berlin|tu.berlin
Trier University of Applied Sciences|hochschule-trier.de
Ulm University|uni-ulm.de
Universität der Künste Berlin|udk-berlin.de
FH Wedel|fh-wedel.de
Weihenstephan-Triesdorf University of Applied Sciences|hswt.de
FH Westküste|fh-westkueste.de
Westphalian University of Applied Sciences|w-hs.de
TH Wildau|th-wildau.de
Wismar University of Applied Sciences|hs-wismar.de
Hochschule Worms|hs-worms.de
University of Wuppertal|uni-wuppertal.de
University of Würzburg|uni-wuerzburg.de
THWS Würzburg-Schweinfurt|thws.de
Zittau/Görlitz University of Applied Sciences|hszg.de
Zwickau University of Applied Sciences|fh-zwickau.de`))
 add('DE',n,w,{grp:'uni',f:75,c:'EUR',d:[],roll:'Each German university sets its own date. Many close on 15 July for October',cov:'It takes foreign certificates through uni-assist, which charges €75 for the first university and €30 for each one after it.',s:DE_S});

// ---------- Checked one by one ----------
const SEP=(...a)=>a.map(x=>[x[0],x[1],x[2]||'main']);
const NL_ROLL='Limited-place courses close on 15 January. We have not confirmed the other dates',NL_DELFT=['Dutch deadlines','https://www.tudelft.nl/en/onderwijs/opleidingen/bachelors/computer-science-and-engineering/bachelor-of-computer-science-and-engineering/from-application-to-enrollment/application-procedure'];
const ONCE='You pay once, however many programmes you apply to.';
const one=(cc,n,w,o)=>add(cc,n,w,{d:[],...o});
// Netherlands
one('NL','Radboud University','ru.nl',{f:100,c:'EUR',roll:NL_ROLL,cov:'One fee covers the academic year.',s:[['Fee','https://www.ru.nl/en/education/application-and-admission/application-fee-for-non-dutch-prior-education'],NL_DELFT]});
one('NL','Tilburg University','tilburguniversity.edu',{f:100,c:'EUR',roll:NL_ROLL,cov:'One fee covers the academic year.',s:[['Fee','https://www.tilburguniversity.edu/education/application-fee'],NL_DELFT]});
one('NL','Utrecht University','uu.nl',{f:100,c:'EUR',roll:NL_ROLL,cov:'One fee covers three years.',s:[['Fee','https://www.uu.nl/en/bachelors/general-information/how-to-apply/fees/application-fee'],NL_DELFT]});
one('NL','University of Twente','utwente.nl',{f:100,c:'EUR',roll:NL_ROLL,w:'no',cov:'One fee covers the academic year.',s:[['Fee','https://www.utwente.nl/en/education/bachelor/application-admission/application/application-fee/'],NL_DELFT]});
one('NL','Leiden University','universiteitleiden.nl',{f:100,c:'EUR',roll:NL_ROLL,cov:'One fee covers several programmes, but not Leiden University College.',s:[['Fee','https://www.universiteitleiden.nl/en/education/admission-and-application/bachelors/application-procedure'],NL_DELFT]});
one('NL','Erasmus University Rotterdam','eur.nl',{f:100,c:'EUR',roll:NL_ROLL,cov:'One fee covers the academic year.',s:[['Fee','https://www.eur.nl/en/education/practical-matters/registration/application-fee'],NL_DELFT]});
one('NL','Eindhoven University of Technology (TU/e)','tue.nl',{f:100,c:'EUR',per:'application',roll:NL_ROLL,cov:'The fee is charged for each application.',s:[['Fee','https://www.tue.nl/en/education/become-a-tue-student/tuition-fees-and-other-study-costs/application-fee'],NL_DELFT]});
one('NL','Delft University of Technology (TU Delft)','tudelft.nl',{f:null,c:'EUR',d:SEP(['2027-01-15','Limited-place courses','main'],['2027-04-01','Other courses','late']),s:[NL_DELFT]});
one('NL','University of Amsterdam (UvA)','uva.nl',{f:null,c:'EUR',roll:NL_ROLL,s:[['Business Administration','https://www.uva.nl/en/programmes/bachelors/business-administration/application-and-admission/international-prior-education/international-prior-education.html'],NL_DELFT]});
one('NL','Maastricht University','maastrichtuniversity.nl',{f:null,c:'EUR',roll:NL_ROLL,s:[['Handling fee','https://www.maastrichtuniversity.nl/study/admission-enrolment/aanmelden-bij-universiteit-maastricht/handling-fee'],NL_DELFT]});
one('NL','Wageningen University','wur.nl',{f:null,c:'EUR',roll:NL_ROLL,s:[NL_DELFT]});
// Australia and New Zealand
one('AU','University of Sydney','sydney.edu.au',{f:150,c:'AUD',roll:'We have not confirmed its closing dates',cov:'One fee covers a year of applications.',s:[['Fee','https://www.sydney.edu.au/study/fees-and-loans/other-costs.html']]});
one('AU','University of Melbourne','unimelb.edu.au',{f:154,c:'AUD',per:'application',roll:'We have not confirmed its closing dates',s:[['Fee','https://study.unimelb.edu.au/how-to-apply/fees/application-fee']]});
one('AU','Australian National University (ANU)','anu.edu.au',{f:150,c:'AUD',per:'application',d:SEP(['2026-12-31','Semester 1','main'],['2027-05-15','Semester 2','late']),s:[['Fee and dates','https://study.anu.edu.au/apply/international-applications']]});
one('AU','University of Queensland (UQ)','uq.edu.au',{f:150,c:'AUD',per:'application',d:SEP(['2026-11-30','Semester 1','main'],['2027-05-31','Semester 2','late']),s:[['Fee and dates','https://study.uq.edu.au/admissions/undergraduate/submit-your-application']]});
one('AU','University of Western Australia (UWA)','uwa.edu.au',{f:150,c:'AUD',d:SEP(['2027-01-11','Semester 1','main'],['2027-06-07','Semester 2','late']),warn:'Students from some countries, India and Vietnam included, had to apply by 21 December for Semester 1. For Semester 2 it is 17 May.',s:[['Fee and dates','https://www.uwa.edu.au/study/how-to-apply/undergraduate-international']]});
one('AU','Queensland University of Technology (QUT)','qut.edu.au',{f:100,c:'AUD',roll:'Open all year',s:[['Fee and dates','https://www.qut.edu.au/study/applying/international-applying']]});
one('AU','University of Technology Sydney (UTS)','uts.edu.au',{f:null,c:'AUD',roll:'Its page gives 30 November for autumn, without naming the year',s:[['International applicants','https://www.uts.edu.au/for-students/admissions-entry/how-to-apply/international-applicants']]});
one('NZ','University of Auckland','auckland.ac.nz',{f:85,c:'NZD',d:SEP(['2026-12-08','Semester 1','main'],['2027-06-08','Semester 2','late']),dd:Object.fromEntries(['med','nur'].map(k=>[k,SEP(['2026-07-01','Medicine, pharmacy and optometry','main'])])),cov:'The fee is NZ$85 if you are coming from school. It is waived if you apply through one of its registered agents.',s:[['Fee','https://www.auckland.ac.nz/en/study/applications-and-admissions/how-to-apply/application-fees.html'],['Dates','https://www.auckland.ac.nz/en/study/applications-and-admissions/how-to-apply/undergraduate-application-closing-dates.html']]});
one('NZ','Victoria University of Wellington','wgtn.ac.nz',{f:0,c:'NZD',d:SEP(['2026-12-05','Trimester 1','main'],['2027-05-01','Trimester 2','late'],['2027-09-01','Trimester 3','late']),s:[['How to apply','https://www.wgtn.ac.nz/international/applying']]});
one('NZ','University of Otago','otago.ac.nz',{f:null,c:'NZD',d:SEP(['2026-11-15','Semester 1','main'],['2027-04-30','Semester 2','late']),s:[['Dates','https://www.otago.ac.nz/international/future-students/prepare-for-otago/key-dates-for-new-international-students']]});
// Rest of Canada
one('CA','Simon Fraser University','sfu.ca',{f:130,c:'CAD',d:SEP(['2027-01-31','Application deadline']),k:['Documents by 28 February'],s:[['Fee','https://www.sfu.ca/students/admission/apply.html'],['Dates','https://www.sfu.ca/students/admission/apply/dates-deadlines/high-school/fall-term.html']]});
one('CA','University of Calgary','ucalgary.ca',{f:145,c:'CAD',d:SEP(['2027-03-01','Application deadline']),warn:'Its page gives 1 March without naming the year. Confirm it.',s:[['Fee and dates','https://ucalgary.ca/future-students/undergraduate/admissions/how-to-apply']]});
one('CA','University of Victoria','uvic.ca',{f:184,c:'CAD',roll:'We have not confirmed its deadline',s:[['Fee','https://www.uvic.ca/undergraduate/admissions/how-to-apply/index.php']]});
one('CA','Concordia University','concordia.ca',{f:103,c:'CAD',w:'no',roll:'We have not confirmed its deadline',s:[['Fee','https://www.concordia.ca/admissions/undergraduate/apply-now.html']]});
// Ireland
one('IE','University College Dublin (UCD)','ucd.ie',{f:70,c:'EUR',d:SEP(['2027-07-01','Recommended if you need a visa']),s:[['Fee and dates','https://www.ucd.ie/global/study-at-ucd/faqs/']]});
one('IE','University College Cork (UCC)','ucc.ie',{f:50,c:'EUR',d:SEP(['2027-05-31','Opened 1 December, closes']),cov:'One fee covers up to 2 programmes.',s:[['Fee and dates','https://www.ucc.ie/en/international/studyatucc/undergraduateprogrammes/']]});
one('IE','University of Galway','universityofgalway.ie',{f:35,c:'EUR',roll:'Open since 1 October, with no fixed closing date',cov:'One fee covers up to 2 programmes.',s:[['Fee and dates','https://www.universityofgalway.ie/global-galway/studyinireland/howtoapply/non-eu-ug']]});
one('IE','Dublin City University (DCU)','dcu.ie',{f:70,c:'EUR',roll:'We have not confirmed its deadline',s:[['Fee','https://www.dcu.ie/global/how-apply-dcu-0']]});
// Hong Kong and Singapore
one('HK','Lingnan University','ln.edu.hk',{f:200,c:'HKD',per:'programme',d:SEP(['2026-11-30','Early round','early'],['2027-02-28','Main round','main'],['2027-06-30','Final round','late']),e:{ielts:6,x:'We could not confirm the other tests it takes.'},s:[['Fee','https://www.ln.edu.hk/admissions/ug/your-future-begins-now-apply/fees-and-scholarships'],['Dates and English','https://www.ln.edu.hk/admissions/ug/apply-now/overseas-and-mainland-applicants-holding-international-qualifications']]});
one('HK','Education University of Hong Kong','eduhk.hk',{f:300,c:'HKD',roll:'We have not confirmed its dates',cov:'One application covers up to 2 programmes.',s:[['Fee','https://www.apply.eduhk.hk/ug/nonlocal_procedures']]});
one('HK','Hong Kong Metropolitan University','hkmu.edu.hk',{f:null,c:'HKD',d:SEP(['2027-03-31','First round','main'],['2027-05-31','Second round','late']),s:[['Overseas applicants','https://admissions.hkmu.edu.hk/ug/overseas/']]});
one('SG','Singapore University of Technology and Design (SUTD)','sutd.edu.sg',{f:null,c:'SGD',d:SEP(['2027-03-05','Opens 4 January, closes']),s:[['Dates','https://www.sutd.edu.sg/admissions/undergraduate/other-international-qualifications/application-timeline/']]});
// France, Italy, Spain, Belgium
one('FR','Sciences Po','sciencespo.fr',{f:150,c:'EUR',d:SEP(['2026-11-04','Round 1','early'],['2027-01-13','Round 2','main'],['2027-03-01','Round 3','late']),s:[['Foreign secondary schools','https://www.sciencespo.fr/admissions/en/undergraduate/foreign-secondary-schools/']]});
one('FR','ESSEC, Global BBA','essec.edu',{en:1,f:100,c:'EUR',roll:'We have not confirmed its rounds',e:{ielts:6.5,told:90,x:'The SAT is optional.'},s:[['Global BBA','https://www.essec.edu/en/program/global-bba-international/']]});
one('FR','ESCP, Bachelor in Management','escp.eu',{en:1,f:80,c:'EUR',d:SEP(['2026-11-18','Round 1','early'],['2027-01-14','Round 2','main'],['2027-02-17','Round 3','main'],['2027-03-29','Round 4','late'],['2027-04-20','Round 5','late'],['2027-05-20','Round 6','late']),e:{ielts:6.5,toefl:4.5},s:[['Bachelor in Management','https://escp.eu/programmes/bachelor-in-management-BSc']]});
one('IT','Bocconi University','unibocconi.it',{f:100,c:'EUR',d:SEP(['2026-09-29','Early session','early'],['2027-01-26','Winter session','main']),k:['Bocconi test, SAT or ACT'],s:[['Admissions','https://www.unibocconi.it/en/applying-bocconi/bachelor-and-law-programs/application-and-admissions/admissions']]});
one('IT','University of Padua','unipd.it',{f:60,c:'EUR',d:SEP(['2027-03-01','Open-place courses, second call','main'],['2027-03-07','Limited-place courses, opens 7 January, closes','main']),cov:'These dates are for applicants from outside Europe.',s:[['Courses in English','https://www.unipd.it/en/studiare-inglese-come-fare-domanda']]});
one('IT','Politecnico di Milano','polimi.it',{f:null,c:'EUR',roll:'Enrolment for 2027 starts in May. We have not confirmed the dates for applicants from outside Europe',k:['Its own test (TOL), or TOLC-I, CEnT-S or SAT for engineering'],s:[['Engineering admission','https://www.polimi.it/en/prospective-students/how-to-apply/admission-to-laurea-programmes/engineering']]});
one('ES','ESADE','esade.edu',{f:180,c:'EUR',roll:'Open until June 2027',k:['Esade test, SAT or ACT'],s:[['Admissions','https://www.esade.edu/bachelor/en/degrees/admissions']]});
one('ES','Universidad Carlos III de Madrid (UC3M)','uc3m.es',{f:null,c:'EUR',d:SEP(['2027-04-02','Early admission, open since 5 October, closes']),s:[['Dates','https://www.uc3m.es/bachelor-degree/admission/application/international-students/early-admission/deadline']]});
one('BE','Ghent University','ugent.be',{f:0,c:'EUR',roll:'We have not confirmed its deadline',s:[['How to apply','https://www.ugent.be/prospect/en/administration/application/application-degree/apply.htm']]});
one('BE','University of Antwerp','uantwerpen.be',{f:0,c:'EUR',d:SEP(['2027-02-28','Applicants from outside Europe']),k:['Legalised paper documents by 31 May'],s:[['Procedure','https://www.uantwerpen.be/en/study/admission-and-enrolment/admission/procedure/']]});
one('BE','Vrije Universiteit Brussel (VUB)','vub.be',{f:null,c:'EUR',d:SEP(['2027-03-31','Applicants from outside Europe','main'],['2027-07-31','Applicants from the EEA','late']),s:[['Dates','https://www.vub.be/en/studying-vub/apply-and-enrol-vub/admission-requirements-and-deadlines/when-can-you-apply']]});
one('BE','UCLouvain','uclouvain.be',{f:300,c:'EUR',roll:'We have not confirmed its deadline',cov:'The fee comes off your tuition if you are accepted.',s:[['International applications','https://uclouvain.be/en/enrolment/international-student-applications']]});
// Germany, own portals
one('DE','Heidelberg University','uni-heidelberg.de',{f:null,c:'EUR',d:SEP(['2027-07-15','Restricted courses, opens 1 June, closes','main'],['2027-10-31','Unrestricted courses','late']),cov:'It takes applications itself, and its page mentions no fee.',s:[['Dates','https://www.uni-heidelberg.de/en/study/management-studies/key-dates-deadlines/application-deadlines']]});
one('DE','Karlsruhe Institute of Technology (KIT)','kit.edu',{f:null,c:'EUR',d:SEP(['2027-07-15','Winter semester']),e:{none:'You need German instead: level B1 to apply and DSH-2 before lectures start.'},cov:'It takes applications itself, and its page mentions no fee.',warn:'Its page gives 15 July without naming the year.',s:[['Applicants from outside the EU','https://www.intl.kit.edu/istudies/3167.php']]});
one('DE','RWTH Aachen University','rwth-aachen.de',{f:null,c:'EUR',roll:'It takes applications itself. We have not confirmed its date',s:[['International applicants','https://www.rwth-aachen.de/go/id/bqrn/lidx/1']]});
one('DE','University of Mannheim','uni-mannheim.de',{f:null,c:'EUR',roll:'It takes applications itself. We have not confirmed its date',e:{none:'Its bachelor’s courses need German at level C1 instead.'}});
one('AT','University of Vienna','univie.ac.at',{f:null,c:'EUR',roll:'We have not confirmed its dates',e:{none:'Its bachelor’s courses need German at level C1 instead.'},s:[['Applicants from outside Europe','https://studieren.univie.ac.at/en/admission/info-third-country-students/']]});
// Denmark and Switzerland
one('DK','University of Southern Denmark (SDU)','sdu.dk',{euFree:1,f:200,c:'EUR',roll:'We have not confirmed its deadline',cov:ONCE,s:[['Fee','https://www.sdu.dk/en/uddannelse/bachelor/bachelor-admission/submit-application/application-fee']]});
one('DK','Aarhus University','au.dk',{euFree:1,f:150,c:'EUR',d:SEP(['2027-03-15','Fee and application']),w:'no',warn:'Its page gives 15 March without naming the year.',s:[['International applicants','https://bachelor.au.dk/en/admission/international-applicants/']]});
one('DK','Technical University of Denmark (DTU), General Engineering','dtu.dk',{en:1,euFree:1,f:100,c:'EUR',d:SEP(['2027-03-15','Fee and application']),warn:'Its page gives 15 March without naming the year.',s:[['Fees','https://www.dtu.dk/english/education/undergraduate/general-engineering/Admission-and-deadlines/Fees-funding-and-permits']]});
one('DK','Copenhagen Business School (CBS)','cbs.dk',{euFree:1,f:null,c:'DKK',roll:'Applicants who need a residence permit send documents by 15 March',s:[['Application','https://www.cbs.dk/en/study-programmes/bachelor-programmes/application-and-admission']]});
one('CH','EPFL','epfl.ch',{f:150,c:'CHF',d:SEP(['2027-04-30','Application and fee']),e:{none:'You need French instead. It asks for a French certificate.'},cov:'CHF 150 is for foreign certificates. Swiss ones pay CHF 50.',s:[['How to apply','https://www.epfl.ch/education/admission/admission-2/bachelor-admission-criteria-and-application/how-to-apply/']]});
one('CH','ETH Zurich','ethz.ch',{f:null,c:'CHF',d:SEP(['2027-03-31','Opened 1 December, closes']),e:{none:'You need German instead, by 31 March.'},s:[['How to apply','https://ethz.ch/en/studies/bachelor/application/non-swiss-matriculation-certificate/how-to-apply.html']]});
one('CH','University of Zurich','uzh.ch',{f:null,c:'CHF',d:SEP(['2027-02-28','If you need a visa','main'],['2027-04-30','If you don’t need a visa','late']),s:[['Dates','https://www.uzh.ch/en/studies/application/deadlines.html']]});
one('CH','University of St. Gallen','unisg.ch',{f:null,c:'CHF',d:SEP(['2027-04-30','Opened 1 October, closes']),s:[['Dates','https://www.unisg.ch/en/studying/admission/application-deadlines/']]});
// Japan, South Korea, United Arab Emirates
one('JP','Kyoto University, iUP','kyoto-u.ac.jp',{en:1,f:10229,c:'JPY',w:'no',d:SEP(['2026-12-03','October 2027 start']),e:{ielts:6.5,told:90,soft:1},k:['One standard test: SAT, ACT, EJU, IB or A-levels'],cov:'That is the 9,800 yen fee plus 429 yen to process it.',s:[['Guidelines, October 2027','https://www.iup.kyoto-u.ac.jp/Application_Guidelines_for_October_2027_Enrollment.pdf']]});
one('JP','Waseda University, SILS','waseda.jp',{en:1,f:10000,c:'JPY',d:SEP(['2027-01-12','Early admission, opens 7 January, closes','early'],['2027-01-28','Regular admission','main']),cov:'10,000 yen is for applicants living outside Japan.',k:['TOEFL iBT or IELTS, sent by the test company'],s:[['Guide, September 2027','https://www.waseda.jp/fire/sils/assets/uploads/2026/09/2027_September_Guide.pdf']]});
one('JP','Keio University, PEARL','keio.ac.jp',{en:1,f:35000,c:'JPY',d:SEP(['2026-12-02','Period 1','early'],['2027-01-27','Period 2','main'],['2027-04-07','Period 3','late']),k:['IB Diploma or SAT scores','TOEFL iBT or IELTS Academic'],s:[['PEARL admissions','https://www.keio.ac.jp/en/admissions/undergraduate/pearl/']]});
one('KR','KAIST','kaist.ac.kr',{en:1,f:80,c:'USD',d:SEP(['2026-10-22','Early round','early'],['2027-01-14','Regular round','main']),e:{ielts:6.5,toefl:4.5,told:83,x:'Duolingo is not accepted.'},cov:'Applicants from the least developed countries can ask for a waiver.',s:[['Admissions guide 2027','https://admission.kaist.ac.kr/wz/api/common/files/view/intl-undergraduate/pdf/Admissions_Guide_for_2027_admission.pdf']]});
one('KR','Yonsei University','yonsei.ac.kr',{f:200000,c:'KRW',d:SEP(['2026-09-17','International Student Track']),cov:'Medicine, dentistry and pharmacy cost 230,000 won and need Korean.',s:[['International guide 2027','https://www2.yonsei.ac.kr/entrance/2027/intl/2027_3_docu/2027_3_intl_plan_eng.pdf']]});
one('AE','NYU Abu Dhabi','nyuad.nyu.edu',{f:85,c:'USD',roll:'We have not confirmed its rounds',s:[['Fee','https://nyuad.nyu.edu/en/apply/undergraduate/apply/application-fee.html']]});
one('AE','American University of Sharjah','aus.edu',{f:420,c:'AED',roll:'We have not confirmed its deadline',cov:'That is AED 400 plus 5% VAT.',s:[['Fees','https://www.aus.edu/admissions/bachelors-degrees/undergraduate-tuition-and-fees']]});
Object.assign(SYM,{NZD:'NZ$',DKK:'DKK ',CHF:'CHF ',JPY:'¥',KRW:'₩',AED:'AED '});

// ---------- English scores read since, lowest usual level for a bachelor's ----------
const MORE=' Some courses ask for more.',PART=n=>`IELTS needs ${n} in every part.`;
const ENGLISH={
'gb-lse':[{ielts:7,toefl:5.5,told:100,x:PART('7.0')},'https://www.lse.ac.uk/study-at-lse/Undergraduate/Prospective-Students/How-to-Apply/English-language-requirements'],
'gb-kcl':[{ielts:6.5,toefl:4.5,told:92,x:PART('6.0')+MORE},'https://www.kcl.ac.uk/study/undergraduate/how-to-apply/english-language-requirements'],
'gb-manchester':[{ielts:6,x:'Courses ask for 6.0 to 7.0. We could not confirm the other tests it takes.'},'https://www.manchester.ac.uk/study/international/admissions/undergraduate-application-process/undergraduate-entry-requirements/'],
'gb-birmingham':[{ielts:6,toefl:4.5,told:80,x:PART('5.5')+MORE},'https://www.birmingham.ac.uk/study/undergraduate/apply/entry-requirements/international-entry-requirements'],
'gb-sheffield':[{ielts:6.5,toefl:4.5,told:88,x:PART('6.0')+MORE},'https://sheffield.ac.uk/undergraduate/apply/english-language'],
'gb-liverpool':[{ielts:6,x:PART('5.5')+MORE+' We could not confirm the other tests it takes.'},'https://www.liverpool.ac.uk/international/applying/entry-requirements/english-language-requirements/international-english-language-tests/'],
'gb-lboro':[{ielts:6.5,toefl:4.5,told:88,det:120,x:PART('6.0')+MORE},'https://www.lboro.ac.uk/study/apply/english-language-requirements/'],
'gb-ucl':[{ielts:6.5,toefl:4.5,b12:85,x:PART('6.0')+MORE},'https://www.ucl.ac.uk/study/prospective-students/undergraduate/how-apply/english-language-requirements'],
'gb-leeds':[{ielts:6,toefl:4,told:80,x:PART('5.5')+MORE},'https://www.leeds.ac.uk/international-applying/doc/entry-requirements'],
'gb-nottingham':[{ielts:6,toefl:4.5,told:80,b12:70,x:PART('5.5')+MORE},'https://www.nottingham.ac.uk/studywithus/international-applicants/english-language/english-language-equivalencies.aspx'],
'gb-qmul':[{ielts:6,x:'That is for most science and engineering. Business and economics ask for 6.5, and arts and health for 7.0. We could not confirm the other tests it takes.'},'https://www.qmul.ac.uk/international-students/englishlanguagerequirements/undergraduate-and-postgraduate-programmes/'],
'gb-lancaster':[{ielts:6,x:'Courses ask for 6.0 to 6.5, and medicine for 7.0. We could not confirm the other tests it takes.'},'https://www.lancaster.ac.uk/study/entry-requirements/undergraduate-english-requirements/'],
'gb-durham':[{ielts:7,told:102,x:'This is one of several levels. Check your course.'},'https://www.durham.ac.uk/discover/usa/entry-requirements/english-language-requirements/direct-entry-band-b/'],
'gb-bristol':[{ielts:6.5,toefl:4.5,told:88,b12:75,x:'This is one of several levels, with 7.0 in reading and listening. Check your course.'},'https://www.bristol.ac.uk/study/language-requirements/profile-g/'],
'gb-bath':[{ielts:7,toefl:5,told:100,det:130,srw:720,b12:80,x:'This is one of three levels. Check your course.'},'https://www.bath.ac.uk/corporate-information/english-language-requirements-for-qualifications-category-b/'],
'gb-ncl':[{ielts:6.5,toefl:4.5,told:90,det:125,b12:75,x:PART('5.5')+MORE},'https://www.ncl.ac.uk/international/language/'],
'gb-york':[{ielts:6,toefl:4,told:79,det:105,x:'Courses ask for 6.0 to 7.0. Check yours.'},'https://www.york.ac.uk/study/international/applying/ielts-equivalencies-undergraduate/'],
'gb-ox':[{ielts:7.5,x:PART('7.0')+' TOEFL counts only if you took it by 20 January 2026, with 110 on the old scale.'},'https://www.ox.ac.uk/admissions/undergraduate/applying/for-international-students/english-language-requirements-visas'],
'gb-cam':[{ielts:7.5,x:'It usually wants 7.0 in every part. School exams at level C1 can count too.'},'https://www.undergraduate.study.cam.ac.uk/apply/before/entry-requirements'],
'gb-ed':[{unk:'It sets test scores degree by degree. GCSE or IGCSE English at 4, or IB English at 5, is its usual minimum.'},'https://study.ed.ac.uk/undergraduate/entry-requirements/english-language'],
'gb-gla':[{unk:'It sets test scores course by course. Open your course page.'},'https://www.gla.ac.uk/international/englishlanguage/requirements/'],
'gb-exeter':[{ielts:6.5,toefl:4.5,told:90,det:120,x:'This is one of several levels. Check your course.'},'https://www.exeter.ac.uk/study/englishlanguagerequirements/profile-b2/'],
};
// ---------- The first 37 universities: websites, round types and shared fees ----------
const WEB={neu:'northeastern.edu',umn:'umn.edu',roc:'rochester.edu',iu:'iu.edu',msu:'msu.edu',pit:'pitt.edu',asu:'asu.edu',cuhk:'cuhk.edu.hk',city:'cityu.edu.hk',ust:'hkust.edu.hk',hku:'hku.hk',poly:'polyu.edu.hk',hkbu:'hkbu.edu.hk',nus:'nus.edu.sg',ntu:'ntu.edu.sg',smu:'smu.edu.sg',rug:'rug.nl',vu:'vu.nl',sse:'hhs.se',aal:'aalto.fi',edh:'edhec.edu',cat:'unicatt.it',kul:'kuleuven.be',ie:'ie.edu',wu:'wu.ac.at',tcd:'tcd.ie',imp:'imperial.ac.uk',war:'warwick.ac.uk',car:'cardiff.ac.uk',soas:'soas.ac.uk',tor:'utoronto.ca',ubc:'ubc.ca',mcg:'mcgill.ca',alb:'ualberta.ca',unsw:'unsw.edu.au',mon:'monash.edu',tum:'tum.de'};
const BY={};for(const u of UNIS){if(WEB[u.id])u.web=WEB[u.id];BY[u.id]=u;u.d=u.d.map((x,i)=>x[2]?x:[x[0],x[1],i?'late':'main'])}
for(const[i,[e,url]]of Object.entries(ENGLISH)){BY[i].e=e;BY[i].s.push(['English',url])}
for(const i of['imp','war','car'])BY[i].med=true;BY.soas.lnat=true;
Object.assign(BY.tor,{ev:98,sf:{cs:52,biz:52,fin:52,arc:102,eng:69,mus:75},cov:'CA$196 is for students outside Canada who apply only to Toronto. If you pick another Ontario university too, we use the shared OUAC fee instead.',s:[...BY.tor.s,...OUAC_S]});
BY.sse.grp='swe';BY.aal.grp='fin';
BY.edh.d=BY.edh.d.map(x=>[x[0],x[1],x[1]=='Round 2'?'main':x[1]=='Round 5'?'late':'main']);
