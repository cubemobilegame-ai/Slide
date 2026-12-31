"""Kategoria wiekowa i kategoria sklepu. TRYB: bez argumentu tylko odczyt."""
from ascapi import *
A=[a["id"] for a in api("GET",f"/v1/apps?filter[bundleId]={BID}")["data"] if a["attributes"]["bundleId"]==BID][0]
I=[i for i in api("GET",f"/v1/apps/{A}/appInfos")["data"] if i["attributes"].get("state")=="PREPARE_FOR_SUBMISSION"][0]
d=api("GET",f"/v1/appInfos/{I['id']}/ageRatingDeclaration")
print("INFO",json.dumps(I["attributes"]));print("WIEK",json.dumps(d))
for k in("primaryCategory","primarySubcategoryOne","primarySubcategoryTwo"): print("KAT",k,json.dumps((api("GET",f"/v1/appInfos/{I['id']}/{k}").get("data") or {}).get("id")))
