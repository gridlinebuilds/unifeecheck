// Where each fee and deadline was confirmed. Made by tools/checks.py from the log of checks, do not edit by hand.
// Official services that set or publish the same fee or dates for many universities: [name, fee page, date page, day read]
const SERVICE={"ucas":{"name":"UCAS","fee":"https://www.ucas.com/applying/applying-to-university/filling-in-your-ucas-application","date":"https://www.ucas.com/applying/applying-to-university/dates-and-deadlines-for-uni-applications","on":"30 Dec 2026"},"ouac":{"name":"OUAC, Ontario’s application centre","fee":"https://www.ouac.on.ca/guide/undergrad-fees/","date":"","on":"30 Dec 2026"},"swe":{"name":"Sweden’s national application site","fee":"https://www.universityadmissions.se/en/fees-scholarships-residence-permit/who-is-required-to-pay-fees/","date":"https://www.universityadmissions.se/en/key-dates-and-deadlines/autumn-semester-dates/","on":"30 Dec 2026"},"fin":{"name":"Finland’s joint application pages","fee":"https://www.helsinki.fi/en/admissions-and-education/apply-bachelors-and-masters-programmes/apply-bachelors-programmes","date":"https://www.oulu.fi/en/bachelors-admissions-deadlines","on":"30 Dec 2026"},"uni":{"name":"uni-assist","fee":"https://www.uni-assist.de/en/how-to-apply/pay-all-fees/handling-fees/","date":"","on":"30 Dec 2026"},"grid":{"name":"the Common App’s official table","fee":"https://content.commonapp.org/Files/ReqGrid.pdf","date":"https://content.commonapp.org/Files/ReqGrid.pdf","on":"30 Dec 2026"},"uc":{"name":"the University of California’s site","fee":"https://admission.universityofcalifornia.edu/apply-now.html","date":"https://admission.universityofcalifornia.edu/how-to-apply/applying-as-a-first-year/dates-and-deadlines.html","on":"30 Dec 2026"},"csu":{"name":"the California State University guide","fee":"https://www.calstate.edu/apply/international/Documents/cal-state-apply-international-application-guide.pdf","date":"https://www.calstate.edu/apply/pages/application-dates-deadlines.aspx?os=app","on":"26 Dec 2026"}};
// Test prices read on the official test sites: test.country or test: [site, page, day]
const PRICED={"ielts.IN":["IDP","https://www.idp.com/india/ielts/book-a-test/","31 Dec 2026"],"ielts.PK":["the British Council","https://www.britishcouncil.pk/exam/ielts/book-test","31 Dec 2026"],"ielts.BD":["the British Council","https://www.britishcouncil.org.bd/en/exam/ielts/book-test","31 Dec 2026"],"ielts.LK":["the British Council","https://www.britishcouncil.lk/exam/ielts/dates-fees-locations","31 Dec 2026"],"ielts.VN":["the British Council","https://www.britishcouncil.vn/en/exam/ielts-and-other-services-fees","31 Dec 2026"],"ielts.AE":["the British Council","https://www.britishcouncil.ae/en/exam/ielts/dates-locations","31 Dec 2026"],"ielts.EG":["the British Council","https://www.britishcouncil.org.eg/en/exam/ielts/book-test","31 Dec 2026"],"ielts.AU":["IDP","https://ielts.com.au/australia/prepare/article-how-much-does-ielts-cost","31 Dec 2026"],"ielts.NZ":["IDP","https://ielts.co.nz/newzealand/prepare/article-how-much-does-ielts-cost","31 Dec 2026"],"ielts.CA":["IDP","https://ielts.idp.com/canada/about/cost-of-ielts-in-canada","31 Dec 2026"],"toefl.IN":["ETS","https://www.in.ets.org/toefl/test-takers/ibt/register/fees.html","30 Dec 2026"],"sat":["the College Board","https://satsuite.collegeboard.org/sat/registration/fees-refunds/test-fees","30 Dec 2026"],"lnat":["the LNAT site","https://lnat.ac.uk/registration/paying-for-your-test/","30 Dec 2026"],"ielts.PH":["the British Council","https://www.britishcouncil.ph/exam/ielts/book-test","31 Dec 2026"],"ielts.NP":["the British Council","https://www.britishcouncil.org.np/exam/ielts/book-test","31 Dec 2026"],"ielts.KE":["the British Council","https://www.britishcouncil.co.ke/exam/ielts/which-test/academic","31 Dec 2026"],"ielts.GH":["the British Council","https://www.britishcouncil.org.gh/exam/ielts/which-test/academic","31 Dec 2026"],"ielts.IE":["the British Council","https://takeielts.britishcouncil.org/ireland","31 Dec 2026"],"ielts.US":["the British Council","https://takeielts.britishcouncil.org/united-states-america","31 Dec 2026"]};
// One row for each university whose own pages were read: id | day | page with the fee | page with the deadline, = if it is the same page | n if no date is confirmed anywhere, f if no fee is
const SEEN=Object.fromEntries(`
neu|30 Dec 2026|https://admissions.northeastern.edu/application-information/how-to-apply/|https://admissions.northeastern.edu/application-information/frequently-asked-admissions-questions/
umn|30 Dec 2026|https://admissions.tc.umn.edu/apply/application-checklist/application-checklist-freshman|=
roc|30 Dec 2026|https://admissions.rochester.edu/applying/first-year-students/|https://admissions.rochester.edu/applying/dates-and-deadlines/
iu|30 Dec 2026|https://bloomington.iu.edu/admissions/apply/application-faqs.html|https://bloomington.iu.edu/admissions/apply/international/deadlines.html
msu|30 Dec 2026|https://admissions.msu.edu/apply/international/before-you-apply/application-checklist.aspx|https://admissions.msu.edu/apply/international/dates-and-deadlines
asu|30 Dec 2026|https://admission.asu.edu/apply/international/first-year|=
tor|30 Dec 2026|https://future.utoronto.ca/applications|https://future.utoronto.ca/media/1081/download
ubc|30 Dec 2026|https://you.ubc.ca/apply/|https://you.ubc.ca/applying-ubc/dates-deadlines/
alb|30 Dec 2026|https://www.ualberta.ca/en/admissions/how-to-apply/international-admission-requirements/index.html|https://www.ualberta.ca/en/admissions/how-to-apply/dates-deadlines/index.html
pit|30 Dec 2026|https://admissions.pitt.edu/first-year-student/|https://admissions.pitt.edu/international/
cuhk|30 Dec 2026|https://admission.cuhk.edu.hk/application/overseas-other-qualifications-non-local-international-team/faq|=
city|30 Dec 2026|https://www.cityu.edu.hk/admo/fees-and-scholarships?kind=nonlocal|https://www.cityu.edu.hk/admo/news/2027_Flyer_INTL_Admission.pdf
ust|30 Dec 2026|https://join.hkust.edu.hk/admissions/international-qualifications/application-procedures|=
hku|30 Dec 2026|https://admissions.hku.hk/sites/default/files/2026-09/HKU_General_Information_NJ_2027.pdf|=
poly|30 Dec 2026|https://www.polyu.edu.hk/saso/docdrive/Public/AdmissionLeaflets/HK%20PolyU_infosheet_2728.pdf|https://www.polyu.edu.hk/study/ug/admissions/international-other-qualifications
hkbu|30 Dec 2026|https://admissions.hkbu.edu.hk/content/ito/en/_jcr_content.ssocheck.json?pathPdf=%2Fcontent%2Fdam%2Fao-assets%2Fdocument%2Fnon-jupas%2Fapplication_guidelines.pdf|=
nus|30 Dec 2026|https://www.nus.edu.sg/oam/admissions/after-you-apply/application-fee-payment|https://www.nus.edu.sg/oam/admissions/important-dates
ntu|30 Dec 2026|https://www.ntu.edu.sg/undergraduate/admissions/application-process|=
smu|30 Dec 2026|https://admissions.smu.edu.sg/admissions-requirements/international-and-other-qualifications|=
rug|30 Dec 2026|https://www.rug.nl/education/application-enrolment-tuition-fees/admission/procedures/non-dutch-qualification/bachelor-non-dutch-qualification?lang=en|=
sse|30 Dec 2026|https://www.hhs.se/en/education/bsc/faq/international-applicants/|=
aal|30 Dec 2026|https://www.aalto.fi/en/admission-services/applying-to-bachelors-programmes|=
edh|30 Dec 2026|https://www.edhec.edu/en/programmes/bba/admissions-and-tuition-fees/international-admissions|=
cat|30 Dec 2026|https://international.unicatt.it/ucscinternational-admission-and-tuition-application-procedure-economics-and-management|https://international.unicatt.it/ucscinternational-admission-and-tuition-application-timeline-5420
ie|30 Dec 2026|https://static.ie.edu/marketing/web/IEU/FAQ_Admission_Process.pdf|https://www.ie.edu/university/admission/admission-process/admissions-rounds/
wu|30 Dec 2026|https://www.wu.ac.at/en/programs/bachelors-programs/business-and-economics/overview/selection-procedure-bbe-1|=
tcd|30 Dec 2026|https://tcd.ie/study/international/how-to-apply|=
unsw|30 Dec 2026|https://www.unsw.edu.au/study/how-to-apply/fees|https://www.unsw.edu.au/study/international-students/admissions-info
vu|30 Dec 2026|https://vu.nl/en/education/more-about/how-can-i-pay-for-the-application-fee|https://vu.nl/en/education/bachelor/computer-science/admissions
mcg|30 Dec 2026|https://www.mcgill.ca/undergraduate-admissions/apply|https://www.mcgill.ca/undergraduate-admissions/apply/requirements/us
mon|30 Dec 2026|https://www.monash.edu/admissions/apply/online||n
tum|30 Dec 2026|https://www.uni-assist.de/en/how-to-apply/pay-all-fees/handling-fees/|https://www.tum.de/en/studies/degree-programs/detail/management-and-technology-bachelor-of-science-bsc
us-nyu|30 Dec 2026|https://www.nyu.edu/admissions/undergraduate-admissions/how-to-apply/all-freshmen-applicants.html|=
us-columbia|30 Dec 2026|https://undergrad.admissions.columbia.edu/apply/firstyear|=
us-umich|30 Dec 2026|https://admissions.umich.edu/apply/international-applicants/requirements-deadlines|=
us-uw|30 Dec 2026|https://admit.washington.edu/apply/first-year/how-to-apply/app-fee/|https://admit.washington.edu/apply/first-year/how-to-apply/
us-utd|30 Dec 2026|https://enroll.utdallas.edu/freshman/deadlines-and-fees/|=
us-usc|30 Dec 2026||https://admission.usc.edu/apply/dates-deadlines/
us-uiuc|30 Dec 2026|https://admissions.illinois.edu/apply/freshman/process|https://admissions.illinois.edu/first-year-dates/
us-psu|30 Dec 2026|https://www.psu.edu/resources/first-year-students/steps-to-apply|https://www.psu.edu/resources/first-year-students/deadlines
us-utexas|30 Dec 2026|https://admissions.utexas.edu/apply/international-students/|=
us-tamu|30 Dec 2026||https://www.tamu.edu/admissions/how-to-apply/apply-as-freshman.html
us-texas-a-m-university-at-galveston|30 Dec 2026||https://www.tamu.edu/admissions/how-to-apply/apply-as-freshman.html
us-gatech|30 Dec 2026|https://admission.gatech.edu/first-year/application-fees|https://admission.gatech.edu/first-year/deadlines
us-cornell|30 Dec 2026|https://admissions.cornell.edu/how-to-apply/first-year-applicants|=
us-harvard|30 Dec 2026|https://college.harvard.edu/admissions/apply/first-year-applicants|=
us-stanford|30 Dec 2026|https://admission.stanford.edu/apply/first-year/fee.html|https://admission.stanford.edu/apply/first-year/
us-yale|30 Dec 2026||https://admissions.yale.edu/timelines
us-princeton|30 Dec 2026||https://admission.princeton.edu/apply/first-year-application-dates-deadlines
us-upenn|30 Dec 2026|https://admissions.upenn.edu/how-to-apply/first-year-applicants/application-requirements|https://admissions.upenn.edu/how-to-apply/first-year-applicants
us-brown|30 Dec 2026|https://admission.brown.edu/first-year/application-checklist|=
us-purdue|30 Dec 2026||https://admissions.purdue.edu/support-your-student/counselors/need-to-know/
us-bu|30 Dec 2026|https://www.bu.edu/admissions/apply/first-year/
us-jhu|30 Dec 2026|https://apply.jhu.edu/how-to-apply/application-deadlines-requirements/|=
us-caltech|30 Dec 2026||https://www.admissions.caltech.edu/apply/first-year-applicants/deadlines
us-dartmouth|30 Dec 2026||https://admissions.dartmouth.edu/apply-dartmouth
us-rice|30 Dec 2026|https://admission.rice.edu/apply/first-year-international-applicants|=
us-emory|30 Dec 2026||https://apply.emory.edu/apply/first-year/plans-deadlines/index.html
us-duke|31 Dec 2026|https://admissions.duke.edu/apply/|=
us-northwestern|31 Dec 2026||https://admissions.northwestern.edu/apply/application-deadlines.html
us-cmu|31 Dec 2026|https://www.cmu.edu/admission/admission/undergraduate-admission-requirements
us-vanderbilt|31 Dec 2026|https://admissions.vanderbilt.edu/apply/first-year-process/
us-wustl|31 Dec 2026||https://admissions.washu.edu/how-to-apply/application-dates-deadlines/
us-nd|31 Dec 2026|https://admissions.nd.edu/apply/how-to-apply/|=
us-georgetown|31 Dec 2026||https://uadmissions.georgetown.edu/apply/first-year-applicants/
us-virginia|31 Dec 2026||https://admission.virginia.edu/admission/deadlines-instructions
us-unc|31 Dec 2026|https://admissions.unc.edu/apply/types-of-applications/first-year/|=
us-wfu|31 Dec 2026|https://admissions.wfu.edu/apply/|=
us-case|31 Dec 2026||https://case.edu/admission/apply/deadlines-and-requirements
us-rpi|31 Dec 2026|https://undergrad.admissions.rpi.edu/apply|=
us-stevens|31 Dec 2026||https://www.stevens.edu/admissions/undergraduate-admissions/admissions-timeline
us-rit|31 Dec 2026|https://www.rit.edu/admissions/first-year-application|=
us-syr|31 Dec 2026||https://www.syracuse.edu/admissions-aid/application-process/apply/dates-deadlines/
us-miami|31 Dec 2026|https://admissions.miami.edu/undergraduate/about/FAQs/admission-process/
us-fsu|31 Dec 2026|https://admissions.fsu.edu/deadlines|=
us-ucf|31 Dec 2026|https://www.ucf.edu/admissions/undergraduate/freshman/|=
us-osu|31 Dec 2026||https://undergrad.osu.edu/apply/international-freshmen/apply-step-by-step
us-wisc|31 Dec 2026||https://admissions.wisc.edu/deadlines/
us-uiowa|31 Dec 2026|https://admissions.uiowa.edu/apply/international-application-process|=
us-rutgers|31 Dec 2026||https://admissions.rutgers.edu/apply/dates-deadlines/new-brunswick
us-iastate|31 Dec 2026|https://www.iastate.edu/admission-and-aid/admissions/international-students/international-undergraduate-application-information|=
us-smu|31 Dec 2026||https://www.smu.edu/admission/apply/undergraduate-admission/process
us-marquette|31 Dec 2026||https://www.marquette.edu/oie/prospective-students/application-process.php
us-luc|31 Dec 2026|https://www.luc.edu/undergrad/admissions/internationalstudents/|=
us-iit|31 Dec 2026|https://www.iit.edu/admissions-aid/undergraduate-admission/international-undergraduate-students/international-undergraduate-students-how-apply/international-first-year-students-freshmen
us-slu|31 Dec 2026|https://www.slu.edu/admission/international/index.php
us-stjohns|31 Dec 2026|https://www.stjohns.edu/admission/apply|=
us-gwu|31 Dec 2026|https://undergraduate.admissions.gwu.edu/apply/international-applicants|=
us-american|31 Dec 2026||https://www.american.edu/admissions/first-year/decision-plans-and-deadlines.cfm
us-drexel|31 Dec 2026||https://drexel.edu/admissions/apply/undergrad-instructions/first-year-instructions/application-deadlines
us-temple|31 Dec 2026|https://admissions.temple.edu/apply/international-students/first-year-international-students|=
us-umass|31 Dec 2026||https://www.umass.edu/admissions/undergraduate-admissions/apply/international-students/international-first-year
us-umb|31 Dec 2026|https://www.umb.edu/admissions/international-students/apply-as-a-international-student/first-year/|=
us-uconn|31 Dec 2026|https://admissions.uconn.edu/apply/international/first-year/|=
us-stonybrook|31 Dec 2026|https://www.stonybrook.edu/undergraduate-admissions/first-year/international.html|=
us-binghamton|31 Dec 2026|https://www.binghamton.edu/admissions/undergraduate/apply/international/first-year.html|=
us-albany|31 Dec 2026||https://www.albany.edu/college-admissions-process
us-colorado|31 Dec 2026|https://www.colorado.edu/admissions/process/first-year/apply|=
us-arizona|31 Dec 2026|https://www.arizona.edu/admissions/undergraduate/first-year
us-utah|31 Dec 2026|https://admissions.utah.edu/apply/international/international-freshman-admissions-undergraduate-costs/|=
us-uh|31 Dec 2026|https://www.uh.edu/undergraduate-admissions/apply/international/international-freshman/|=
us-ttu|31 Dec 2026||https://www.depts.ttu.edu/admissions/apply/ImportantDates/
us-ua|31 Dec 2026|https://admissions.ua.edu/freshman/|=
us-uga|31 Dec 2026||https://admissions.uga.edu/apply/deadlines/
us-tcu|31 Dec 2026||https://admissions.tcu.edu/apply/first-year/index.php
us-ncsu|31 Dec 2026|https://admissions.ncsu.edu/apply/international/first-year/|=
us-utk|31 Dec 2026|https://admissions.utk.edu/undergraduate-application/international-students/|=
us-clemson|31 Dec 2026|https://www.clemson.edu/admissions/undergraduate-admissions/apply/international.html|=
us-gsu|31 Dec 2026|https://admissions.gsu.edu/bachelors-degree/apply/int-first-years/|=
us-sc|31 Dec 2026|https://sc.edu/about/offices_and_divisions/undergraduate_admissions/apply/for_international_students/|=
us-uc|31 Dec 2026|https://www.admissions.uc.edu/information/international/requirements/freshman.html|=
us-uoregon|31 Dec 2026|https://www.uoregon.edu/admissions/undergraduate/find-your-path/international-students/|=
us-kent|31 Dec 2026|https://www.kent.edu/admissions/international-first-year-student-requirements|=
us-louisville|31 Dec 2026|https://louisville.edu/admissions/apply/undergraduate-international-application-requirements
us-miamioh|31 Dec 2026|https://miamioh.edu/admission/international/application/deadlines/index.html
us-tufts|31 Dec 2026|https://admissions.tufts.edu/apply/applying-to-tufts/checklist-and-deadlines/|=
us-wpi|31 Dec 2026|https://www.wpi.edu/admissions/undergraduate/apply/how-to|=
us-umd|31 Dec 2026|https://admissions.umd.edu/apply/international-applicants
us-bc|31 Dec 2026|https://www.bc.edu/bc-web/admission/apply.html|=
us-wsu|31 Dec 2026|https://admission.wsu.edu/apply/first-year-students/
us-udayton|31 Dec 2026|https://udayton.edu/apply/international/undergraduate/index.php|=
us-uic|31 Dec 2026||https://admissions.uic.edu/undergraduate/requirements-deadlines/deadlines
us-unl|31 Dec 2026|https://admissions.unl.edu/apply/admission-requirements/international/|=
us-ou|31 Dec 2026|https://www.ou.edu/admissions/apply/international/undergraduate-admission.html|=
us-okstate|31 Dec 2026|https://catalog.okstate.edu/about/admissions/international/|=
us-uark|31 Dec 2026|https://international-students.uark.edu/admissions/undergraduate-students.php|=
us-missouri|31 Dec 2026|https://admissions.missouri.edu/apply/international/how-to-apply/|=
us-colostate|31 Dec 2026|https://admissions.colostate.edu/apply/international-freshmen/|=
us-du|31 Dec 2026|https://www.du.edu/admission-aid/undergraduate/international-applicants/first-year|=
us-unm|31 Dec 2026|https://international.unm.edu/undergraduate/application-timeline-and-steps.html|=
us-buffalo|31 Dec 2026||https://www.buffalo.edu/admissions/apply/deadlines.html
us-unr|31 Dec 2026|https://www.unr.edu/admissions/freshman|=
us-unlv|31 Dec 2026|https://www.unlv.edu/admissions/international/undergraduate|=
us-scu|31 Dec 2026|https://www.scu.edu/admission/undergraduate/international-students/application-requirements/
us-lmu|31 Dec 2026|https://admission.lmu.edu/apply/|=
us-usfca|31 Dec 2026||https://www.usfca.edu/admission/undergraduate/first-year
us-gonzaga|31 Dec 2026||https://www.gonzaga.edu/undergraduate-admission/apply/dates-deadlines
us-seattleu|31 Dec 2026|https://www.seattleu.edu/admissions-aid/international-admissions/international-undergraduate/|=
us-pdx|31 Dec 2026|https://www.pdx.edu/admissions/first-year
us-villanova|31 Dec 2026||https://www.villanova.edu/university/undergraduate-admission/applying-to-villanova/dates-and-deadlines.html
us-fordham|31 Dec 2026||https://www.fordham.edu/undergraduate-admission/apply/dates-and-deadlines/
us-pace|31 Dec 2026|https://www.pace.edu/admission-and-aid/undergraduate-admission/how-apply|=
us-adelphi|31 Dec 2026|https://www.adelphi.edu/admissions/first-year/apply/|=
us-newschool|31 Dec 2026|https://ww3.newschool.edu/parsons/how-to-apply-undergraduate/|=
us-pratt|31 Dec 2026|https://www.pratt.edu/resources/undergraduate-application-requirements-high-school-applicants/
us-risd|31 Dec 2026||https://www.risd.edu/admissions/first-year/apply-risd
us-babson|31 Dec 2026|https://www.babson.edu/undergraduate/how-to-apply/|=
us-bowdoin|31 Dec 2026|https://www.bowdoin.edu/admissions/apply/index.html
ca-carleton|31 Dec 2026||https://admissions.carleton.ca/deadlines/
ca-torontomu|31 Dec 2026||https://www.torontomu.ca/international/admissions/how-to-apply/program-status-international/
ca-uwaterloo|31 Dec 2026||https://uwaterloo.ca/future-students/admissions/deadlines
ca-yorku|31 Dec 2026||https://futurestudents.yorku.ca/requirements/deadlines
ca-uoguelph|31 Dec 2026||https://www.uoguelph.ca/admission/undergraduate/apply/deadlines
ca-wlu|31 Dec 2026||https://www.wlu.ca/future-students/undergraduate/admissions/process/index.html
ca-lakeheadu|31 Dec 2026||https://www.lakeheadu.ca/studentcentral/applying/application-deadlines/node/43182
ca-brocku|31 Dec 2026||https://brocku.ca/admissions/deadlines/
ca-trentu|31 Dec 2026|||n
nl-ru|31 Dec 2026|https://www.ru.nl/en/education/application-and-admission/application-fee-for-non-dutch-prior-education||n
nl-tilburguniversity|31 Dec 2026|https://www.tilburguniversity.edu/education/application-fee||n
nl-uu|31 Dec 2026|https://www.uu.nl/en/bachelors/general-information/how-to-apply/fees/application-fee||n
nl-utwente|31 Dec 2026|https://www.utwente.nl/en/education/bachelor/application-admission/application/application-fee/||n
nl-universiteitleiden|31 Dec 2026|https://www.universiteitleiden.nl/en/education/admission-and-application/bachelors/application-procedure||n
nl-eur|31 Dec 2026|https://www.eur.nl/en/education/practical-matters/registration/application-fee||n
nl-tue|31 Dec 2026|https://www.tue.nl/en/education/become-a-tue-student/tuition-fees-and-other-study-costs/application-fee||n
nl-uva|31 Dec 2026|||nf
nl-maastrichtuniversity|31 Dec 2026|https://www.maastrichtuniversity.nl/study/admission-enrolment/aanmelden-bij-universiteit-maastricht/handling-fee||n
au-sydney|31 Dec 2026|https://www.sydney.edu.au/study/fees-and-loans/other-costs.html||n
au-unimelb|31 Dec 2026|https://study.unimelb.edu.au/how-to-apply/fees/application-fee|https://study.unimelb.edu.au/how-to-apply/undergraduate-study/international-applications/applications
au-anu|31 Dec 2026|https://study.anu.edu.au/apply/international-applications|=
au-uq|31 Dec 2026|https://study.uq.edu.au/admissions/undergraduate/submit-your-application|=
au-uwa|31 Dec 2026|https://www.uwa.edu.au/study/how-to-apply/undergraduate-international|=
au-qut|31 Dec 2026|https://www.qut.edu.au/study/applying/international-applying|=
au-uts|31 Dec 2026|https://www.uts.edu.au/for-students/admissions-entry/fees-costs/payment-information/other-fees-and-charges||n
nz-auckland|31 Dec 2026|https://www.auckland.ac.nz/en/study/applications-and-admissions/how-to-apply/application-fees.html|https://www.auckland.ac.nz/en/study/applications-and-admissions/how-to-apply/undergraduate-application-closing-dates.html
nz-wgtn|31 Dec 2026|https://www.wgtn.ac.nz/international/applying|=
nz-otago|31 Dec 2026||https://www.otago.ac.nz/international/future-students/prepare-for-otago/key-dates-for-new-international-students|f
ca-sfu|31 Dec 2026|https://www.sfu.ca/students/admission/apply.html|https://www.sfu.ca/students/admission/apply/dates-deadlines/high-school/fall-term.html
ca-ucalgary|31 Dec 2026|https://ucalgary.ca/future-students/undergraduate/admissions/how-to-apply|=
ca-uvic|31 Dec 2026|https://www.uvic.ca/undergraduate/admissions/how-to-apply/index.php||n
ca-concordia|31 Dec 2026|https://www.concordia.ca/admissions/undergraduate/apply/instructions.html|https://www.concordia.ca/admissions/undergraduate/apply.html
ie-ucd|31 Dec 2026|https://www.ucd.ie/global/study-at-ucd/faqs/|=
ie-ucc|31 Dec 2026|https://www.ucc.ie/en/international/studyatucc/undergraduateprogrammes/|=
ie-universityofgalway|31 Dec 2026|https://www.universityofgalway.ie/global-galway/studyinireland/howtoapply/non-eu-ug|=
ie-dcu|31 Dec 2026|https://www.dcu.ie/global/how-apply-dcu-0|https://www.dcu.ie/global/september-intake
hk-ln|31 Dec 2026|https://www.ln.edu.hk/admissions/ug/your-future-begins-now-apply/fees-and-scholarships|https://www.ln.edu.hk/admissions/ug/apply-now/overseas-and-mainland-applicants-holding-international-qualifications
hk-eduhk|31 Dec 2026|https://www.apply.eduhk.hk/ug/nonlocal_procedures|https://www.apply.eduhk.hk/ug/nonlocal_dates
hk-hkmu|31 Dec 2026||https://admissions.hkmu.edu.hk/ug/overseas/|f
fr-sciencespo|31 Dec 2026|https://www.sciencespo.fr/admissions/en/undergraduate/foreign-secondary-schools/|=
fr-essec|31 Dec 2026|https://www.essec.edu/en/program/global-bba-international/||n
fr-escp|31 Dec 2026|https://escp.eu/programmes/bachelor-in-management-BSc|=
it-unibocconi|31 Dec 2026|https://www.unibocconi.it/en/applying-bocconi/bachelor-and-law-programs/application-and-admissions/admissions|=
it-unipd|31 Dec 2026|https://www.unipd.it/en/studiare-inglese-come-fare-domanda|=
it-polimi|31 Dec 2026||https://www.polimi.it/en/prospective-students/how-to-apply/admission-to-laurea-programmes/engineering|f
es-esade|31 Dec 2026|https://www.esade.edu/bachelor/en/degrees/admissions|=
es-uc3m|31 Dec 2026|https://www.uc3m.es/bachelor-degree/admission/application/international-students/early-admission/application|https://www.uc3m.es/bachelor-degree/admission/application/international-students/early-admission/deadline
be-ugent|31 Dec 2026|https://www.ugent.be/prospect/en/administration/application/application-degree/apply.htm||n
be-uantwerpen|31 Dec 2026|https://www.uantwerpen.be/en/study/admission-and-enrolment/admission/procedure/|=
be-vub|31 Dec 2026||https://www.vub.be/en/studying-vub/apply-and-enrol-vub/admission-requirements-and-deadlines/when-can-you-apply|f
be-uclouvain|31 Dec 2026|https://uclouvain.be/en/enrolment/international-student-applications||n
de-uni-heidelberg|31 Dec 2026||https://www.uni-heidelberg.de/en/study/management-studies/key-dates-deadlines/application-deadlines|f
de-kit|31 Dec 2026||https://www.intl.kit.edu/istudies/3167.php|f
dk-au|31 Dec 2026|https://bachelor.au.dk/en/admission/international-applicants/|=
dk-dtu|31 Dec 2026|https://www.dtu.dk/english/education/undergraduate/general-engineering/Admission-and-deadlines/Fees-funding-and-permits|=
ch-epfl|31 Dec 2026|https://www.epfl.ch/education/admission/admission-2/bachelor-admission-criteria-and-application/how-to-apply/|=
ch-ethz|31 Dec 2026|https://ethz.ch/content/dam/ethz/main/education/finanzielles/files-en/tuition-fees.pdf|https://ethz.ch/en/studies/bachelor/application/non-swiss-matriculation-certificate/how-to-apply.html
ch-uzh|31 Dec 2026|https://www.uzh.ch/en/studies/application/fees.html|https://www.uzh.ch/en/studies/application/deadlines.html
ch-unisg|31 Dec 2026|https://www.unisg.ch/en/studying/admission/admission-bachelor/admission-to-a-bachelors-degree-programme/|https://www.unisg.ch/en/studying/admission/application-deadlines/
jp-kyoto-u|31 Dec 2026|https://www.iup.kyoto-u.ac.jp/Application_Guidelines_for_October_2027_Enrollment.pdf|=
jp-waseda|31 Dec 2026|https://www.waseda.jp/fire/sils/assets/uploads/2026/09/2027_September_Guide.pdf|=
jp-keio|31 Dec 2026|https://www.keio.ac.jp/en/admissions/undergraduate/pearl/|=
ae-nyuad-nyu|31 Dec 2026|https://nyuad.nyu.edu/en/apply/undergraduate/apply/application-fee.html||n
ae-aus|31 Dec 2026|https://www.aus.edu/admissions/bachelors-degrees/undergraduate-tuition-and-fees||n
dk-cbs|31 Dec 2026||https://www.cbs.dk/en/study-programmes/bachelor-programmes/application-and-admission|f
dk-sdu|31 Dec 2026|https://www.sdu.dk/en/uddannelse/bachelor/bachelor-admission/submit-application/application-fee|=
de-rwth-aachen|31 Dec 2026||https://www.rwth-aachen.de/cms/root/studium/vor-dem-studium/~bsottx/bewerbungs-und-einschreibefrist/?lidx=1|f
at-univie-ac|31 Dec 2026||https://studieren.univie.ac.at/en/admission/application-and-admission-periods/|f
kr-kaist|31 Dec 2026|https://admission.kaist.ac.kr/wz/api/common/files/view/intl-undergraduate/pdf/Admissions_Guide_for_2027_admission.pdf|=
kr-yonsei|31 Dec 2026|https://www2.yonsei.ac.kr/entrance/2027/intl/2027_3_docu/2027_3_intl_plan_eng.pdf|=
us-pepperdine|31 Dec 2026|https://admission.pepperdine.edu/apply/undergraduate/first-year-applicants.htm|=
us-williams|31 Dec 2026|https://www.williams.edu/admission-aid/how-to-apply/first-year/|=
us-amherst|31 Dec 2026|https://www.amherst.edu/admission/apply/firstyear
us-pomona|31 Dec 2026|https://catalog.pomona.edu/information/admissionsandfinancialaid/admissions|=
us-wellesley|31 Dec 2026|https://wellesley.edu/admission/apply/firstyear/datesdeadlines|=
us-uvm|31 Dec 2026|https://www.uvm.edu/admissions/undergraduate/how-apply-first-years?Page=after.html|=
us-udel|31 Dec 2026|https://udel.edu/apply/undergraduate-admissions/first-year-students/admissions-requirements|=
us-auburn|31 Dec 2026||https://auburn.edu/admissions/prospective-students/freshmen/index.php
us-claremontmckenna|31 Dec 2026|https://www.cmc.edu/admission/first-year-application-instructions|=
us-hamilton|31 Dec 2026|https://my.hamilton.edu/admission/apply/first-year|=
us-middlebury|31 Dec 2026|https://www.middlebury.edu/college/admissions/counselor-information
us-colgate|31 Dec 2026|https://www.colgate.edu/admission-aid/apply/first-year-applicants|=
us-vassar|31 Dec 2026|https://www.vassar.edu/admission/apply/requirements/|=
us-wesleyan|31 Dec 2026|https://www.wesleyan.edu/admission/undergraduate-admission/first-year.html|=
us-barnard|31 Dec 2026|https://barnard.edu/admissions/the-application-process|=
us-smith|31 Dec 2026|https://www.smith.edu/admission-aid/apply-smith/first-year-applicants|=
us-grinnell|31 Dec 2026|https://www.grinnell.edu/admission/apply/first-year/requirements|=
us-wlu|31 Dec 2026||https://www.wlu.edu/admissions/apply
us-bucknell|31 Dec 2026|https://www.bucknell.edu/admissions-aid/apply-bucknell|=
us-bates|31 Dec 2026|https://www.bates.edu/admission/apply/frequently-asked-questions/
us-holycross|31 Dec 2026|https://www.holycross.edu/admissions-aid/how-to-apply|=
us-lafayette|31 Dec 2026|https://admissions.lafayette.edu/first-year-applicants/
us-coloradocollege|31 Dec 2026|https://www.coloradocollege.edu/admission/apply/first-year-students.html|=
us-oberlin|31 Dec 2026|https://www.oberlin.edu/admissions-and-aid/arts-and-sciences/international-applicants|=
us-kenyon|31 Dec 2026||https://www.kenyon.edu/admissions-aid/apply-to-kenyon/deadlines-requirements/
us-mtholyoke|31 Dec 2026||https://www.mtholyoke.edu/admission/apply-undergraduate-first-year/application-process
us-brynmawr|31 Dec 2026|https://www.brynmawr.edu/admissions-aid/apply/first-year-students|=
us-conncoll|31 Dec 2026|https://www.conncoll.edu/admission/international-applicants/requirements-and-deadlines/|=
us-skidmore|31 Dec 2026|https://www.skidmore.edu/admissions/
us-howard|31 Dec 2026|https://admission.howard.edu/undergraduate/intl-first-year|=
us-bentley|31 Dec 2026|https://www.bentley.edu/undergraduate/apply/first-year-applicant|=
us-bryant|31 Dec 2026|https://www.bryant.edu/admission-bryant/undergraduate-admission/applying-bryant/first-year-admission|=
us-spelman|31 Dec 2026||https://www.spelman.edu/admissions/applying-to-spelman/first-time-student-applicant.html
us-ucdenver|31 Dec 2026|https://www.ucdenver.edu/international-admissions/apply-for-admission/undergraduate/first-year|=
us-unt|31 Dec 2026|https://www.unt.edu/admissions/international/deadlines-fees.html|=
us-uta|31 Dec 2026|https://catalog.uta.edu/academicregulations/admissions/undergraduate/|=
us-txstate|31 Dec 2026|https://mycatalog.txstate.edu/undergraduate/general-information/admissions/international/
us-ithaca|31 Dec 2026||https://www.ithaca.edu/admission/undergraduate-admission/apply-ic/application-deadlines
us-quinnipiac|31 Dec 2026||https://www.qu.edu/admissions/undergraduate/apply/international/
us-sacredheart|31 Dec 2026||https://www.sacredheart.edu/admissions--aid/undergraduate-admissions/freshman-admission/
us-chapman|31 Dec 2026|https://www.chapman.edu/admission/undergraduate/how-to-apply/first-year/index.aspx|=
us-ku|31 Dec 2026||https://admissions.ku.edu/apply
us-butler|31 Dec 2026|https://www.butler.edu/admission-aid/first-year/applying-as-a-first-year-student/|=
us-uky|31 Dec 2026|https://international.uky.edu/apply/admission-requirements|=
us-jmu|31 Dec 2026|https://www.jmu.edu/admissions/apply/dates-and-deadlines.shtml|=
us-vcu|31 Dec 2026|https://admissions.vcu.edu/apply-to-vcu/international/undergraduate/|=
us-elon|31 Dec 2026||https://www.elon.edu/u/admissions/undergraduate/apply/dates-and-deadlines/
us-furman|31 Dec 2026|https://furman.edu/admissions-aid/apply/prospective-freshmen|=
us-montclair|31 Dec 2026|https://www.montclair.edu/admissions-aid/how-apply-montclair-state-university/international-applicants/international-first-year-applicants|=
us-vt|31 Dec 2026|https://www.vt.edu/admissions/undergraduate/apply/policies.html|=
us-njit|31 Dec 2026|https://www.njit.edu/admissions/dates-deadlines-international-students|=
us-fiu|31 Dec 2026|https://admissions.fiu.edu/how-to-apply/freshman-applicant/|=
us-msstate|31 Dec 2026|https://www.admissions.msstate.edu/apply/admission-process/freshman-admissions|=
us-olemiss|31 Dec 2026|https://catalog.olemiss.edu/admission/international-students|=
us-uri|31 Dec 2026|https://web.uri.edu/admission/first-year/|=
us-unh|31 Dec 2026|https://admissions.unh.edu/apply/first-year|=
us-umaine|31 Dec 2026|https://umaine.edu/admissions/apply/|=
us-wvu|31 Dec 2026|https://www.wvu.edu/admissions/undergraduate/how-to-apply/first-time-freshmen/|=
us-umbc|31 Dec 2026|https://umbc.edu/admissions/undergraduate/first-year-students/how-to-apply/|=
us-wm|31 Dec 2026|https://www.wm.edu/admission/undergraduateadmission/how-to-apply/first-year-applicants/application-checklist/|=
us-davidson|31 Dec 2026|https://www.davidson.edu/admission-and-financial-aid/apply|=
us-pitzer|31 Dec 2026|https://www.pitzer.edu/admission-aid/how-apply/first-year-applicants|=
us-oxy|31 Dec 2026||https://www.oxy.edu/admission-aid/first-year/application-deadlines
us-scrippscol|31 Dec 2026|https://www.scrippscollege.edu/admission/apply/first-year-applicants#faq-fya|=
us-union|31 Dec 2026|https://www.union.edu/admissions/apply/first-year|=
us-fandm|31 Dec 2026|https://www.fandm.edu/apply/international-first-year-application-checklist.html|=
us-trincoll|31 Dec 2026|https://www.trincoll.edu/admissions/undergraduate-admissions/application-process/|=
us-wooster|31 Dec 2026||https://wooster.edu/admissions/apply/first-year-applicants
us-denison|31 Dec 2026|https://denison.edu/campus/admission/faq-for-admission|=
us-mines|31 Dec 2026|https://undergraduate-admissions.mines.edu/international-first-year-requirements/|=
us-wofford|31 Dec 2026||https://www.wofford.edu/admission/apply/first-year-applicants
us-loyola|31 Dec 2026|https://www.loyola.edu/admission/undergraduate/application-process/international/first-year/|=
us-rose-hulman|31 Dec 2026|https://www.rose-hulman.edu/admissions-and-aid/the-application-process/application-and-deadlines/index.html|=
us-wheatoncollege|31 Dec 2026|https://wheatoncollege.edu/admission/apply/firstyear/|=
us-fairfield|31 Dec 2026|https://www.fairfield.edu/admission-and-aid/apply/first-year-applicants/|=
us-stonehill|31 Dec 2026||https://www.stonehill.edu/apply-for-admission/first-year-applicants/plans-deadlines/
us-simmons|31 Dec 2026|https://www.simmons.edu/undergraduate/admission-and-financial-aid/how-apply/first-year-applicants
us-drake|31 Dec 2026||https://drake.edu/admission/first-yearstudents/first-yearapplicationprocess
us-bradley|31 Dec 2026||https://www.bradley.edu/admissions/first-year/
us-cmich|31 Dec 2026|https://www.cmich.edu/international-admissions/undergraduate/apply-international-freshman|=
us-wayne|31 Dec 2026|https://wayne.edu/admissions/international/deadlines|=
us-wmich|31 Dec 2026|https://wmich.edu/international/apply|=
us-gvsu|31 Dec 2026|https://www.gvsu.edu/admissions/international-undergraduate-admissions-requirements-37.htm|=
us-ohio|31 Dec 2026|https://www.ohio.edu/admissions/international/apply
us-mit|31 Dec 2026|https://mitadmissions.org/apply/firstyear/deadlines-requirements/|=
us-sva|31 Dec 2026|https://sva.edu/admissions/how-to-apply/undergraduate-application-requirements?parentId=1509
us-scad|31 Dec 2026||https://www.scad.edu/admission/admission-information/first-year|f
us-stolaf|31 Dec 2026||https://wp.stolaf.edu/admissions/apply/early/
us-rhodes|31 Dec 2026|https://catalog.rhodes.edu/general-information/admission|=
us-sewanee|31 Dec 2026|https://new.sewanee.edu/admission-aid/application-process/application-review/first-year-applicants/frequently-asked-questions/
us-xavier|31 Dec 2026|https://catalog.xavier.edu/content.php?catoid=42&navoid=3257
us-bgsu|31 Dec 2026|https://www.bgsu.edu/admissions/international/undergraduate/how-to-apply.html|=
us-wright|31 Dec 2026|https://www.wright.edu/admissions/international
us-uis|31 Dec 2026|https://uis.edu/international-applicants/international-steps-application|=
us-siu|31 Dec 2026|https://siu.edu/international/admissions/
us-wiu|31 Dec 2026|https://www.wiu.edu/graduate_studies/international/freshman.php
us-niu|31 Dec 2026|https://www.niu.edu/international-admissions/life-at-niu/faq.shtml
us-bsu|31 Dec 2026|https://www.bsu.edu/admissions/international/steps-to-admission
us-pnw|31 Dec 2026|https://www.pnw.edu/admissions/international-admissions/how-to-apply-international-undergraduates/|=
us-pfw|31 Dec 2026|https://www.pfw.edu/admissions-financial-aid/international-education/international-admission-requirements|=
us-valpo|31 Dec 2026|https://www.valpo.edu/admission/apply/|=
us-umkc|31 Dec 2026|https://catalog.umkc.edu/undergraduate-academic-regulations-information/undergraduate-admission-policy-procedures/policies-on-admission-of-international-students/|=
us-wichita|31 Dec 2026|https://catalog.wichita.edu/undergraduate/admission/international-student-admission/
us-uab|31 Dec 2026|https://www.uab.edu/admissions/apply/international/freshman|=
us-southalabama|31 Dec 2026|https://bulletin.southalabama.edu/information/admissions-enrollment-services/international-student-admissions/|=
us-tnstate|31 Dec 2026|https://www.tnstate.edu/admissions/international/|=
us-uah|31 Dec 2026|https://www.uah.edu/admissions/undergraduate/apply-for-admission/international|=
us-memphis|31 Dec 2026|https://www.memphis.edu/admissions/basics/int-requirements.php
us-uncw|31 Dec 2026|https://www.uncw.edu/seahawk-life/support-success/international/students-scholars/prospective-students/international
us-ecu|31 Dec 2026|https://global-affairs.ecu.edu/international-students/international-ug/|=
us-appstate|31 Dec 2026|https://admissions.appstate.edu/apply/international-student|=
us-uncg|31 Dec 2026||https://admissions.uncg.edu/admissions/deadlines/
us-kennesaw|31 Dec 2026|https://www.kennesaw.edu/admissions/undergraduate/admission-requirements/international.php|=
us-illinoisstate|31 Dec 2026||https://illinoisstate.edu/apply/deadlines/
us-montana|31 Dec 2026|https://nios.montana.edu/international/admissions/appinstructions.html|=
us-nmsu|31 Dec 2026||https://catalogs.nmsu.edu/nmsu/undergraduate-admissions/
us-morgan|31 Dec 2026|https://www.morgan.edu/office-of-undergraduate-admission-and-recruitment/how-to-apply/freshman-applicants
us-sfsu|31 Dec 2026|https://www.sfsu.edu/admission-aid/how-apply/international-freshmen
us-sjsu|31 Dec 2026|https://www.sjsu.edu/admissions/deadlines/index.php|=
us-sdsu|31 Dec 2026|https://admissions.sdsu.edu/international/first-years/steps-apply
us-shsu|31 Dec 2026|https://www.shsu.edu/admissions/apply/international-steps-checklist
us-utsa|31 Dec 2026|https://future.utsa.edu/international/|=
us-utep|31 Dec 2026|https://catalog.utep.edu/admissions/undergraduate/application-dates-fees/|=
us-uidaho|31 Dec 2026|https://www.uidaho.edu/international/admissions|=
us-ufl|31 Dec 2026|https://catalog.ufl.edu/UGRD/admission/#transferstudentstext|=
us-uml|31 Dec 2026|https://www.uml.edu/international-applicants/application-requirements/international-undergrad-admissions.aspx
us-umdearborn|31 Dec 2026||https://umdearborn.edu/admissions-aid/undergraduate/ready-apply/international-admissions/international-first-year
us-umassd|31 Dec 2026||https://www.umassd.edu/undergraduate/dates-deadlines/
us-d-umn|31 Dec 2026|https://admissions.d.umn.edu/undergraduate-admissions/apply/international|=
us-unf|31 Dec 2026|https://www.unf.edu/admissions/international.html|=
us-und|31 Dec 2026|https://und.edu/admissions/international/requirements-application.html|=
us-umt|31 Dec 2026|https://www.umt.edu/admissions/admission-requirements/international/apply-international.php|=
us-up|31 Dec 2026|https://www.up.edu/admissions-aid/first-year-students/index.html|=
us-uni|31 Dec 2026|https://admissions.uni.edu/international/undergraduate-students/admission-policies
us-usm|31 Dec 2026|https://www.usm.edu/undergraduate-admissions/international-admissions/apply.php|=
us-usi|31 Dec 2026|https://www.usi.edu/international/admissions/how-to-apply|=
us-uwyo|31 Dec 2026|https://www.uwyo.edu/admissions/international/requirements-first-year.html|=
us-tacoma-uw|31 Dec 2026|https://www.tacoma.uw.edu/admissions/international-undergraduate-admissions
us-uwb|31 Dec 2026|https://www.uwb.edu/admissions/apply/international/first-year
us-uwec|31 Dec 2026|https://www.uwec.edu/apply/international-students/international-student-application|=
us-usu|31 Dec 2026|https://www.usu.edu/admissions/international/index|=
us-wcupa|31 Dec 2026||https://catalog.wcupa.edu/general-information/admissions-enrollment/undergraduate-admissions/international-student-admissions/
us-ysu|31 Dec 2026|https://catalog.ysu.edu/undergraduate/general-information/admission/international-undergraduate-admission/|=
us-belmont|31 Dec 2026|https://www.belmont.edu/admissions/international/apply.html
us-clarkson|31 Dec 2026|https://www.clarkson.edu/apply|=
us-clarku|31 Dec 2026|https://www.clarku.edu/undergraduate-admissions/apply/process/|=
us-biola|31 Dec 2026|https://www.biola.edu/international/applying-to-biola|=
us-fau|31 Dec 2026|https://www.fau.edu/admissions/international/|=
us-fit|31 Dec 2026|https://www.fit.edu/admission/applying/international/|=
us-georgiasouthern|31 Dec 2026|https://www.georgiasouthern.edu/admissions-aid/international-students/admission-requirements-for-international-students
us-ltu|31 Dec 2026|https://ltu.edu/admissions/international-students/|=
us-mtu|31 Dec 2026|https://www.mtu.edu/admissions/apply/international/first-year/|=
us-monmouth|31 Dec 2026|https://www.monmouth.edu/international-students/undergraduate-admissions/
us-manhattan|31 Dec 2026||https://manhattan.edu/admissions/apply
us-olin|31 Dec 2026|https://www.olin.edu/admission/apply/admission-process|=
us-cooper|31 Dec 2026|https://cooper.edu/admissions/applying-to-cu/engineering|=
us-bard|31 Dec 2026|https://www.bard.edu/admission/applying/|=
us-bennington|31 Dec 2026|https://www.bennington.edu/admissions/apply/application-requirements
us-centre|31 Dec 2026|https://www.centre.edu/apply|=
us-dickinson|31 Dec 2026|https://www.dickinson.edu/download/downloads/id/8405/admission_policies.pdf|=
us-agnesscott|31 Dec 2026|https://www.agnesscott.edu/admission/undergraduate-admission/international-students/index.html|=
us-augustana|31 Dec 2026||https://www.augustana.edu/admissions/apply/first-year/process
us-baylor|31 Dec 2026||https://admissions.web.baylor.edu/sites/g/files/ecbvkj671/files/2026-09/Final%202026-27%20Baylor%20Admissions%20Policy.pdf
us-callutheran|31 Dec 2026||https://www.callutheran.edu/admission/undergraduate/apply/dates.html
us-duq|31 Dec 2026||https://www.duq.edu/admission-and-aid/how-to-apply/undergraduate/application-options-important-dates.php
us-ewu|31 Dec 2026|https://www.ewu.edu/apply/international/
us-famu|31 Dec 2026|https://admissions.famu.edu/student-types/international.php
us-fgcu|31 Dec 2026|https://www.fgcu.edu/admissionsandaid/undergraduateadmissions/internationalstudents/internationalfaq
us-trinity|31 Dec 2026|https://trinity.edu/admissions/apply|=
us-usf|31 Dec 2026||https://www.usf.edu/admissions/international/admission-information/undergraduate/freshmen-dates-deadlines.aspx
us-ut|31 Dec 2026|https://www.ut.edu/apply/international-students|=
us-uwm|31 Dec 2026|https://uwm.edu/cie/international-admissions/bachelors-application/|=
us-umsl|31 Dec 2026|https://www.umsl.edu/global/admissions/undergrad.html|=
us-ucmo|31 Dec 2026|https://www.ucmo.edu/future-students/admissions/international-admissions/international-admissions-process/
us-csuohio|31 Dec 2026|https://csu2.0.csuohio.edu/sites/default/files/2024-09/intl-admission-steps.pdf|=
us-pacific|31 Dec 2026||https://www.pacific.edu/admission/international-students/international-students-faq
us-apu|31 Dec 2026|https://catalog.apu.edu/admissions/undergraduate-policies/international-students/international-undergraduate-admission/|=
us-laverne|31 Dec 2026|https://www.laverne.edu/admission/traditional-undergraduate/admissions-requirements/|=
us-newhaven|31 Dec 2026|https://www.newhaven.edu/admissions/undergraduate/the-application-process/first-year-student-application-process/index.php|=
us-hartford|31 Dec 2026||https://www.hartford.edu/admission/undergraduate/first-year/undergraduate-application-process.aspx|f
us-scranton|31 Dec 2026||https://admissions.scranton.edu/apply/freshman/freshman-deadlines.shtml
us-bridgeport|31 Dec 2026|https://www.bridgeport.edu/admissions/undergraduate/|=
us-uwf|31 Dec 2026||https://catalog.uwf.edu/undergraduate/admissions/internationalundergraduateadmissions/
us-utc|31 Dec 2026|https://www.utc.edu/academic-affairs/center-for-global-education/international-student-and-scholar-services/prospective-students|=
us-udmercy|31 Dec 2026||https://www.udmercy.edu/admission/international/admission-process.php
us-udallas|31 Dec 2026|https://udallas.edu/admissions-aid/undergraduate/international-students/index.php
us-uca|31 Dec 2026|https://uca.edu/internationaladmissions/undergraduate-admission/
us-uaf|31 Dec 2026|https://catalog.uaf.edu/getting-started/admission/|=
us-barry|31 Dec 2026|https://www.barry.edu/en/admissions/undergraduate/international-students|=
us-soka|31 Dec 2026|https://www.soka.edu/admissions-aid/how-apply|=
us-uindy|31 Dec 2026|https://uindy.edu/admissions-international-students/application-how-to-guide|=
us-alfred|31 Dec 2026||https://www.alfred.edu/admissions/undergraduate/international/
us-tarleton|31 Dec 2026|https://www.tarleton.edu/admissions/international-applicants/|=
us-acu|31 Dec 2026|https://acu.edu/admissions-aid/international/undergraduate/
us-sfasu|31 Dec 2026|https://catalog.sfasu.edu/content.php?catoid=1&navoid=37
us-cua|31 Dec 2026||https://policies.catholic.edu/students/enrollment/admissionfull.html
us-calbaptist|31 Dec 2026|https://calbaptist.edu/admissions-aid/undergraduate/how-to-apply/|=
us-campbell|31 Dec 2026|https://www.campbell.edu/admissions/admissions-faq/
us-depauw|31 Dec 2026|https://www.depauw.edu/admission-aid/apply/|=
us-iwu|31 Dec 2026|https://www.iwu.edu/admissions/applications/index.html|=
us-ju|31 Dec 2026|https://www.ju.edu/admissions/undergraduate/faq.php|=
us-jwu|31 Dec 2026|https://catalog.jwu.edu/admissions/applying/|https://www.jwu.edu/admissions-aid/undergraduate-admissions/application-deadlines/
us-kean|31 Dec 2026|https://www.kean.edu/offices/admissions-0/freshman-application-instructions|=
us-jcu|31 Dec 2026|https://www.jcu.edu/admission-aid/undergraduate/how-to-apply/undergraduate|=
us-kettering|31 Dec 2026||https://catalog.kettering.edu/undergrad/admissions/
us-lasalle|31 Dec 2026|https://www.lasalle.edu/apply-to-la-salle/|=
us-linfield|31 Dec 2026||https://www.linfield.edu/admission/apply/dates-and-deadlines.html
us-loyno|31 Dec 2026||https://www.loyno.edu/admissions/how-apply/first-year-students/first-year-applicants
us-lesley|31 Dec 2026||https://ugahelp.lesley.edu/support/solutions/articles/4000180003-what-is-your-application-deadline-
us-lindenwood|31 Dec 2026||https://www.lindenwood.edu/admissions/international-admissions/admissions-requirements/
us-mville|31 Dec 2026|https://www.mville.edu/admissions-and-aid/admissions/first-year-admissions.php|=
us-marymount|31 Dec 2026||https://marymount.edu/Admissions/First-Year-Students/Admission-Reqirements
us-moravian|31 Dec 2026|https://www.moravian.edu/admissions/first-year|=
us-messiah|31 Dec 2026|https://www.messiah.edu/undergraduate-admissions/faqs/faqs/admissions-process|=
us-molloy|31 Dec 2026||https://www.molloy.edu/admissions-aid/first-year-admissions/faqs
us-minerva|31 Dec 2026|https://www.minerva.edu/faqs/
us-naz|31 Dec 2026||https://www2.naz.edu/admissions/international/
us-nku|31 Dec 2026|https://www.nku.edu/admissions-aid/choose-your-path/international/application-process/undergrad/index.html|=
us-nova|31 Dec 2026||https://undergrad.nova.edu/admissions/international/index.html
us-plu|31 Dec 2026|https://www.plu.edu/admission-international/apply/|=
us-odu|31 Dec 2026|https://www.odu.edu/admission/international/process/answers
us-owu|31 Dec 2026|https://www.owu.edu/admission/apply/international-students/how-to-apply/how-to-apply-first-year-students/|=
us-rider|31 Dec 2026|https://www.rider.edu/admissions/international/how-to-apply/undergraduate-students|=
us-regis|31 Dec 2026||https://www.regis.edu/admissions/first-year-students/how-to-apply/
us-radford|31 Dec 2026|https://www.radford.edu/admissions/freshmen/application-guidelines.html?mobile=true|=
us-pointpark|31 Dec 2026|https://www.pointpark.edu/admissions/undergraduate/fulltimeundergraduate/requirements/freshmen/index|=
us-sju|31 Dec 2026|https://www.sju.edu/admission/undergraduate/first-year|=
us-rowan|31 Dec 2026|https://www.rowan.edu/admissions/application-calendar-fees/|=
us-rwu|31 Dec 2026||https://www.rwu.edu/undergraduate/admission-aid/first-year-applicants
us-samford|31 Dec 2026|https://www.samford.edu/admission/apply|=
us-salve|31 Dec 2026||https://salve.edu/first-year-applicants
us-shu|31 Dec 2026|https://www.shu.edu/undergraduate-admissions/frequently-asked-questions.html|=
us-stetson|31 Dec 2026||https://www.stetson.edu/administration/admissions/application-types.php
us-stockton|31 Dec 2026|https://stockton.edu/admissions/international-admission-application.html
us-stedwards|31 Dec 2026|https://www.stedwards.edu/admission/international|=
us-jefferson|31 Dec 2026|https://www.jefferson.edu/admissions/undergraduate/first-year/apply.html|=
us-towson|31 Dec 2026|https://www.towson.edu/admissions/undergrad/freshmen/|=
us-tuskegee|31 Dec 2026||https://www.tuskegee.edu/admissions/Criteria-for-Freshmen.html
us-wwu|31 Dec 2026|https://admissions.wwu.edu/first-year/apply|=
us-widener|31 Dec 2026|https://www.widener.edu/admissions-aid/undergraduate-admissions/apply|=
us-willamette|31 Dec 2026|https://willamette.edu/admissions/apply/undergrad/|=
us-uiw|31 Dec 2026|https://www.uiw.edu/apply/
us-semo|31 Dec 2026|https://semo.edu/international/admissions/policies|=
us-nwmissouri|31 Dec 2026|https://www.nwmissouri.edu/admissions/international/apply.htm
us-uwsp|31 Dec 2026|https://www.uwsp.edu/admissions-aid/how-to-apply/international/|=
us-uww|31 Dec 2026||https://www.uww.edu/global-education/international-admissions
us-ccsu|31 Dec 2026|https://www.ccsu.edu/international-admissions/first-year-students|=
us-bridgew|31 Dec 2026|https://www.bridgew.edu/admissions/undergraduate/international-applicants
us-southernct|31 Dec 2026|https://www.southernct.edu/international-students
us-calpoly|31 Dec 2026||https://www.calpoly.edu/admissions/international-student/dates-and-deadlines
us-csun|31 Dec 2026|https://w2.csun.edu/admissions-financial-aid/how-to-apply/international-students/international-first-time-freshmen|=
us-cpp|31 Dec 2026|https://www.cpp.edu/admissions/international/app-checklist.shtml|=
us-calstatela|31 Dec 2026||https://www.calstatela.edu/admissions/fall-2027-admission-deadlines-undergraduates
us-csusm|31 Dec 2026||https://www.csusm.edu/global/admissions/ugadmiss/importantdeadlines.html
us-csuchico|31 Dec 2026||https://www.csuchico.edu/admissions/resources/undergraduate-deadlines.shtml
us-csuci|31 Dec 2026|https://www.csuci.edu/international/admissions/undergraduate.htm
us-csudh|31 Dec 2026|https://www.csudh.edu/future-students/international/application-checklist|=
us-csusb|31 Dec 2026|https://www.csusb.edu/international-education/international-admissions/steps-apply
us-csumb|31 Dec 2026|https://csumb.edu/admissions-aid/how-to-apply/international/
us-fullerton|31 Dec 2026||https://www.calstate.edu/apply/pages/application-dates-deadlines.aspx
us-macalester|31 Dec 2026||https://www.macalester.edu/admissions/deadlines/
us-lehigh|31 Dec 2026|https://www2.lehigh.edu/admissions/admissions-requirements|=
us-carleton|31 Dec 2026||https://www.carleton.edu/catalog/current/admissions/
us-richmond|31 Dec 2026||https://admission.richmond.edu/process/index.html
us-hmc|31 Dec 2026||https://hmc.edu/admission/apply/first-year-students/application-deadlines
us-lsu|31 Dec 2026|https://search.lsu.edu/admissions/apply/freshman.php|=
us-une|31 Dec 2026||https://www.une.edu/catalog/2025-2026/undergraduate/admissions|f
us-redlands|31 Dec 2026|https://www.redlands.edu/admissions-and-aid/international
us-mst|31 Dec 2026||https://catalog.mst.edu/undergraduate/generalinformation/admissionrequirements/
us-worcester|31 Dec 2026|https://www.worcester.edu/admissions-aid/international-applicants/
us-maryville|31 Dec 2026||https://www.maryville.edu/admissions/international/frequently-asked-questions/
us-evansville|31 Dec 2026||https://www.evansville.edu/intladmission/admission-requirements.cfm
us-umhb|31 Dec 2026|https://www.umhb.edu/admissions/international/international-admissions
us-truman|31 Dec 2026|https://www.truman.edu/admission-cost/apply-to-truman/international-students/
us-framingham|31 Dec 2026|https://www.framingham.edu/admissions-aid/admissions/undergraduate-admissions/international-applicants|=
us-fitchburgstate|31 Dec 2026||https://www.fitchburgstate.edu/admissions-and-aid/international-admissions
us-kutztown|31 Dec 2026|https://kutztown.edu/admissions/apply/international-admissions/how-to-apply-international/international-first-year.html|=
us-nsuok|31 Dec 2026|https://offices.nsuok.edu/international/UndergraduateAdmission.aspx|=
us-msudenver|31 Dec 2026|https://www.msudenver.edu/admissions/student-types/international-student/|=
us-apsu|31 Dec 2026|https://www.apsu.edu/international/admissions/undergraduate.php|=
us-utm|31 Dec 2026|https://catalog.utm.edu/content.php?catoid=21&navoid=586
us-usd|31 Dec 2026||https://www.usd.edu/Admissions-and-Aid/International-Admissions/Applying-for-International-Undergraduate-Admission
us-cnu|31 Dec 2026|https://cnu.edu/admission/freshman/howtoapply/regulardecision/|=
us-cbu|31 Dec 2026|https://www.cbu.edu/admissions-aid/application-resources/international/international-undergraduate-admissions/|=
us-alvernia|31 Dec 2026|https://www.alvernia.edu/admissions-aid/undergraduate-admissions/undergraduate-application-process
us-caldwell|31 Dec 2026||https://www.caldwell.edu/admissions/requirements/
us-carlow|31 Dec 2026||https://www.carlow.edu/admissions-aid/admissions/undergraduate-admissions/traditional-undergraduate/
us-canisius|31 Dec 2026|https://www.canisius.edu/admissions/undergraduate-admissions
us-cedarville|31 Dec 2026||https://www.cedarville.edu/admissions/admission-guidelines/admissions-timeline
us-bethel|31 Dec 2026|https://www.bethel.edu/undergrad/admissions/apply/first-year|=
us-bakeru|31 Dec 2026|https://www.bakeru.edu/admissions/international-students|=
us-aurora|31 Dec 2026|https://aurora.edu/admission/apply/index.html|=
us-augsburg|31 Dec 2026|https://www.augsburg.edu/international/apply/first-year/
us-champlain|31 Dec 2026|https://www.champlain.edu/admissions/undergraduate-admissions/how-to-apply/first-year-applicants|=
us-eckerd|31 Dec 2026|https://www.eckerd.edu/admissions/international/|=
us-colum|31 Dec 2026|https://www.colum.edu/admissions/requirements/freshman|=
us-emmanuel|31 Dec 2026|https://www.emmanuel.edu/admissions-aid/undergraduate/undergraduate-admissions/deadlines-requirements/application-requirements
us-whitworth|31 Dec 2026|https://whitworth.edu/cms/administration/admissions/international-students/admissions-process|=
us-hamline|31 Dec 2026|https://www.hamline.edu/admission-aid/admission/apply/international-undergraduate
us-pointloma|31 Dec 2026|https://www.pointloma.edu/undergraduate/admissions/checklists-deadlines|=
us-highpoint|31 Dec 2026||https://www.highpoint.edu/admissions/freshmen-admissions/
us-lipscomb|31 Dec 2026||https://lipscomb.edu/admissions/freshmen-admissions/freshmen-admission-requirements
us-cornellcollege|31 Dec 2026|https://www.cornellcollege.edu/admissions/apply-to-cornell/international/
us-norwich|31 Dec 2026|https://home.norwich.edu/on/admissions-aid/apply|=
us-berry|31 Dec 2026||https://berry.edu/admission/how-to-apply/first-year
us-ccad|31 Dec 2026|https://www.ccad.edu/admissions/applying-ccad/first-time-freshman
us-earlham|31 Dec 2026||https://earlham.edu/admissions/how-to-apply/
us-coa|31 Dec 2026|https://www.coa.edu/admissions/apply/
us-stevenson|31 Dec 2026|https://www.stevenson.edu/admissions-aid/how-apply/freshman-application-faq/|=
us-southwestern|31 Dec 2026||https://www.southwestern.edu/admission/application-faqs/
us-siena|31 Dec 2026|https://www.siena.edu/news/story/siena-university-is-now-free-to-apply/
us-stlawu|31 Dec 2026|https://stlawu.edu/admissions/apply|=
us-wtamu|31 Dec 2026|https://www.wtamu.edu/student-support/international-student-services/Applicants/INSTRUCTIONS%20TO%20APPLY/international-undergraduate.html
us-tamucc|31 Dec 2026|https://www.tamucc.edu/admissions/international-freshmen.php|=
us-siue|31 Dec 2026|https://www.siue.edu/admissions/international/how-to-apply/undergraduate.shtml
us-lamar|31 Dec 2026|https://www.lamar.edu/admissions/how-to-apply/international/international-undergraduate.html
us-twu|31 Dec 2026|https://catalog.twu.edu/undergraduate/admission-information/international-student/
us-suu|31 Dec 2026|https://www.suu.edu/international/undergraduate-admission-requirements.html|=
us-marshall|31 Dec 2026|https://www.marshall.edu/iss/frequently-asked-questions/international-admission-faqs/|=
us-nmu|31 Dec 2026||https://nmu.edu/internationalprograms/apply
us-wku|31 Dec 2026|https://www.wku.edu/international/application-checklist.pdf
us-findlay|31 Dec 2026|https://www.findlay.edu/admissions-aid/international-students/prospective-student/
us-ung|31 Dec 2026|https://ung.edu/undergraduate-admissions/how-to-apply/international-student.php
us-valdosta|31 Dec 2026||https://www.valdosta.edu/admissions/undergraduate/student-information/international-students.php
us-gcsu|31 Dec 2026|https://www.gcsu.edu/admissions/first-year|=
us-umes|31 Dec 2026|https://www.umes.edu/admissions/international-students/|=
us-umw|31 Dec 2026||https://www.umw.edu/admissions/international/checklist/
us-xula|31 Dec 2026|https://www.xula.edu/international-ed/applying-undergrad-students.html|=
us-r-umn|31 Dec 2026|https://r.umn.edu/admissions/admissions-overview/international-undergraduate-admissions/international-undergraduate|=
us-cwu|31 Dec 2026|https://www.cwu.edu/admissions-aid/apply/international.php
us-andrews|31 Dec 2026|https://www.andrews.edu/admissions/freshman/index.html|=
us-indstate|31 Dec 2026||https://catalog.indstate.edu/content.php?catoid=17&navoid=386
us-hillsdale|31 Dec 2026|https://www.hillsdale.edu/admissions-aid/admissions-2/application-process-2/|=
us-rollins|31 Dec 2026|https://www.rollins.edu/apply/
us-saic|31 Dec 2026|https://www.saic.edu/admissions/undergraduate/how-apply-freshman|=
us-mica|31 Dec 2026|https://www.mica.edu/applying-to-mica/apply/first-year-admission/|=
us-otis|31 Dec 2026|https://www.otis.edu/admissions-aid/undergraduate/apply.html|=
us-nyit|31 Dec 2026|https://catalog.nyit.edu/general_information/admissions_undergraduate|=
us-wit|31 Dec 2026|https://catalog.wit.edu/about-wentworth/admissions/undergraduate/|=
us-tcnj|31 Dec 2026|https://admissions.tcnj.edu/resources-for/international-applicants|=
us-newpaltz|31 Dec 2026|https://www.newpaltz.edu/admissions/freshmen.html|=
us-geneseo|31 Dec 2026||https://www.geneseo.edu/admissions/apply/
us-esf|31 Dec 2026||https://www.esf.edu/admissions/apply/first-year/index.php
us-oswego|31 Dec 2026|https://ww1.oswego.edu/international/undergraduate-applicants|=
us-buffalostate|31 Dec 2026|https://isss.buffalostate.edu/international-admissions|=
us-oneonta|31 Dec 2026|https://suny.oneonta.edu/admissions/international/undergraduate-applicants
us-plattsburgh|31 Dec 2026|https://www.plattsburgh.edu/admissions/international/get-started/index.html
us-cortland|31 Dec 2026|https://www2.cortland.edu/admissions/international/admissions-process-and-criteria/apply-now.dot|=
us-farmingdale|31 Dec 2026|https://www.farmingdale.edu/international-education/how-to-apply.shtml|=
us-sunypoly|31 Dec 2026|https://sunypoly.edu/admissions/apply/international-students.html
us-oldwestbury|31 Dec 2026|https://www.oldwestbury.edu/how-apply
us-potsdam|31 Dec 2026|https://www.potsdam.edu/admissions/apply/international
us-fredonia|31 Dec 2026|https://www.fredonia.edu/admissions-aid/international
us-goucher|31 Dec 2026|https://www.goucher.edu/become/apply/first-year-students|=
us-hws|31 Dec 2026|https://www.hws.edu/admissions/apply/first-year-applicants.aspx|=
us-guilford|31 Dec 2026|https://www.guilford.edu/admissions/high-school-students/apply|=
us-lclark|31 Dec 2026|https://college.lclark.edu/offices/admissions/apply/|=
us-kzoo|31 Dec 2026|https://admission.kzoo.edu/how-to-apply-2/first-year-students/|=
us-knox|31 Dec 2026||https://www.knox.edu/admission/apply-to-knox/first-year-applicants/when-to-apply
us-mcdaniel|31 Dec 2026|https://www.mcdaniel.edu/admissions-cost/undergraduate-admissions/first-year-student-admissions|=
us-muhlenberg|31 Dec 2026|https://muhlenberg.edu/admissions/applicationinstructions|=
us-millsaps|31 Dec 2026|https://millsaps.edu/apply-to-millsaps/prospective-students/|=
us-ursinus|31 Dec 2026||https://www.ursinus.edu/admission/applying/
us-ncf|31 Dec 2026|https://www.ncf.edu/admissions/first-year-students/|=
us-mcphs|31 Dec 2026||https://www.mcphs.edu/admission-and-aid/undergraduate-applicants/first-year-applicants
us-westmont|31 Dec 2026||https://www.westmont.edu/admissions-aid/first-year-students
us-wabash|31 Dec 2026|https://www.wabash.edu/admissions/apply|=
us-washcoll|31 Dec 2026||https://www.washcoll.edu/admissions/apply/Freshman/index.php
us-webb|31 Dec 2026||https://www.webb.edu/admissions-and-aid/how-to-apply/
us-smcm|31 Dec 2026|https://www.smcm.edu/admissions/how-to-apply/first-year-students/|=
us-anselm|31 Dec 2026|https://www.anselm.edu/admission/apply/first-year-applicants
us-saintmarys|31 Dec 2026||https://www.saintmarys.edu/admission-aid/first-year-students/apply
us-smcvt|31 Dec 2026|https://www.smcvt.edu/admission-aid/apply/first-year-students/|=
us-csus|31 Dec 2026|https://www.csus.edu/international-programs-global-engagement/application-admissions-process/undergraduate.html
us-evergreen|31 Dec 2026|https://www.evergreen.edu/admissions-and-aid/international-student/undergraduate-admissions
us-oit|31 Dec 2026|https://webadmin.oit.edu/admissions/international-students
us-albion|31 Dec 2026||https://www.albion.edu/admission/first-year/
us-beloit|31 Dec 2026|https://www.beloit.edu/live/blurbs/1172-admission-requirements-plans|=
us-alma|31 Dec 2026|https://www.alma.edu/frequently-asked-questions/|=
us-allegheny|31 Dec 2026|https://allegheny.edu/apply/|=
us-oglethorpe|31 Dec 2026|https://oglethorpe.edu/admission/apply/first-year/|=
us-transy|31 Dec 2026|https://www.transy.edu/admission/apply-now/
us-wittenberg|31 Dec 2026||https://www.wittenberg.edu/admission/international
us-stmarytx|31 Dec 2026||https://www.stmarytx.edu/admission/international-admission/
us-snhu|31 Dec 2026|https://campus.snhu.edu/student-life/international/admission
us-webster|31 Dec 2026|https://www.webster.edu/admissions/international/international-admission-process.php|=
us-oakland|31 Dec 2026||https://www.oakland.edu/futurestudents/apply/international/
us-niagara|31 Dec 2026||https://www.niagara.edu/admissions/international-admissions/
us-winthrop|31 Dec 2026|https://www.winthrop.edu/international/undergraduate-application-instructions.aspx
us-nccu|31 Dec 2026|https://www.nccu.edu/admissions/international-students|=
us-neiu|31 Dec 2026|https://www.neiu.edu/admissions/international-admissions/undergraduate-application-checklist
us-millersville|31 Dec 2026|https://www.millersville.edu/international/frequently-asked-questions.php|=
us-salisbury|31 Dec 2026|https://www.salisbury.edu/admissions/international-students/international-first-year.aspx
us-coe|31 Dec 2026||https://www.coe.edu/admission/first-year-students/apply-enroll
us-carthage|31 Dec 2026|https://www.carthage.edu/admissions/undergraduate-students/how-to-apply/|=
us-fortlewis|31 Dec 2026|https://www.fortlewis.edu/admission/first-year-students|=
us-flsouthern|31 Dec 2026||https://www.flsouthern.edu/admissions/undergraduate/first-years
us-flagler|31 Dec 2026|https://www.flagler.edu/admissions-aid/first-year
us-wilkes|31 Dec 2026|https://www.wilkes.edu/admissions/undergraduate-requirements/index.aspx|=
us-ycp|31 Dec 2026||https://www.ycp.edu/admissions/undergraduate-admissions/faq
us-wagner|31 Dec 2026|https://wagner.edu/admissions/undergrad/apply/appliprocfy/
us-roanoke|31 Dec 2026|https://www.roanoke.edu/admissions/how_to_apply|=
us-rmc|31 Dec 2026|https://www.rmc.edu/admissions-and-aid/how-to-apply/international/
us-collegeofidaho|31 Dec 2026||https://collegeofidaho.edu/apply/first-year/
us-ric|31 Dec 2026|https://www.ric.edu/admissions-financial-aid/undergraduate-admission/international-student-admission|=
us-keuka|31 Dec 2026||https://www.keuka.edu/apply
us-sage|31 Dec 2026|https://www.sage.edu/admission/undergraduate/|=
us-sciarc|31 Dec 2026|https://www.sciarc.edu/admissions/apply/undergraduate-programs/first-year-applicants|=
us-whittier|31 Dec 2026|https://www.whittier.edu/admission/applying/firstyear|=
us-simpson|31 Dec 2026|https://simpson.edu/admissions-aid/undergraduate-admissions/first-year/
us-westminster|31 Dec 2026||https://www.westminster.edu/admissions/admissions-deadlines.cfm
us-mcad|31 Dec 2026|https://www.mcad.edu/admissions-aid/undergraduate-admissions-and-aid/application-checklist
us-montserrat|31 Dec 2026|https://www.montserrat.edu/admissions/apply/|=
us-lcad|31 Dec 2026|https://www.lcad.edu/bfa-application-dates/|=
us-hollins|31 Dec 2026|https://www.hollins.edu/admission-aid/|=
us-mercy|31 Dec 2026|https://ug.catalog.mercy.edu/admissions/undergraduate|=
us-csulb|31 Dec 2026|https://www.csulb.edu/enrollment-services/key-dates-and-deadlines|=
us-csub|31 Dec 2026||https://www.csub.edu/isp/earn-a-degree/dates-and-deadlines.shtml
us-csueastbay|31 Dec 2026|https://www.csueastbay.edu/iao/how-to-apply/apply-for-admission.html|=
us-sonoma|31 Dec 2026||https://admissions.sonoma.edu/application-deadlines
us-humboldt|31 Dec 2026|https://www.humboldt.edu/international-students/prospective-students/undergraduate|=
us-mercer|31 Dec 2026||https://undergrad.mercer.edu/first-year-admissions/
us-marist|31 Dec 2026||https://www.marist.edu/admission/undergraduate/apply
us-fdu|31 Dec 2026|https://portal.fdu.edu/academic/undergraduate-studies-bulletin/admissions.pdf|=
us-emich|31 Dec 2026|https://www.emich.edu/admissions/documents/emu-undergraduate-admission-application-information.pdf|=
us-gcu|31 Dec 2026|https://www.gcu.edu/admissions/undergraduate
us-curry|31 Dec 2026|https://www.curry.edu/admission-and-aid/undergraduate-admission/apply|=
us-ccsdetroit|31 Dec 2026||https://ccsdetroit.edu/admissions/undergraduate-admissions/general-timeline
us-aquinas|31 Dec 2026|https://www.aquinas.edu/admissions/undergraduate/requirements.html|=
us-acphs|31 Dec 2026||https://acphs.edu/admissions/apply-first-year-student
us-albright|31 Dec 2026||https://www.albright.edu/admission-and-aid/first-year
us-wingate|31 Dec 2026|https://www.wingate.edu/admissions/undergraduate-admissions|=
us-westminsteru|31 Dec 2026|https://westminsteru.edu/admissions/international-admissions/index.html|=
us-yu|31 Dec 2026|https://www.yu.edu/sites/default/files/inline-files/Admissions%20Wilf-24-26_0.pdf
us-wne|31 Dec 2026||https://wne.edu/become-a-student/apply/index.cfm
us-saintpeters|31 Dec 2026|https://www.saintpeters.edu/undergraduate-admission/applying-to-saint-peters/freshman/
us-saintleo|31 Dec 2026||https://www.saintleo.edu/admissions/first-time-students
us-georgefox|31 Dec 2026||https://www.georgefox.edu/college-admissions/apply/freshman.html
us-seu|31 Dec 2026||https://seu.edu/about/faqs/
us-drury|31 Dec 2026|https://www.drury.edu/admission/apply-to-drury-university/
us-elmhurst|31 Dec 2026|https://www.elmhurst.edu/admission/first-year-students/how-to-apply/|=
us-desales|31 Dec 2026|https://www.desales.edu/admissions/undergrad-admission|=
us-daemen|31 Dec 2026||https://www.daemen.edu/admissions/first-year-admissions/first-year-admissions-requirements-and-application-deadlines
us-bridgewater|31 Dec 2026|https://www.bridgewater.edu/admissions-aid/apply/first-year-students/|=
us-floridapoly|31 Dec 2026||https://floridapoly.edu/admissions/undergraduate/
us-eiu|31 Dec 2026|https://www.eiu.edu/international/undergraduate_checklist.php|=
us-eou|31 Dec 2026|https://www.eou.edu/admissions/international-requirements/
us-govst|31 Dec 2026|https://www.govst.edu/international-admissions
us-moreheadstate|31 Dec 2026||https://www.moreheadstate.edu/admissions/howtoapply/international/
us-mssu|31 Dec 2026|https://admissions.mssu.edu/international-incoming-students.php
us-frostburg|31 Dec 2026||https://www.frostburg.edu/admissions-and-cost/undergraduate/apply/international-students.php
us-wcsu|31 Dec 2026|https://catalogs.wcsu.edu/ugrad/admission-to-western/|=
us-plymouth|31 Dec 2026||https://www.plymouth.edu/admissions/undergraduate/international-students
us-crk-umn|31 Dec 2026||https://crk.umn.edu/admissions/international-students
us-cau|31 Dec 2026||https://www.cau.edu/admissions/undergraduate-admissions
us-su|31 Dec 2026|https://www.su.edu/admissions/future-first-year/application-information/|=
us-lynchburg|31 Dec 2026||https://lynchburg.edu/undergraduate-admission
us-ohiodominican|31 Dec 2026||https://www.ohiodominican.edu/admissions/undergraduate/how-to-apply/faq.html
us-misericordia|31 Dec 2026|https://www.misericordia.edu/admissions/admissions/admissions-faqs|=
us-francis|31 Dec 2026||https://www.francis.edu/admissions/how-to-apply
us-mckendree|31 Dec 2026|https://www.mckendree.edu/admission/info/undergraduate/index.php
us-husson|31 Dec 2026||https://www.husson.edu/admissions/faq
us-lasell|31 Dec 2026||https://lasell.edu/admissions/undergraduate-admission/faq.html
us-cui|31 Dec 2026||https://www.cui.edu/admissions/undergraduate/apply/first-year|f
us-cuchicago|31 Dec 2026|https://www.cuchicago.edu/admission-aid/apply-to-concordia/undergraduate/high-school-students/|=
us-tlu|31 Dec 2026|https://www.tlu.edu/admissions/faqs/|=
us-dbu|31 Dec 2026|https://www.dbu.edu/undergraduate/admissions/
us-georgian|31 Dec 2026|https://georgian.edu/admissions/faq/|=
us-albertus|31 Dec 2026||https://www.albertus.edu/undergraduate-degrees/apply-for-admission/faqs
us-centenary|31 Dec 2026|https://www.centenary.edu/admission/how-to-apply/|=
us-felician|31 Dec 2026|https://felician.edu/admissions/undergraduate-admissions/|=
us-delval|31 Dec 2026||https://delval.edu/admission-aid/undergraduate/apply
us-immaculata|31 Dec 2026|https://catalog.immaculata.edu/undergraduate-catalog/admissions/application/
us-cedarcrest|31 Dec 2026|https://www.cedarcrest.edu/admissions-and-aid/undergraduate-admissions/how-to-apply/
us-trine|31 Dec 2026|https://www.trine.edu/admission-aid/undergraduate-admission.aspx|=
us-madonna|31 Dec 2026|https://www.madonna.edu/admissions/faq/|=
us-tiffin|31 Dec 2026|https://www.tiffin.edu/admissions/international-students/admission-requirements/|=
us-csp|31 Dec 2026|https://www.csp.edu/admissions/resources-for-families-and-high-school-counselors/|=
us-dom|31 Dec 2026||https://dom.edu/admission/undergraduate/freshmen/how-apply
us-nsu|31 Dec 2026|https://www.nsu.edu/Admissions-Aid/Apply-to-NSU/International-Students/files/International-Freshmen.aspx
us-converse|31 Dec 2026|https://www.converse.edu/admissions/undergraduate/international-students/|=
us-coker|31 Dec 2026|https://www.coker.edu/admissions/
us-quincy|31 Dec 2026||https://www.quincy.edu/admissions/how-to-apply/
us-evangel|31 Dec 2026|https://www.evangel.edu/future-students/admissions/freshmen-criteria/
us-rockhurst|31 Dec 2026|https://www.rockhurst.edu/apply
us-roberts|31 Dec 2026||https://www.roberts.edu/admissions/traditional-undergraduate-admissions/freshman-admissions/
us-houghton|31 Dec 2026|https://www.houghton.edu/undergraduate-fact-sheet/
us-emu|31 Dec 2026||https://emu.edu/admissions/international-students/
us-cottey|31 Dec 2026||https://cottey.edu/frequently-asked-questions/
us-bw|31 Dec 2026||https://www.bw.edu/undergraduate-admission/important-dates/
us-utpb|31 Dec 2026|https://utpb.edu/admissions-aid/apply-to-ut-permian-basin/international-student
us-uscupstate|31 Dec 2026|https://uscupstate.edu/admissions/international-students/
us-iusb|31 Dec 2026|https://admissions.iusb.edu/apply/international.html|=
us-angelo|31 Dec 2026|https://www.angelo.edu/life-on-campus/explore/center-for-international-studies/apply/
us-haverford|31 Dec 2026||https://www.haverford.edu/admission/applying/application-timeline
us-lawrence|31 Dec 2026|https://lawrence.edu/admissions/apply|=
us-juniata|31 Dec 2026||https://www.juniata.edu/admission/apply/
us-hendrix|31 Dec 2026||https://via.hendrix.edu/admission-aid/first-time-students/
us-hult|31 Dec 2026||https://www.hult.edu/undergraduate/admissions/
us-brockport|31 Dec 2026|https://www.brockport.edu/admissions/international-student/
us-ramapo|31 Dec 2026|https://www.ramapo.edu/undergraduate/international/admission-requirements/
us-nmt|31 Dec 2026|https://www.nmt.edu/studentaffairs/intlprograms/intlstudents/faq.php
us-maritime|31 Dec 2026|https://www.maritime.edu/undergraduate-admissions/apply/international/first-year|=
us-csufresno|31 Dec 2026|https://cge.fresnostate.edu/international/future/undergrad/index.html|=
us-csustan|31 Dec 2026||https://www.csustan.edu/undergrad/dates-deadlines
us-massart|31 Dec 2026|https://massart.edu/admissions/first-time-undergraduates/how-to-apply/|=
us-lfc|31 Dec 2026||https://www.lakeforest.edu/admissions/apply
us-cofc|31 Dec 2026|https://charleston.edu/admission/apply/undergraduate/index.php|=
us-hanover|31 Dec 2026|https://www.hanover.edu/admission/international/apply/|=
us-utahtech|31 Dec 2026|https://international.utahtech.edu/prospective-application-information/
us-roosevelt|31 Dec 2026|https://www.roosevelt.edu/admission/international
us-rmu|31 Dec 2026|https://www.rmu.edu/admissions/international/requirements|=
us-northcentralcollege|31 Dec 2026||https://www.northcentralcollege.edu/admissions/apply/freshman-applicants
us-csbsju|31 Dec 2026|https://www.csbsju.edu/admission/apply/
us-snc|31 Dec 2026||https://snc.edu/admission/how-to-apply/first-year-students.html
us-loras|31 Dec 2026|https://loras.edu/undergraduate-admission/
us-greensboro|31 Dec 2026||https://www.greensboro.edu/admissions/admissions-faq/
us-presby|31 Dec 2026||https://www.presby.edu/admissions/first-year-students/
us-meredith|31 Dec 2026|https://www.meredith.edu/first-year/first-year-admission-requirements/
us-warren-wilson|31 Dec 2026||https://www.warren-wilson.edu/admission/international-students/international-student-admissions/|f
us-sbc|31 Dec 2026|https://www.sbc.edu/admissions/apply/first-year/
us-shc|31 Dec 2026|https://www.shc.edu/admissions-aid/admissions/admissions-faqs/
us-regiscollege|31 Dec 2026|https://www.regiscollege.edu/admission-and-aid/undergraduate-admission/apply-now|=
us-nec|31 Dec 2026|https://www.nec.edu/admission/undergraduate-admissions|=
us-depaul|31 Dec 2026||https://www.depaul.edu/admission/undergraduate-admission/deadlines
us-bellarmine|31 Dec 2026||https://www.bellarmine.edu/admissions/deadlines.php
us-udc|31 Dec 2026||https://www.udc.edu/admissions/faq
us-stthom|31 Dec 2026|https://catalog.stthom.edu/admission-of-undergraduate-international-students
us-csupueblo|31 Dec 2026|https://www.csupueblo.edu/admissions/prospective-students/international-students/admissions-requirements.html|=
us-clayton|31 Dec 2026|https://clayton.edu/admissions/undergrad/international|=
us-centralstate|31 Dec 2026||https://www.centralstate.edu/international-student-admissions
us-msubillings|31 Dec 2026|https://www.msubillings.edu/internationalstudies/admissions/admissions.htm|=
us-missouriwestern|31 Dec 2026|https://www.missouriwestern.edu/global/international-admissions-2/|=
us-usca|31 Dec 2026|https://www.usca.edu/admissions/admission-types/international/
us-westfield-ma|31 Dec 2026||https://www.westfield.ma.edu/admissions/first-year
us-wpunj|31 Dec 2026|https://www.wpunj.edu/admissions/undergraduate/freshman-students.html|=
us-easternct|31 Dec 2026|https://www.easternct.edu/admissions/apply/apply-first-year.html
us-esu|31 Dec 2026|https://www.esu.edu/admission-aid/undergraduate-admissions/freshman-students/how-to-apply.php
us-msmary|31 Dec 2026|https://msmary.edu/undergraduate-applications.html|=
us-anderson|31 Dec 2026||https://anderson.edu/start-your-story/international-undergraduate-application-process/
us-onu|31 Dec 2026||https://www.onu.edu/admissions-aid/apply-onu
us-msj|31 Dec 2026||https://msj.edu/admission/international-students/index.html
us-cornerstone|31 Dec 2026||https://cornerstone.edu/admissions/undergraduate-international-students
us-northwood|31 Dec 2026|https://international.northwood.edu/admissions/how-to-apply/
us-avemaria|31 Dec 2026||https://www.avemaria.edu/admissions/admissions-process
us-mc|31 Dec 2026||https://www.mc.edu/admissions/undergraduate/process
us-belhaven|31 Dec 2026|https://www.belhaven.edu/admission/undergrad/apply/|=
us-dillard|31 Dec 2026|https://www.dillard.edu/admissions-aid/admission-requirements/international-students/|=
us-neumann|31 Dec 2026|https://www.neumann.edu/cge/international-admissions-undergrad|=
us-ndm|31 Dec 2026||https://ndm.edu/admissions/international-students/
us-captechu|31 Dec 2026|https://captechu.edu/admissions/undergraduate|=
us-woodbury|31 Dec 2026|https://woodbury.edu/admissions/undergraduate-admission/how-to-apply/|=
us-vanguard|31 Dec 2026||https://www.vanguard.edu/admissions/undergraduate/how-to-apply|f
us-malone|31 Dec 2026||https://www.malone.edu/admissions-and-aid/undergraduate-admissions/
us-huntington|31 Dec 2026|https://www.huntington.edu/application-process-undergraduate|=
us-bluffton|31 Dec 2026||https://www.bluffton.edu/admissions/apply/
us-lcu|31 Dec 2026||https://lcu.edu/admissions/important-dates
us-lr|31 Dec 2026|https://www.lr.edu/admission-and-aid/undergraduate-admission/apply|=
us-methodist|31 Dec 2026||https://www.methodist.edu/admissions-aid/undergraduate/first-year-students/
us-jcsu|31 Dec 2026|https://www.jcsu.edu/admissions/freshman-admissions
us-ngu|31 Dec 2026|https://www.ngu.edu/admissions/how-to-apply/international/
us-nebrwesleyan|31 Dec 2026||https://www.nebrwesleyan.edu/admissions/international-student/admissions-process
us-chaminade|31 Dec 2026|https://chaminade.edu/admissions/first-year-students/admission-requirements-deadlines/|=
us-alaskapacific|31 Dec 2026||https://www.alaskapacific.edu/admissions-aid/applying-to-apu/|f
us-elms|31 Dec 2026|https://www.elms.edu/apply/
us-sfc|31 Dec 2026||https://www.sfc.edu/admissions-aid/firstyear
us-sbu|31 Dec 2026||https://www.sbu.edu/admissions/international-students
us-schreiner|31 Dec 2026|https://schreiner.edu/admissions/apply/international-students/
us-walsh|31 Dec 2026|https://www.walsh.edu/undergrad-admissions-faqs.html|=
us-hiram|31 Dec 2026|https://www.hiram.edu/admissions-aid/international-students/international-application-process/|=
us-goshen|31 Dec 2026||https://goshen.edu/admissions-aid/international-admissions
us-carroll|31 Dec 2026||https://www.carroll.edu/admission-aid/apply/international-students
us-msoe|31 Dec 2026|https://www.msoe.edu/visit-and-apply/
us-edgewood|31 Dec 2026|https://www.edgewood.edu/admissions/how-to-apply/international-admissions/|=
us-sandiego|31 Dec 2026||https://www.sandiego.edu/admission-and-aid/undergraduate/apply/
us-stephens|31 Dec 2026|https://stephens.edu/admissions-aid/how-to-apply/|=
us-sbuniv|31 Dec 2026|https://www.sbuniv.edu/admissions/international-students.php
us-hastings|31 Dec 2026|https://www.hastings.edu/admissions/apply-to-hastings/international-students/|=
us-menlo|31 Dec 2026|https://menlo.edu/admissions-financial-aid/admissions-freshmen
us-pct|31 Dec 2026|https://www.pct.edu/admissions/international|=
us-pennwest|31 Dec 2026|https://www.pennwest.edu/admissions/international/undergraduate.php|=
us-slc|31 Dec 2026||https://www.sarahlawrence.edu/admission/apply/deadlines.html
us-uncc|31 Dec 2026|https://admissions.charlotte.edu/apply/international-students/first-year-admission/
us-ringling|31 Dec 2026|https://www.ringling.edu/admissions/apply/admission-requirements/
us-arcadia|31 Dec 2026||https://www.arcadia.edu/admissions/international/
us-shawnee|31 Dec 2026|https://shawnee.edu/admissions/international/application.html|=
us-lander|31 Dec 2026||https://www.lander.edu/admissions/undergraduate/international-students/how-to-apply.html
us-andersonuniversity|31 Dec 2026|https://andersonuniversity.edu/admission-enrollment/undergraduate/international-undergraduate/
us-augie|31 Dec 2026|https://www.augie.edu/international-programs/prospective-international-students/international-student-application-process
us-stkate|31 Dec 2026|https://www.stkate.edu/admission-and-aid/international-students/international-application-instructions
us-css|31 Dec 2026||https://www.css.edu/admissions-and-aid/admissions-information/international-students/
us-heidelberg|31 Dec 2026||https://www.heidelberg.edu/admission-aid/international-students/international-admission-requirements
us-millikin|31 Dec 2026||https://millikin.edu/admission/admission-information/international-students/how-apply-international-student
us-chatham|31 Dec 2026||https://www.chatham.edu/admission-and-aid/undergraduate/admission-info/international.html
us-obu|31 Dec 2026|https://obu.edu/apply.php
us-northwestu|31 Dec 2026|https://www.northwestu.edu/international/apply
us-indwes|31 Dec 2026|https://www.indwes.edu/admissions/campus/
us-vaughn|31 Dec 2026||https://www.vaughn.edu/admissions-aid/academics/undergraduate-admissions/
us-elmira|31 Dec 2026||https://www.elmira.edu/admissions/undergraduate-admissions/international-admissions/international-undergraduate-students
us-hartwick|31 Dec 2026|https://www.hartwick.edu/admissions/ways-to-apply/international-students/
us-alfredstate|31 Dec 2026||https://alfredstate.edu/international
us-tamuc|31 Dec 2026||https://www.etamu.edu/international/undergrad/apply/
us-uhv|31 Dec 2026|https://www.tamuv.edu/international/undergraduate-admissions/freshman-requirements/
us-cumberland|31 Dec 2026||https://www.cumberland.edu/admissions/steps-to-apply/
us-ksu|31 Dec 2026|https://catalog.k-state.edu/content.php?catoid=60&navoid=12141|=
us-marietta|31 Dec 2026|https://www.marietta.edu/future-students|=
us-scsu|31 Dec 2026||https://scsu.edu/admissions/admissions_policies.php
us-ben|31 Dec 2026|https://catalog.ben.edu/mesa-undergraduate/admissions/international-admission/|=
us-etbu|31 Dec 2026|https://www.etbu.edu/admissions/apply/steps-apply
us-columbiasc|31 Dec 2026|https://www.columbiasc.edu/admissions/how-apply/undergraduate-admissions|=
us-wilmington|31 Dec 2026|https://www.wilmington.edu/admission/first-year-students|=
us-indianatech|31 Dec 2026|https://international.indianatech.edu/about/contact/faq/|=
us-benedictine|31 Dec 2026|https://coursecatalog.benedictine.edu/undergraduate-admission-policies/|=
us-masters|31 Dec 2026||https://www.masters.edu/admissions-aid/undergraduate-admissions/|f
us-moore|31 Dec 2026|https://moore.edu/faq/|=
us-pcad|31 Dec 2026|https://pcad.edu/apply/first-year/|=
us-covenant|31 Dec 2026|https://covenant.edu/admissions/apply.html|=
us-salem|31 Dec 2026|https://www.salem.edu/admissions/international/
us-pfeiffer|31 Dec 2026|https://www.pfeiffer.edu/admissions/undergraduate-admissions/|=
us-brevard|31 Dec 2026|https://brevard.edu/apply-for-admission/
us-belmontabbeycollege|31 Dec 2026|https://belmontabbeycollege.edu/admissions/
us-montreat|31 Dec 2026|https://www.montreat.edu/on-campus/international/|=
us-kwc|31 Dec 2026|https://kwc.edu/admissions/first-year/how-to-apply/|=
us-trevecca|31 Dec 2026|https://www.trevecca.edu/en-us/freshman-application|=
us-shepherd|31 Dec 2026|https://www.shepherd.edu/admissions/first-time-freshmen|=
us-morrisville|31 Dec 2026|https://www.morrisville.edu/explore/admissions/freshman-admissions|=
us-cobleskill|31 Dec 2026|https://www.cobleskill.edu/admissions/freshman-admissions.aspx
us-canton|31 Dec 2026|https://www.canton.edu/admissions/faq.html|=
us-delhi|31 Dec 2026|https://www.delhi.edu/admission/apply/international/how-to-apply.php|=
us-gac|31 Dec 2026||https://gustavus.edu/admission/apply/international.php
us-gordon|31 Dec 2026||https://gordon.edu/apply
us-hsc|31 Dec 2026||https://www.hsc.edu/admission-and-financial-aid/apply/international-student-applicant
us-austincollege|31 Dec 2026||https://www.austincollege.edu/admission/apply
us-csu|31 Dec 2026|https://www.csu.edu/admissions/undergraduate/international_students.htm|=
us-coppin|31 Dec 2026||https://www.coppin.edu/admissions/international-student-admissions
us-savannahstate|31 Dec 2026|https://savannahstate.edu/undergraduate/international/
us-ecsu|31 Dec 2026|https://ecsu.edu/admissions/international-students/|=
us-mountsaintvincent|31 Dec 2026||https://mountsaintvincent.edu/admission/undergraduate-college-admission/apply-international-students/application-checklist-and-timeline/
us-concord|31 Dec 2026|https://www.concord.edu/admissions/undergraduate-students/faqs|=
us-ecok|31 Dec 2026|https://mcnew.ecok.edu/international/index.php
us-graceland|31 Dec 2026||https://www.graceland.edu/admissions-aid/international-admissions/
us-life|31 Dec 2026|https://www.life.edu/admissions/ug-admissions/
us-marianuniversity|31 Dec 2026||https://www.marianuniversity.edu/admission/international-students/
us-mvnu|31 Dec 2026||https://mvnu.edu/admissions/on-campus/international-students/
us-na|31 Dec 2026|https://www.na.edu/admissions/international/
us-sau|31 Dec 2026|https://sau.edu/admissions/international-students/undergraduate-requirements/
us-western|31 Dec 2026||https://western.edu/admissions/application-information/international-students/
us-catawba|31 Dec 2026||https://undergrad.catalog.catawba.edu/admissions/deadlines
us-kcai|31 Dec 2026||https://www.kcai.edu/admissions-aid/international-student/
us-lyon|31 Dec 2026|https://www.lyon.edu/international-student-info
us-msmc|31 Dec 2026|https://www.msmc.edu/admissions-aid/international-admissions/
us-ursuline|31 Dec 2026|https://www.ursuline.edu/admission/for-international-students/admission-requirements
us-villa|31 Dec 2026|https://www.villa.edu/admissions/international-students/
us-wlc|31 Dec 2026|https://www.wlc.edu/admissions/undergraduate/international-students.html|=
us-jewell|31 Dec 2026||https://jewell.edu/join/international-applicants
us-uno|31 Dec 2026||https://www.lsuneworleans.edu/admissions/deadlines
us-smumn|31 Dec 2026|https://www.smumn.edu/admissions/international-students/undergraduate/apply/|=
us-lssu|31 Dec 2026|https://www.lssu.edu/admissions/how-to-apply/international-students/
us-stfrancis|31 Dec 2026|https://stfrancis.edu/admissions-aid/intl-student-admission-requirements/undergraduate/
us-vermontstate|31 Dec 2026||https://vermontstate.edu/admission/how-to-apply/undergraduate-application-information/
us-keystone|31 Dec 2026||https://www.keystone.edu/admissions/undergraduate/international/
us-carolinau|31 Dec 2026|https://carolinau.edu/admissions/international-students
us-bvu|31 Dec 2026||https://www.bvu.edu/en/undergraduate-on-campus/how-to-apply/international-students
us-concordia|31 Dec 2026||https://www.concordia.edu/admissions/international-students/international-students-faq.html
us-davenport|31 Dec 2026||https://www.davenport.edu/international/student-services/deadlines
us-faulkner|31 Dec 2026|https://www.faulkner.edu/international-students-admissions/
us-midway|31 Dec 2026|https://www.midway.edu/admissions/international/undergraduate.html
us-muskingum|31 Dec 2026||https://www.muskingum.edu/admission/internationalprograms/apply
us-mountmarty|31 Dec 2026|https://www.mountmarty.edu/admission/undergraduate-students/international-students/admission-and-enrollment/|=
us-stmartin|31 Dec 2026||https://www.stmartin.edu/admissions-financial-aid/undergraduate/applying-saint-martins
us-sxu|31 Dec 2026||https://www.sxu.edu/admission/international/index.html
us-simpsonu|31 Dec 2026|https://simpsonu.edu/admissions/international-student-admissions/
us-vinu|31 Dec 2026|https://www.vinu.edu/international-students/apply-now.html|=
us-wau|31 Dec 2026||https://www.wau.edu/admissions-aid/admission/international-students/international-students-admissions-procedures/
us-peace|31 Dec 2026||https://peace.edu/future-students/international-student/
us-cord|31 Dec 2026||https://www.concordiacollege.edu/admission/international-students/how-to-apply/
us-culver|31 Dec 2026|https://culver.edu/admissions/international-students/|=
us-defiance|31 Dec 2026||https://copyright.defiance.edu/admissions/international/timeline.html
us-mcpherson|31 Dec 2026||https://www.mcpherson.edu/admissions/requirements/
us-mainemaritime|31 Dec 2026|https://mainemaritime.edu/undergraduate-catalog/admissions/|=
us-pnca|31 Dec 2026||https://pnca.willamette.edu/admissions/international/
us-paulsmiths|31 Dec 2026|https://www.paulsmiths.edu/apply-for-admission/international-applicants/
us-sjc|31 Dec 2026|https://www.sjc.edu/admissions-and-aid/undergraduate/apply/international-students|=
us-wesleyan-college|31 Dec 2026|https://www.wesleyancollege.edu/admission/undergraduate/international/international-students-program-home.cfm
us-wilson|31 Dec 2026||https://wilson.edu/international-student-application-information
us-wcmo|31 Dec 2026|https://www.wcmo.edu/homepage-files/International-Student-Checklist.pdf
us-claflin|31 Dec 2026|https://www.claflin.edu/admissions-aid/how-to-apply/international-students|=
us-alasu|31 Dec 2026|https://www.alasu.edu/admissions/international-students.php|=
us-desu|31 Dec 2026|https://desu.edu/admissions/undergraduate-students
us-lincoln|31 Dec 2026|https://www.lincoln.edu/admissions/undergraduate/apply/international/index.html|=
us-fisher|31 Dec 2026|https://www.fisher.edu/admissions-aid/international-admissions/undergraduate-international|=
us-colby-sawyer|31 Dec 2026||https://www.colby-sawyer.edu/admissions/apply/international-applications
us-franklincollege|31 Dec 2026|https://franklincollege.edu/admissions-aid/apply/how-to-apply-as-an-international-student/
us-mitchell|31 Dec 2026|https://mitchell.edu/apply-now/
us-thiel|31 Dec 2026||https://www.thiel.edu/admissions
us-prescott|31 Dec 2026||https://prescott.edu/admissions/undergraduate-admissions/
us-landmark|31 Dec 2026|https://www.landmark.edu/admissions/apply-now|=
us-swarthmore|31 Dec 2026|https://www.swarthmore.edu/admissions-aid/application-materials-deadlines|=
us-colby|31 Dec 2026||https://afa.colby.edu/apply/dates-and-deadlines/
us-reed|31 Dec 2026||https://www.reed.edu/admission-aid/how-to-apply/
us-gettysburg|31 Dec 2026||https://www.gettysburg.edu/admissions-aid/undergraduate/ed-ea-rd
us-providence|31 Dec 2026|https://admission.providence.edu/apply/|=
us-lemoyne|31 Dec 2026||https://www.lemoyne.edu/admission-financial-aid/undergraduate-admission/
us-jwu-ity-providence|31 Dec 2026|https://catalog.jwu.edu/admissions/applying/|https://www.jwu.edu/admissions-aid/undergraduate-admissions/application-deadlines/
us-indiana-university-indianapolis|31 Dec 2026||https://indianapolis.iu.edu/admissions/apply/dates/
us-ups|31 Dec 2026||https://www.pugetsound.edu/admission/international-students/first-year-international-students
us-whitman|31 Dec 2026||https://www.whitman.edu/admission-and-aid/applying-to-whitman/first-year-students
us-ship|31 Dec 2026|https://www.ship.edu/admissions/international/international-applications/international-undergraduate-admissions/|=
us-merrimack|31 Dec 2026|https://www.merrimack.edu/admission/undergraduate/application-process/|=
us-iona|31 Dec 2026|||f
us-ncat|31 Dec 2026||https://www.ncat.edu/admissions/undergraduate/dates-and-deadlines.php
us-hamptonu|31 Dec 2026|https://home.hamptonu.edu/admissions/freshmen/|=
us-wou|31 Dec 2026|https://wou.edu/admission/apply/|=
us-umf-maine|31 Dec 2026|https://farmington.edu/admissions-aid/apply/|=
us-ehc|31 Dec 2026||https://www.emoryhenry.edu/admission/how-to-apply/international/
us-suffolk|31 Dec 2026|https://www.suffolk.edu/-/media/suffolk/documents/undergraduate-admission/apply/freshman-paper-application_accessiblepdf.pdf?la=en&hash=20F76246054A18210E9D8441A6443256B2E223AF
us-geneva|31 Dec 2026|https://apply.geneva.edu/portal/parents?cmd=important_dates
us-dean|31 Dec 2026|https://www.dean.edu/admissions/apply-now/|=
us-spalding|31 Dec 2026|https://spalding.edu/admissions/
`.trim().split('\n').map(r=>{const[i,on,f,d,n]=r.split('|');return[i,{on,f:f||'',d:d=='='?f:d||'',none:/n/.test(n||''),nofee:/f/.test(n||'')}]}));
// What a university's own page says wins over the Common App table.
const FIXES={"asu":{"d":[["2027-01-15","Priority deadline","main"]],"roll":"It takes applications after the priority deadline while places remain"},
"pit":{"d":[["2027-02-01","Scholarship deadline","main"]],"roll":"Rolling. It sets no final deadline"},
"us-utd":{"d":[["2026-12-01","Priority deadline","early"],["2027-05-01","Regular deadline","main"]],"roll":null},
"us-utexas":{"d":[["2026-10-15","Early Action","ea"],["2026-12-01","Regular Decision","main"]],"w":"no","t":"It gives no fee waivers to international students."},
"us-uw":{"w":"us","t":"The fee waiver is only for US first-year applicants."},
"us-gatech":{"d":[["2026-10-15","Early Action 1, Georgia students only","ea"],["2026-11-02","Early Action 2","ea2"],["2027-01-06","Regular Decision","main"]]},
"us-rpi":{"f":70,"t":"It was free until 1 December 2026. Now it costs US$70."},
"us-ucf":{"d":[["2026-10-15","Early Action","ea"],["2027-05-01","Regular Decision","main"]],"roll":null},
"us-fsu":{"d":[["2026-10-15","Early Decision, US students only","ed"],["2026-10-15","Early Action, Florida residents only","ea"],["2026-12-01","Regular Decision","main"],["2027-03-01","Rolling deadline","late"]]},
"us-uiowa":{"d":[["2026-11-02","Early Action","ea"],["2027-02-01","Regular Decision","main"]],"t":"The fee waiver is only for students graduating from a US high school."},
"us-wfu":{"d":[["2026-11-15","Early Decision","ed"],["2026-11-15","Early Action, first-generation students only","ea"],["2027-01-01","Early Decision II","ed2"],["2027-01-01","Regular Decision","main"]]},
"us-vanderbilt":{"w":"us","t":"The fee waiver is only for US citizens and eligible non-citizens."},
"us-iastate":{"w":"no","t":"It gives no fee waivers to international students."},
"us-binghamton":{"w":"no","t":"It gives no fee waivers to international students. Its page for international students gives 15 March as the last date, but the Common App says 15 January, so aim for January.","d":[["2026-11-01","Early Action","ea"],["2027-01-15","Regular Decision","main"],["2027-03-15","Last date for international students","late"]]},
"us-albany":{"d":[["2026-11-15","Early Action","ea"],["2027-02-01","Regular Decision","main"]]},
"us-utah":{"w":"no","t":"It gives no fee waivers to students who need a visa.","d":[["2026-12-01","Early Action","ea"],["2027-06-01","Last date if you apply from outside the US","main"]],"roll":null},
"us-uh":{"d":[["2026-11-02","Scholarship deadline","early"],["2027-05-03","Regular deadline","main"]]},
"us-ttu":{"d":[["2026-12-01","Scholarship deadline","early"],["2027-05-01","Priority deadline","main"]],"roll":null},
"us-ua":{"d":[["2026-12-04","Priority deadline","early"]]},
"us-ncsu":{"w":"no","t":"It does not accept fee waivers from international students."},
"us-utk":{"w":"no","t":"It gives no fee waivers to international students."},
"us-clemson":{"t":"Its page for international students gives 1 May as the last date, but the Common App says 1 January, so aim for January.","d":[["2026-10-15","Early Action","ea"],["2027-01-01","Regular Decision","main"],["2027-05-01","Last date for international students","late"]]},
"us-uc":{"d":[["2026-11-01","Early Action","ea"],["2027-03-01","Rolling deadline","main"]],"roll":null},
"us-kent":{"d":[["2027-06-01","International deadline","main"]],"roll":null},
"us-bc":{"w":"us","t":"The fee waiver is only for US citizens and permanent residents."},
"us-udayton":{"d":[["2026-11-01","Early Action","ea"],["2027-02-01","Regular Decision","main"],["2027-05-01","Last date for international students","late"]]},
"us-unl":{"d":[["2026-11-01","Priority deadline","early"],["2027-05-01","International deadline","main"]],"roll":null},
"us-ou":{"d":[["2027-02-01","International deadline","main"]],"roll":null},
"us-okstate":{"d":[["2027-06-01","International deadline","main"]],"roll":null},
"us-uark":{"d":[["2026-11-01","Priority deadline","early"],["2027-06-01","International deadline","main"]],"roll":null},
"us-unm":{"d":[["2027-03-01","Priority deadline","early"],["2027-05-01","International deadline","main"]]},
"us-unlv":{"d":[["2026-11-15","Priority deadline","early"],["2027-06-01","International deadline","main"]],"roll":null},
"us-unr":{"d":[["2026-11-15","Early Action","ea"],["2027-04-07","Regular Decision","main"]]},
"us-adelphi":{"d":[["2026-11-01","Early Action","ea"],["2027-03-01","Priority deadline","main"]],"roll":"It takes applications after the priority deadline while places remain"},
"us-pace":{"t":"The fee is waived if you apply to the Westchester campus."},
"us-bowdoin":{"t":"The fee is waived if you apply for financial aid, are the first in your family to go to college, or would struggle to pay."},
"au-unimelb":{"d":[["2026-11-30","Semester 1, starting early 2027","main"],["2027-05-31","Semester 2, starting mid 2027","late"]],"roll":null},
"hk-eduhk":{"d":[["2026-11-16","Early round","early"],["2027-01-06","Main round","main"],["2027-05-07","Late round","late"]],"roll":null},
"ca-uoguelph":{"d":[["2027-05-15","International deadline","main"]],"roll":null},
"ca-wlu":{"d":[["2027-04-01","International deadline","main"]],"roll":null},
"ca-lakeheadu":{"d":[["2027-03-01","Recommended international deadline","main"]],"roll":null},
"ca-brocku":{"d":[["2027-01-15","International deadline","main"]],"roll":null},
"ca-concordia":{"d":[["2027-02-01","Recommended international date","main"],["2027-03-01","Final deadline","late"]],"roll":null},
"ie-dcu":{"d":[["2027-07-01","Non-EU deadline","main"]],"roll":null},
"de-rwth-aachen":{"d":[["2027-10-20","Courses with no limit on places, opens 1 May, closes","main"]]},
"at-univie-ac":{"d":[["2027-06-28","Applicants from outside Europe, opens 31 May, closes","main"]],"roll":null},
"dk-cbs":{"d":[["2027-03-15","Applicants who need a residence permit","main"]],"roll":null},
"dk-sdu":{"d":[["2027-03-15","Fee and application","main"]],"roll":null},
"us-wesleyan":{"t":"Its own page gives 15 January for both later rounds, but the Common App says 1 January, so aim for 1 January."},
"us-ucdenver":{"d":[["2027-03-01","Scholarship deadline","early"],["2027-07-15","If you apply from outside the US","main"],["2027-08-08","If you are already in the US","late"]],"roll":null},
"us-unt":{"d":[["2027-07-15","International deadline","main"]],"roll":null},
"us-uta":{"d":[["2027-05-01","International priority deadline","main"],["2027-07-28","Final deadline","late"]]},
"us-txstate":{"w":"no","t":"It gives no fee waivers to international students."},
"us-ku":{"d":[["2027-01-31","Scholarship deadline","main"]],"roll":"It takes applications after the scholarship deadline while places remain"},
"us-vcu":{"d":[["2026-11-01","Scholarship deadline","early"]]},
"us-montclair":{"d":[["2026-12-01","Early Action","ea"],["2027-03-01","Scholarship deadline","early"],["2027-06-01","International deadline","main"]],"roll":null},
"us-njit":{"d":[["2026-11-15","Early Action","ea"],["2026-12-15","Early Action II","ea2"],["2027-03-01","International deadline","main"]],"roll":null},
"us-olemiss":{"d":[["2027-04-01","International priority deadline","main"]],"roll":"It takes applications after the priority deadline while places remain"},
"us-umaine":{"d":[["2026-12-01","Early Action","ea"],["2027-03-01","Regular deadline","main"]],"roll":"It takes applications after this date while places remain"},
"us-wvu":{"d":[["2027-08-01","Regular deadline","main"]],"roll":null},
"us-scrippscol":{"t":"Its own page gives 14 January for both later rounds, but the Common App says 8 January, so aim for 8 January."},
"us-drake":{"d":[["2026-12-01","Early Action","ea"],["2027-01-15","Priority deadline","early"],["2027-03-01","Regular Decision","main"]],"roll":"It takes applications after 1 March while places remain"},
"us-bradley":{"d":[["2026-11-01","Early Action","ea"],["2027-02-01","Regular deadline","main"]],"roll":"It takes applications after this date while places remain"},
"us-cmich":{"d":[["2027-05-15","International deadline","main"]],"roll":null},
"us-wayne":{"d":[["2027-08-01","International deadline","main"]],"roll":null},
"us-wmich":{"d":[["2026-12-01","Early Action","ea"],["2027-06-01","International deadline","main"]],"roll":null},
"us-gvsu":{"d":[["2027-06-01","International deadline","main"]],"roll":null},
"us-bgsu":{"w":"no","d":[["2027-06-18","International deadline","main"]],"roll":null},
"us-uis":{"d":[["2026-12-01","Early Action","ea"],["2027-05-15","International deadline","main"]],"roll":null},
"us-wiu":{"w":"no"},
"us-bsu":{"t":"Its page for international students gives 15 June as the last date, but the Common App says 1 May, so aim for May."},
"us-pnw":{"d":[["2027-06-01","International deadline","main"]],"roll":null},
"us-pfw":{"d":[["2027-05-01","Deadline from outside the US","main"]],"roll":null},
"us-valpo":{"d":[["2027-03-01","Suggested date","early"]]},
"us-uab":{"d":[["2027-06-01","Priority deadline","early"]]},
"us-southalabama":{"d":[["2027-04-01","Deadline from outside the US","main"]],"roll":null},
"us-tnstate":{"d":[["2027-06-01","Deadline from outside the US","main"]],"roll":null},
"us-uah":{"d":[["2027-08-01","Last date to ask for the I-20 visa form","main"]],"roll":null},
"us-uncw":{"t":"Its page for international students gives 1 April as the last date, but the Common App says 15 January, so aim for January."},
"us-ecu":{"d":[["2027-06-30","International deadline","main"]],"roll":null},
"us-appstate":{"d":[["2026-11-15","International deadline","main"]],"roll":null},
"us-kennesaw":{"d":[["2026-11-02","Priority deadline","early"],["2027-07-01","Regular deadline","main"]],"roll":null},
"us-illinoisstate":{"d":[["2026-11-01","Early Action","ea"],["2027-04-01","Regular deadline","main"]],"roll":null},
"us-montana":{"w":"no","d":[["2027-07-01","International deadline","main"]],"roll":null},
"us-sjsu":{"d":[["2026-11-30","Deadline for US students","early"],["2027-04-01","International deadline","main"]],"roll":null},
"us-utsa":{"w":"no","d":[["2027-06-01","International deadline","main"]],"roll":null},
"us-utep":{"d":[["2027-05-01","Priority deadline","early"]]},
"us-uidaho":{"d":[["2027-05-01","International deadline","main"]],"roll":null},
"us-uml":{"t":"Its page for international students gives 25 July as the last date, but the Common App says 15 February, so aim for February."},
"us-umdearborn":{"d":[["2027-04-01","Recommended date","early"],["2027-07-01","Deadline if you need a student visa","main"]],"roll":null},
"us-d-umn":{"d":[["2026-12-01","Early Action","ea"],["2027-05-01","Regular Decision","main"],["2027-07-15","Final date","late"]],"roll":null},
"us-unf":{"d":[["2027-04-01","International deadline","main"]],"roll":null},
"us-und":{"w":"no","d":[["2027-06-15","International deadline","main"]],"roll":null},
"us-umt":{"w":"no","d":[["2027-06-15","International deadline","main"]],"roll":null},
"us-usm":{"d":[["2027-05-01","International deadline","main"]],"roll":null},
"us-usi":{"w":"no"},
"us-uwyo":{"d":[["2027-06-01","Recommended date","early"]]},
"us-uwec":{"d":[["2027-06-01","International deadline","main"]],"roll":null},
"us-usu":{"w":"no"},
"us-wcupa":{"d":[["2027-05-01","International deadline","main"]],"roll":null},
"us-ysu":{"d":[["2027-06-01","International deadline","main"]],"roll":null},
"us-belmont":{"t":"Its page for international students gives 1 April as the last date, but the Common App says 1 March, so aim for March."},
"us-biola":{"d":[["2026-11-30","Early Action","ea"],["2027-01-15","Early Action II","ea2"],["2027-03-01","Regular Decision","main"]]},
"us-fau":{"d":[["2026-10-15","Early Action","ea"],["2027-03-13","International deadline","main"]],"roll":null},
"us-fit":{"d":[["2027-07-01","Last date for the I-20 visa form","main"]],"roll":null},
"us-ltu":{"d":[["2027-05-27","International deadline","main"]],"roll":null},
"us-mtu":{"d":[["2026-11-01","Early Action","ea"],["2027-04-01","International deadline","main"]]},
"us-manhattan":{"d":[["2026-11-15","Early Decision","ed"],["2027-03-01","Priority deadline","early"]]},
"us-olin":{"d":[["2027-01-04","Regular Decision, extended","main"]]},
"us-cooper":{"d":[["2026-11-01","Early Decision","ed"],["2027-01-05","Regular Decision","main"]]},
"us-agnesscott":{"d":[["2026-11-01","Early Decision","ed"],["2026-11-15","Early Action","ea"],["2027-01-16","Early Action II","ea2"],["2027-03-15","Regular Decision","main"]],"w":"no","t":"Its page says the US$30 fee cannot be waived for international students."},
"us-stthomas":{"t":"Its page for international students gives 1 March, or 1 April if late, but the Common App says 15 January, so aim for January."},
"us-uwm":{"d":[["2027-06-01","Deadline from outside the US","main"]],"roll":null},
"us-umsl":{"d":[["2027-07-15","Priority deadline","early"]]},
"us-csuohio":{"d":[["2027-05-15","Suggested date","early"],["2027-07-20","Final date","main"]],"roll":null},
"us-apu":{"d":[["2026-11-15","Early Action","ea"],["2027-05-01","Deadline from outside the US","main"]],"roll":null},
"us-laverne":{"d":[["2027-02-01","Priority deadline","early"]]},
"us-hartford":{"t":"The Common App lists it as free. One of its own pages mentions a US$35 fee, waived if you apply Early Action, so check before you pay."},
"us-uwf":{"d":[["2027-06-01","International deadline","main"]],"roll":null},
"us-utc":{"d":[["2027-07-01","International deadline","main"]],"roll":null},
"us-udmercy":{"d":[["2026-11-01","Early Action","ea"],["2026-12-01","Scholarship priority date","early"],["2027-03-01","Regular date","main"]],"roll":"It takes applications after 1 March while places remain"},
"us-uaf":{"f":50,"fh":0,"t":"The Common App lists it as free, but its own catalogue charges US$50, so plan for the fee.","d":[["2027-03-01","International deadline","main"]],"roll":null},
"us-uindy":{"f":50,"fh":0,"t":"The Common App lists it as free, but its own guide for international students asks for US$50, so plan for the fee."},
"us-alfred":{"d":[["2026-11-01","Early Decision","ed"],["2026-12-01","Early Action","ea"],["2027-03-15","International deadline","main"]]},
"us-tarleton":{"d":[["2027-06-15","International deadline","main"]]},
"us-cua":{"d":[["2026-11-01","Early Decision","ed"],["2026-11-01","Early Action","ea"],["2027-01-15","Early Decision II","ed2"],["2027-01-15","Regular Decision","main"]]},
"us-ju":{"d":[["2027-06-01","Suggested date","early"]]},
"us-kean":{"d":[["2027-01-01","Early Action","ea"],["2027-04-30","Preferred date","early"]]},
"us-jcu":{"d":[["2026-11-01","Early Action","ea"],["2027-02-01","Regular Decision","main"]],"roll":"It takes applications after 1 February while places remain"},
"us-kettering":{"d":[["2026-11-15","Early Action","ea"],["2027-01-15","Priority deadline","early"]]},
"us-linfield":{"d":[["2026-11-01","Early Action","ea"],["2027-02-01","Regular Decision","main"]]},
"us-loyno":{"d":[["2026-11-15","Early Action","ea"],["2027-02-15","Priority deadline","early"],["2027-04-15","Regular deadline","main"]],"roll":null},
"us-lesley":{"d":[["2026-12-01","Early Action","ea"],["2027-02-01","Regular Decision","main"]],"roll":"It takes applications after 1 February while places remain"},
"us-lindenwood":{"d":[["2027-05-30","International deadline","main"]],"roll":null},
"us-mville":{"f":75,"fh":80,"d":[["2026-11-17","Early Action","ea"],["2027-02-01","Priority deadline","early"]]},
"us-messiah":{"t":"It is free until 15 November. After that it costs US$50."},
"us-nku":{"f":44,"fh":0,"d":[["2027-04-15","International deadline","main"]]},
"us-plu":{"d":[["2026-11-01","Early Action","ea"],["2026-12-01","Early Action II","ea2"],["2027-02-01","Regular Decision","main"],["2027-07-01","Final date","late"]]},
"us-odu":{"t":"Its page for international students gives 15 April as the last date, but the Common App says 1 February, so aim for February."},
"us-rider":{"w":"no","d":[["2026-11-15","Early Action","ea"],["2027-06-15","Deadline from outside the US","main"]],"roll":null},
"us-regis":{"d":[["2026-10-15","Early Action for nursing and pharmacy","early"],["2026-12-01","Priority deadline","early"],["2027-04-01","Regular deadline","main"]],"roll":null},
"us-stedwards":{"f":50,"t":"It is free only if you apply by the 1 December early date. After that its own page asks for US$50.","d":[["2026-12-01","Early application, no fee","ea"],["2027-01-01","Early II","ea2"],["2027-02-01","Priority date for scholarships","early"],["2027-05-01","Final date","main"]],"roll":null},
"us-towson":{"d":[["2026-11-01","Early Action","ea"],["2027-02-01","Regular Decision","main"],["2027-06-01","Last date for international students","late"]]},
"us-tuskegee":{"d":[["2027-07-01","Fall deadline","main"]],"roll":null},
"us-semo":{"f":60,"fh":0,"w":"no","t":"The Common App lists it as free, but its own page charges international students US$60 and gives no waivers.","d":[["2027-07-01","International deadline","main"]],"roll":null},
"us-nwmissouri":{"f":0},
"us-uwsp":{"f":100,"fh":0,"t":"Its own page asks for US$50 to apply plus US$50 for international processing. The Common App lists it as free.","d":[["2027-05-25","International deadline","main"]],"roll":null},
"us-uww":{"d":[["2027-07-01","International deadline","main"]],"roll":null},
"us-ccsu":{"d":[["2027-04-01","International deadline","main"]]},
"us-calpoly":{"roll":null},
"us-csun":{"d":[["2026-11-30","Deadline for US students","early"],["2027-05-15","International deadline","main"]],"roll":null},
"us-cpp":{"d":[["2026-11-30","Deadline for full majors","main"],["2027-03-01","Deadline for majors with space","late"]],"roll":null},
"us-calstatela":{"d":[["2027-01-15","Deadline for US students","early"],["2027-03-31","International deadline","main"]],"roll":null},
"us-csusm":{"d":[["2026-11-30","Deadline for US students","early"],["2027-06-01","Deadline from outside the US","main"]],"roll":null},
"us-csuchico":{"d":[["2026-11-30","Priority deadline","early"],["2027-01-31","Fall deadline","main"]],"roll":null},
"us-csudh":{"d":[["2026-11-30","Deadline for US students","early"],["2027-05-01","International deadline","main"]],"roll":null},
"us-lsu":{"d":[["2026-12-06","Priority date for scholarships","early"],["2027-02-01","Regular deadline","main"]],"roll":null},
"us-une":{"t":"The Common App lists it as free. Its 2025 to 2026 catalogue mentions US$40, so check before you pay."},
"us-mst":{"d":[["2027-06-15","Suggested date for international students","early"],["2027-07-01","Fall deadline","main"]],"roll":null},
"us-worcester":{"t":"Its page for international students gives 1 April as the last date, but the Common App says 1 March, so aim for March."},
"us-maryville":{"d":[["2027-06-01","Suggested date","early"]]},
"us-evansville":{"d":[["2026-11-01","Early Action","ea"],["2027-06-01","International deadline","main"]],"roll":null},
"us-umhb":{"f":75,"fh":0,"t":"The Common App lists it as free, but its own page for international students asks for US$75, so plan for the fee."},
"us-framingham":{"d":[["2026-11-15","Early Action","ea"],["2027-06-01","International deadline","main"]]},
"us-fitchburgstate":{"d":[["2027-05-01","Deadline from outside the US","main"]],"roll":null},
"us-kutztown":{"d":[["2027-07-01","International deadline","main"]],"roll":null},
"us-nsuok":{"w":"no","d":[["2027-07-01","International deadline","main"]]},
"us-msudenver":{"f":50,"fh":0,"t":"The Common App lists it as free, but its own page charges international students US$50.","d":[["2027-06-15","International deadline","main"]],"roll":null},
"us-apsu":{"d":[["2027-07-01","International deadline","main"]],"roll":null},
"us-usd":{"d":[["2027-08-01","International deadline","main"]],"roll":null},
"us-cbu":{"d":[["2027-07-31","International deadline","main"]],"roll":null},
"us-cedarville":{"d":[["2027-05-01","International deadline","main"]],"roll":null},
"us-bakeru":{"f":25,"fh":0,"t":"The Common App lists it as free, but its own page for international students asks for US$25, so plan for the fee.","d":[["2027-07-01","Deadline if you need a student visa","main"]],"roll":null},
"us-aurora":{"d":[["2026-11-15","Priority deadline","early"]]},
"us-colum":{"d":[["2027-01-15","Priority deadline","early"]]},
"us-hamline":{"t":"Its page for international students gives 1 December for priority and 1 May as the last date, but the Common App says 15 January, so aim for January."},
"us-highpoint":{"d":[["2026-11-01","Early Decision","ed"],["2026-11-15","Early Action","ea"],["2027-02-01","Early Decision II","ed2"],["2027-02-01","Regular Decision","main"]]},
"us-wtamu":{"f":90,"w":"no"},
"us-tamucc":{"t":"Apply by 1 June. After that a US$85 late fee applies.","d":[["2027-06-01","Last date without the late fee","main"],["2027-07-01","Final date","late"]]},
"us-suu":{"f":60,"fh":0,"t":"The Common App lists it as free, but its own page for international students asks for US$60, so plan for the fee.","d":[["2027-04-15","Priority deadline","early"],["2027-07-15","International deadline","main"]],"roll":null},
"us-marshall":{"w":"no","d":[["2027-06-15","International deadline","main"]],"roll":null},
"us-nmu":{"d":[["2027-04-15","Suggested date","early"],["2027-06-01","International deadline","main"]],"roll":null},
"us-findlay":{"f":75,"fh":0,"w":"no","t":"The Common App lists it as free, but its own page for international students asks for US$75 with no waivers, so plan for the fee."},
"us-valdosta":{"d":[["2027-04-01","International deadline","main"]],"roll":null},
"us-westga":{"w":"no"},
"us-umes":{"d":[["2027-03-01","International deadline","main"]],"roll":null},
"us-xula":{"d":[["2026-12-01","Priority date for scholarships","early"],["2027-03-01","Preferred date","early"]]},
"us-r-umn":{"f":30,"d":[["2026-12-01","Priority date for scholarships","early"]]},
"us-andrews":{"f":30,"fh":0,"t":"The Common App lists it as free, but its own page asks for US$30, so plan for the fee.","d":[["2027-07-15","International deadline","main"]],"roll":null},
"us-indstate":{"d":[["2027-06-01","International deadline","main"]],"roll":null},
"us-saic":{"d":[["2026-12-01","Early Action","ea"],["2027-01-15","Last date for merit scholarships","main"],["2027-04-15","Final date","late"]]},
"us-otis":{"d":[["2026-12-01","Early Action","ea"],["2027-02-15","Priority deadline","early"]],"t":"Its page says the fee is waived if you use the Otis Online Application instead of the Common App."},
"us-nyit":{"d":[["2027-07-01","International deadline","main"]],"roll":null},
"us-wit":{"d":[["2026-11-01","Early Action","ea"],["2027-01-01","Early Action II","ea2"],["2027-02-01","Regular Decision","main"]]},
"us-newpaltz":{"d":[["2026-11-15","Early Action","ea"],["2027-05-01","Fall deadline","main"]],"roll":null},
"us-oswego":{"d":[["2027-05-15","Suggested date","early"]]},
"us-buffalostate":{"d":[["2027-06-01","International deadline","main"]],"roll":null},
"us-cortland":{"d":[["2026-11-15","Early Action","ea"],["2027-04-01","Suggested date","early"]]},
"us-farmingdale":{"d":[["2027-06-01","International deadline","main"]],"roll":null},
"us-knox":{"d":[["2026-11-01","Early Action","ea"],["2026-12-01","Early Action II","ea2"],["2027-01-15","Regular Decision","main"]],"roll":"It takes applications after 15 January while places remain"},
"us-millsaps":{"d":[["2026-11-15","Early Action","ea"],["2027-03-01","Preferred date","main"],["2027-05-01","Last date","late"]]},
"us-ursinus":{"d":[["2026-11-01","Early Action","ea"],["2026-12-01","Early Decision","ed"],["2027-02-01","Early Decision II","ed2"],["2027-02-01","Regular Decision","main"]]},
"us-smcvt":{"d":[["2026-11-01","Early Action","ea"],["2027-02-01","Regular deadline","main"]],"roll":"It takes applications after 1 February while places remain"},
"us-csus":{"t":"For 2026 it took international applications until 15 May. It has not posted that date for 2027 where we could read it, so aim for November."},
"us-oit":{"t":"Its page for international students gives 1 May as the last date, but the Common App says 1 March, so aim for March."},
"us-beloit":{"d":[["2026-11-01","Early Action","ea"],["2026-12-01","Early Action II","ea2"],["2027-01-15","Priority deadline","main"],["2027-04-01","Last date","late"]]},
"us-oglethorpe":{"t":"The US$50 fee is waived if you apply Early Action.","d":[["2026-11-01","Early Action","ea"],["2026-12-01","Early Action II","ea2"],["2027-05-01","Priority deadline","main"]]},
"us-wittenberg":{"d":[["2026-11-01","Early Decision","ed"],["2026-12-01","Early Action","ea"],["2027-06-01","International deadline","main"]],"roll":null},
"us-stmarytx":{"d":[["2027-05-01","International deadline","main"]],"roll":null},
"us-snhu":{"f":20,"fh":0,"t":"The Common App lists it as free, but its own page for international students asks for US$20, so plan for the fee."},
"us-webster":{"f":50,"fh":0,"t":"The Common App lists it as free, but its own page for international students asks for US$50. It gives a waiver code to people who attend one of its online events.","d":[["2027-06-01","International deadline","main"]],"roll":null},
"us-oakland":{"d":[["2027-07-01","International deadline","main"]],"roll":null},
"us-niagara":{"d":[["2027-05-01","International deadline","main"]],"roll":null},
"us-winthrop":{"f":60,"fh":0,"t":"The Common App lists it as free, but its own page charges international students US$60, so plan for the fee."},
"us-nccu":{"d":[["2027-04-01","International deadline","main"]],"roll":null},
"us-millersville":{"w":"no","d":[["2027-06-01","Suggested date","early"]]},
"us-salisbury":{"w":"no"},
"us-wilkes":{"d":[["2026-12-01","Early Action","ea"],["2027-01-15","Priority deadline","early"]]},
"us-wagner":{"t":"Its own page gives 15 March as the last date, but the Common App says 15 February, so aim for February."},
"us-rmc":{"t":"Its page for international students gives 15 May as the last date, but the Common App says 1 March, so aim for March."},
"us-ric":{"w":"no","d":[["2026-12-15","Early Action","ea"],["2027-03-15","Regular Decision","main"]],"roll":"It takes applications after 15 March while places remain"},
"us-sciarc":{"w":"us","t":"Its page offers fee waivers to US students only.","d":[["2027-01-15","Priority deadline","main"]]},
"us-whittier":{"d":[["2026-11-15","Early Action","ea"],["2027-04-01","Regular date","main"]]},
"us-westminster":{"d":[["2026-11-01","Early Decision","ed"],["2026-12-15","Early Action","ea"],["2027-03-01","Regular date","main"]]},
"us-montserrat":{"d":[["2026-12-01","Early Action","ea"],["2027-02-15","Priority deadline","early"]]},
"us-lcad":{"d":[["2026-12-01","Early Action","ea"]]},
"us-csub":{"d":[["2026-11-30","Deadline for US students","early"],["2027-06-01","International deadline","main"]],"roll":null},
"us-csueastbay":{"d":[["2026-11-30","Deadline for US students","early"],["2027-05-01","International deadline","main"]],"roll":null},
"us-sonoma":{"d":[["2026-11-30","Priority deadline","early"],["2027-04-30","International deadline","main"]],"roll":null},
"us-humboldt":{"w":"no","d":[["2026-11-30","Priority deadline","early"],["2027-04-01","International deadline","main"]],"roll":null},
"us-fdu":{"d":[["2027-07-01","International deadline","main"]],"roll":null},
"us-emich":{"d":[["2027-07-01","International deadline","main"]],"roll":null},
"us-curry":{"d":[["2026-12-15","Early Action","ea"],["2027-04-01","Priority deadline","early"]]},
"us-aquinas":{"d":[["2027-06-01","Preferred date for international students","early"],["2027-07-01","International deadline","main"]],"roll":null},
"us-wingate":{"d":[["2027-06-01","International deadline","main"]],"roll":null},
"us-georgefox":{"d":[["2026-11-01","Early Action","ea"],["2027-02-01","Priority deadline","early"]]},
"us-seu":{"d":[["2026-12-01","Priority deadline","early"]]},
"us-desales":{"d":[["2027-04-01","International deadline","main"]],"roll":null},
"us-eiu":{"f":30,"fh":0,"t":"The Common App lists it as free, but its own page for international students asks for US$30, so plan for the fee.","d":[["2027-05-15","International deadline","main"]],"roll":null},
"us-govst":{"f":25,"fh":0,"t":"The Common App lists it as free, but its own page for international students asks for US$25, so plan for the fee. For 2026 its last date was 1 July."},
"us-moreheadstate":{"d":[["2027-08-01","International deadline","main"]],"roll":null},
"us-frostburg":{"d":[["2027-06-01","International deadline","main"]]},
"us-wcsu":{"d":[["2027-04-01","Priority deadline","early"]]},
"us-plymouth":{"d":[["2027-04-01","International deadline","main"]],"roll":null},
"us-crk-umn":{"d":[["2027-06-01","International deadline","main"]],"roll":null},
"us-cau":{"d":[["2026-11-01","Early Action","ea"],["2027-03-01","Regular Decision","main"]]},
"us-su":{"d":[["2026-11-04","Early Action","ea"],["2027-01-15","Priority deadline","early"]]},
"us-lynchburg":{"d":[["2026-11-15","Early Decision","ed"],["2027-07-31","Final date","main"]],"roll":null},
"us-francis":{"d":[["2027-06-30","International deadline","main"]],"roll":null},
"us-cui":{"t":"The Common App lists it as free, but its own page mentions a US$50 fee, so check before you pay."},
"us-tlu":{"d":[["2026-11-15","Early Action","ea"],["2027-02-01","Regular Decision","main"],["2027-07-27","Last date","late"]]},
"us-georgian":{"d":[["2027-01-01","Last priority date","early"]]},
"us-tiffin":{"f":75,"fh":0,"t":"The Common App lists it as free, but its own page for international students asks for US$75, so plan for the fee.","d":[["2027-07-15","International deadline","main"]],"roll":null},
"us-csp":{"d":[["2027-08-01","Final date","main"]],"roll":null},
"us-converse":{"d":[["2026-11-01","Early Action","ea"],["2027-03-01","Priority deadline","early"]]},
"us-quincy":{"d":[["2026-12-01","Early Action","ea"],["2027-03-01","Regular Decision","main"]],"roll":null},
"us-roberts":{"d":[["2026-11-15","Early Action","ea"],["2027-01-15","Priority deadline","early"]]},
"us-emu":{"d":[["2027-06-01","International deadline","main"]],"roll":null},
"us-bw":{"d":[["2026-11-01","Priority deadline","early"],["2027-08-23","Final date","main"]],"roll":null},
"us-cottey":{"d":[["2026-12-31","Date the college advises","early"]]},
"us-iusb":{"f":60,"d":[["2027-06-01","International priority date","early"]]},
"us-angelo":{"w":"no"},
"us-hult":{"d":[["2026-11-01","Round 1","early"],["2026-12-15","Round 2","early"],["2027-03-01","Round 3","main"]]},
"us-nmt":{"f":15,"fh":0,"t":"The Common App lists it as free, but its own page for international students asks for US$15, so plan for the fee."},
"us-maritime":{"d":[["2026-11-01","Early Action","ea"],["2027-02-15","Priority deadline","early"],["2027-03-15","International deadline","main"]],"roll":null},
"us-csufresno":{"d":[["2026-11-30","Deadline for US students","early"],["2027-07-01","International deadline","main"]],"roll":null},
"us-csustan":{"d":[["2026-11-30","Priority deadline","early"],["2027-07-30","Final date","main"]],"roll":null},
"us-roosevelt":{"f":40,"fh":0,"w":"no","t":"The Common App lists it as free, but its own page for international students asks for US$40 with no waivers, so plan for the fee."},
"us-rmu":{"d":[["2027-05-01","International deadline","main"]],"roll":null},
"us-presby":{"d":[["2026-11-01","Early Action","ea"],["2027-02-01","Regular Decision","main"],["2027-06-15","Last date","late"]]},
"us-warren-wilson":{"t":"The Common App lists it as free, but its own page for international students mentions US$25, so check before you pay."},
"us-nec":{"d":[["2027-01-15","Early acceptance","early"]]},
"us-bellarmine":{"d":[["2026-11-01","Early Action","ea"],["2027-02-01","Regular Decision","main"]]},
"us-udc":{"d":[["2027-04-30","International deadline","main"]]},
"us-csupueblo":{"f":30,"fh":25,"d":[["2027-06-01","International deadline","main"]]},
"us-centralstate":{"d":[["2027-05-15","International deadline","main"]],"roll":null},
"us-msubillings":{"w":"no","d":[["2027-07-15","International deadline","main"]],"roll":null},
"us-missouriwestern":{"d":[["2027-07-01","International deadline","main"]],"roll":null},
"us-wpunj":{"d":[["2026-12-01","Early Action","ea"],["2027-06-01","Regular Decision","main"]]},
"us-msmary":{"d":[["2026-11-01","Early Action","ea"],["2026-12-01","Early Action II","ea2"],["2027-02-01","Regular Decision","main"]]},
"us-anderson":{"d":[["2027-06-01","International deadline","main"]],"roll":null},
"us-oru":{"t":"Its own page for international students gives 1 July, later than the Common App date shown here. Aim for the earlier one."},
"us-msj":{"d":[["2027-07-15","Last date for international students","main"]],"roll":null},
"us-cornerstone":{"d":[["2027-06-01","International deadline","main"]],"roll":null},
"us-northwood":{"w":"no"},
"us-avemaria":{"d":[["2027-07-01","International deadline","main"]]},
"us-belhaven":{"d":[["2026-12-01","Early acceptance","early"],["2027-06-01","Priority deadline","early"]]},
"us-dillard":{"d":[["2027-06-01","Priority deadline","early"]]},
"us-neumann":{"d":[["2026-11-15","Early Action","ea"],["2027-06-01","Date advised for international students","early"]]},
"us-ndm":{"d":[["2027-04-01","International deadline","main"]],"roll":null},
"us-vanguard":{"t":"The Common App charges international students US$90, but its own page says US$45. Applying on its own site may be cheaper, so check first."},
"us-malone":{"d":[["2026-11-15","Priority deadline","early"]]},
"us-bluffton":{"d":[["2027-07-01","Date the college advises","early"]]},
"us-lcu":{"d":[["2026-10-31","Early Decision","ed"],["2027-01-01","Early Decision II","ed2"],["2027-06-15","Regular Decision","main"]],"roll":null},
"us-lr":{"d":[["2026-11-01","Priority deadline","early"]]},
"us-methodist":{"d":[["2027-07-31","Priority deadline","early"]]},
"us-nebrwesleyan":{"d":[["2027-07-01","International deadline","main"]],"roll":null},
"us-chaminade":{"d":[["2026-12-01","Priority deadline","early"],["2027-05-15","Final date","main"]],"roll":null},
"us-alaskapacific":{"t":"The Common App charges international students US$100, but its own page says US$35 for everyone. Applying on its own site may be cheaper, so check first.","d":[["2027-05-01","Priority deadline","early"]]},
"us-sbu":{"d":[["2027-07-01","Preferred date for international students","early"]]},
"us-hiram":{"d":[["2027-06-01","International deadline","main"]],"roll":null},
"us-goshen":{"d":[["2027-05-01","International deadline","main"]],"roll":null},
"us-carroll":{"d":[["2026-11-01","Early Action","ea"],["2027-02-15","Regular Decision","main"],["2027-06-01","Late consideration","late"]]},
"us-edgewood":{"f":250,"fh":0,"t":"The Common App lists it as free, but its own page asks international students for a US$250 processing fee that is not refunded.","d":[["2027-05-01","International deadline","main"]],"roll":null},
"us-sbuniv":{"f":200,"fh":0,"t":"The Common App lists it as free, but its own page asks international students for US$200, so plan for the fee."},
"us-hastings":{"f":0,"fh":0,"d":[["2027-04-01","Date advised for international students","early"]]},
"us-pct":{"d":[["2027-05-01","International deadline","main"]],"roll":null},
"us-pennwest":{"d":[["2027-06-01","International deadline","main"]],"roll":null},
"us-arcadia":{"d":[["2027-05-01","Priority deadline","early"],["2027-06-01","International deadline","main"]],"roll":null},
"us-shawnee":{"d":[["2027-06-01","International deadline","main"]],"roll":null},
"us-lander":{"d":[["2027-06-15","International deadline","main"]],"roll":null},
"us-andersonuniversity":{"f":40,"fh":0,"t":"The Common App lists it as free, but its own page for international students asks for US$40, so plan for the fee."},
"us-css":{"d":[["2027-07-15","International deadline","main"]],"roll":null},
"us-heidelberg":{"d":[["2027-06-01","International deadline","main"]],"roll":null},
"us-millikin":{"d":[["2027-06-01","International deadline","main"]],"roll":null},
"us-chatham":{"d":[["2026-11-01","Early Action","ea"],["2027-05-01","Priority date for international students","early"],["2027-07-01","International deadline","main"]],"roll":null},
"us-vaughn":{"d":[["2027-03-01","Preferred deadline","early"]]},
"us-elmira":{"d":[["2026-11-15","Early Action","ea"],["2027-06-01","International deadline","main"]],"roll":null},
"us-alfredstate":{"d":[["2027-05-15","Date advised for international students","early"]]},
"us-tamuc":{"d":[["2027-05-01","International deadline","main"]],"roll":null},
"us-cumberland":{"d":[["2027-01-01","Date the university advises","early"]]},
"us-ksu":{"d":[["2027-02-01","International priority date","early"]]},
"us-scsu":{"d":[["2026-12-01","Priority deadline","early"],["2027-06-15","International deadline","main"]],"roll":null},
"us-ben":{"f":40,"fh":0,"t":"The Common App lists it as free, but its own page for international students asks for US$40, so plan for the fee.","d":[["2027-06-01","International deadline","main"]]},
"us-wilmington":{"d":[["2027-08-01","Final date","main"]],"roll":null},
"us-benedictine":{"f":150,"fh":0,"t":"The Common App lists it as free, but its own page asks international students for US$150, so plan for the fee."},
"us-masters":{"t":"The Common App says US$45, but its own page says US$40.","d":[["2026-11-02","Early deadline","early"],["2027-09-01","Applications close","main"]],"roll":null},
"us-pfeiffer":{"d":[["2027-05-01","Date the university advises","early"]]},
"us-montreat":{"d":[["2027-06-01","International deadline","main"]],"roll":null},
"us-trevecca":{"d":[["2027-08-01","Final date","main"]],"roll":null},
"us-shepherd":{"w":"no","d":[["2026-11-15","Early Action","ea"],["2027-06-01","International deadline","main"]],"roll":null},
"us-delhi":{"d":[["2027-03-01","Date advised for international students","early"]]},
"us-gac":{"d":[["2026-11-01","Early Action","ea"],["2027-04-01","International deadline","main"]],"roll":null},
"us-coppin":{"d":[["2027-05-15","International deadline","main"]],"roll":null},
"us-ecsu":{"d":[["2027-05-01","International deadline","main"]],"roll":null,"f":30,"fh":0,"t":"The Common App lists it as free, but its own page for international students asks for US$30, so plan for the fee."},
"us-mountsaintvincent":{"d":[["2026-11-15","Early Action","ea"],["2027-03-01","International deadline","main"]],"roll":null},
"us-graceland":{"d":[["2027-07-01","International deadline","main"]],"roll":null},
"us-life":{"f":50,"fh":0,"t":"The Common App lists it as free, but its own page asks for US$50, so plan for the fee."},
"us-marianuniversity":{"d":[["2027-07-01","International deadline","main"]],"roll":null},
"us-mvnu":{"d":[["2027-01-01","International deadline","main"]]},
"us-snu":{"t":"Its own page also lists a US$200 international student fee for handling your documents, so ask when it is due."},
"us-western":{"d":[["2027-06-01","International deadline","main"]],"roll":null},
"us-lyon":{"f":50,"fh":0,"t":"The Common App lists it as free, but its own page for international students asks for US$50, so plan for the fee."},
"us-msmc":{"f":45,"fh":0,"t":"The Common App lists it as free, but its own page asks every international student for US$45."},
"us-wlc":{"f":35,"fh":0,"t":"The Common App lists it as free, but its own page for international students asks for US$35, so plan for the fee.","d":[["2027-06-01","International deadline","main"]],"roll":null},
"us-jewell":{"d":[["2027-07-15","International deadline","main"]],"roll":null},
"us-uno":{"d":[["2027-06-01","International deadline","main"]],"roll":null},
"us-smumn":{"d":[["2027-07-01","International deadline","main"]],"roll":null},
"us-keystone":{"d":[["2027-06-01","International deadline","main"]],"roll":null},
"us-bvu":{"d":[["2027-06-01","International deadline","main"]],"roll":null},
"us-concordia":{"d":[["2027-06-01","International deadline","main"]],"roll":null},
"us-davenport":{"d":[["2027-06-21","International deadline","main"]],"roll":null},
"us-muskingum":{"d":[["2027-06-01","International deadline","main"]],"roll":null},
"us-sxu":{"d":[["2026-11-01","Early Action","ea"],["2027-05-01","International deadline","main"]],"roll":null},
"us-wau":{"d":[["2027-06-30","International deadline","main"]],"roll":null},
"us-peace":{"d":[["2027-05-01","International deadline","main"]],"roll":null},
"us-culver":{"d":[["2027-06-01","International deadline","main"]],"roll":null},
"us-defiance":{"d":[["2027-06-01","International deadline","main"]],"roll":null},
"us-wilson":{"d":[["2027-05-01","International deadline","main"]],"roll":null},
"us-mountmarty":{"d":[["2027-05-01","Date advised for international students","early"]]},
"us-stmartin":{"d":[["2027-01-15","Priority date","early"],["2027-03-15","Last priority date","early"]]},
"us-vinu":{"d":[["2027-06-01","Priority deadline","early"]]},
"us-cord":{"d":[["2026-11-15","First priority date","early"],["2027-01-15","Second priority date","early"]]},
"us-lincoln":{"d":[["2027-02-01","Early Action","ea"],["2027-04-01","Priority deadline","early"]]},
"us-stfrancis":{"f":0,"fh":0},
"us-carolinau":{"f":50,"fh":0,"t":"The Common App lists it as free, but its own page for international students asks for US$50, so plan for the fee."},
"us-franklincollege":{"f":40,"fh":0,"t":"The Common App lists it as free, but its own page for international students asks for US$40, so plan for the fee."},
"us-claflin":{"f":65,"fh":0,"t":"The Common App lists it as free, but its own page for international students asks for US$65, so plan for the fee.","d":[["2027-03-01","International deadline","main"]]},
"us-alasu":{"f":30,"fh":0,"t":"The Common App lists it as free, but its own page for international students asks for US$30, so plan for the fee.","d":[["2027-06-01","International deadline","main"]],"roll":null},
"us-fisher":{"f":50,"fh":0,"t":"The Common App lists it as free, but its own page for international students asks for US$50, so plan for the fee.","d":[["2027-07-01","International deadline","main"]],"roll":null},
"us-landmark":{"f":75,"fh":0,"t":"The Common App lists it as free, but its own page for international students asks for US$75, so plan for the fee.","d":[["2027-05-01","Priority deadline","early"]]},
"us-midway":{"f":80,"fh":0,"t":"International students pay a US$30 application fee plus a US$50 processing and mailing fee, as its own page says."},
"us-mainemaritime":{"d":[["2026-11-30","Early Action","ea"],["2027-03-01","Regular Decision","main"]]},
"us-prescott":{"d":[["2027-03-01","Early Action","ea"],["2027-06-01","Priority deadline","early"],["2027-08-01","Regular deadline","main"]],"roll":null},
"us-kuyper":{"t":"Its own page asks for international applications by 1 February for the fall, later than the Common App date shown here."},
"us-paulsmiths":{"t":"Its own page gives 1 July for international students, later than the Common App date shown here."},
"us-reed":{"d":[["2026-11-01","Early Decision","ed"],["2026-11-01","Early Action","ea"],["2027-01-15","Early Decision II","ed2"],["2027-01-15","Regular Decision","main"]]},
"us-lemoyne":{"d":[["2026-11-01","Early Action","ea"],["2027-02-01","Regular Decision","main"]]},
"us-indiana-university-indianapolis":{"d":[["2027-05-01","International deadline","main"]],"roll":null},
"us-ship":{"d":[["2027-06-15","International deadline","main"]],"roll":null},
"us-iona":{"t":"The Common App says US$50, but its own page says there is no fee, so check before you pay."},
"us-wou":{"d":[["2026-11-01","Early Action","ea"],["2027-01-15","Priority date","early"]]},
"us-umf-maine":{"d":[["2026-12-01","Early Action","ea"],["2027-02-15","Date the university advises","early"]]},
"us-ehc":{"d":[["2026-11-15","Early Action","ea"],["2027-01-15","Early Action II","ea2"],["2027-06-01","International deadline","main"]]},
"us-dean":{"d":[["2026-11-01","Early Action","ea"],["2026-12-01","Early Action II","ea2"],["2027-03-15","Priority deadline","early"]]},
"ch-uzh":{"f":100},
"ch-ethz":{"f":150},
"ch-unisg":{"f":268},
"es-uc3m":{"f":150},
"nl-maastrichtuniversity":{"f":100,"t":"You get this fee back once you start your studies. Limited-place courses close on 15 January. We have not confirmed the other dates","euFree":true},
"au-uts":{"f":100,"t":"This is its 2026 fee. Its page gives 30 November for autumn, without naming the year"}};
for(const[i,x]of Object.entries(FIXES))Object.assign(BY[i],x);
