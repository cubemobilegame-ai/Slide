"""Podpina najnowszy build i WYSYLA wersje do recenzji Apple. Uruchamiac tylko na wyrazna prosbe."""
from ascapi import *
MIN=int(os.environ.get("MIN_BUILD","3"))
a=[x["id"] for x in api("GET",f"/v1/apps?filter[bundleId]={BID}")["data"] if x["attributes"]["bundleId"]==BID][0]
V=[v for v in api("GET",f"/v1/apps/{a}/appStoreVersions")["data"] if v["attributes"].get("appStoreState")=="PREPARE_FOR_SUBMISSION"][0]
for i in range(40):
    bs=api("GET",f"/v1/builds?filter[app]={a}&sort=-uploadedDate&limit=3").get("data",[])
    if bs and int(bs[0]["attributes"]["version"])>=MIN and bs[0]["attributes"]["processingState"]=="VALID": break
    print("REC czekam",[(b["attributes"]["version"],b["attributes"]["processingState"]) for b in bs]);time.sleep(30)
else: sys.exit("REC brak nowego builda")
b=bs[0];print("REC build",b["attributes"]["version"],"szyfrowanie",b["attributes"].get("usesNonExemptEncryption"))
print("REC podpiecie",api("PATCH",f"/v1/appStoreVersions/{V['id']}/relationships/build",{"data":{"type":"builds","id":b["id"]}}) or "ok")
if (api("GET",f"/v1/appStoreVersions/{V['id']}/build").get("data") or {}).get("id")!=b["id"]: sys.exit("REC build sie nie podpial")
S=api("GET",f"/v1/reviewSubmissions?filter[app]={a}&filter[platform]=IOS&filter[state]=READY_FOR_REVIEW").get("data",[])
s=S[0] if S else api("POST","/v1/reviewSubmissions",{"data":{"type":"reviewSubmissions","attributes":{"platform":"IOS"},"relationships":{"app":{"data":{"type":"apps","id":a}}}}}).get("data")
it=api("GET",f"/v1/reviewSubmissions/{s['id']}/items").get("data",[])
if not it:
    r=api("POST","/v1/reviewSubmissionItems",{"data":{"type":"reviewSubmissionItems","relationships":{"reviewSubmission":{"data":{"type":"reviewSubmissions","id":s["id"]}},"appStoreVersion":{"data":{"type":"appStoreVersions","id":V["id"]}}}}})
    if "_err" in r:
        print("REC BLAD",r["_body"]);sys.exit(1)
r=api("PATCH","/v1/reviewSubmissions/"+s["id"],{"data":{"type":"reviewSubmissions","id":s["id"],"attributes":{"submitted":True}}})
print("REC wyslanie",r.get("_body") or r["data"]["attributes"])
print("REC stan wersji",api("GET",f"/v1/appStoreVersions/{V['id']}")["data"]["attributes"]["appStoreState"])
