"""Tylko odczyt: aplikacja, identyfikator, wersje, jezyki, buildy."""
from ascapi import *
def lst(p):
    out=[];r=api("GET",p)
    while True:
        if "_err" in r: print("BLAD",p,r["_err"],r["_body"][:300]);return out
        out+=r.get("data",[]);n=r.get("links",{}).get("next")
        if not n: return out
        r=api("GET",n)
print("BUNDLE", [(x["attributes"]["identifier"],x["attributes"]["name"],x["attributes"]["platform"]) for x in lst(f"/v1/bundleIds?filter[identifier]={BID}")])
apps=lst("/v1/apps?limit=200&fields[apps]=name,bundleId,sku,primaryLocale")
for a in apps:
    t=a["attributes"]
    if "slide" in (t["name"]+t["bundleId"]).lower() or "fluff" in t["name"].lower() or t["bundleId"]==BID: print("APP",a["id"],t)
m=[a for a in apps if a["attributes"]["bundleId"]==BID]
if m:
    A=m[0]["id"]
    for v in lst(f"/v1/apps/{A}/appStoreVersions"):
        print("WERSJA",v["id"],v["attributes"]["versionString"],v["attributes"].get("appStoreState"),v["attributes"]["platform"])
        for l in lst(f"/v1/appStoreVersions/{v['id']}/appStoreVersionLocalizations?limit=200"): print("  LOK",l["attributes"]["locale"],len(l["attributes"].get("description") or ""),l["attributes"].get("keywords"))
    for i in lst(f"/v1/apps/{A}/appInfos"):
        print("INFO",i["id"],{k:i["attributes"].get(k) for k in("appStoreState","state","appStoreAgeRating")})
        for l in lst(f"/v1/appInfos/{i['id']}/appInfoLocalizations?limit=200"): print("  ",l["attributes"]["locale"],l["attributes"].get("name"),"|",l["attributes"].get("subtitle"),"|",l["attributes"].get("privacyPolicyUrl"))
    print("BUILDY",[(b["attributes"]["version"],b["attributes"]["processingState"]) for b in lst(f"/v1/builds?filter[app]={A}&limit=20")])
