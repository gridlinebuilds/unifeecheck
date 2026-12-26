// Builds directory.js: every university in an open list (Hipo, MIT licence) that UniFeeCheck has not checked itself.
// Run: node tools/directory.js world_universities_and_domains.json
const fs=require('fs'),vm=require('vm'),path=require('path');
const here=__dirname.endsWith('tools')?path.join(__dirname,'..'):__dirname;
const read=f=>fs.existsSync(path.join(here,f))?fs.readFileSync(path.join(here,f),'utf8'):'';
const box={};vm.createContext(box);
vm.runInContext(['data.js','more.js','us.js'].map(read).join('\n')+';globalThis.U=UNIS;globalThis.H=USES',box);
const root=h=>{const p=h.replace(/^www\./,'').split('.');return p.slice(/^(ac|edu|co|gov|go|org|com|net|sch|mil)$/.test(p.at(-2))&&p.at(-1).length==2?-3:-2).join('.')};
const key=n=>n.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/\(.*?\)|,.*$/g,'').replace(/\b(the|of|university|college|at|and|in)\b|[^a-z0-9]/g,'');
// Our own lists already cover these countries. The open list still carries names that closed or merged.
const ONLY={GB:['ram.ac.uk','rcm.ac.uk','open.ac.uk'],SE:[],FI:[]};
const DROP='ait.ie itcarlow.ie cit.ie dit.ie gmit.ie ittralee.ie wit.ie dias.ie nui.ie shannoncollege.com cdnis.edu.hk ais.edu.sg ite.edu.sg yale-nus.edu.sg ust.hk rc.edu cse.edu secon.edu wju.edu wjc.edu nwcu.edu hbu.edu ololcollege.edu msmc.la.edu centenarycollege.edu sjcny.edu sjfc.edu iupui.edu npu.edu'.split(' ');
const seen=new Set(),names=new Set();
for(const u of box.U){seen.add(root(u.web||new URL(u.s[0][1]).hostname));names.add(u.cc+key(u.n))}
const known=new Set(Object.values(box.H).join(' ').split(' ')),out={};let n=0;
for(const x of JSON.parse(fs.readFileSync(process.argv[2],'utf8')).sort((a,b)=>a.name.localeCompare(b.name))){
  const cc=x.alpha_two_code,w=(x.domains[0]||'').toLowerCase(),r=root(w),k=cc+key(x.name),name=x.name.replace(/\s+/g,' ').replace(/[|\n]/g,' ').trim();
  if(!known.has(cc)||ONLY[cc]&&!ONLY[cc].includes(w)||DROP.includes(w)||!/^[a-z0-9.-]+\.[a-z]+$/.test(w)||seen.has(r)||names.has(k)||name.length<4)continue;
  seen.add(r);names.add(k);(out[cc]??=[]).push(name+'|'+w);n++}
fs.writeFileSync(path.join(here,'directory.js'),`// Names and websites from github.com/Hipo/university-domains-list. MIT licence, copyright (c) 2014-2025 Hipo.\n// Not checked by UniFeeCheck. Students fill in the fee and date themselves.\nconst DIRECTORY={${Object.keys(out).sort().map(c=>c+':'+JSON.stringify(out[c].join('\n'))).join(',\n')}};\n`);
console.log(n,'universities in',Object.keys(out).length,'countries');
