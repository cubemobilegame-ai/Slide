"""Kontakt i notatka dla recenzenta, prawa autorskie, prawa do tresci, cena, kraje. Nie wysyla do recenzji."""
from ascapi import *
A=[a for a in api("GET",f"/v1/apps?filter[bundleId]={BID}")["data"] if a["attributes"]["bundleId"]==BID][0];a=A["id"]
V=[v for v in api("GET",f"/v1/apps/{a}/appStoreVersions")["data"] if v["attributes"].get("appStoreState")=="PREPARE_FOR_SUBMISSION"][0]
print("WER",json.dumps(V["attributes"]));print("APLIK",json.dumps(A["attributes"]))
NOTE="""No login is needed. There are no user accounts; the game starts right after a short studio intro.

How to play: swipe an object on the table towards the creature and let go. Stop it as close to the far edge as possible, past the striped tape, without letting it fall. Later levels add targets, wind, ice, magnets, portals and other obstacles.

Good to know:
- The app shows ads from Google AdMob (banner, full screen and optional rewarded ads). A consent form (Google UMP) is shown where required, and the App Tracking Transparency prompt appears before tracking.
- Rewarded ads are optional and give extra lives or in-game coins. There are no in-app purchases.
- Lives refill over time. Notifications are optional and only tell the player that lives are full.
- The language follows the device (11 languages) and falls back to English. It can be changed in Settings.
- The second character, Gruff, can be chosen in Settings and is bought with in-game coins only.
- Some table scenes contain drawn glasses such as a beer mug, a cocktail and a sake bottle as objects to slide. Nobody drinks them."""
at=dict(contactFirstName="Paweł",contactLastName="Lesiak",contactPhone="+48602204004",contactEmail="cubemobilegame@gmail.com",demoAccountRequired=False,notes=NOTE)
r=api("GET",f"/v1/appStoreVersions/{V['id']}/appStoreReviewDetail").get("data")
x=api("PATCH","/v1/appStoreReviewDetails/"+r["id"],{"data":{"type":"appStoreReviewDetails","id":r["id"],"attributes":at}}) if r else api("POST","/v1/appStoreReviewDetails",{"data":{"type":"appStoreReviewDetails","attributes":at,"relationships":{"appStoreVersion":{"data":{"type":"appStoreVersions","id":V["id"]}}}}})
print("KONTAKT",x.get("_body","ok"))
if not V["attributes"].get("copyright"): print("COPYRIGHT",api("PATCH","/v1/appStoreVersions/"+V["id"],{"data":{"type":"appStoreVersions","id":V["id"],"attributes":{"copyright":"2026 Cube Mobile Games"}}}).get("_body","ok"))
if not A["attributes"].get("contentRightsDeclaration"): print("TRESCI",api("PATCH","/v1/apps/"+a,{"data":{"type":"apps","id":a,"attributes":{"contentRightsDeclaration":"DOES_NOT_USE_THIRD_PARTY_CONTENT"}}}).get("_body","ok"))
m=api("GET",f"/v1/appPriceSchedules/{a}/manualPrices?include=appPricePoint&limit=5")
if m.get("data"): print("CENA juz jest",[i["attributes"].get("customerPrice") for i in m.get("included",[])])
else:
    pp=api("GET",f"/v1/apps/{a}/appPricePoints?filter[territory]=USA&limit=200")["data"];z=[p for p in pp if float(p["attributes"]["customerPrice"])==0][0]["id"]
    print("CENA",api("POST","/v1/appPriceSchedules",{"data":{"type":"appPriceSchedules","relationships":{"app":{"data":{"type":"apps","id":a}},"baseTerritory":{"data":{"type":"territories","id":"USA"}},"manualPrices":{"data":[{"type":"appPrices","id":"${p}"}]}}},"included":[{"type":"appPrices","id":"${p}","attributes":{"startDate":None},"relationships":{"appPricePoint":{"data":{"type":"appPricePoints","id":z}}}}]}).get("_body","ok"))
def kraje():
    out=[];v=api("GET",f"/v1/apps/{a}/appAvailabilityV2")
    if not v.get("data"): return None
    r=api("GET",f"/v2/appAvailabilities/{v['data']['id']}/territoryAvailabilities?limit=50&include=territory")
    while "data" in r:
        out+=[(t["id"],t["relationships"]["territory"]["data"]["id"],t["attributes"]["available"]) for t in r["data"]];n=r.get("links",{}).get("next")
        if not n: break
        r=api("GET",n)
    return out
k=kraje()
if k is None:
    t=[q["id"] for q in api("GET","/v1/territories?limit=200")["data"]];inc=[{"type":"territoryAvailabilities","id":"${"+c+"}","attributes":{"available":c!="CHN"},"relationships":{"territory":{"data":{"type":"territories","id":c}}}} for c in t]
    print("KRAJE",len(t),api("POST","/v2/appAvailabilities",{"data":{"type":"appAvailabilities","attributes":{"availableInNewTerritories":True},"relationships":{"app":{"data":{"type":"apps","id":a}},"territoryAvailabilities":{"data":[{"type":"territoryAvailabilities","id":i["id"]} for i in inc]}}},"included":inc}).get("_body","ok"))
else:
    for i,c,av in k:
        if av!=(c!="CHN"): print("ZMIANA",c,api("PATCH","/v1/territoryAvailabilities/"+i,{"data":{"type":"territoryAvailabilities","id":i,"attributes":{"available":c!="CHN"}}}).get("_body","ok"))
k=kraje() or [];print("KRAJE dostepne",sum(x[2] for x in k),"wylaczone",[x[1] for x in k if not x[2]])
q=api("GET",f"/v1/appStoreVersions/{V['id']}/appStoreReviewDetail")["data"]["attributes"];print("KONIEC",q["contactFirstName"],q["contactLastName"],q["contactPhone"],q["contactEmail"],"logowanie",q["demoAccountRequired"],"notatka",len(q["notes"]))
