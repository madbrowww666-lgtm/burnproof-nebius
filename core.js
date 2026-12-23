(function(root){'use strict';
const PAID=[/openai/i,/anthropic/i,/gemini|generativeai/i,/nebius|tokenfactory/i,/chat\.completions\.create/i,/messages\.create/i,/generateContent/i,/api\.openai\.com/i];
function scan(code){const lines=String(code||'').split('\n');const f=[];
 lines.forEach((l,i)=>{const n=i+1;
  if(PAID.some(r=>r.test(l))&&/create|generate|fetch|post|completion/i.test(l))f.push({line:n,kind:'paid-call',sev:3,msg:'Paid AI call found'});
  if(/while\s*\(\s*true|for\s*\(;;\)/.test(l))f.push({line:n,kind:'unbounded-loop',sev:6,msg:'Unbounded loop can call the model forever'});
  if(/retry|attempt/i.test(l)&&!/backoff|delay|sleep|jitter/i.test(code))f.push({line:n,kind:'retry-no-backoff',sev:4,msg:'Retry without backoff'});
  if(/sk-[A-Za-z0-9]{12,}|api[_-]?key\s*[:=]\s*['"][^'"]{8,}/i.test(l))f.push({line:n,kind:'secret-in-code',sev:5,msg:'Secret-looking key in code'});
 });
 const paid=f.filter(x=>x.kind==='paid-call').length;
 if(paid&&!/max_tokens|maxTokens|max_output_tokens/.test(code))f.push({line:0,kind:'no-token-cap',sev:4,msg:'No max token cap anywhere'});
 if(paid&&!/budget|spend|cap|limit|circuit/i.test(code))f.push({line:0,kind:'no-budget-guard',sev:5,msg:'No budget guard anywhere'});
 const risk=Math.min(100,f.reduce((s,x)=>s+x.sev*4,0));
 return{findings:f,paidCalls:paid,risk,verdict:paid===0?'REFUSE: no paid AI call detected':risk>=70?'BURN RISK: CRITICAL':risk>=40?'BURN RISK: HIGH':risk>=15?'BURN RISK: WATCH':'GUARDED'};}
function burn(callsPerMin,costPerCall,hours){const perHour=callsPerMin*60*costPerCall;return{perHour,perDay:perHour*24,window:perHour*hours,calls:callsPerMin*60*hours};}
function patch(code){return `// BURNPROOF GUARD — generated patch, re-scan me\nconst BUDGET_USD = 5.00; let spent = 0;\nasync function guardedCall(fn, estCostUsd){\n  if (spent + estCostUsd > BUDGET_USD) throw new Error('BUDGET_CAP: refusing paid call');\n  const ctl = new AbortController(); const timer = setTimeout(()=>ctl.abort(), 20000);\n  try { const r = await fn({signal: ctl.signal, max_tokens: 800}); spent += estCostUsd; return r; }\n  finally { clearTimeout(timer); }\n}\n// circuit breaker: stop after 3 failures, exponential backoff with jitter\nasync function withBackoff(fn){ let delay=500; for(let attempt=0; attempt<3; attempt++){ try{return await fn();}catch(e){ await new Promise(r=>setTimeout(r, delay+Math.random()*250)); delay*=2; } } throw new Error('CIRCUIT_OPEN'); }\n`;}
const api={scan,burn,patch}; if(typeof module!=='undefined')module.exports=api; root.BurnCore=api;})(typeof window!=='undefined'?window:globalThis);
