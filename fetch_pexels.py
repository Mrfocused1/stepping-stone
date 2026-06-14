import json, os, urllib.request, urllib.parse
KEY=os.environ.get("PEXELS_API_KEY", "")  # set PEXELS_API_KEY in your env
ASSETS="assets"
UA="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/120 Safari/537.36"
def get(url, auth=False):
    h={"User-Agent":UA}
    if auth: h["Authorization"]=KEY
    return urllib.request.urlopen(urllib.request.Request(url, headers=h), timeout=60)
def api(url): return json.load(get(url, auth=True))
def dl(url, fn):
    data=get(url).read()
    open(os.path.join(ASSETS,fn),"wb").write(data)
    print("  saved", fn, len(data)//1024,"KB")
def photo(query, fn, orientation="landscape", pick=0):
    d=api("https://api.pexels.com/v1/search?"+urllib.parse.urlencode(
        {"query":query,"per_page":15,"orientation":orientation}))
    ph=d.get("photos",[])
    if not ph: print("  NO RESULT",query); return
    p=ph[min(pick,len(ph)-1)]
    print(f"[{query}] -> {fn} by {p['photographer']}")
    dl(p["src"].get("large2x") or p["src"]["large"], fn)
def video(query, fn, pick=0):
    d=api("https://api.pexels.com/videos/search?"+urllib.parse.urlencode(
        {"query":query,"per_page":15,"orientation":"landscape","size":"medium"}))
    vids=d.get("videos",[])
    if not vids: print("  NO VIDEO",query); return
    v=vids[min(pick,len(vids)-1)]
    files=sorted([f for f in v["video_files"] if f.get("width")], key=lambda f:abs((f["width"] or 0)-1280))
    print(f"[VIDEO {query}] -> {fn} ({files[0]['width']}px) by {v['user']['name']}")
    dl(files[0]["link"], fn)
jobs=[("diverse teenagers smiling group","hero-card.jpg","landscape",1),
 ("young people city diverse friends","hero-2.jpg","landscape",2),
 ("youth mentor teenager talking","adventure-1.jpg","landscape",0),
 ("teenagers art workshop class","adventure-2.jpg","landscape",0),
 ("teenager music recording studio","adventure-3.jpg","landscape",1),
 ("teenagers basketball court community","adventure-4.jpg","landscape",0),
 ("diverse group young people happy","card-market.jpg","landscape",3),
 ("youth club teenagers together","card-fill.jpg","landscape",2),
 ("volunteers community team smiling","card-team.jpg","landscape",1),
 ("celebration party people cheering","perf-1.jpg","landscape",2),
 ("mentor helping teenager study","perf-2.jpg","landscape",1),
 ("volunteer young people community work","perf-3.jpg","landscape",2),
 ("black woman professional portrait","about-amara.jpg","portrait",1),
 ("black man professional portrait smiling","about-daniel.jpg","portrait",2),
 ("young people learning together classroom","about-team.jpg","landscape",4)]
for q,fn,o,p in jobs:
    try: photo(q,fn,o,p)
    except Exception as e: print("  ERR",q,e)
for q,fn,p in [("young people community group","project.mp4",0),
               ("children playing outdoors","project-2.mp4",1)]:
    try: video(q,fn,p)
    except Exception as e: print("  ERR video",q,e)
print("ALL DONE")
