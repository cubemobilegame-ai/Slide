"""Kategoria wiekowa i kategoria sklepu. TRYB: bez argumentu tylko odczyt."""
from ascapi import *
A=[a["id"] for a in api("GET",f"/v1/apps?filter[bundleId]={BID}")["data"] if a["attributes"]["bundleId"]==BID][0]
I=[i for i in api("GET",f"/v1/apps/{A}/appInfos")["data"] if i["attributes"].get("state")=="PREPARE_FOR_SUBMISSION"][0]
d=api("GET",f"/v1/appInfos/{I['id']}/ageRatingDeclaration")
print("INFO",json.dumps(I["attributes"]));print("WIEK",json.dumps(d))
for k in("primaryCategory","primarySubcategoryOne","primarySubcategoryTwo"): print("KAT",k,json.dumps((api("GET",f"/v1/appInfos/{I['id']}/{k}").get("data") or {}).get("id")))
at=d["data"]["attributes"];N="NONE"
W=dict(alcoholTobaccoOrDrugUseOrReferences="INFREQUENT_OR_MILD",contests=N,gamblingSimulated=N,gunsOrOtherWeapons=N,medicalOrTreatmentInformation=N,profanityOrCrudeHumor=N,sexualContentGraphicAndNudity=N,sexualContentOrNudity=N,horrorOrFearThemes=N,matureOrSuggestiveThemes=N,violenceCartoonOrFantasy=N,violenceRealistic=N,violenceRealisticProlongedGraphicOrSadistic=N,advertising=True,gambling=False,healthOrWellnessTopics=False,lootBox=False,messagingAndChat=False,parentalControls=False,ageAssurance=False,unrestrictedWebAccess=False,userGeneratedContent=False,socialMedia=False)
W={k:v for k,v in W.items() if at.get(k) is None}
def pt(x): return api("PATCH",f"/v1/ageRatingDeclarations/{d['data']['id']}",{"data":{"type":"ageRatingDeclarations","id":d["data"]["id"],"attributes":x}})
if W:
    r=pt(W)
    if "_err" in r: print("RAZEM",r)
    for k,v in ({"datingAndRelationships":None,"sharedLocation":None} if "_err" not in r else {}).items():
        q=pt({k:False})
        if "_err" in q: q=pt({k:N})
        print("DOD",k,q.get("_body","ok"))
if not (api("GET",f"/v1/appInfos/{I['id']}/primaryCategory").get("data")):
    c=lambda x:{"data":{"type":"appCategories","id":x}}
    print("KATEGORIA",api("PATCH",f"/v1/appInfos/{I['id']}",{"data":{"type":"appInfos","id":I["id"],"relationships":{"primaryCategory":c("GAMES"),"primarySubcategoryOne":c("GAMES_PUZZLE"),"primarySubcategoryTwo":c("GAMES_CASUAL")}}}).get("_body","ok"))
d=api("GET",f"/v1/appInfos/{I['id']}/ageRatingDeclaration")["data"]["attributes"];print("PO",json.dumps(d))
i=api("GET",f"/v1/appInfos/{I['id']}")["data"]["attributes"];print("OCENA",json.dumps(i))
for k in("primaryCategory","primarySubcategoryOne","primarySubcategoryTwo"): print("KAT2",k,(api("GET",f"/v1/appInfos/{I['id']}/{k}").get("data") or {}).get("id"))
# manifest prywatnosci bibliotek reklam
import zipfile,io,tarfile,plistlib
for pod,h in(("Google-Mobile-Ads-SDK",None),("GoogleUserMessagingPlatform",None)):
    try:
        m=hashlib.md5(pod.encode()).hexdigest();ix=urllib.request.urlopen(f"https://cdn.cocoapods.org/all_pods_versions_{m[0]}_{m[1]}_{m[2]}.txt",timeout=60).read().decode()
        ver=[l for l in ix.splitlines() if l.startswith(pod+"/")][0].split("/")[1:];ver=sorted([v for v in ver if v.replace(".","").isdigit()],key=lambda v:[int(x) for x in v.split(".")])[-1]
        sp=json.loads(urllib.request.urlopen(f"https://cdn.cocoapods.org/Specs/{m[0]}/{m[1]}/{m[2]}/{pod}/{ver}/{pod}.podspec.json",timeout=60).read());u=sp["source"]["http"];b=urllib.request.urlopen(u,timeout=300).read()
        F=zipfile.ZipFile(io.BytesIO(b)) if b[:2]==b"PK" else None;T=None if F else tarfile.open(fileobj=io.BytesIO(b));names=F.namelist() if F else T.getnames()
        n=[x for x in names if x.endswith("PrivacyInfo.xcprivacy")][0];p=plistlib.loads(F.read(n) if F else T.extractfile(n).read())
        print("MANIFEST",pod,ver,"sledzenie",p.get("NSPrivacyTracking"))
        for t in p.get("NSPrivacyCollectedDataTypes",[]): print("DANE",t["NSPrivacyCollectedDataType"][30:],"powiazane",t["NSPrivacyCollectedDataTypeLinked"],"sledzenie",t["NSPrivacyCollectedDataTypeTracking"],[x[37:] for x in t["NSPrivacyCollectedDataTypePurposes"]])
    except Exception as e: print("MANIFEST BLAD",pod,repr(e)[:300])
