"""Podpina najnowszy gotowy build do wersji w przygotowaniu (wyrownuje numer wersji). Nie wysyla do recenzji."""
from ascapi import *
A=[a["id"] for a in api("GET",f"/v1/apps?filter[bundleId]={BID}")["data"] if a["attributes"]["bundleId"]==BID][0]
V=[v for v in api("GET",f"/v1/apps/{A}/appStoreVersions")["data"] if v["attributes"].get("appStoreState")=="PREPARE_FOR_SUBMISSION"][0]
r=api("GET",f"/v1/builds?filter[app]={A}&filter[processingState]=VALID&sort=-uploadedDate&include=preReleaseVersion&limit=5")
b=r["data"][0];pv={i["id"]:i["attributes"]["version"] for i in r["included"]}[b["relationships"]["preReleaseVersion"]["data"]["id"]]
print("BUILD",b["attributes"]["version"],"wersja builda",pv,"| wersja w sklepie",V["attributes"]["versionString"])
def attach(): return api("PATCH",f"/v1/appStoreVersions/{V['id']}/relationships/build",{"data":{"type":"builds","id":b["id"]}})
x=attach();print("PODPIECIE",x)
if "_err" in x and pv!=V["attributes"]["versionString"]:
    print("NUMER",{k:v for k,v in api("PATCH",f"/v1/appStoreVersions/{V['id']}",{"data":{"type":"appStoreVersions","id":V["id"],"attributes":{"versionString":pv}}}).items() if k=="_body"} or "ok");print("PODPIECIE2",attach())
print("STAN build:",(api("GET",f"/v1/appStoreVersions/{V['id']}/build").get("data") or {}).get("attributes",{}).get("version"),"wersja:",api("GET",f"/v1/appStoreVersions/{V['id']}")["data"]["attributes"]["versionString"])
