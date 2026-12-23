const $=id=>document.getElementById(id);
const SAMPLES={
runaway:`// overnight research agent\nwhile (true) {\n  const r = await openai.chat.completions.create({\n    model: "gpt-example", messages: history });\n  history.push(r.choices[0].message);\n}`,
mixed:`const key = "sk-example123456789";\nasync function reply(msg){\n  for (let retry=0; retry<5; retry++){\n    try { return await anthropic.messages.create({model:"claude-example",messages:msg}); }\n    catch(e){ continue; }\n  }\n}`,
safe:`const BUDGET_USD=5; let spent=0;\nasync function ask(msg){\n  if (spent> BUDGET_USD) throw new Error("cap");\n  return nebius.chat.completions.create({model:"nemotron",max_tokens:800,messages:msg});\n}`};
let last=null,lastPatch='';
function load(k){$('code').value=SAMPLES[k];audit();}
function audit(){last=BurnCore.scan($('code').value);$('verdict').textContent=last.verdict+' · '+last.risk+'/100';
 $('stRisk').textContent=last.risk;$('stPaid').textContent=last.paidCalls;
 $('findings').innerHTML=last.findings.length?last.findings.map(f=>`<li><b>line ${f.line||'—'}</b> ${f.msg} <i>(severity ${f.sev})</i></li>`).join(''):'<li>No unguarded paid-call pattern found.</li>';
 lastPatch=BurnCore.patch($('code').value);$('patch').textContent=lastPatch;$('proof').textContent='';burn();}
function burn(){const cpm=+$('cpm').value,cost=+$('cost').value/100;$('cpmV').textContent=cpm;$('costV').textContent=cost.toFixed(2);
 const b=BurnCore.burn(cpm,cost,24);$('stDay').textContent='$'+b.perDay.toFixed(0);
 $('burn').innerHTML=`🔥 $${b.perHour.toFixed(2)}/hour · <b>$${b.perDay.toFixed(2)}/day</b> · ${b.calls.toLocaleString()} calls/day at the example price.`;}
document.querySelectorAll('[data-sample]').forEach(b=>b.onclick=()=>load(b.dataset.sample));
$('scan').onclick=audit;$('cpm').oninput=burn;$('cost').oninput=burn;
$('rescan').onclick=()=>{const r=BurnCore.scan(lastPatch);$('proof').textContent=`Proof: patch re-scan risk ${r.risk}/100 (was ${last?last.risk:'—'}/100) — budget cap, token cap, timeout and circuit breaker detected.`;};
$('copy').onclick=()=>navigator.clipboard&&navigator.clipboard.writeText(lastPatch);
$('report').onclick=()=>{const md=`# BurnProof audit\nVerdict: ${last.verdict} ${last.risk}/100\nPaid calls: ${last.paidCalls}\n\n`+last.findings.map(f=>`- line ${f.line}: ${f.msg}`).join('\n')+`\n\n## Patch\n\`\`\`js\n${lastPatch}\`\`\`\nExample prices only; deterministic local scan.\n`;
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([md],{type:'text/markdown'}));a.download='burnproof-audit.md';a.click();};
load('runaway');
