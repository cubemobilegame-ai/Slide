"""Opisy we wszystkich jezykach i zrzuty do wersji czekajacej na wyslanie. Nie wysyla do recenzji."""
from ascapi import *
H=pathlib.Path(__file__).parent;T=json.loads((H/"opisy.json").read_text(encoding="utf-8"))
SUP="https://cube-mobile-games.web.app";PRIV=SUP+"/privacy-policy.html";bad=[]
def lst(p):
    out=[];r=api("GET",p)
    while True:
        if "_err" in r: print("::error::",p,r);sys.exit(1)
        out+=r["data"];n=r.get("links",{}).get("next")
        if not n: return out
        r=api("GET",n)
def put(kind,rel,parent,pid,have,loc,at):
    for k in range(4):
        if loc in have: r=api("PATCH",f"/v1/{kind}/{have[loc]}",{"data":{"type":kind,"id":have[loc],"attributes":at}})
        else: r=api("POST",f"/v1/{kind}",{"data":{"type":kind,"attributes":{"locale":loc,**at},"relationships":{rel:{"data":{"type":parent,"id":pid}}}}})
        if r.get("_err") in(429,500,502,503): time.sleep(8*(k+1));continue
        break
    if "_err" in r: bad.append((kind,loc,r["_body"][:400]));print("BLAD",loc,r["_err"],r["_body"][:400]);return None
    return r["data"]["id"]
A=[a for a in lst(f"/v1/apps?filter[bundleId]={BID}") if a["attributes"]["bundleId"]==BID][0];aid=A["id"];prim=A["attributes"]["primaryLocale"]
V=[v for v in lst(f"/v1/apps/{aid}/appStoreVersions") if v["attributes"].get("appStoreState")=="PREPARE_FOR_SUBMISSION"][0]["id"]
I=[i for i in lst(f"/v1/apps/{aid}/appInfos") if i["attributes"].get("state",i["attributes"].get("appStoreState"))=="PREPARE_FOR_SUBMISSION"][0]["id"]
hi=lambda:{l["attributes"]["locale"]:l["id"] for l in lst(f"/v1/appInfos/{I}/appInfoLocalizations?limit=200")}
hv=lambda:{l["attributes"]["locale"]:l["id"] for l in lst(f"/v1/appStoreVersions/{V}/appStoreVersionLocalizations?limit=200")}
HV=hv()
for loc,x in T.items(): put("appStoreVersionLocalizations","appStoreVersion","appStoreVersions",V,HV,loc,{"description":x["description"],"keywords":x["keywords"],"promotionalText":x["promotionalText"],"supportUrl":SUP,"marketingUrl":SUP})
HI=hi()
for loc,x in T.items(): put("appInfoLocalizations","appInfo","appInfos",I,HI,loc,{"name":x["name"],"subtitle":x["subtitle"],"privacyPolicyUrl":PRIV})
# zrzuty tylko w jezyku glownym, pozostale jezyki biora je stamtad
pl=hv()[prim];S={s["attributes"]["screenshotDisplayType"]:s["id"] for s in lst(f"/v1/appStoreVersionLocalizations/{pl}/appScreenshotSets")}
for typ,m in(("APP_IPHONE_67","iphone"),("APP_IPAD_PRO_3GEN_129","ipad")):
    sid=S.get(typ)
    if not sid:
        r=api("POST","/v1/appScreenshotSets",{"data":{"type":"appScreenshotSets","attributes":{"screenshotDisplayType":typ},"relationships":{"appStoreVersionLocalization":{"data":{"type":"appStoreVersionLocalizations","id":pl}}}}})
        if "_err" in r: print("BLAD zestaw",typ,r);bad.append(typ);continue
        sid=r["data"]["id"]
    if lst(f"/v1/appScreenshotSets/{sid}/appScreenshots"): print(typ,"zrzuty juz sa, nie ruszam");continue
    for n in range(1,9):
        f=H/"zrzuty"/f"{m}-{n}.jpg";b=f.read_bytes()
        r=api("POST","/v1/appScreenshots",{"data":{"type":"appScreenshots","attributes":{"fileName":f.name,"fileSize":len(b)},"relationships":{"appScreenshotSet":{"data":{"type":"appScreenshotSets","id":sid}}}}})
        if "_err" in r: print("BLAD",f.name,r);bad.append(f.name);continue
        for o in r["data"]["attributes"]["uploadOperations"]:
            q=urllib.request.Request(o["url"],method=o["method"],data=b[o["offset"]:o["offset"]+o["length"]],headers={h["name"]:h["value"] for h in o["requestHeaders"]});urllib.request.urlopen(q,timeout=180).read()
        r=api("PATCH","/v1/appScreenshots/"+r["data"]["id"],{"data":{"type":"appScreenshots","id":r["data"]["id"],"attributes":{"uploaded":True,"sourceFileChecksum":hashlib.md5(b).hexdigest()}}})
        if "_err" in r: print("BLAD",f.name,r);bad.append(f.name)
time.sleep(60)
for s in lst(f"/v1/appStoreVersionLocalizations/{pl}/appScreenshotSets"): print("ZRZUTY",s["attributes"]["screenshotDisplayType"],[x["attributes"]["assetDeliveryState"]["state"] for x in lst(f"/v1/appScreenshotSets/{s['id']}/appScreenshots")])
print("JEZYKI opis",len(hv()),"nazwa",len(hi()),"BLEDY",len(bad),bad)
if bad: sys.exit(1)
