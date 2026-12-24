"""Capture public production resources; never submit forms or use credentials."""
import base64, hashlib, json, re
from collections import deque
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlsplit, urldefrag, unquote_to_bytes
from urllib.request import Request, urlopen
ROOT = "https://cadence-55bab1.webflow.io/"
OUT = Path("recovery/capture")
ROUTES = ["", "features","how-it-works","pricing","changelog","about","careers","blog","contact","docs","api","status","security","privacy","terms"]
MAX_BYTES = 32 * 1024 * 1024
MAX_REQUESTS = 350
class Links(HTMLParser):
    def __init__(self):
        super().__init__(); self.urls = []
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag in ("script","img","source","video","audio"):
            self.urls += [a[k] for k in ("src","poster") if a.get(k)]
        if tag == "link" and a.get("href") and a.get("rel","") in ("stylesheet","preload","modulepreload","icon"):
            self.urls.append(a["href"])
        if a.get("srcset"):
            self.urls += [item.strip().split()[0] for item in a["srcset"].split(",") if item.strip()]
def store(group, url, data):
    suffix = Path(urlsplit(url).path).suffix[:12] or ".bin"
    if not re.fullmatch(r"\.[a-zA-Z0-9]+", suffix): suffix = ".bin"
    path = OUT / group / (hashlib.sha256(url.encode()).hexdigest()[:20] + suffix)
    path.parent.mkdir(parents=True, exist_ok=True); path.write_bytes(data)
    return str(path.relative_to(OUT))
def extract_map(url, data):
    m = json.loads(data)
    if not isinstance(m, dict) or m.get("version") != 3: raise ValueError("not a v3 source map")
    sources = []
    def walk(item):
        for name, code in zip(item.get("sources", []), item.get("sourcesContent") or []):
            if isinstance(code, str):
                sources.append({"name":name,"file":store("sources",url+"#"+name,code.encode())})
        for section in item.get("sections", []):
            if isinstance(section.get("map"), dict): walk(section["map"])
    walk(m)
    return sources
def main():
    OUT.mkdir(parents=True, exist_ok=True)
    queue = deque(urljoin(ROOT,r) for r in ROUTES)
    seen = set(); records = []
    while queue and len(seen) < MAX_REQUESTS:
        url = urldefrag(queue.popleft())[0]
        if url in seen or urlsplit(url).scheme not in ("http","https"): continue
        seen.add(url); row = {"url":url}; records.append(row)
        try:
            with urlopen(Request(url,headers={"User-Agent":"Cadence-Recovery/1.0"}),timeout=15) as response:
                data = response.read(MAX_BYTES+1)
                if len(data)>MAX_BYTES: raise ValueError("resource exceeds limit")
                final = response.geturl(); mime=response.headers.get_content_type()
                row.update(status=response.status,final_url=final,mime=mime,bytes=len(data),file=store("raw",url,data),sha256=hashlib.sha256(data).hexdigest())
                maps = [response.headers.get("SourceMap"),response.headers.get("X-SourceMap")]
            path=urlsplit(final).path.lower()
            if path.endswith(".map") or mime=="application/json":
                try: row["sources"]=extract_map(final,data)
                except (ValueError,TypeError,AttributeError): pass
            if mime=="text/html":
                parser=Links(); parser.feed(data.decode("utf-8","replace"))
                for item in parser.urls: queue.append(urljoin(final,item))
            if path.endswith((".js",".mjs",".css")) or mime in ("text/css","text/javascript","application/javascript"):
                body=data.decode("utf-8","replace")
                maps+=re.findall(r"sourceMappingURL\s*=\s*([^\s*]+)",body)
                # Hidden source-map candidate. 404 is recorded rather than treated as proof.
                parts=urlsplit(final); queue.append(parts._replace(path=parts.path+".map").geturl())
                if path.endswith(".css"):
                    for ref in re.findall(r"url\(\s*['\"]?([^'\"\s)]+)",body):
                        if not ref.startswith("data:"): queue.append(urljoin(final,ref))
                else:
                    for ref in re.findall(r"""(?:import\s*(?:\(\s*)?|from\s*)['"]([^'"]+\.m?js(?:\?[^'"]*)?)['"]""",body):
                        if ref.startswith((".", "/", "https://")): queue.append(urljoin(final,ref))
            for ref in filter(None,maps):
                if ref.startswith("data:"):
                    head, payload = ref.split(",",1)
                    raw=base64.b64decode(payload) if ";base64" in head else unquote_to_bytes(payload)
                    key=final+"#inline-map"; row.setdefault("inline_maps",[]).append({"file":store("maps",key,raw),"sources":extract_map(key,raw)})
                else: queue.append(urljoin(final,ref))
        except Exception as exc: row["error"]=str(exc)
        (OUT/"inventory.json").write_text(json.dumps(records,indent=2,ensure_ascii=False))
    print(f"Recorded {len(records)} URLs; {len(queue)} queued but not processed. See {OUT/'inventory.json'}")
if __name__=="__main__": main()
