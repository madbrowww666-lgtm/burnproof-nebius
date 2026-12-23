import subprocess,sys,pathlib,json
root=pathlib.Path(__file__).parent
tests={
 'burnproof':"const c=require('./core.js');let s=0;const runaway='while(true){await openai.chat.completions.create({model:1})}';let r=c.scan(runaway);if(r.risk>=70)s+=20;if(r.findings.some(f=>f.kind==='unbounded-loop'))s+=15;if(c.scan('hello').verdict.startsWith('REFUSE'))s+=15;let b=c.burn(10,0.02,24);if(Math.abs(b.perDay-288)<1)s+=15;let p=c.patch(runaway);if(/BUDGET_CAP/.test(p)&&/max_tokens/.test(p))s+=20;if(c.scan(p).risk<r.risk)s+=15;console.log(s)",
 'sirene':"const c=require('./core.js');let s=0;let t=c.triage({water:'waist',trapped:true,vulnerable:true,rising:true});if(t.level==='P1')s+=30;if(c.triage({water:'ankle'}).level==='P4')s+=15;if(!c.addressOk('near river'))s+=20;if(c.addressOk('Jl. Melati No. 12 RT 03'))s+=15;let k=c.ticket({location:'Jl. Melati No. 12',water:'knee',trapped:false});if(/^SRN-/.test(k.id)&&/SIRENE/.test(k.sms))s+=20;console.log(s)"}
name='burnproof' if 'nebius' in str(root) else 'sirene'
out=subprocess.check_output(['node','-e',tests[name]],cwd=root,text=True).strip()
score=int(out); print(f"SCORE {score}/100")
# static completeness
for f in ['index.html','app.js','styles.css','README.md','DEVPOST_WRITEUP.md','AUDIT_KLAIM.md','RUBRIK_REVIEW.md','server.py','LICENSE']:
    print(f, 'OK' if (root/f).exists() and (root/f).stat().st_size>200 else 'MISSING/SMALL')
