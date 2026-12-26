// US colleges, from the Common App's own requirements table (2026-27 edition, updated 4 December 2026), plus MIT, the University of California and California State University.
// Each row: name | website | city | rounds | fee in US$ for international students, then for US students if different | flags
// Rounds: d Early Decision, D Early Decision II, e Early Action, E Early Action II, r Restrictive Early Action, m Regular, R rolling. Each is followed by month and day.
// Flags: Common App fee waiver (a accepted, u US students only, n not accepted), SAT or ACT policy (A F I N S, see TP), personal essay, teacher recommendations,
// counsellor recommendation, mid-year report, portfolio, then the English tests it takes (c Cambridge, d Duolingo, i IELTS, t TOEFL, p PTE).
Object.assign(PLACE,{BG:'Bulgaria',LB:'Lebanon',QA:'Qatar',CN:'China',GR:'Greece',EG:'Egypt',BO:'Bolivia'});
const CA_GRID=['Common App table','https://content.commonapp.org/Files/ReqGrid.pdf'];
const ROUND={d:['Early Decision','ed'],D:['Early Decision II','ed2'],e:['Early Action','ea'],E:['Early Action II','ea2'],r:['Restrictive Early Action','rea'],m:['Regular Decision','main']};
const ENTEST={d:'Duolingo',i:'IELTS',t:'TOEFL',c:'Cambridge English',p:'PTE'};
// SAT and ACT policy, in the table's own five groups.
const TP={A:'It asks every applicant for the SAT or ACT.',F:'The Common App lists it as “test flexible”. Check which scores it takes.',S:'The SAT or ACT is needed only in some cases. Check yours.',N:'It never asks for the SAT or ACT.',I:'It ignores SAT and ACT scores.'};
const FEE_T={a:'The Common App lists its fee waiver as accepted. Your school counsellor has to confirm that you qualify.',u:'The Common App lists its fee waiver as US only.',n:'It does not take the Common App fee waiver.','-':'The Common App table does not say if it takes fee waivers.'};
const roundsOf=t=>[...t.matchAll(/([a-zD-E])(\d\d)(\d\d)/g)].map(([,k,m,d])=>[`${+m>7?2026:2027}-${m}-${d}`,...ROUND[k]]).sort((a,b)=>a[0].localeCompare(b[0]));
const STATE=Object.fromEntries('AL Alabama,AK Alaska,AZ Arizona,AR Arkansas,CA California,CO Colorado,CT Connecticut,DE Delaware,DC Washington DC,FL Florida,GA Georgia,HI Hawaii,ID Idaho,IL Illinois,IN Indiana,IA Iowa,KS Kansas,KY Kentucky,LA Louisiana,ME Maine,MD Maryland,MA Massachusetts,MI Michigan,MN Minnesota,MS Mississippi,MO Missouri,MT Montana,NE Nebraska,NV Nevada,NH New Hampshire,NJ New Jersey,NM New Mexico,NY New York,NC North Carolina,ND North Dakota,OH Ohio,OK Oklahoma,OR Oregon,PA Pennsylvania,PR Puerto Rico,RI Rhode Island,SC South Carolina,SD South Dakota,TN Tennessee,TX Texas,UT Utah,VT Vermont,VA Virginia,WA Washington,WV West Virginia,WI Wisconsin,WY Wyoming'.split(',').map(x=>[x.slice(0,2),x.slice(3)]));
// What people type that is not in the name or the website.
const ALIAS={'us-virginia':'uva','us-wustl':'washu','us-upenn':'penn','us-psu':'penn state','us-uoregon':'uo','us-gwu':'gw','us-lsu':'lsu','us-tamu':'texas am','us-vt':'virginia polytechnic','us-uiuc':'uiuc illinois','us-umass':'umass','us-umb':'umass','us-uml':'umass','us-umassd':'umass'};
const usId=(cc,n,w,used)=>{let i=w?slug(cc,w):cc.toLowerCase()+'-'+n.toLowerCase().replace(/[^a-z0-9]+/g,'-');return used.has(i)?i+'-'+n.toLowerCase().replace(/[^a-z0-9]+/g,'-').slice(-14):i};
{const used=new Set(UNIS.map(u=>u.id));
 const put=(cc,n,w,city,r,fee,fl,o={})=>{const id=usId(cc,n,w,used);used.add(id);
  const [f,h]=fee.split('/').map(Number),tests=[...fl.slice(7)].filter(k=>ENTEST[k]),names=['i','t','d','c','p'].filter(k=>tests.includes(k)).map(k=>ENTEST[k]);
  const u={id,n,p:city||PLACE[cc],cc,web:w,f,c:'USD',d:roundsOf(r),w:{a:'hard',u:'us',n:'no'}[fl[0]]||'none',t:f?FEE_T[fl[0]]:'',tp:fl[1],gen:1,en:1,ck:'26 Dec 2026',
   st:[STATE[city.match(/, ([A-Z]{2}), USA$/)?.[1]],ALIAS[id]].filter(Boolean).join(' '),
   k:['The Common App form, with your marks from school',fl[2]=='y'&&'The Common App personal essay',fl[3]>0&&(fl[3]==1?'One teacher recommendation':`${fl[3]} teacher recommendations`),fl[4]=='y'&&'A recommendation from your school counsellor',fl[5]=='y'&&'A mid-year report from your school',fl[6]=='y'&&'A portfolio for some courses'].filter(Boolean),
   e:names.length?{any:['det','ielts','toefl'].filter(k=>tests.includes(k[0])),say:names.length>1?names.slice(0,-1).join(', ')+' or '+names.at(-1):names[0]}:{unk:'It explains its English tests on its own site. We have not checked the scores yet.'},
   s:[...(w?[site(w)]:[]),CA_GRID],...o};
  if(h!=null)u.fh=h;if(r.includes('R'))u.roll='Rolling. It decides as applications come in, with no fixed date in the table';
  UNIS.push(u);BY[id]=u;return u};
 for(const[n,w,city,r,fee,fl]of rows(`
Abilene Christian University|acu.edu|Abilene, TX|e1101m0201|50|aF-0---dit
Adams State University|adams.edu|Alamosa, CO|R|0|aN-0---dt
Adelphi University|adelphi.edu|Garden City, NY|e1101R|50|aSy0--ydit
Agnes Scott College|agnesscott.edu|Decatur, GA|d1101e1115E0115m0315|30/0|uNy0---dit
Alabama State University|alasu.edu|Montgomery, AL|R|0|-F-0---dt
Alaska Bible College|akbible.edu|Palmer, AK|R|50/25|aI-0----
Alaska Pacific University|alaskapacific.edu|Anchorage, AK|R|100/50|uN-0----
Albany College of Pharmacy and Health Sciences|acphs.edu|Albany, NY|e1115m0201|50|uSy1----
Albertus Magnus College|albertus.edu|New Haven, CT|e1215E0215m0726|100/0|aNy0---ditp
Albion College|albion.edu|Albion, MI|d1101e1201R|25/0|aN-0----
Albizu University, Miami|albizu.edu|Miami, FL|R|25|aN-0----
Albright College|albright.edu|Reading, PA|R|0|aN-0---dit
Alfred University|alfred.edu|Alfred, NY|d1101e1201m0715|0|-Ny0y--dit
Allegheny College|allegheny.edu|Meadville, PA|d1101e1201m0215|0|-Ny0----
Allen University|allenuniversity.edu|Columbia, SC|R|0|-S-0---t
Alma College|alma.edu|Alma, MI|R|0|aS-0---itp
Alvernia University|alvernia.edu|Reading, PA|R|0|-N-0-y--
Alverno College|alverno.edu|Milwaukee, WI|R|25/0|aN-0----
AMDA College of the Performing Arts|amda.edu|New York, NY|R|0|-Ny1----
AMDA The American Musical and Dramatic Academy|amda.edu|New York, NY|R|0|-Ny1----
American International College|aic.edu|Springfield, MA|R|0|-N-0----
American University|american.edu|Washington, DC|d1101D0115e1101m0115|75|aNy1-yy-
Amherst College|amherst.edu|Amherst, MA|d1109m0105|75|aNy2yy--
Anderson University (IN)|anderson.edu|Anderson, IN|R|50/0|uF-0----
Anderson University (SC)|andersonuniversity.edu|Anderson, SC|R|0|-S-0---dit
Andrews University|andrews.edu|Berrien Springs, MI|R|0|aN-0---dit
Angelo State University|angelo.edu|San Angelo, TX|R|50|nS-0----
Antioch College||Yellow Springs, OH|d1115D0102R|0|aNy0-y-cdit
Appalachian State University|appstate.edu|Boone, NC|R|65|aSy0----
Aquinas College|aquinas.edu|Grand Rapids, MI|R|0|-N-0----
Arcadia University|arcadia.edu|Glenside, PA|R|50/0|aS-0--y-
Arizona Christian University|arizonachristian.edu|Phoenix, AZ|R|0|-S-0---dt
Art Academy of Cincinnati|artacademy.edu|Cincinnati, OH|m0501|0|-S-1---dit
Asbury University|asbury.edu|Wilmore, KY|R|20/0|aN-0----
Ashland University|ashland.edu|Ashland, OH|R|50/0|aSy0----
Assumption University|assumption.edu|Worcester, MA|d1101e1115E1215m0401|0|-Ny0y---
Auburn University|auburn.edu|Auburn University, AL|e1201m0201|60/50|aA-0---itp
Augsburg University|augsburg.edu|Minneapolis, MN|R|100/0|aN-0----
Augusta University|augusta.edu|Augusta, GA|e1031R|60|aA-0----
Augustana College (Illinois)|augustana.edu|Rock Island, IL|d1101e1101m0401|0|-Ny0---itp
Augustana University (South Dakota)|augie.edu|Sioux Falls, SD|R|0|-S-0---ditp
Aurora University|aurora.edu|Aurora, IL|R|0|-S-0----
Austin College|austincollege.edu|Sherman, TX|e1101E0201m0301|0|-Ny0-y-it
Austin Peay State University|apsu.edu|Clarksville, TN|R|25|aF-0---cditp
Ave Maria University|avemaria.edu|Ave Maria, FL|m0726|10|aS-0---it
Azusa Pacific University|apu.edu|Azusa, CA|R|45|nN-0---dit
Babson College|babson.edu|Wellesley, MA|d1101D0104e1101m0104|75|aNy1yy-cdit
Baker College|baker.edu|Flint, MI|R|0|-N-0---it
Baker University|bakeru.edu|Baldwin City, KS|R|0|aS-0---ditp
Baldwin Wallace University|bw.edu|Berea, OH|R|0|-N-0y---
Ball State University|bsu.edu|Muncie, IN|m0501|60|aS-0---ditp
Bard College|bard.edu|Annandale-On-Hudson, NY|d1101D0115e1101m0115|0|-Ny1yy--
Barnard College|barnard.edu|New York, NY|d1101m0101|75|aNy2yy--
Barry University|barry.edu|Miami, FL|R|50/0|aS-0----
Barton College|barton.edu|Wilson, NC|R|0|-S-0---dit
Bates College|bates.edu|Lewiston, ME|d1115D0110m0110|0|-Ny1yy--
Batten University|||R|50/0|aN-0----
Bay Atlantic University|bau.edu|Washington, DC|m0701|25|nF-0----
Bay Path University|baypath.edu|Longmeadow, MA|R|0|-N-0---itp
Baylor University|baylor.edu|Waco, TX|d1101e1101m0201|0|-Sy0----
Beacon College|beaconcollege.edu|Leesburg, FL|R|50|aN-2---it
Belhaven University|belhaven.edu|Jackson, MS|R|25|aF-0----
Bellarmine University|bellarmine.edu|Louisville, KY|e1101R|0|aN-0----
Belmont Abbey College|belmontabbeycollege.edu|Belmont, NC|e1031m0727|0|-N-0---dit
Belmont University|belmont.edu|Nashville, TN|e1101E1201m0301|50|aNy0----
Beloit College|beloit.edu|Beloit, WI|e1101E1201m0401|0|-Ny0--y-
Benedict College|benedict.edu|Columbia, SC|m0630|0|aF-0----
Benedictine College|benedictine.edu|Atchison, KS|e1115m1201|0|aF-0---dit
Benedictine University|ben.edu|Lisle, IL|m0726|0|-S-0---dit
Bennington College|bennington.edu|Bennington, VT|d1101e1101m0110|0|-Ny2yy-ditp
Bentley University|bentley.edu|Waltham, MA|d1115D0115m0115|75|aFy1yy-cdit
Berry College|berry.edu|Mount Berry, GA|e1101m0115|50/0|aIy0---dit
Bethany Lutheran College|blc.edu|Mankato, MN|e1125R|25/0|nF-0--y-
Bethel University (Indiana)|betheluniversity.edu|Mishawaka, IN|R|0|-S-0----
Bethel University (MN)|bethel.edu|Saint Paul, MN|m0728|0|-S-0----
Bethel University (Tennessee)|bethelu.edu|McKenzie, TN|m0725|30|aN-0---dt
Binghamton University, SUNY|binghamton.edu|Vestal, NY|e1101m0115|50|aNy1----
Biola University|biola.edu|La Mirada, CA|e1130m0301|0|-S-0----
Black Hawk College|bhc.edu|Moline, IL|R|20|nN-0----
Blackburn College|blackburn.edu|Carlinville, IL|R|0|-S-0---t
Bluffton University|bluffton.edu|Bluffton, OH|R|0|-S-0----
Boston College|bc.edu|Chestnut Hill, MA|d1101D0104m0104|85|uNy2yyy-
Boston University|bu.edu|Boston, MA|d1102D0105m0105|80|aNy1yyy-
Bowdoin College|bowdoin.edu|Brunswick, ME|d1115D0105m0105|70|aNy1yy--
Bowling Green State University|bgsu.edu|Bowling Green, OH|e0218R|75/45|aS-0----
Bradley University|bradley.edu|Peoria, IL|e1101R|0|-Ny0----
Brandeis University|brandeis.edu|Waltham, MA|d1102D0115e1102m0115|80|aNy1yyy-
Brenau University|brenau.edu|Gainesville, GA|R|25|aN-0---it
Brescia University|brescia.edu|Owensboro, KY|R|0|-N-0---dit
Brevard College|brevard.edu|Brevard, NC|R|0|aS-0----
Briar Cliff University|briarcliff.edu|Sioux City, IA|R|0|-N-0---cditp
Bridgewater College|bridgewater.edu|Bridgewater, VA|e1115R|0|-S-0----
Bridgewater State University|bridgew.edu|Bridgewater, MA|e1115m0215|50|aN-0---ditp
Brown University|brown.edu|Providence, RI|d1101m0105|80|aAy2yyy-
Bryant University|bryant.edu|Smithfield, RI|d1101D0115e1115m0201|50|aFy0yy--
Bryn Athyn College|brynathyn.edu|Bryn Athyn, PA|e1115m0201|0|-N-0y--dit
Bryn Mawr College|brynmawr.edu|Bryn Mawr, PA|d1115D0101m0115|0|-Ny2yyydit
Bucknell University|bucknell.edu|Lewisburg, PA|d1101D0110m0110|50|aSy1yy--
Buena Vista University|bvu.edu|Storm Lake, IA|R|0|-N-0---itp
Bushnell University||Eugene, OR|R|0|-N-0---ditp
Butler University|butler.edu|Indianapolis, IN|d1101e1101m0201|50|aNy0----
Cairn University|cairn.edu|Langhorne, PA|R|25|aF-0--yit
Caldwell University|caldwell.edu|Caldwell, NJ|e1115R|0/30|aS-1----
California Baptist University|calbaptist.edu|Riverside, CA|R|45|aNy0---cditp
California Institute of Technology (Caltech)|caltech.edu|Pasadena, CA|r1101m0104|85|aAy2-y-dit
California Lutheran University|callutheran.edu|Thousand Oaks, CA|e1115m0115|25|aNy1y--ditp
Calumet College of St. Joseph|ccsj.edu|Whiting, IN|R|0|-N-0----
Calvin University|calvin.edu|Grand Rapids, MI|R|0|aSy0----
Campbell University|campbell.edu|Buies Creek, NC|R|0|-N-0---dit
Canisius University|canisius.edu|Buffalo, NY|e1201m0725|0|-Ny0----
Capital University|capital.edu|Columbus, OH|R|0|-S-0----
Capitol Technology University|captechu.edu|Laurel, MD|R|50/0|aNy0----
Carl Sandburg College|sandburg.edu|Galesburg, IL|R|0|aF-0---it
Carleton College|carleton.edu|Northfield, MN|d1115D0115m0115|0|-Ny2yy--
Carlow University|carlow.edu|Pittsburgh, PA|e1201R|0|-S-0---ditp
Carnegie Mellon University|cmu.edu|Pittsburgh, PA|d1102m0104|75|aSy1yy--
Carolina University|carolinau.edu|Winston-Salem, NC|m0729|0|-N-0----
Carroll College (Montana)|carroll.edu|Helena, MT|e1101m0228|0|-S-0----
Carroll University|carrollu.edu|Waukesha, WI|R|25/0|nN-0----
Carson-Newman University|cn.edu|Jefferson City, TN|R|0|-S-0---dit
Carthage College|carthage.edu|Kenosha, WI|R|35|uN-0---it
Case Western Reserve University|case.edu|Cleveland, OH|d1101D0115e1101m0115|0/75|aNy2yyy-
Catawba College|catawba.edu|Salisbury, NC|e1115m0201|0|-S-0---dit
Cedar Crest College|cedarcrest.edu|Allentown, PA|R|0|-Fy1y--dit
Cedarville University|cedarville.edu|Cedarville, OH|R|0|-S-0----
Centenary College of Louisiana|centenary.edu|Shreveport, LA|e1201m0215|0|-Sy1y--dit
Centenary University||Hackettstown, NJ|e1101m0726|0|-N-0---dit
Central Connecticut State University|ccsu.edu|New Britain, CT|m0501|50|aFy0---dit
Central Michigan University|cmich.edu|Mount Pleasant, MI|R|55/40|aN-0----
Central State University|centralstate.edu|Wilberforce, OH|R|0|-N-0---itp
Central Washington University|cwu.edu|Ellensburg, WA|R|60|uF-0---itp
Centre College|centre.edu|Danville, KY|d1101D0115e1115m0201|0|-Ny1y--ditp
Chaminade University of Honolulu|chaminade.edu|Honolulu, HI|R|50|aN-0---ditp
Champlain College|champlain.edu|Burlington, VT|d1115e1215m0109|0|-Ny1-y--
Chapman University|chapman.edu|Orange, CA|d1101D0115e1101m0115|70|aSy1-y--
Charles R. Drew University of Medicine and Science|cdrewu.edu|Los Angeles, CA|R|0|-Ny0y--t
Charleston Southern University|csuniv.edu|Charleston, SC|R|25|aF-0---dit
Chatham University|chatham.edu|Pittsburgh, PA|e1101R|0|-S-0----
Chestnut Hill College|chc.edu|Philadelphia, PA|R|25|aN-0---dit
Cheyney University of Pennsylvania|cheyney.edu|Cheyney, PA|R|0|aN-0---it
Chicago State University|csu.edu|Chicago, IL|e1101m0601|50/25|uN-0---itp
Chowan University|chowan.edu|Murfreesboro, NC|R|20/0|aN-0----
Christian Brothers University|cbu.edu|Memphis, TN|R|0|-S-0---ditp
Christopher Newport University|cnu.edu|Newport News, VA|d1115e1201m0201|65|aSy0--y-
Claflin University|claflin.edu|Orangeburg, SC|m0403|0|aF-0----
Claremont McKenna College|claremontmckenna.edu|Claremont, CA|d1101D0110m0110|70|aNy1yy--
Clark Atlanta University|cau.edu|Atlanta, GA|e1101m0415|55/35|aSy1y--it
Clark University|clarku.edu|Worcester, MA|d1101D0115e1101m0115|0|-Ny1yy-dit
Clarkson University|clarkson.edu|Potsdam, NY|d1201m0115|0|-Fy1yy-cdit
Clayton State University|clayton.edu|Morrow, GA|m0715|40|aS-0----
Clemson University|clemson.edu|Clemson, SC|e1015m0101|70|uN-0----
Cleveland Institute of Art|cia.edu|Cleveland, OH|e1201m0301|0|-I-0---dit
Cleveland State University|csuohio.edu|Cleveland, OH|R|0|-F-0----
Coastal Carolina University|coastal.edu|Conway, SC|d1019e1116m0215|60|aS-0----
Coe College|coe.edu|Cedar Rapids, IA|d1115e1210m0301|0|-S-0---dit
Coker University|coker.edu|Hartsville, SC|R|0|-S-0---it
Colby College|colby.edu|Waterville, ME|d1115D0104m0104|0|-Ny2y---
Colby-Sawyer College|colby-sawyer.edu|New London, NH|e1215m0728|0|-Ny0----
Colgate University|colgate.edu|Hamilton, NY|d1101D0115m0115|0/60|aNy2yyy-
College for Creative Studies|ccsdetroit.edu|Detroit, MI|e1201m0201|0|-N-0---cditp
College of Charleston|cofc.edu|Charleston, SC|d1102D0115e1102m0115|60|aS-0-y--
College of DuPage|cod.edu|Glen Ellyn, IL|R|0|aS-0----
College of Saint Benedict|csbsju.edu|Saint Joseph, MN|e1101E1201m0115|0|-S-0---ditp
College of Saint Mary|csm.edu|Omaha, NE|R|75/0|uF-0----
College of the Atlantic|coa.edu|Bar Harbor, ME|d1115D0115e1201m0201|0|-Ny1yy-dit
College of the Holy Cross|holycross.edu|Worcester, MA|d1115D0115m0115|65|aNy1yyy-
College of Wooster|wooster.edu|Wooster, OH|d1107D0115e1107m0215|0|-Ny0y---
Colorado College|coloradocollege.edu|Colorado Springs, CO|d1101D0115e1101m0115|0|-Ny1yy-dit
Colorado School of Mines|mines.edu|Golden, CO|e1101m0115|75/60|aN-0----
Colorado State University|colostate.edu|Fort Collins, CO|e1115m0115|65|aNy0----
Colorado State University Pueblo|csupueblo.edu|Pueblo, CO|R|25|aS-0----
Columbia College (SC)|columbiasc.edu|Columbia, SC|R|0|aF-0----
Columbia College Chicago|colum.edu|Chicago, IL|R|0|-I-0----
Columbia University|columbia.edu|New York, NY|d1101m0101|85|aNy2yyycdit
Columbus College of Art & Design|ccad.edu|Columbus, OH|R|50|aN-0--yditp
Community College of Baltimore County|ccbcmd.edu|Baltimore, MD|R|0|-N-0----
Concord University|concord.edu|Athens, WV|R|0|-F-0---ditp
Concordia College at Moorhead|cord.edu|Moorhead, MN|R|0|-N-0----
Concordia University Chicago|cuchicago.edu|River Forest, IL|R|0|-N-0----
Concordia University Irvine|cui.edu|Irvine, CA|e1115E0215R|0|-N-0----
Concordia University Texas|concordia.edu|Austin, TX|R|50/25|aF-0---it
Concordia University Wisconsin|cuw.edu|Mequon, WI|R|15/0|aN-0----
Concordia University, St. Paul|csp.edu|Saint Paul, MN|R|0|-S-0----
Connecticut College|conncoll.edu|New London, CT|d1101D0115e1101m0115|0|aNy1yy--
Converse University|converse.edu|Spartanburg, SC|e1101R|0|-N-0---dit
Cooper Union for the Advancement of Science & Art|cooper.edu|New York, NY|m0105|75|aSy1yy--
Coppin State University|coppin.edu|Baltimore, MD|R|0|-F-0---dit
Corban University|corban.edu|Salem, OR|R|40/0|uN-0---dt
Cornell College|cornellcollege.edu|Mount Vernon, IA|m0301|50/0|uN-0----
Cornell University|cornell.edu|Ithaca, NY|d1101m0102|85|aAy2yy--
Cornerstone University|cornerstone.edu|Grand Rapids, MI|R|0|-N-0---dit
Cottey College|cottey.edu|Nevada, MO|R|0|-N-0---ditp
Covenant College|covenant.edu|Lookout Mountain, GA|e1110m0301|35|aF-0----
Creighton University|creighton.edu|Omaha, NE|e1101R|0|-Sy0y---
Culver-Stockton College|culver.edu|Canton, MO|R|0|aS-0----
Cumberland University|cumberland.edu|Lebanon, TN|R|25|aS-0---dit
Curry College|curry.edu|Milton, MA|e1215R|50|aNy1y-ydit
Daemen University|daemen.edu|Amherst, NY|e1101R|50/0|aNy0---dit
Dallas Baptist University|dbu.edu|Dallas, TX|R|0|-S-0---cditp
Dartmouth College|dartmouth.edu|Hanover, NH|d1101m0101|85|aAy2yy-cdit
Davenport University|davenport.edu|Grand Rapids, MI|R|0|-F-0---ditp
Davidson College|davidson.edu|Davidson, NC|d1115D0104m0111|0|aNy2yy-dit
Dean College|dean.edu|Franklin, MA|e1101E1201R|0|-N-0---itp
Defiance College|defiance.edu|Defiance, OH|R|0|-Ny0---dt
Delaware State University|desu.edu|Dover, DE|m0315|35|aF-0-y--
Delaware Valley University|delval.edu|Doylestown, PA|R|0|-N-0---it
Denison University|denison.edu|Granville, OH|d1115D0115m0115|0|-Ny1y--dit
DePaul University|depaul.edu|Chicago, IL|e1115m0201|0|-N-0----
DePauw University|depauw.edu|Greencastle, IN|d1101D1215e1101E1215m0201|0|-Sy1---cditp
DeSales University|desales.edu|Center Valley, PA|R|0|-Ny0----
Dharma Realm Buddhist University|drbu.edu|Ukiah, CA|e1115m0115|0|-Ny0----
Dickinson College|dickinson.edu|Carlisle, PA|d1115D0115e1115m0115|0|aNy1yyy-
Dillard University|dillard.edu|New Orleans, LA|R|60/40|uN-0----
Dominican University (IL)|dom.edu|River Forest, IL|R|0|-Ny0----
Dominican University New York|dc.edu|Orangeburg, NY|R|40|aN-0-y-dit
Dominican University of California|dominican.edu|San Rafael, CA|R|0|-Sy0----
Drake University|drake.edu|Des Moines, IA|R|50/0|aN-0----
Drew University|drew.edu|Madison, NJ|d1101D0115e1201m0201|40|aSy0y---
Drexel University|drexel.edu|Philadelphia, PA|d1115e1115m0115|65|aSy0y--cditp
Drury University|drury.edu|Springfield, MO|e1015R|0|-S-0----
Duke University|duke.edu|Durham, NC|d1102m0104|85|aNy2yyy-
Duquesne University|duq.edu|Pittsburgh, PA|e1115m0115|0|-S-0----
D’Youville University|dyc.edu|Buffalo, NY|R|0|-N-0---dit
Earlham College|earlham.edu|Richmond, IN|d1101e1101E1201m0201|0|-Ny1-y--
East Carolina University|ecu.edu|Greenville, NC|R|75|aSy0----
East Central University|ecok.edu|Ada, OK|R|75/20|aF-0---itp
East Stroudsburg University of Pennsylvania|esu.edu|East Stroudsburg, PA|R|25|aN-0----
East Texas A&M University|tamuc.edu|Commerce, TX|R|30|aF-0---ditp
East Texas Baptist University|etbu.edu|Marshall, TX|R|25|aF-0----
Eastern Connecticut State University|easternct.edu|Willimantic, CT|R|50|aNy1---cditp
Eastern Illinois University|eiu.edu|Charleston, IL|R|0|-N-0----
Eastern Mennonite University|emu.edu|Harrisonburg, VA|R|50/0|aN-0----
Eastern Michigan University|emich.edu|Ypsilanti, MI|R|35|aS-0---ditp
Eastern Oregon University|eou.edu|La Grande, OR|m0728|90/50|aN-0---dit
Eastern Washington University|ewu.edu|Cheney, WA|m0726|65|aN-0----
Eckerd College|eckerd.edu|Saint Petersburg, FL|e1115R|50|aNy0yy-dit
Edgewood University|edgewood.edu|Madison, WI|R|0|-S-0----
Elim Bible College||Lima, NY|m0725|0|-F-0---dit
Elizabeth City State University|ecsu.edu|Elizabeth City, NC|R|0|-N-0-y--
Elizabethtown College|etown.edu|Elizabethtown, PA|R|0|-S-0y---
Elmhurst University|elmhurst.edu|Elmhurst, IL|e1115R|0|-Sy0----
Elmira College|elmira.edu|Elmira, NY|e1115R|0|-Sy1-y-cditp
Elms College|elms.edu|Chicopee, MA|e1115m0215|0|-N-0---dit
Elon University|elon.edu|Elon, NC|d1101D0115e1101m0110|60|aSy0y---
Embry-Riddle Aeronautical University, Daytona Beach|erau.edu|Daytona Beach, FL|R|50|aS-0----
Embry-Riddle Aeronautical University, Prescott|prescott.erau.edu|Prescott, AZ|R|50|aS-0----
Emerson College|emerson.edu|Boston, MA|d1107D0101e1107m0115|0/65|aNy0y---
Emmanuel College (MA)|emmanuel.edu|Boston, MA|d1101e1101E1215m0215|0|-Ny1yy--
Emory & Henry University|ehc.edu|Emory, VA|e1115E0115m0713|50/0|aF-0---dit
Emory University|emory.edu|Atlanta, GA|d1101D0101m0101|75|aNy2yy--
Eureka College|eureka.edu|Eureka, IL|R|0|-F-0----
Evangel University|evangel.edu|Springfield, MO|e1115R|0|-S-0---it
Fairfield University|fairfield.edu|Fairfield, CT|d1115D0115e1101m0115|0/65|aNy0y---
Fairleigh Dickinson University|fdu.edu|Madison, NJ|R|50/0|aS-0----
Faulkner University|faulkner.edu|Montgomery, AL|R|25|aN-0---dit
Fayetteville State University|uncfsu.edu|Fayetteville, NC|m0403|50|aS-0----
Fei Tian College, Northern Campus||NY|R|100/0|aFy1y--cditp
Felician University|felician.edu|Lodi, NJ|R|30|aS-0----
Ferris State University|ferris.edu|Big Rapids, MI|R|0|-F-0---t
Ferrum College|ferrum.edu|Ferrum, VA|R|0|-N-0----
Fisher College|fisher.edu|Boston, MA|R|0|-N-0---cditp
Fisk University|fisk.edu|Nashville, TN|e1101E0201m0715|35|aF-0---it
Fitchburg State University|fitchburgstate.edu|Fitchburg, MA|R|35|aN-0---ditp
Flagler College|flagler.edu|St. Augustine, FL|d1101m0301|50|aSy0y--dit
Florida Agricultural & Mechanical University (FAMU)|famu.edu|Tallahassee, FL|e1101m0201|30|uA-0---dit
Florida Atlantic University|fau.edu|Boca Raton, FL|e1015R|30|uA-0----
Florida Gulf Coast University|fgcu.edu|Fort Myers, FL|e1101m0301|30|aAy0---dit
Florida Institute of Technology|fit.edu|Melbourne, FL|R|0|-A-0----
Florida International University|fiu.edu|Miami, FL|e1102E1216m0302|30|aA-0--ydit
Florida Memorial University|fmuniv.edu|Miami Gardens, FL|e1101R|0|aF-0---dit
Florida Polytechnic University|floridapoly.edu|Lakeland, FL|e1115E0115m0301|30/0|aA-0----
Florida Southern College|flsouthern.edu|Lakeland, FL|d1101e1101m0301|0|-Sy0y--dit
Florida State University|fsu.edu|Tallahassee, FL|d1015e1015m1201|30|aAy0----
Fordham University|fordham.edu|Bronx, NY|d1108D0103e1108m0103|80|aNy0yy--
Fort Lewis College|fortlewis.edu|Durango, CO|e1115m0501|40|aN-0----
Framingham State University|framingham.edu|Framingham, MA|e1115m0630|50|aN-0----
Franciscan Missionaries of Our Lady University (FranU)||Baton Rouge, LA|e1101R|0|-N-0----
Franklin & Marshall College|fandm.edu|Lancaster, PA|d1115D0115m0115|60|aNy1yy--
Franklin College|franklincollege.edu|Franklin, IN|R|0|-N-0---ditp
Franklin Pierce University|franklinpierce.edu|Rindge, NH|R|0|-N-1y--itp
Franklin W. Olin College of Engineering|olin.edu|Needham, MA|m1215|85|aNy2y---
Fresno Pacific University|fresno.edu|Fresno, CA|R|0|aN-0---it
Frostburg State University|frostburg.edu|Frostburg, MD|m0728|45|aF-0----
Furman University|furman.edu|Greenville, SC|d1101D0115e1101m0115|0|-Ny0----
Gannon University|gannon.edu|Erie, PA|R|0|aS-0----
Gardner-Webb University|gardner-webb.edu|Boiling Springs, NC|R|0|-N-0---dit
Geneva College|geneva.edu|Beaver Falls, PA|R|45|uS-1----
George Fox University|georgefox.edu|Newberg, OR|R|40/0|uN-0----
George Mason University|gmu.edu|Fairfax, VA|e1101m0201|75|aS-0----
Georgetown College|georgetowncollege.edu|Georgetown, KY|R|100/0|nS-0---dit
Georgetown University|georgetown.edu|Washington, DC|e1101m0101|80|aA-1yy--
Georgia College & State University|gcsu.edu|Milledgeville, GA|e1015R|50|aAy0----
Georgia Institute of Technology|gatech.edu|Atlanta, GA|e1015E1102m0106|85/75|uAy0-y--
Georgia Southern University|georgiasouthern.edu|Statesboro, GA|R|30|aS-0-y--
Georgia State University|gsu.edu|Atlanta, GA|e1119m0401|60|aA-0-y--
Georgian Court University|georgian.edu|Lakewood, NJ|R|0|-Sy1y--dit
Gettysburg College|gettysburg.edu|Gettysburg, PA|d1101D0120e1115m0115|0/60|aFy1yy-cdit
Goldey-Beacom College|gbc.edu|Wilmington, DE|R|0|-N-0----
Gonzaga University|gonzaga.edu|Spokane, WA|e1115m0201|60|aSy1-y--
Gordon College|gordon.edu|Wenham, MA|d1101e1115E1215m0201|0|-N-0----
Goshen College|goshen.edu|Goshen, IN|R|0|-N-0-y-dit
Goucher College|goucher.edu|Baltimore, MD|e1115m0115|0|-Ny1-y--
Governors State University|govst.edu|University Park, IL|e1115R|0|-N-0----
Grace College|grace.edu|Winona Lake, IN|R|0|-S-0---dit
Graceland University|graceland.edu|Lamoni, IA|R|50/0|uN-0---ditp
Grand Canyon University|gcu.edu|Phoenix, AZ|R|0|-S-0---dit
Grand Valley State University|gvsu.edu|Allendale, MI|R|0|-S-0----
Grand View University|grandview.edu|Des Moines, IA|m0717|0|-S-0----
Greensboro College|greensboro.edu|Greensboro, NC|m0723|0|-N-0---ditp
Greenville University|greenville.edu|Greenville, IL|m0725|0|-N-0----
Grinnell College|grinnell.edu|Grinnell, IA|d1115D0105m0115|0|-Sy2yy--
Guilford College|guilford.edu|Greensboro, NC|d1115e1210m0115|0|-Fy0--y-
Gustavus Adolphus College|gac.edu|Saint Peter, MN|e1101R|0|aN-0---dit
Gwynedd Mercy University|gmercyu.edu|Gwynedd Valley, PA|R|0|-Ny1----
Hamilton College|hamilton.edu|Clinton, NY|d1115D0104m0104|65|aNy1yy--
Hamline University (MN)|hamline.edu|Saint Paul, MN|e1101m0115|0|-N-0----
Hampden-Sydney College|hsc.edu|Hampden-Sydney, VA|d1015D0115e1102E1201m0201|0|aS-1yy--
Hampton University|hamptonu.edu|Hampton, VA|e1115m0301|60|aSy0y---
Hanover College|hanover.edu|Hanover, IN|e1101E1215m0201|60/0|aS-0----
Harcum College|harcum.edu|Bryn Mawr, PA|R|0|-F-0---dit
Hardin-Simmons University|hsutx.edu|Abilene, TX|R|75/0|nF-0---dit
Harrisburg University of Science and Technology|harrisburgu.edu|Harrisburg, PA|R|0|-N-0----
Hartwick College|hartwick.edu|Oneonta, NY|R|0|-N-0----
Harvard University|harvard.edu|Cambridge, MA|r1101m0101|95|aAy2yyy-
Harvey Mudd College|hmc.edu|Claremont, CA|d1115D0105m0105|70|aNy2-y-cdit
Hastings College|hastings.edu|Hastings, NE|R|50/0|uN-0----
Haverford College|haverford.edu|Haverford, PA|d1115D0105m0110|65|aNy2yyydit
Hawaii Pacific University|hpu.edu|Honolulu, HI|d1115e1115m0115|45|aN-0----
Heartland Community College|heartland.edu|Normal, IL|R|0|-S-0----
Heidelberg University|heidelberg.edu|Tiffin, OH|R|0|aN-0----
Hellenic College|hchc.edu|Brookline, MA|R|0|-Ny1----
Hendrix College|hendrix.edu|Conway, AR|e1115m0201|0|-Ny0---cditp
Heritage University|heritage.edu|Toppenish, WA|m0726|0|-N-0----
High Point University|highpoint.edu|High Point, NC|d1101D0201e1115m0301|50|aSy0y--dit
Hilbert College|hilbert.edu|Hamburg, NY|R|0|-N-0---cditp
Hillsdale College|hillsdale.edu|Hillsdale, MI|d1101m0315|0|-Ny0----
Hiram College|hiram.edu|Hiram, OH|R|0|-N-0----
Hobart and William Smith Colleges|hws.edu|Geneva, NY|d1115D0115e1115m0201|0|-Ny0yy-dit
Hofstra University|hofstra.edu|Hempstead, NY|e1115E1215R|75/70|aSy1-y-t
Hollins University|hollins.edu|Roanoke, VA|d1015e1101m0201|0|-F-0----
Holy Cross College|hcc-nd.edu|Notre Dame, IN|e1101m0215|0|-N-0----
Hood College|hood.edu|Frederick, MD|e1101E1215m0201|0|-N-0----
Houghton University|houghton.edu|Houghton, NY|R|0|-Ny0---dit
Houston Christian University||Houston, TX|R|0|aS-0----
Howard University|howard.edu|Washington, DC|d1101e1101m0201|45|aNy1y-y-
Hult International Business School|hult.edu|Boston, MA|m1215|95|aN-1yy--
Huntington University|huntington.edu|Huntington, IN|R|0|-F-0---ditp
Husson University|husson.edu|Bangor, ME|R|0/40|aNy0y---
Illinois College|ic.edu|Jacksonville, IL|e1201R|0|-S-0----
Illinois Eastern Community Colleges|iecc.edu|Fairfield, IL|R|100/0|uN-0----
Illinois Institute of Technology|iit.edu|Chicago, IL|d1101e1215m0201|0|-Ny0---dit
Illinois State University|illinoisstate.edu|Normal, IL|e1101R|65|uS-0----
Illinois Wesleyan University|iwu.edu|Bloomington, IL|e1115E1215m0201|0|-Sy0---it
Immaculata University|immaculata.edu|Immaculata, PA|R|0|-N-0---dit
Indiana State University|indstate.edu|Terre Haute, IN|R|65/0|aS-0----
Indiana Tech|indianatech.edu|Fort Wayne, IN|R|0|-F-0----
Indiana University Indianapolis||Indianapolis, IN|R|65|aN-0----
Indiana University Northwest|iun.edu|Gary, IN|R|65/15|aS-0----
Indiana University South Bend|iusb.edu|South Bend, IN|R|65/0|aF-0---cditp
Indiana University Southeast|ius.edu|New Albany, IN|R|0|aN-0---cdit
Indiana Wesleyan University (Marion)|indwes.edu|Marion, IN|R|0|-S-0-y-dit
Inter American University of Puerto Rico|inter.edu|Puerto Rico|m0531|0|-A-0----
Iona University|iona.edu|New Rochelle, NY|d1201e1215E0115m0215|50|aNy0y---
Iowa State University|iastate.edu|Ames, IA|R|65/55|aF-0----
Ithaca College|ithaca.edu|Ithaca, NY|d1101e1215m0201|0/60|aSy0-y--
Jackson State University|jsums.edu|Jackson, MS|R|25|aN-0---it
Jacksonville University|ju.edu|Jacksonville, FL|R|30|aS-0---cditp
James Madison University|jmu.edu|Harrisonburg, VA|e1101m0115|70|aN-0--y-
Jarvis Christian University|jarvis.edu|Hawkins, TX|R|0|-N-0---t
John Carroll University|jcu.edu|University Heights, OH|e1101R|0|-Ny0y--it
Johns Hopkins University|jhu.edu|Baltimore, MD|d1101D0102m0102|70|aAy2yy--
Johnson & Wales University, Charlotte|jwu.edu|Charlotte, NC|e1101E0103m0301|0|-S-0----
Johnson & Wales University, Providence|jwu.edu|Providence, RI|e1101E0103m0301|0|-S-0----
Johnson C Smith University|jcsu.edu|Charlotte, NC|R|25|aN-0----
Juniata College|juniata.edu|Huntingdon, PA|d1115e1201E0115m0315|50/0|aNy1y---
Kalamazoo College|kzoo.edu|Kalamazoo, MI|d1115e1201m0201|0|-Ny0yy-it
Kankakee Community College|kcc.edu|Kankakee, IL|R|0|-F-0----
Kansas City Art Institute|kcai.edu|Kansas City, MO|e1201m0201|0|-N-0----
Kansas State University|ksu.edu|Manhattan, KS|R|80/40|uS-0----
Kaskaskia College|kaskaskia.edu|Centralia, IL|R|0|-F-0----
Kean University|kean.edu|Union, NJ|e0101R|75|aN-0----
Keene State College|keene.edu|Keene, NH|R|0|-Ny0y---
Keiser University, West Palm Beach|keiseruniversity.edu|West Palm Beach, FL|R|0|-F-0---dit
Kennesaw State University|kennesaw.edu|Kennesaw, GA|R|40|aA-0----
Kent State University|kent.edu|Kent, OH|R|70/0|aN-0----
Kentucky College of Art + Design||Louisville, KY|R|0|-N-0--y-
Kentucky State University|kysu.edu|Frankfort, KY|R|0|-A-0---it
Kentucky Wesleyan College|kwc.edu|Owensboro, KY|R|0|-F-0---dt
Kenyon College|kenyon.edu|Gambier, OH|d1115D0115m0115|0|-Ny1yy-dit
Kettering University|kettering.edu|Flint, MI|e1115R|0|-Ny0----
Keuka College|keuka.edu|Keuka Park, NY|R|0|-N-0-y-it
Keystone College|keystone.edu|La Plume, PA|R|0|-N-0----
Kishwaukee College|kishwaukeecollege.edu|Malta, IL|R|0|aA-0----
Knox College|knox.edu|Galesburg, IL|e1101E1201m0401|0|-Sy0-y-dit
Kutztown University of Pennsylvania|kutztown.edu|Kutztown, PA|R|40|aN-0----
Kuyper College|kuyper.edu|Grand Rapids, MI|m1211|0|-N-0----
La Roche University|laroche.edu|Pittsburgh, PA|R|0|-S-0---dit
La Salle University|lasalle.edu|Philadelphia, PA|e1101R|0|-Ny1y---
La Sierra University|lasierra.edu|Riverside, CA|d0101m0726|75/25|aN-0----
Lafayette College|lafayette.edu|Easton, PA|d1115D0115m0115|65|aNy1yyy-
Laguna College of Art + Design|lcad.edu|Laguna Beach, CA|R|0|aI-0---dit
Lake Erie College|lakeerie.edu|Painesville, OH|e1120R|0|-S-0---t
Lake Forest College|lfc.edu|Lake Forest, IL|d1101D0115e1101E0115m0215|0|-Fy1---dit
Lake Land College|lakelandcollege.edu|Mattoon, IL|R|0|-N-0---it
Lake Superior State University|lssu.edu|Sault Ste Marie, MI|R|0|-N-0----
Lamar University|lamar.edu|Beaumont, TX|m0728|75/25|aS-0---dit
Lander University|lander.edu|Greenwood, SC|R|0|-N-0----
Landmark College|landmark.edu|Putney, VT|R|0|-S-1--y-
Lasell University|lasell.edu|Newton, MA|e1115R|0|-Ny0y--dit
LAU New York||New York, NY|R|0|aF-0---dit
Lawrence Technological University|ltu.edu|Southfield, MI|R|50|aN-0-y-dit
Lawrence University|lawrence.edu|Appleton, WI|d1101D0115e1201m0115|0|-Ny1----
Le Moyne College|lemoyne.edu|Syracuse, NY|e1101R|0|-Ny0y--ditp
Lebanon Valley College|lvc.edu|Annville, PA|e1101R|0|-N-0----
Lees-McRae College|lmc.edu|Banner Elk, NC|e1215m0501|25|aN-0---dit
Lehigh University|lehigh.edu|Bethlehem, PA|d1101D0101m0101|75|aNy1yy--
Lenoir-Rhyne University|lr.edu|Hickory, NC|R|0|-N-0---dt
Lesley University|lesley.edu|Cambridge, MA|e1201R|0|-Ny1--y-
LeTourneau University|letu.edu|Longview, TX|m0727|0|-N-0----
Lewis & Clark College|lclark.edu|Portland, OR|d1101D0115e1101m0115|0|-Ny1-y--
Lewis University|lewisu.edu|Romeoville, IL|e1201m0301|0|-F-0----
Liberty University|liberty.edu|Lynchburg, VA|m0728|0|-N-0---ditp
Life University|life.edu|Marietta, GA|m0607|0|aF-0----
Lincoln Land Community College|llcc.edu|Springfield, IL|R|0|aF-0----
Lincoln Memorial University|lmunet.edu|Harrogate, TN|R|0|-A-0---it
Lincoln University of Pennsylvania|lincoln.edu|Lincoln University, PA|e0201R|0|-F-0---it
Lindenwood University|lindenwood.edu|Saint Charles, MO|R|0|-F-0----
Linfield University|linfield.edu|McMinnville, OR|e1110m0501|0|-N-0-y--
Lipscomb University|lipscomb.edu|Nashville, TN|e1015E1115m0115|50|aS-0y--dit
List College, Jewish Theological Seminary|jtsa.edu|New York, NY|d1101D0103e0103m0201|65|aNy2yy-dit
Livingstone College|livingstone.edu|Salisbury, NC|R|0|-N-0---t
Long Island University|liu.edu|Brookville, NY|d1115e1215R|50|aN-0----
Longwood University|longwood.edu|Farmville, VA|d1101e1201m0201|50|aS-0---cdit
Loras College|loras.edu|Dubuque, IA|R|0|-N-0----
Louisiana State University (LSU)|lsu.edu|Baton Rouge, LA|R|50|aS-0---dit
Loyola Marymount University|lmu.edu|Los Angeles, CA|d1101D0108e1101m0115|75|aNy1y--ditp
Loyola University Chicago|luc.edu|Chicago, IL|m1201|0|-N-0y---
Loyola University Maryland|loyola.edu|Baltimore, MD|d1115D0115e1115m0115|60|aNy1y--dit
Loyola University New Orleans|loyno.edu|New Orleans, LA|e1115R|0|-F-0----
LSU New Orleans|uno.edu|New Orleans, LA|R|0|aS-0----
Lubbock Christian University|lcu.edu|Lubbock, TX|R|0|-S-0---dt
Luther College|luther.edu|Decorah, IA|R|0|-N-1----
Lycoming College|lycoming.edu|Williamsport, PA|d1115e1201R|0|-Sy1---ditp
Lynn University|lynn.edu|Boca Raton, FL|d1101e1115E0115m0301|0|-S-0-y-cditp
Lyon College|lyon.edu|Batesville, AR|e1115m0501|0|-N-0---ditp
Macalester College|macalester.edu|Saint Paul, MN|d1101D0101e1101m0115|0|-Ny1yy--
Madonna University|madonna.edu|Livonia, MI|R|0|-N-0----
Maine College of Art & Design|meca.edu|Portland, ME|e1201m0301|70|aNy1--y-
Maine Maritime Academy|mainemaritime.edu|Castine, ME|e1130m0501|50|aSy0yy-it
Malone University|malone.edu|Canton, OH|R|0|-S-0---it
Manchester University|manchester.edu|North Manchester, IN|R|0|-N-0---dit
Manhattan University|manhattan.edu|Riverdale, NY|d1115R|75|aNy1---ditp
Manhattanville University|mville.edu|Purchase, NY|e1117R|80|uN-1-y-cdit
Manor College|manor.edu|Jenkintown, PA|m0730|0|-S-0----
Marian University - Indiana|marian.edu|Indianapolis, IN|R|0|-I-0---ditp
Marian University - Wisconsin|marianuniversity.edu|Fond Du Lac, WI|R|0|-N-0----
Marietta College|marietta.edu|Marietta, OH|R|0|-N-0y---
Marist University|marist.edu|Poughkeepsie, NY|d1101D0215e1115m0215|50|aNy0yyy-
Marquette University|marquette.edu|Milwaukee, WI|e1115m0201|0|-Ny0----
Marshall University|marshall.edu|Huntington, WV|R|150/40|aF-0----
Mary Baldwin University|marybaldwin.edu|Staunton, VA|R|0|-S-0---dit
Maryland Institute College of Art|mica.edu|Baltimore, MD|R|60|aNy0----
Marymount University|marymount.edu|Arlington, VA|R|0|aS-0----
Maryville University of St. Louis|maryville.edu|Saint Louis, MO|R|0|-N-0---ditp
Marywood University|marywood.edu|Scranton, PA|R|50/0|aN-0---ditp
Massachusetts College of Art and Design|massart.edu|Boston, MA|e1201m0215|70|aNy1--y-
Massachusetts College of Liberal Arts|mcla.edu|North Adams, MA|e1201m0301|0|-Iy1y---
Massachusetts College of Pharmacy and Health Sciences|mcphs.edu|Boston, MA|e1101E1201m0201|0|-Sy1yy--
Massachusetts Maritime Academy|maritime.edu|Buzzards Bay, MA|e1101R|50|aNy0y---
McDaniel College|mcdaniel.edu|Westminster, MD|d1101e1115E1215m0201|0|-N-0---dit
McKendree University|mckendree.edu|Lebanon, IL|R|0|-N-0---ditp
McMurry University|mcm.edu|Abilene, TX|R|30/0|uN-0---dit
McPherson College|mcpherson.edu|McPherson, KS|R|0|aF-0---dit
Menlo College|menlo.edu|Atherton, CA|e1130m0315|0|-N-0---dit
Mercer University|mercer.edu|Macon, GA|e1101E1201m0201|50|aAy0---dit
Mercy University|mercy.edu|Dobbs Ferry, NY|R|40|aS-0----
Mercyhurst University|mercyhurst.edu|Erie, PA|R|0|aN-0---dit
Meredith College|meredith.edu|Raleigh, NC|e1030m0701|40|nN-0----
Merrimack College|merrimack.edu|North Andover, MA|d1115e1115E0115m0215|0|-I-0---cditp
Messiah University|messiah.edu|Mechanicsburg, PA|R|50|aS-0----
Methodist University|methodist.edu|Fayetteville, NC|R|0|-N-0---dit
Metropolitan College of New York|mcny.edu|New York, NY|R|35|aN-0---ditp
Metropolitan State University of Denver (MSU Denver)|msudenver.edu|Denver, CO|R|0|aN-0----
Miami University (Ohio)|miamioh.edu|Oxford, OH|d1101e1101E1201m0201|70/50|aSy0----
Michigan Technological University|mtu.edu|Houghton, MI|e1101m0430|35/0|nS-0----
Middlebury College|middlebury.edu|Middlebury, VT|d1102D0104m0104|0|aNy2yyy-
Midway University|midway.edu|Midway, KY|R|30/0|aS-0----
Midwestern State University|mwsu.edu|Wichita Falls, TX|R|50|uS-0---cditp
Millersville University|millersville.edu|Millersville, PA|R|5|uN-0----
Milligan University|milligan.edu|Milligan, TN|R|0|aF-0---dit
Millikin University|millikin.edu|Decatur, IL|R|0|-S-0---dt
Millsaps College|millsaps.edu|Jackson, MS|m0501|0|-F-0---dit
Milwaukee Institute of Art & Design|miad.edu|Milwaukee, WI|e1201m0215|0|-N-0--ydit
Milwaukee School of Engineering|msoe.edu|Milwaukee, WI|R|0|aN-0----
Minerva University|minerva.edu|San Francisco, CA|e1101m0105|0|-F-0---it
Minneapolis College of Art and Design|mcad.edu|Minneapolis, MN|e1201E0215m0401|50|aS-0--y-
Misericordia University|misericordia.edu|Dallas, PA|R|0|-N-0---dit
Mississippi Christian University|mc.edu|Clinton, MS|R|50/40|aA-0----
Mississippi State University|msstate.edu|Mississippi State, MS|R|60/50|uF-0----
Missouri Southern State University|mssu.edu|Joplin, MO|R|60/30|aA-0---ditp
Missouri State University|missouristate.edu|Springfield, MO|R|50/40|uS-0----
Missouri University of Science and Technology|mst.edu|Rolla, MO|R|0|-F-0----
Missouri Western State University|missouriwestern.edu|Saint Joseph, MO|R|50/0|aN-0---dit
Mitchell College|mitchell.edu|New London, CT|e1115E0115R|0|-N-0----
Molloy University|molloy.edu|Rockville Centre, NY|e1201R|45|aNy0---ditp
Monmouth College (IL)|monmouthcollege.edu|Monmouth, IL|e1115E1215m0401|0|-S-0---ditp
Monmouth University|monmouth.edu|West Long Branch, NJ|d1115e1201m0301|60|aSy0y--dit
Montana State University|montana.edu|Bozeman, MT|R|38|aN-0----
Montana State University Billings|msubillings.edu|Billings, MT|R|35/30|uN-0----
Montclair State University|montclair.edu|Montclair, NJ|e1201R|65|aN-0-y--
Montreat College|montreat.edu|Montreat, NC|R|0|aF-0---dt
Montserrat College of Art|montserrat.edu|Beverly, MA|e1201R|50|aSy1----
Moore College of Art and Design|moore.edu|Philadelphia, PA|R|60|aF-0--y-
Moravian University|moravian.edu|Bethlehem, PA|e1115m0315|0|-N-0y-ydit
Morehead State University|moreheadstate.edu|Morehead, KY|R|0|-N-0----
Morehouse College|morehouse.edu|Atlanta, GA|d1101e1215m0201|50|aNy1y--citp
Morgan State University|morgan.edu|Baltimore, MD|e1201m0401|35|aF-0---dit
Morningside University|morningside.edu|Sioux City, IA|R|0|-N-0---dit
Morris Brown College|morrisbrown.edu|Atlanta, GA|R|30|aSy2y---
Mount Aloysius College|mtaloy.edu|Cresson, PA|R|0|-S-0----
Mount Holyoke College|mtholyoke.edu|South Hadley, MA|d1115D0105m0115|0|-Ny2yyy-
Mount Marty University|mountmarty.edu|Yankton, SD|m0729|0|-Ny0---d
Mount Mary University|mtmary.edu|Milwaukee, WI|R|0|-F-0----
Mount Saint Mary College|msmc.edu|Newburgh, NY|R|0|-N-0----
Mount Saint Mary’s University Los Angeles||Los Angeles, CA|e1201R|0|-Ny0---ditp
Mount St. Joseph University|msj.edu|Cincinnati, OH|R|0|-S-0----
Mount St. Mary’s University|msmary.edu|Emmitsburg, MD|e1101E1201R|25|aS-0---it
Mount Vernon Nazarene University|mvnu.edu|Mount Vernon, OH|m0726|25|aN-0----
Muhlenberg College|muhlenberg.edu|Allentown, PA|d1116e0111m0201|0|-Sy1yy--
Muskingum University|muskingum.edu|New Concord, OH|R|0|-N-0----
Naropa University|naropa.edu|Boulder, CO|R|25|aN-0----
National Louis University|nl.edu|Chicago, IL|R|0|-N-0----
Nazareth University|naz.edu|Rochester, NY|d1101e1201m0201|0|aSy0----
Nebraska Wesleyan University|nebrwesleyan.edu|Lincoln, NE|R|35/0|nS-0----
Neumann University|neumann.edu|Aston, PA|e1115R|0|-N-0----
New College of Florida|ncf.edu|Sarasota, FL|e1101m0401|0|-Ay0---it
New England College|nec.edu|Henniker, NH|R|0|-N-0-yyditp
New England Institute of Technology|neit.edu|East Greenwich, RI|R|0|-S-0-y-it
New Jersey Institute of Technology|njit.edu|Newark, NJ|e1115E1215R|75|aSy1yyyditp
New Mexico Institute of Mining and Technology|nmt.edu|Socorro, NM|m0726|0|-S-0---it
New Mexico State University|nmsu.edu|Las Cruces, NM|R|50/25|uN-0---dit
New York Institute of Technology (NYIT)|nyit.edu|Old Westbury, NY|R|50|aSy0--y-
New York School of Career and Applied Studies of Touro University|nyscas.touro.edu|New York, NY|m0628|0|-N-0---itp
New York University|nyu.edu|New York, NY|d1101D0101m0105|85|aNy0--y-
Newberry College|newberry.edu|Newberry, SC|R|0|-N-0---dit
Newman University|newmanu.edu|Wichita, KS|e1101E1201R|25/0|aF-0----
NewU University|||R|0|-I-0----
Niagara University|niagara.edu|Niagara University, NY|R|0|-Ny0y--dit
Nichols College|nichols.edu|Dudley, MA|R|50/0|aFy1---ditp
Norfolk State University|nsu.edu|Norfolk, VA|e1101m0315|25|aS-0---it
North American University|na.edu|Houston, TX|m0728|75/0|aS-0---dit
North Carolina A&T State University|ncat.edu|Greensboro, NC|e1101m0201|60|uF-0---cditp
North Carolina Central University|nccu.edu|Durham, NC|R|50|aS-0----
North Carolina State University|ncsu.edu|Raleigh, NC|e1101m0115|100/85|aSy0-y--
North Carolina Wesleyan University|ncwc.edu|Rocky Mount, NC|R|0|aN-0----
North Central College|northcentralcollege.edu|Naperville, IL|R|0|aN-0---dit
North Central University|northcentral.edu|Minneapolis, MN|e1201m0104|150/0|uN-0---it
North Greenville University|ngu.edu|Tigerville, SC|R|35|aS-0----
North Park University|northpark.edu|Chicago, IL|R|0|-N-0----
Northeastern Illinois University|neiu.edu|Chicago, IL|m0725|0|-S-0---cditp
Northeastern State University|nsuok.edu|Tahlequah, OK|m0725|25|aS-0---it
Northern Arizona University|nau.edu|Flagstaff, AZ|m0727|50/40|uN-0----
Northern Illinois University|niu.edu|Dekalb, IL|R|0|aN-0----
Northern Kentucky University|nku.edu|Highland Heights, KY|m0728|40/0|nS-0---it
Northern Michigan University|nmu.edu|Marquette, MI|R|0|-N-0----
Northwest Missouri State University|nwmissouri.edu|Maryville, MO|R|15|uS-0----
Northwest Nazarene University|nnu.edu|Nampa, ID|e1115R|0|-S-0---ditp
Northwest University|northwestu.edu|Kirkland, WA|e1115R|30/0|aN-0----
Northwestern University|northwestern.edu|Evanston, IL|d1101m0104|75|aF-1yy--
Northwood University|northwood.edu|Midland, MI|R|30/0|aF-0---it
Norwich University|norwich.edu|Northfield, VT|R|0|-N-0----
Notre Dame of Maryland University|ndm.edu|Baltimore, MD|R|0|-S-1y---
Nova Southeastern University|nova.edu|Fort Lauderdale, FL|d1101e1101m0201|0|aA-0----
Oakland University|oakland.edu|Rochester Hills, MI|R|0|-N-0----
Oakton College|oakton.edu|Des Plaines, IL|R|0|aF-0---it
Oberlin College of Arts and Sciences|oberlin.edu|Oberlin, OH|d1101D0105e1101m0115|0|-Ny1yyy-
Oberlin Conservatory of Music|oberlin.edu|Oberlin, OH|d1101m1201|100|aNy0y---
Occidental College|oxy.edu|Los Angeles, CA|d1101D0110e1101m0110|0|-Ny1yyydit
Oglethorpe University|oglethorpe.edu|Atlanta, GA|e1101m0501|50|aNy0----
Ohio Dominican University|ohiodominican.edu|Columbus, OH|e1101E1201R|0|-F-0----
Ohio Northern University|onu.edu|Ada, OH|R|0|-N-0---ditp
Ohio University|ohio.edu|Athens, OH|e1115R|75/55|aN-0----
Ohio Wesleyan University|owu.edu|Delaware, OH|d1115e1201m0301|0|-Ny0---dit
Oklahoma Baptist University|okbu.edu|Shawnee, OK|R|0|-F-0---dit
Oklahoma Christian University|oc.edu|Edmond, OK|m0403|0|-F-0---dit
Oklahoma City University|okcu.edu|Oklahoma City, OK|R|60/55|aSy0y--ditp
Oklahoma State University|okstate.edu|Stillwater, OK|R|90/50|uS-0---itp
Old Dominion University|odu.edu|Norfolk, VA|e1201m0201|50|aN-0----
Oral Roberts University|oru.edu|Tulsa, OK|e1101m0215|0|-S-0----
Oregon State University|oregonstate.edu|Corvallis, OR|e1102E0201R|65|aNy0----
Oregon Tech|oit.edu|Klamath Falls, OR|e1101m0301|50|aN-0----
Otis College of Art and Design|otis.edu|Los Angeles, CA|e1201R|50|aNy0---ditp
Otterbein University|otterbein.edu|Westerville, OH|e1215R|0|-Sy0---dit
Ouachita Baptist University|obu.edu|Arkadelphia, AR|R|0|-S-0---t
Pace University|pace.edu|New York, NY|d1101e1115m0215|50|aNy1y--ditp
Pacific Lutheran University|plu.edu|Tacoma, WA|R|0|aNy0----
Pacific Northwest College of Art|pnca.edu|Portland, OR|e1115m0201|0|-N-0--y-
Pacific University Oregon|pacificu.edu|Forest Grove, OR|e1101E0115R|0|-Sy0----
Palm Beach Atlantic University|pba.edu|West Palm Beach, FL|R|0|-F-0---dit
Paul Smith’s College|paulsmiths.edu|Paul Smiths, NY|e1116m0311|0|-N-0----
Pennsylvania College of Art & Design|pcad.edu|Lancaster, PA|R|0|-Iy0--ydit
Pennsylvania College of Technology|pct.edu|Williamsport, PA|R|0|-N-0---ditp
Pennsylvania State University (Penn State)|psu.edu|University Park, PA|e1101R|75/65|uN-0----
Pennsylvania Western University|pennwest.edu|PA|R|35|aS-0----
Pepperdine University|pepperdine.edu|Malibu, CA|d1101D0115e1101m0115|70|aSy1---it
Pfeiffer University|pfeiffer.edu|Misenheimer, NC|R|0|-N-0----
Piedmont University|piedmont.edu|Demorest, GA|m0717|30/25|aF-0----
Pitzer College|pitzer.edu|Claremont, CA|d1115D0110m0110|70|aIy1-y--
Plymouth State University|plymouth.edu|Plymouth, NH|R|50|aNy0----
Point Loma Nazarene University|pointloma.edu|San Diego, CA|e1115m0215|55|aNy1-y--
Point Park University|pointpark.edu|Pittsburgh, PA|R|0|-F-0---dit
Pomona College|pomona.edu|Claremont, CA|d1108D0108m0108|80|aNy2yy-dit
Portland State University|pdx.edu|Portland, OR|m0726|60|uN-0----
Prairie State College|prairiestate.edu|Chicago Heights, IL|R|0|-N-0----
Pratt Institute|pratt.edu|Brooklyn, NY|e1115m0115|90/50|aN-0-y-cditp
Presbyterian College|presby.edu|Clinton, SC|e1101m0201|0|-N-0----
Prescott College|prescott.edu|Prescott, AZ|R|0|aN-0---citp
Princeton University|princeton.edu|Princeton, NJ|r1101m0101|85|aNy2yyy-
Principia College|prin.edu|Elsah, IL|R|75/0|aF-0---dit
Providence College|providence.edu|Providence, RI|d1101D0115e1101m0115|70|aNy0yyy-
Purdue University|purdue.edu|West Lafayette, IN|e1101m0115|60|aAy0----
Purdue University Fort Wayne|pfw.edu|Fort Wayne, IN|R|30|aN-0----
Purdue University Northwest|pnw.edu|Hammond, IN|R|25|aF-0---dit
Queens University of Charlotte|queens.edu|Charlotte, NC|d1115e1201m0214|0|-Sy0----
Quincy University|quincy.edu|Quincy, IL|R|0|-N-0----
Quinnipiac University|quinnipiac.edu|Hamden, CT|d1101D0115e1115m0201|65|aSy0---cditp
Radford University|radford.edu|Radford, VA|e1101m0201|0|aS-0----
Ramapo College of New Jersey|ramapo.edu|Mahwah, NJ|d1101e1215m0201|65|aSy1----
Randolph College|randolphcollege.edu|Lynchburg, VA|e1115m0301|0|-S-0--yditp
Randolph-Macon College|rmc.edu|Ashland, VA|d1115e1018E1210m0301|0|-Ny0----
Reed College|reed.edu|Portland, OR|d1115D0115e1115m0115|0|-Ny2yy--
Regent University|regent.edu|Virginia Beach, VA|m0501|0|-F-0----
Regis College|regiscollege.edu|Weston, MA|e1101m0201|0|-Iy0yy-cdit
Regis University|regis.edu|Denver, CO|e1015R|0|-Ny0----
Reinhardt University|reinhardt.edu|Waleska, GA|R|0|aN-0---dit
Rend Lake College|rlc.edu|Ina, IL|R|0|aF-0----
Rensselaer Polytechnic Institute|rpi.edu|Troy, NY|d1106D0106e1207m0115|0|aSy1yy--
Rhode Island College|ric.edu|Providence, RI|e1215R|50|aS-0----
Rhode Island School of Design|risd.edu|Providence, RI|d1101m0120|60|aNy0--ydit
Rhodes College|rhodes.edu|Memphis, TN|d1101D0115e1115m0115|0|-Ny1yy-dit
Rice University|rice.edu|Houston, TX|d1101D0104m0104|75|aNy2yy--
Richard Bland College|rbc.edu|Petersburg, VA|R|35|aN-0---it
Rider University|rider.edu|Lawrenceville, NJ|e1115R|75/60|aS-0y--ditp
Ringling College of Art and Design|ringling.edu|Sarasota, FL|d1101e1201R|70|aNy0--ydit
Ripon College|ripon.edu|Ripon, WI|e1101E1201m0115|0|aN-0----
Rivier University|rivier.edu|Nashua, NH|e1101E1201m0201|0|-Ny0y--ditp
Roanoke College|roanoke.edu|Salem, VA|d1101e1201m0315|0|-S-0----
Robert Morris University (PA)|rmu.edu|Moon Township, PA|R|0|-N-0----
Roberts Wesleyan University|roberts.edu|Rochester, NY|R|0|-Ny0----
Rochester Christian University||Rochester Hills, MI|R|0|-F-0----
Rochester Institute of Technology|rit.edu|Rochester, NY|d1101D0101e1101m0115|65|aNy0yy--
Rockford University|rockford.edu|Rockford, IL|R|0|-N-0----
Rockhurst University|rockhurst.edu|Kansas City, MO|m0726|0|-N-0----
Roger Williams University|rwu.edu|Bristol, RI|e1115m0201|55|uS-1y-ydit
Rollins College|rollins.edu|Winter Park, FL|d1115D0105e1115m0201|0|-Sy0yy-dit
Roosevelt University|roosevelt.edu|Chicago, IL|R|0|-S-0----
Rose-Hulman Institute of Technology|rose-hulman.edu|Terre Haute, IN|e1101m0201|65|aNy1yy--
Rowan University|rowan.edu|Glassboro, NJ|m0301|45/65|aSy1--y-
Russell Sage College|sage.edu|Troy, NY|R|0|-S-0y---
Rutgers University|rutgers.edu|New Brunswick, NJ|e1101m1201|70|aNy0----
Sacred Heart University|sacredheart.edu|Fairfield, CT|d1115D0115e1201E0201m0726|50|aNy1yy-cditp
Saint Anselm College|anselm.edu|Manchester, NH|d1201e1115m0201|50|aNy0yy-dit
Saint Elizabeth University||Morristown, NJ|R|0|-N-0----
Saint Francis University|francis.edu|Loretto, PA|R|0|-S-0----
Saint John’s University (MN)|csbsju.edu|Collegeville, MN|e1101E1201m0115|0|-S-0---ditp
Saint Joseph’s College of Maine|sjcme.edu|Standish, ME|e1115R|0|-S-0y--t
Saint Joseph’s University|sju.edu|Philadelphia, PA|d1115D0115e1115m0201|0|-Ny0y--it
Saint Leo University|saintleo.edu|Saint Leo, FL|R|0|-F-0----
Saint Louis University|slu.edu|Saint Louis, MO|d1101D0115e1201m0728|0|-Ny0--y-
Saint Martin’s University|stmartin.edu|Lacey, WA|R|0|-N-1y---
Saint Mary-of-the-Woods College|smwc.edu|Saint Mary of the Woods, IN|R|0|-N-0---it
Saint Mary’s College (Indiana)|saintmarys.edu|Notre Dame, IN|d1115e1115m0215|0|-S-0y-y-
Saint Mary’s College of California|stmarys-ca.edu|Moraga, CA|e1101m0115|60|aNy0----
Saint Mary’s University of Minnesota|smumn.edu|Winona, MN|R|0|-N-0----
Saint Michael’s College|smcvt.edu|Colchester, VT|e1101m0501|0|aN-0-y-dit
Saint Peter’s University|saintpeters.edu|Jersey City, NJ|R|0|aSy1y--ditp
Saint Vincent College|stvincent.edu|Latrobe, PA|R|0|-N-0----
Saint Xavier University|sxu.edu|Chicago, IL|e1101m0727|0|-N-0---dit
Salem College|salem.edu|Winston Salem, NC|R|0|aN-0---dit
Salem State University|salemstate.edu|Salem, MA|e1115m0601|50|aN-0----
Salisbury University|salisbury.edu|Salisbury, MD|d1115e1201m0115|50|aSy0y--it
Salve Regina University|salve.edu|Newport, RI|d1101e1101E0105m0201|0/50|aFy1yy--
Sam Houston State University|shsu.edu|Huntsville, TX|m0728|90/50|aS-0---dit
Samford University|samford.edu|Birmingham, AL|e1101R|50|aSy1----
San Francisco Bay University||Fremont, CA|m0215|0|-N-0---ditp
Santa Clara University|scu.edu|Santa Clara, CA|d1101D0107e1101m0107|75|aNy1-y--
Sarah Lawrence College|slc.edu|Bronxville, NY|d1101D0115e1101m0115|0|-Ny1y-ydit
Sattler College||Boston, MA|d1115R|30|aS-0y--cditp
Sauk Valley Community College|svcc.edu|Dixon, IL|R|0|aS-0----
Savannah College of Art and Design|scad.edu|Savannah, GA|R|100|aF-1--y-
Savannah State University|savannahstate.edu|Savannah, GA|m0531|20|aA-0---dit
School of the Art Institute of Chicago|saic.edu|Chicago, IL|e1115m0115|85/65|aSy0yyyditp
School of Visual Arts|sva.edu|New York, NY|m0114|50|aNy0---cditp
Schreiner University|schreiner.edu|Kerrville, TX|e1101E1201m0301|25|aN-0---dit
Scripps College|scrippscol.edu|Claremont, CA|d1115D0108m0108|60|aNy2yyydit
Seattle Pacific University|spu.edu|Seattle, WA|e1101m0115|50|aN-0----
Seattle University|seattleu.edu|Seattle, WA|d1101e1101m0115|60|aNy1yy--
Seton Hall University|shu.edu|South Orange, NJ|e1115E1215m0215|65|aNy1y--dit
Seton Hill University|setonhill.edu|Greensburg, PA|R|0|-S-0---dit
Sewanee: The University of the South|sewanee.edu|Sewanee, TN|d1115D0115e1201m0201|0|-Ny1y---
Shaw University|shawu.edu|Raleigh, NC|R|0|-N-0---dit
Shawnee State University|shawnee.edu|Portsmouth, OH|R|50/0|aS-0----
Shenandoah University|su.edu|Winchester, VA|e1104R|30|aN-0---ditp
Shepherd University|shepherd.edu|Shepherdstown, WV|e1115R|50|uS-0---dit
Shippensburg University of Pennsylvania|ship.edu|Shippensburg, PA|R|45/0|aS-0---dit
Siena University|siena.edu|Loudonville, NY|d1115e1215m0315|0|aS-0----
Simmons University|simmons.edu|Boston, MA|e1101E1201m0201|0|-Ny1yy-ditp
Simon’s Rock at Bard College|simons-rock.edu|Great Barrington, MA|e1201m0401|0|-N-2----
Simpson College|simpson.edu|Indianola, IA|R|0|-S-0----
Simpson University|simpsonu.edu|Redding, CA|m0726|0|-S-0----
SKEMA Business School, US campus|skema.edu|Raleigh, NC|e1101m0201|35|aS-0y--it
Skidmore College|skidmore.edu|Saratoga Springs, NY|d1101D0108m0108|0|-Ny2yy--
Smith College|smith.edu|Northampton, MA|d1115D0105m0115|0|-Ny2yyy-
Soka University of America|soka.edu|Aliso Viejo, CA|e1101m0115|30|aN-1y---
South Carolina State University|scsu.edu|Orangeburg, SC|R|0|-S-0---dit
Southeast Missouri State University|semo.edu|Cape Girardeau, MO|R|0|-S-0----
Southeastern Illinois College|sic.edu|Harrisburg, IL|R|0|-S-0---t
Southeastern University|seu.edu|Lakeland, FL|R|40|aF-0---dit
Southern California Institute of Architecture|sciarc.edu|Los Angeles, CA|d0115R|85|aNy0y--dit
Southern Connecticut State University|southernct.edu|New Haven, CT|R|50|aFy0----
Southern Illinois University Carbondale|siu.edu|Carbondale, IL|R|40|aN-0---ditp
Southern Illinois University Edwardsville|siue.edu|Edwardsville, IL|R|40/0|aN-0----
Southern Methodist University|smu.edu|Dallas, TX|d1101D0115e1101m0115|0|aNy0y---
Southern Nazarene University|snu.edu|Bethany, OK|m0628|0|-F-0----
Southern New Hampshire University|snhu.edu|Manchester, NH|e1115R|0|aNy0----
Southern Oregon University|sou.edu|Ashland, OR|R|60|aN-0---it
Southern University and A&M College|subr.edu|Baton Rouge, LA|m0728|30|nF-0---it
Southern University at New Orleans (SUNO)|suno.edu|New Orleans, LA|R|45|aA-0-y--
Southern Utah University|suu.edu|Cedar City, UT|R|0|-N-0----
Southwest Baptist University|sbuniv.edu|Bolivar, MO|R|0|-I-0---dit
Southwestern University|southwestern.edu|Georgetown, TX|d1103e1201m0202|0|-Fy0---it
Spalding University|spalding.edu|Louisville, KY|R|0|-S-0----
Spartanburg Methodist College|smcsc.edu|Spartanburg, SC|R|0|-N-0----
Spelman College|spelman.edu|Atlanta, GA|d1101e1101m0201|50|aNy2-y-dit
Spring Arbor University|arbor.edu|Spring Arbor, MI|R|0|-S-0---itp
Spring Hill College|shc.edu|Mobile, AL|R|0|-F-0---dit
Springfield College|springfieldcollege.edu|Springfield, MA|d1201D0115R|0|-Ny1-y--
St. Ambrose University|sau.edu|Davenport, IA|R|0|-N-0---it
St. Bonaventure University|sbu.edu|Saint Bonaventure, NY|R|0|aSy1y---
St. Catherine University|stkate.edu|Saint Paul, MN|R|0|-Sy0----
St. Edward’s University|stedwards.edu|Austin, TX|R|0|-Ny0yy-dit
St. Francis College|sfc.edu|Brooklyn Heights, NY|R|0|-S-0---cdit
St. John Fisher University||Rochester, NY|d1201R|0|aNy0-y--
St. John’s College (MD)|sjc.edu|Annapolis, MD|d1101D0115e1115m0115|0|aNy1y--ditp
St. John’s College (NM)|sjcsf.edu|Santa Fe, NM|d1101D0115e1115m0115|0|aNy1y--ditp
St. John’s University (NY)|stjohns.edu|Queens, NY|e1201m0201|0|-S-0---cditp
St. Joseph’s University, New York - Brooklyn Campus||Brooklyn, NY|R|25|aNy0y---
St. Joseph’s University, New York - Long Island Campus||Patchogue, NY|R|25|aNy0y---
St. Lawrence University|stlawu.edu|Canton, NY|d1102D0201e1201m0301|0|-Ny1yy--
St. Mary’s College of Maryland|smcm.edu|St. Mary's City, MD|d1101D0115e1101m0115|50|aSy1yy--
St. Mary’s University|stmarytx.edu|San Antonio, TX|R|0|-F-0---dit
St. Norbert College|snc.edu|De Pere, WI|R|0|-F-0---dit
St. Olaf College|stolaf.edu|Northfield, MN|d1101D0115e1101m0115|0|-Ny1---dit
St. Thomas Aquinas College|stac.edu|Sparkill, NY|R|25|aNy1y---
St. Thomas University (FL)|stu.edu|Miami Gardens, FL|R|0|-I-0---cditp
Stanford University|stanford.edu|Stanford, CA|r1101m0105|100|aAy2yyy-
Stephen F. Austin State University|sfasu.edu|Nacogdoches, TX|R|50/0|uF-0----
Stephens College|stephens.edu|Columbia, MO|R|0|-S-0----
Stetson University|stetson.edu|DeLand, FL|d1101D0105e1115R|0|-S-0----
Stevens Institute of Technology|stevens.edu|Hoboken, NJ|d1117D0105e1204m0105|75|aSy1yy--
Stevenson University|stevenson.edu|Stevenson, MD|R|0|-Ny0--ycditp
Stockton University|stockton.edu|Galloway, NJ|R|50|aS-0---ditp
Stonehill College|stonehill.edu|Easton, MA|d1101D0201e1101E0115m0215|60|aIy1yy--
Stony Brook University, SUNY|stonybrook.edu|Stony Brook, NY|e1101m0115|50|aSy1----
Suffolk University|suffolk.edu|Boston, MA|e1115m0215|50|aSy1yy--
SUNY Alfred State College of Technology|alfredstate.edu|Alfred, NY|R|50|aN-0---it
SUNY Brockport|brockport.edu|Brockport, NY|R|50|aN-0---it
SUNY Buffalo State|buffalostate.edu|Buffalo, NY|R|50|aNy0---cditp
SUNY Cobleskill|cobleskill.edu|Cobleskill, NY|R|50|aN-0---it
SUNY College at Old Westbury|oldwestbury.edu|Old Westbury, NY|e1115R|50|aSy1yy-it
SUNY College of Environmental Science & Forestry|esf.edu|Syracuse, NY|e1115m0115|50|aN-0----
SUNY College of Technology at Canton|canton.edu|Canton, NY|R|50|aS-0---itp
SUNY Cortland|cortland.edu|Cortland, NY|e1115R|50|uNy0y---
SUNY Delhi|delhi.edu|Delhi, NY|R|50|aS-0----
SUNY Farmingdale State College|farmingdale.edu|Farmingdale, NY|R|50|aS-0---it
SUNY Fredonia|fredonia.edu|Fredonia, NY|R|50|aS-0---cditp
SUNY Geneseo|geneseo.edu|Geneseo, NY|e1115m0301|50|nNy1y---
SUNY Maritime College|sunymaritime.edu|Throggs Neck, NY|e1201m0601|50|aSy1y---
SUNY Morrisville State College|morrisville.edu|Morrisville, NY|R|50|aS-0---it
SUNY New Paltz|newpaltz.edu|New Paltz, NY|e1115R|50|aSy1---it
SUNY Oneonta|oneonta.edu|Oneonta, NY|e1115m0401|50|aNy1yy-it
SUNY Oswego|oswego.edu|Oswego, NY|R|50|aN-0----
SUNY Plattsburgh|plattsburgh.edu|Plattsburgh, NY|R|50|aNy0---itp
SUNY Polytechnic Institute|sunypoly.edu|Utica, NY|e1115R|50|aSy1y--it
SUNY Potsdam|potsdam.edu|Potsdam, NY|R|50|aSy1y---
SUNY Purchase|purchase.edu|Purchase, NY|e1115R|50|aSy1y--dit
Swarthmore College|swarthmore.edu|Swarthmore, PA|d1115D0104m0104|60|aNy2yy--
Sweet Briar College|sbc.edu|Sweet Briar, VA|d1101R|0|-S-0----
Syracuse University|syr.edu|Syracuse, NY|d1101D0105e1101m0105|85|aNy1yy--
Tarleton State University|tarleton.edu|Stephenville, TX|m0726|50|aS-0----
Taylor University|tayloru.edu|Upland, IN|R|0|-F-0----
Temple University|temple.edu|Philadelphia, PA|e1101m0201|55|aN-0----
Tennessee State University|tnstate.edu|Nashville, TN|R|25|nA-0----
Texas A&M University|tamu.edu|College Station, TX|m1201|90/75|uN-0---it
Texas A&M University at Galveston||Galveston, TX|m0501|90/75|uN-0---it
Texas A&M University-Corpus Christi|tamucc.edu|Corpus Christi, TX|m0701|75/40|aN-0----
Texas A&M University-Victoria|uhv.edu|Victoria, TX|R|25|aN-0---dt
Texas Christian University|tcu.edu|Fort Worth, TX|d1101D0201e1101m0201|50|aNy1y--dit
Texas College|texascollege.edu|Tyler, TX|m0725|0|-S-0----
Texas Lutheran University|tlu.edu|Seguin, TX|e1115m0727|100/0|uNy0---it
Texas State University|txstate.edu|San Marcos, TX|R|90/75|uN-0----
Texas Tech University|ttu.edu|Lubbock, TX|R|75|aS-0----
Texas Wesleyan University|txwes.edu|Fort Worth, TX|R|0|-N-0---ditp
Texas Woman’s University|twu.edu|Denton, TX|m0701|75/50|uS-0----
The Catholic University of America|cua.edu|Washington, DC|d1101D0201e1101m0201|0|-Fy1yy-dit
The Citadel, The Military College of South Carolina|citadel.edu|Charleston, SC|m0715|40|uF-0----
The College of Idaho|collegeofidaho.edu|Caldwell, ID|e1115E0115m0215|0|-Fy0---dit
The College of New Jersey|tcnj.edu|Ewing, NJ|d1101e1101m0201|65|aSy0--y-
The College of St. Scholastica|css.edu|Duluth, MN|R|0|-N-0---dit
The Culinary Institute of America|ciachef.edu|Hyde Park, NY|e1115E1231m0215|50|aN-0---ditp
The Evergreen State College|evergreen.edu|Olympia, WA|R|60|aS-0----
The George Washington University|gwu.edu|Washington, DC|d1101D0105m0105|80|aSy1yy-ditp
The Master’s University|masters.edu|Santa Clarita, CA|R|45|aN-0---t
The New School|newschool.edu|New York, NY|d1101e1101m0115|75/50|aN-1-y-cditp
The Ohio State University|osu.edu|Columbus, OH|e1101m0115|70/60|uAy0----
The University of Alabama|ua.edu|Tuscaloosa, AL|R|50|aF-0----
The University of Alabama in Huntsville|uah.edu|Huntsville, AL|R|40|aS-0---ditp
The University of Arizona|arizona.edu|Tucson, AZ|e1108m0415|80|nS-0----
The University of Findlay|findlay.edu|Findlay, OH|R|0|-F-0---dit
The University of Memphis|memphis.edu|Memphis, TN|m0701|50/25|aA-0----
The University of Oklahoma|ou.edu|Norman, OK|R|90/50|aNy0----
The University of Olivet|olivetcollege.edu|Olivet, MI|R|0|-N-0---t
The University of Scranton|scranton.edu|Scranton, PA|d1115e1115m0726|50/0|aSy0y--ditp
The University of South Alabama|southalabama.edu|Mobile, AL|R|35|aF-0----
The University of Tennessee Knoxville|utk.edu|Knoxville, TN|e1101m0105|75|uAy0----
The University of Tennessee-Chattanooga|utc.edu|Chattanooga, TN|R|30|uA-0----
The University of Tennessee-Martin|utm.edu|Martin, TN|R|130/40|aA-0----
The University of Tennessee-Southern|utsouthern.edu|Pulaski, TN|R|30|aA-0---dit
The University of Texas at Arlington|uta.edu|Arlington, TX|m0728|75|aS-0---dit
The University of Texas at Austin|utexas.edu|Austin, TX|e1015m1207|90/75|uAy0---dit
The University of Texas at Dallas|utd.edu|Richardson, TX|R|75|uN-0----
The University of Texas at El Paso|utep.edu|El Paso, TX|R|65/0|aA-0---dt
The University of Texas at San Antonio|utsa.edu|San Antonio, TX|R|75|aS-0----
The University of Tulsa|utulsa.edu|Tulsa, OK|R|0|aS-0----
The University of Utah|utah.edu|Salt Lake City, UT|e1201R|65/55|uS-0----
The University of Virginia’s College at Wise|uvawise.edu|Wise, VA|R|0|-N-0---dit
The University of West Florida|uwf.edu|Pensacola, FL|R|30|aA-0----
Thiel College|thiel.edu|Greenville, PA|R|0|-N-0---it
Thomas College|thomas.edu|Waterville, ME|R|0|-N-0---ditp
Thomas Jefferson University|jefferson.edu|Philadelphia, PA|e1101m0301|50|aSy1----
Thomas More University|thomasmore.edu|Crestview Hills, KY|R|0|-N-0----
Tiffin University|tiffin.edu|Tiffin, OH|R|0|-S-0----
Towson University|towson.edu|Towson, MD|e1101m0201|50|uNy0----
Transylvania University|transy.edu|Lexington, KY|d1031e1031E1201m0728|0|-S-0---cditp
Trevecca Nazarene University|trevecca.edu|Nashville, TN|R|0|-S-0---dit
Trine University|trine.edu|Angola, IN|R|0|-N-0-y-ditp
Trinity College|trincoll.edu|Hartford, CT|d1115D0115m0115|0|aSy1-y--
Trinity College of Jacksonville||Jacksonville, FL|R|35|aFy1---dt
Trinity University|trinity.edu|San Antonio, TX|d1101D0201e1101m0201|0|-Ny1y--dit
Trinity Washington University|trinitydc.edu|Washington, DC|R|0|-N-0---it
Triton College|triton.edu|River Grove, IL|m0724|0|-S-0----
Truman State University|truman.edu|Kirksville, MO|R|0|-F-0----
Tufts University|tufts.edu|Medford, MA|d1102D0104m0104|75|aNy1yy--
Tulane University|tulane.edu|New Orleans, LA|d1101D0115e1110m0115|0|-Ny0y--dit
Tusculum University|tusculum.edu|Greeneville, TN|R|0|-S-0---cditp
Tuskegee University|tuskegee.edu|Tuskegee, AL|R|35/25|aSy0y--cdit
Union College|union.edu|Schenectady, NY|d1115D0115m0115|0|-Ny1y-ydit
United States Air Force Academy|usafa.edu|Colorado Springs, CO|m0316|0|-A-2y---
Universidad del Sagrado Corazon|sagrado.edu|Santurce, PR|R|0|-A-0yy--
University at Albany, SUNY|albany.edu|Albany, NY|e1115m0301|50|aNy0---ditp
University at Buffalo, SUNY|buffalo.edu|Buffalo, NY|e1101m0201|50|aFy0----
University of Akron|uakron.edu|Akron, OH|e1101R|0|-F-0---cditp
University of Alabama at Birmingham (UAB)|uab.edu|Birmingham, AL|R|40|aS-0---dit
University of Alaska Fairbanks|uaf.edu|Fairbanks, AK|R|0|-N-0----
University of Arkansas|uark.edu|Fayetteville, AR|R|65/60|uS-0----
University of Bridgeport|bridgeport.edu|Bridgeport, CT|e1201E0201R|0|-Ny0----
University of Central Arkansas|uca.edu|Conway, AR|R|50/25|aS-0----
University of Central Florida|ucf.edu|Orlando, FL|e1015R|30|uA-0----
University of Central Missouri|ucmo.edu|Warrensburg, MO|R|75/30|aS-0----
University of Charleston|uchaswv.edu|Charleston, WV|R|0|-N-0---cditp
University of Chicago|uchicago.edu|Chicago, IL|d1102D0104e1102m0104|90|aNy2----
University of Cincinnati|uc.edu|Cincinnati, OH|e1101R|100/50|aN-0----
University of Colorado Boulder|colorado.edu|Boulder, CO|e1115m0115|70/65|aNy1----
University of Colorado Colorado Springs|uccs.edu|Colorado Springs, CO|R|60/50|aN-0---ditp
University of Colorado Denver|ucdenver.edu|Denver, CO|R|75/50|aF-0----
University of Connecticut|uconn.edu|Storrs, CT|d1101m0115|80|aNy0--y-
University of Dallas|udallas.edu|Irving, TX|e1101E1201m0301|50|aAy0----
University of Dayton|udayton.edu|Dayton, OH|e1101m0201|50/0|nNy0----
University of Delaware|udel.edu|Newark, DE|e1101m0115|75|aFy0----
University of Denver|du.edu|Denver, CO|d1101D0115e1101m0115|65|aSy0---it
University of Detroit Mercy|udmercy.edu|Detroit, MI|e1101R|0|-S-0----
University of Dubuque|dbq.edu|Dubuque, IA|R|0|-N-0---cditp
University of Evansville|evansville.edu|Evansville, IN|e1101R|0|-S-0---dit
University of Florida|ufl.edu|Gainesville, FL|d1015e1101m0115|30|aAy0----
University of Georgia|uga.edu|Athens, GA|e1015m0101|85/70|uAy0---it
University of Hartford|hartford.edu|West Hartford, CT|e1115E1215R|0|-F-0y-yditp
University of Holy Cross|uhcno.edu|New Orleans, LA|m0724|0|-S-0---it
University of Houston|uh.edu|Houston, TX|m0531|90/75|uSy0----
University of Idaho|uidaho.edu|Moscow, ID|R|50|uS-0----
University of Illinois Chicago|uic.edu|Chicago, IL|e1102m0201|170/70|aNy0-y-ditp
University of Illinois Springfield|uis.edu|Springfield, IL|e1201R|60/0|uIy0----
University of Illinois Urbana-Champaign|uiuc.edu|Champaign, IL|e1101m0105|75|uNy0---dit
University of Indianapolis|uindy.edu|Indianapolis, IN|R|0|-I-0---it
University of Iowa|uiowa.edu|Iowa City, IA|e1103m0201|80/55|uS-0----
University of Kansas|ku.edu|Lawrence, KS|R|90/40|aS-0----
University of Kentucky|uky.edu|Lexington, KY|e1201R|60/50|aSy0---dit
University of La Verne|laverne.edu|La Verne, CA|R|50|aNy0---ditp
University of Louisville|louisville.edu|Louisville, KY|R|30|aN-0---dit
University of Lynchburg|lynchburg.edu|Lynchburg, VA|d1115R|0|-N-0----
University of Maine|umaine.edu|Orono, ME|e1201R|0|-N-0---ditp
University of Maine at Augusta|uma.edu|Augusta, ME|R|0|-N-0---it
University of Maine at Farmington|umf.maine.edu|Farmington, ME|e1201R|0|-Ny0y--cditp
University of Maine at Fort Kent|umfk.maine.edu|Fort Kent, ME|R|0|-N-0---dit
University of Maine at Presque Isle|umpi.edu|Presque Isle, ME|R|0|-N-0---ditp
University of Mary|umary.edu|Bismarck, ND|R|0|aF-0---dit
University of Mary Hardin-Baylor|umhb.edu|Belton, TX|R|0|-S-0----
University of Mary Washington|umw.edu|Fredericksburg, VA|d1101e1115m0201|50|aS-0----
University of Maryland|umd.edu|College Park, MD|e1101m0120|80|uFy1y---
University of Maryland Eastern Shore|umes.edu|Princess Anne, MD|R|35|aS-0----
University of Maryland, Baltimore County (UMBC)|umbc.edu|Baltimore, MD|e1101m0201|75|aNy0--y-
University of Massachusetts Amherst|umass.edu|Amherst, MA|e1105m0115|90|aNy0yyyit
University of Massachusetts Boston|umb.edu|Boston, MA|e1101E0101m0215|60|uSy0y--dit
University of Massachusetts Dartmouth|umassd.edu|North Dartmouth, MA|e1115R|60|aN-0----
University of Massachusetts Lowell|uml.edu|Lowell, MA|e1105E0115m0215|70|uSy1-yy-
University of Miami|miami.edu|Coral Gables, FL|d1101D0105e1101m0105|75|aSy0y--dit
University of Michigan|umich.edu|Ann Arbor, MI|d1101e1101m0201|75|aFy1--y-
University of Michigan-Dearborn|umdearborn.edu|Dearborn, MI|R|0|-N-0----
University of Michigan-Flint|umflint.edu|Flint, MI|R|0|-N-0----
University of Minnesota Crookston|crk.umn.edu|Minneapolis, MN|R|30|aN-0---cditp
University of Minnesota Duluth|d.umn.edu|Duluth, MN|R|50/40|uF-0---cditp
University of Minnesota Morris|mrs.umn.edu|Minneapolis, MN|e1101E1215R|30|aS-0---ditp
University of Minnesota Rochester|r.umn.edu|Rochester, MN|R|0/30|aN-0----
University of Mississippi (Ole Miss)|olemiss.edu|University, MS|R|75|aS-0---cditp
University of Missouri|missouri.edu|Columbia, MO|R|65/55|aSy0----
University of Missouri-Kansas City|umkc.edu|Kansas City, MO|R|75/0|aS-0----
University of Missouri-St Louis|umsl.edu|Saint Louis, MO|R|40/0|aF-0----
University of Montana|umt.edu|Missoula, MT|R|30|aF-0---ditp
University of Mount Saint Vincent|mountsaintvincent.edu|Bronx, NY|R|0|-N-0----
University of Mount Union|mountunion.edu|Alliance, OH|R|0|-Sy0----
University of Nebraska-Lincoln|unl.edu|Lincoln, NE|R|45|aS-0----
University of Nevada, Las Vegas (UNLV)|unlv.edu|Las Vegas, NV|R|95/60|aF-0----
University of Nevada-Reno|unr.edu|Reno, NV|m0407|95/0|aN-0----
University of New England|une.edu|Biddeford, ME|e1115m0215|0|-Ny0yy--
University of New Hampshire|unh.edu|Durham, NH|e1115m0201|65/50|aNy0yy-ditp
University of New Haven|newhaven.edu|West Haven, CT|d1201e1215E0215m0726|50|aSy0----
University of New Mexico|unm.edu|Albuquerque, NM|m0601|50/25|uF-0----
University of North Carolina Asheville|unca.edu|Asheville, NC|e1101m0201|75|aS-0---ditp
University of North Carolina at Chapel Hill|unc.edu|Chapel Hill, NC|e1015m0115|85|aSy1-y--
University of North Carolina at Charlotte|uncc.edu|Charlotte, NC|e1101m0201|80/75|aSy0----
University of North Carolina at Pembroke|uncp.edu|Pembroke, NC|m0301|45/55|uS-0---dit
University of North Carolina Greensboro|uncg.edu|Greensboro, NC|e1101m0301|65|aS-0----
University of North Carolina Wilmington|uncw.edu|Wilmington, NC|e1101m0115|80|aSy0---cditp
University of North Dakota|und.edu|Grand Forks, ND|R|35|aN-0---ditp
University of North Florida|unf.edu|Jacksonville, FL|R|30|aA-0----
University of North Georgia|ung.edu|Dahlonega, GA|m0301|40|aA-0----
University of North Texas|unt.edu|Denton, TX|R|85/75|aN-0----
University of Northern Colorado|unco.edu|Greeley, CO|e1201m0301|50|uF-0----
University of Northern Iowa|uni.edu|Cedar Falls, IA|R|50/40|aN-0---dit
University of Northwestern-St. Paul|unwsp.edu|Saint Paul, MN|m0728|0|-S-0---itp
University of Notre Dame|nd.edu|Notre Dame, IN|r1101m0104|85|aNy1yyy-
University of Oregon|uoregon.edu|Eugene, OR|e1101m0115|75/65|aNy0--y-
University of Pennsylvania|upenn.edu|Philadelphia, PA|d1101m0105|75|aAy1yy-dit
University of Portland|up.edu|Portland, OR|e1201m0215|0|-N-0----
University of Puget Sound|ups.edu|Tacoma, WA|d1101e1101m0115|65|aSy1yy--
University of Redlands|redlands.edu|Redlands, CA|e1101E1201m0115|0|-Sy1-y-dit
University of Rhode Island|uri.edu|Kingston, RI|d1101e1201m0201|65|aNy0y--dit
University of Richmond|richmond.edu|University of Richmond, VA|d1101D0101e1101m0101|50|aSy0yy--
University of Saint Francis-Fort Wayne Indiana|sf.edu|Fort Wayne, IN|R|0|-S-0----
University of Saint Joseph|usj.edu|West Hartford, CT|d1015e1215m0726|0|-Ny0y---
University of San Diego|sandiego.edu|San Diego, CA|d1101D0105e1101m0115|75|aIy0yy--
University of San Francisco|usfca.edu|San Francisco, CA|d1101D0115e1101m0115|70|aNy0-y--
University of Science and Arts of Oklahoma|usao.edu|Chickasha, OK|m0701|0|-Sy0---it
University of Sioux Falls|usiouxfalls.edu|Sioux Falls, SD|R|0|aN-0----
University of South Carolina Aiken|usca.edu|Aiken, SC|m0715|100/45|aN-0----
University of South Carolina Columbia|sc.edu|Columbia, SC|e1015m1201|100/70|uSy0----
University of South Carolina Upstate|uscupstate.edu|Spartanburg, SC|R|100/45|uF-0---cditp
University of South Dakota|usd.edu|Vermillion, SD|R|25|aS-0----
University of South Florida|usf.edu|Tampa, FL|e1102m1216|30|uA-0----
University of Southern California|usc.edu|Los Angeles, CA|d1101e1101m0110|85|aNy0yyy-
University of Southern Indiana|usi.edu|Evansville, IN|R|40|uF-0----
University of Southern Maine|usm.maine.edu|Portland, ME|e1201R|0|-N-0---ditp
University of Southern Mississippi|usm.edu|Hattiesburg, MS|R|45|aS-0-y-citp
University of St. Francis (IL)|stfrancis.edu|Joliet, IL|R|50/0|aS-0----
University of St. Thomas (MN)|stthomas.edu|Saint Paul, MN|e1101m0115|0|-N-0----
University of St. Thomas - Houston|stthom.edu|Houston, TX|m0629|0|-Fy0----
University of Tampa|ut.edu|Tampa, FL|d1101e1115m0115|40|aNy0----
University of Texas Permian Basin|utpb.edu|Odessa, TX|R|40|aF-0---dit
University of the District of Columbia|udc.edu|Washington, DC|m0726|0|-N-0---dit
University of the Incarnate Word|uiw.edu|San Antonio, TX|R|0|-N-0----
University of the Ozarks|ozarks.edu|Clarksville, AR|R|0|aF-0----
University of the Pacific|pacific.edu|Stockton, CA|e1120m0115|55|aNy0----
University of Vermont|uvm.edu|Burlington, VT|d1101D0115e1101m0115|0|aNy0yy--
University of Virginia|virginia.edu|Charlottesville, VA|d1101e1101m0105|75|aNy1-yy-
University of Washington|uw.edu|Seattle, WA|m1201|95/85|aSy0----
University of Washington Bothell|uwb.edu|Bothell, WA|e1115m0115|85/70|aNy0----
University of Washington Tacoma|tacoma.uw.edu|Tacoma, WA|e1115m0531|75/60|aSy0----
University of West Georgia|westga.edu|Carrollton, GA|R|40|nS-0----
University of Wisconsin - Parkside|uwp.edu|Kenosha, WI|R|0|aN-0----
University of Wisconsin - River Falls|uwrf.edu|River Falls, WI|R|0|-N-0----
University of Wisconsin-Eau Claire|uwec.edu|Eau Claire, WI|R|25|uN-0----
University of Wisconsin-Madison|wisc.edu|Madison, WI|e1101m0115|80|aNy1---dit
University of Wisconsin-Milwaukee|uwm.edu|Milwaukee, WI|R|0|-N-0----
University of Wisconsin-Stevens Point|uwsp.edu|Stevens Point, WI|R|0|aN-0----
University of Wisconsin-Stout Polytechnic|uwstout.edu|Menomonie, WI|R|0|-N-0----
University of Wisconsin-Whitewater|uww.edu|Whitewater, WI|R|0|-N-0----
University of Wyoming|uwyo.edu|Laramie, WY|R|40|uS-0----
Upper Iowa University|uiu.edu|Fayette, IA|R|0|-S-0----
Ursinus College|ursinus.edu|Collegeville, PA|d1201D0201e1108m0401|0|-Sy0yy--
Ursuline College|ursuline.edu|Pepper Pike, OH|R|0|aS-0----
Utah State University|usu.edu|Logan, UT|e1201m0729|50|aF-0----
Utah Tech University|utahtech.edu|St. George, UT|R|75/35|aF-0-y-dit
Utica University|utica.edu|Utica, NY|d1101e1115E1215R|0|aNy0yy-ditp
Valdosta State University|valdosta.edu|Valdosta, GA|R|40|aS-0----
Valparaiso University|valpo.edu|Valparaiso, IN|R|0|-N-0---ditp
Vanderbilt University|vanderbilt.edu|Nashville, TN|d1101D0101m0101|50|aNy2yy--
Vanguard University of Southern California|vanguard.edu|Costa Mesa, CA|e1201E0115m0302|90/45|uNy0---dt
Vassar College|vassar.edu|Poughkeepsie, NY|d1115D0101m0101|65|aNy1yyydit
Vaughn College of Aeronautics and Technology|vaughn.edu|Flushing, NY|R|40|aF-0---it
Vermont State University|vermontstate.edu|VT|R|45|uN-0----
Villa Maria College|villa.edu|Buffalo, NY|R|0|-N-0----
Villanova University|villanova.edu|Villanova, PA|d1101D0115e1101m0115|80|aNy1-y-cditp
Vincennes University|vinu.edu|Vincennes, IN|R|0|-N-0----
Virginia Commonwealth University|vcu.edu|Richmond, VA|R|75|aSy0---ditp
Virginia Military Institute|vmi.edu|Lexington, VA|d1115m0201|0|-N-0y--it
Virginia State University|vsu.edu|Petersburg, VA|R|0|-N-0-y--
Virginia Tech|vt.edu|Blacksburg, VA|e1115m0115|70/60|aN-0---dit
Viterbo University|viterbo.edu|La Crosse, WI|R|0|-N-0----
Wabash College|wabash.edu|Crawfordsville, IN|d1115e1201m0115|0|-N-0y---
Wagner College|wagner.edu|Staten Island, NY|e1115m0215|60|aSy1y--it
Wake Forest University|wfu.edu|Winston Salem, NC|d1115D0101e1115m0101|85|aNy0---dit
Wake Technical Community College|waketech.edu|Raleigh, NC|m0305|0|-N-0---t
Walsh University|walsh.edu|North Canton, OH|R|0|-S-0----
Warner Pacific University|warnerpacific.edu|Portland, OR|R|0|-N-0---dit
Warren Wilson College|warren-wilson.edu|Swannanoa, NC|d1101e1115m0215|0|-Ny0y---
Wartburg College|wartburg.edu|Waverly, IA|R|0|-N-0---ditp
Washington & Jefferson College|washjeff.edu|Washington, PA|d1215m0401|0|-N-0---cditp
Washington Adventist University|wau.edu|Takoma Park, MD|R|0|aN-0---dit
Washington and Lee University|wlu.edu|Lexington, VA|d1101D0105m0105|60|aNy2yyy-
Washington College|washcoll.edu|Chestertown, MD|d1115e1201m0215|0|-Sy1yy-cditp
Washington State University|wsu.edu|Pullman, WA|R|70|uI-0----
Washington University in St. Louis|wustl.edu|Saint Louis, MO|d1102D0104e1102m0104|75|aNy1yyy-
Waubonsee Community College|waubonsee.edu|Sugar Grove, IL|R|0|-N-0----
Wayne State University|wayne.edu|Detroit, MI|R|25|aF-0----
Waynesburg University|waynesburg.edu|Waynesburg, PA|R|0|aN-0----
Webb Institute|webb.edu|Glen Cove, NY|d1016m0115|70|aAy2yy-t
Webber International University|webber.edu|Babson Park, FL|R|0|aN-0---it
Webster University|webster.edu|Saint Louis, MO|R|0|-N-0---cditp
Wellesley College|wellesley.edu|Wellesley, MA|d1101D0105m0108|0|-Ny2-y--
Wentworth Institute of Technology|wit.edu|Boston, MA|d1101e1115E0101m0215|50|aNy0----
Wesleyan College|wesleyan-college.edu|Macon, GA|R|30/0|nN-0---cdit
Wesleyan University|wesleyan.edu|Middletown, CT|d1115D0101m0101|65|aSy2yyycdit
West Chester University of Pennsylvania|wcupa.edu|West Chester, PA|R|45|aN-0----
West Texas A&M University|wtamu.edu|Canyon, TX|R|100/10|aS-0---cditp
West Virginia State University|wvstate.edu|Institute, WV|R|0|-F-0---t
West Virginia University|wvu.edu|Morgantown, WV|R|75/65|aS-0----
West Virginia Wesleyan College|wvwc.edu|Buckhannon, WV|R|0|-N-0----
Western Carolina University|wcu.edu|Cullowhee, NC|e1101m0201|65|uS-0----
Western Colorado University|western.edu|Gunnison, CO|R|0|aN-0---dit
Western Connecticut State University|wcsu.edu|Danbury, CT|R|50|aNy0----
Western Illinois University|wiu.edu|Macomb, IL|R|50/30|uN-0---it
Western Kentucky University|wku.edu|Bowling Green, KY|R|75/50|aS-0----
Western Michigan University|wmich.edu|Kalamazoo, MI|e1201R|100/0|uN-0----
Western New England University|wne.edu|Springfield, MA|e1115E0215R|0|-N-0----
Western Oregon University|wou.edu|Monmouth, OR|R|0|-I-0----
Western Washington University|wwu.edu|Bellingham, WA|e1101m0131|70|aN-0----
Westfield State University|westfield.ma.edu|Westfield, MA|e1115m0301|50/0|aN-0----
Westminster College (Missouri)|wcmo.edu|Fulton, MO|R|0|-N-0---ditp
Westminster College (Pennsylvania)|westminster.edu|New Wilmington, PA|d1101e1215R|0|-S-0----
Westminster University (Utah)|westminsteru.edu|Salt Lake City, UT|e1201m0201|0|-N-0----
Westmont College|westmont.edu|Santa Barbara, CA|e1015E1101m0115|0|-N-1-y-it
Wheaton College (IL)|wheaton.edu|Wheaton, IL|e1015E1115m0215|0|-S-1---dit
Wheaton College, Massachusetts|wheatoncollege.edu|Norton, MA|d1115D0115e1115E0115m0215|0|-Ny1-yycditp
Wheeling University||Wheeling, WV|R|0|-N-0---dit
Whitman College|whitman.edu|Walla Walla, WA|d1115D0105e1201m0115|60|aNy0-y-dit
Whittier College|whittier.edu|Whittier, CA|e1115R|0|-Ny1y--cditp
Whitworth University|whitworth.edu|Spokane, WA|e1115E0115m0301|0|-S-0----
Wichita State University|wichita.edu|Wichita, KS|R|75/40|aS-0----
Widener University|widener.edu|Chester, PA|e1102m0728|0|-Ny0----
Wilberforce University|wilberforce.edu|Wilberforce, OH|R|50/25|aF-0---it
Wiley University|wileyc.edu|Marshall, TX|R|0|aI-0y---
Wilkes University|wilkes.edu|Wilkes-Barre, PA|e1129R|0|-N-0----
Willamette University|willamette.edu|Salem, OR|d1101e1101m0115|0|-Ny0y---
William & Mary|wm.edu|Williamsburg, VA|d1101D0105m0105|75|aNy0yyydit
William Jewell College|jewell.edu|Liberty, MO|R|0|-S-0---it
William Paterson University of NJ|wpunj.edu|Wayne, NJ|e1201R|50|aN-0----
William Peace University|peace.edu|Raleigh, NC|R|50|aN-0----
William Rainey Harper College|harpercollege.edu|Palatine, IL|R|25|aS-0----
William Woods University|wmwoods.edu|Fulton, MO|R|0|aN-0-y--
Williams College|williams.edu|Williamstown, MA|d1115m0104|65|aNy2yyy-
Wilmington College|wilmington.edu|Wilmington, OH|R|0|-S-0----
Wilson College|wilson.edu|Chambersburg, PA|R|0|-S-0---dit
Wingate University|wingate.edu|Wingate, NC|R|0|-N-0----
Winston-Salem State University|wssu.edu|Winston-Salem, NC|m0628|50|aS-0---it
Winthrop University|winthrop.edu|Rock Hill, SC|R|0|-S-0----
Wisconsin Lutheran College|wlc.edu|Milwaukee, WI|R|0|-F-0---it
Wittenberg University|wittenberg.edu|Springfield, OH|d1101e1201R|0|-F-0---ditp
Wofford College|wofford.edu|Spartanburg, SC|d1101D0115e1115m0115|0|-Ny0----
Woodbury University (now University of Redlands, Los Angeles)|woodbury.edu|Burbank, CA|e1101E1201m0115|0|-N-0----
Worcester Polytechnic Institute|wpi.edu|Worcester, MA|d1101D0105e1101E0105m0201|70|aNy1yy--
Worcester State University|worcester.edu|Worcester, MA|e1115m0301|50|aN-0-y-itp
Wright State University|wright.edu|Dayton, OH|R|0|-N-0----
Xavier University|xavier.edu|Cincinnati, OH|e1101m0201|0|-Ny0y--ditp
Xavier University of Louisiana|xula.edu|New Orleans, LA|R|0|-S-0y--it
Yale University|yale.edu|New Haven, CT|r1101m0102|85|aAy2yy--
Yeshiva University|yu.edu|New York, NY|d1102m0201|65|nSy0y---
York College of Pennsylvania|ycp.edu|York, PA|d1101R|0|-N-0---ditp
York County Community College|yccc.edu|Wells, ME|e0101R|0|aS-0---dt
Youngstown State University|ysu.edu|Youngstown, OH|R|75/45|aF-0----
Zane State College|zanestate.edu|Zanesville, OH|R|0|-S-0----
Zaytuna College||Berkeley, CA|e1031m0131|50|aN-3-y--
`))put('US',n,w,city&&(/^[A-Z]{2}$/.test(city)?STATE[city]:city)+', USA',r,fee,fl);
 // Members of the Common App outside the US that we don't cover through their own country's system.
 for(const[cc,n,w,r,fee,fl]of rows(`
FR|American College of the Mediterranean||e0106m0505|50|nNy1y---
BG|American University in Bulgaria|aubg.edu|e0115E0315m0515|0|aSy1---cditp
LB|American University of Beirut (AUB)|aub.edu.lb|e1031m1220|50|aA-0----
GR|Anatolia American University||m0515|50|aFy1----
DE|Bard College Berlin||e1101|0|-Ny2-y-cdit
CA|Bishop’s University|ubishops.ca|R|75|uN-0----
QA|Carnegie Mellon University in Qatar|qatar.cmu.edu|d1101m0115|70|aS-1yy-dit
ES|CUNEF Universidad|cunef.edu|m0726|75|aN-0y---
CN|Duke Kunshan University||d1102m0104|0|-Ny2yy--
CH|EHL Hospitality Business School||R|220|aSy0-y-cdit
CH|Franklin University Switzerland||e1201R|50/65|aFy1yy-cditp
QA|Georgetown University in Qatar||e1101m0115|0|-F-1yy-dit
FR|ICN Business School||R|50|nF-0-y-cditp
IT|John Cabot University, Rome|johncabot.edu|e1115m0301|50|aFy2----
LB|Lebanese American University (LAU)|lau.edu.lb|m0115|60|nA-0---dit
QA|Northwestern University in Qatar|qatar.northwestern.edu|e1101m0115|75|aF-1yy-dit
ES|Saint Louis University, Madrid||R|0|-Fy0----
AT|Salzburg College||R|0|-N-0----
CN|Shanghai Jiao Tong University|en.sjtu.edu.cn|e1101R|75|nAy1yy-dit
CA|St. Thomas University (New Brunswick)||R|55|aN-0-y-cditp
KR|Taejae University|taejae.ac.kr|e1221m1107|0|aN-1----
JP|Temple University, Japan|tuj.ac.jp|R|75|nN-0----
GR|The American College of Greece|acg.edu|R|0|-Ny1yy--
EG|The American University in Cairo|aucegypt.edu|e0201m0601|50|nSy2yy-dit
IT|The American University of Florence||m0615|120|aFy0---cditp
FR|The American University of Paris|aup.edu|e1115E0201m0315|50|aFy1y---
IT|The American University of Rome|aur.edu|R|50|aN-1---cdit
BO|Universidad Privada Boliviana|upb.edu|m1101|0|-Ay1----
CN|Westlake University||e1101E0101m0401|75|aFy1yy--
`))put(cc,n,w,'',r,fee,fl,/CUNEF|Boliviana|ICN/.test(n)?{en:0}:{});

 // MIT, which has its own form
 put('US','Massachusetts Institute of Technology (MIT)','mit.edu','Cambridge, MA, USA','e1101m0104','75','-A-2---',{w:'hard',t:'It has its own fee waiver. The rules are on its site.',ck:'26 Dec 2026',d:[['2026-11-01','Early Action','ea'],['2027-01-04','Regular Action','main']],
  k:['Its own form, not the Common App','Two teacher recommendations','SAT or ACT, taken by 30 November for Early Action or 31 December for Regular Action'],e:{unk:'It strongly recommends an English test for some students. We have not checked the scores.'},s:[site('mit.edu'),['Dates and requirements','https://mitadmissions.org/apply/firstyear/deadlines-requirements/']]});

 // University of California: one form, one fee for each campus
 const UC=[['Fee','https://admission.universityofcalifornia.edu/apply-now.html'],['Dates','https://admission.universityofcalifornia.edu/how-to-apply/applying-as-a-first-year/dates-and-deadlines.html'],['English','https://admission.universityofcalifornia.edu/admission-requirements/international-applicants/english-language-proficiency-toefl-ielts.html']];
 for(const[n,w,city]of rows(`
UC Berkeley|berkeley.edu|Berkeley, CA
UC Davis|ucdavis.edu|Davis, CA
UC Irvine|uci.edu|Irvine, CA
UCLA (University of California, Los Angeles)|ucla.edu|Los Angeles, CA
UC Merced|ucmerced.edu|Merced, CA
UC Riverside|ucr.edu|Riverside, CA
UC San Diego|ucsd.edu|La Jolla, CA
UC Santa Barbara|ucsb.edu|Santa Barbara, CA
UC Santa Cruz|ucsc.edu|Santa Cruz, CA`))put('US',n,w,city+', USA','','95/80','u',{tp:'',st:'University of California',d:[['2026-11-30','University of California deadline','main']],w:'us',t:'The fee waiver is for US citizens, permanent residents and some California students.',cov:'One form covers all nine campuses, and each campus you pick charges its own fee.',k:[],
  e:{ielts:6.5,toefl:4.5,told:80,det:115,med:3,auto:1,x:'Take it by December of your final school year.'},s:[site(w),...UC]});

 // California State University: one form, one fee for each campus
 const CSU=[['Fee, dates and tests','https://www.calstate.edu/apply/international/Documents/cal-state-apply-international-application-guide.pdf'],['Dates','https://www.calstate.edu/apply/pages/application-dates-deadlines.aspx?os=app']];
 for(const[n,w,city]of rows(`
Cal Poly Humboldt|humboldt.edu|Arcata, CA
Cal Poly Pomona|cpp.edu|Pomona, CA
Cal Poly San Luis Obispo|calpoly.edu|San Luis Obispo, CA
Cal State Bakersfield|csub.edu|Bakersfield, CA
Cal State Channel Islands|csuci.edu|Camarillo, CA
Cal State Dominguez Hills|csudh.edu|Carson, CA
Cal State East Bay|csueastbay.edu|Hayward, CA
Cal State Fullerton|fullerton.edu|Fullerton, CA
Cal State Long Beach|csulb.edu|Long Beach, CA
Cal State LA|calstatela.edu|Los Angeles, CA
Cal State Monterey Bay|csumb.edu|Seaside, CA
Cal State Northridge|csun.edu|Northridge, CA
Cal State San Bernardino|csusb.edu|San Bernardino, CA
Cal State San Marcos|csusm.edu|San Marcos, CA
Chico State|csuchico.edu|Chico, CA
Fresno State|csufresno.edu|Fresno, CA
Sacramento State|csus.edu|Sacramento, CA
San Diego State University|sdsu.edu|San Diego, CA
San Francisco State University|sfsu.edu|San Francisco, CA
San José State University|sjsu.edu|San Jose, CA
Sonoma State University|sonoma.edu|Rohnert Park, CA
Stanislaus State|csustan.edu|Turlock, CA`))put('US',n,w,city+', USA','','70','uI',{st:'California State University CSU',d:[['2026-11-30','Main deadline','main']],roll:'The main period ended on 30 November. Many campuses still take applications, so check this one',w:'us',t:'It gives no fee waivers to international applicants.',cov:'One form covers every California State campus, and each campus you pick charges its own US$70.',k:[],s:[site(w),...CSU]});

 // The seven US universities we had already checked one by one: add their rounds and the fee US students pay.
 const more={neu:'d1101D0101e1101m0101',umn:'e1101E1201m0101',roc:'d1101D0105m0105',iu:'e1101m0201'};
 for(const i in more){const d=roundsOf(more[i]);d.at(-1)[1]=BY[i].d[0][1];BY[i].d=d;if(!BY[i].s.includes(GRID))BY[i].s.push(GRID)}
 BY.msu.d=[['2026-11-01','Early Action','ea'],...BY.msu.d.map((x,i)=>[x[0],x[1],i?'late':'main'])];
 BY.asu.fh=75;
 for(const[i,city]of Object.entries({neu:'Boston, MA',umn:'Minneapolis, MN',roc:'Rochester, NY',iu:'Bloomington, IN',msu:'East Lansing, MI',pit:'Pittsburgh, PA',asu:'Tempe, AZ'}))Object.assign(BY[i],{p:city+', USA',st:STATE[city.slice(-2)]});
}
