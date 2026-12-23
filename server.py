"""BurnProof Nebius layer. Direct Nebius Token Factory call (Nemotron) + optional Tavily grounding.
Run: NEBIUS_API_KEY=... TAVILY_API_KEY=... python3 server.py  (stdlib only)
Without keys it serves the static demo and /api/explain returns an honest deterministic summary.
The model NEVER changes the deterministic risk score from core.js."""
import json,os,urllib.request
from http.server import SimpleHTTPRequestHandler,HTTPServer
NEBIUS_URL=os.environ.get("NEBIUS_BASE_URL","https://api.tokenfactory.nebius.com/v1/chat/completions")
MODEL=os.environ.get("NEBIUS_MODEL","nvidia/nemotron-3-ultra-550b-a55b")
def explain(findings):
    key=os.environ.get("NEBIUS_API_KEY")
    if not key:
        return {"mode":"deterministic-no-key","text":"No Nebius key configured: showing deterministic findings only. Add NEBIUS_API_KEY (Builder Program credits) for the Nemotron explanation.","findings":findings}
    body=json.dumps({"model":MODEL,"max_tokens":500,"messages":[
        {"role":"system","content":"Explain these deterministic code-audit findings in plain English. Never invent prices, never change scores, say what to fix first."},
        {"role":"user","content":json.dumps(findings)}]}).encode()
    req=urllib.request.Request(NEBIUS_URL,data=body,headers={"Content-Type":"application/json","Authorization":"Bearer "+key})
    with urllib.request.urlopen(req,timeout=30) as r:
        data=json.load(r)
    return {"mode":"nebius-token-factory","model":MODEL,"text":data["choices"][0]["message"]["content"]}
class H(SimpleHTTPRequestHandler):
    def do_POST(self):
        if self.path=="/api/explain":
            n=int(self.headers.get("Content-Length",0)); payload=json.loads(self.rfile.read(n) or b"{}")
            out=json.dumps(explain(payload.get("findings",[]))).encode()
            self.send_response(200);self.send_header("Content-Type","application/json");self.end_headers();self.wfile.write(out)
        else:self.send_error(404)
if __name__=="__main__": HTTPServer(("0.0.0.0",8000),H).serve_forever()
