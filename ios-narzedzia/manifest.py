import urllib.request,zipfile,io,plistlib,re
s=urllib.request.urlopen("https://raw.githubusercontent.com/googleads/swift-package-manager-google-mobile-ads/main/Package.swift").read().decode()
u=re.findall(r'https://dl[^"]+',s)[0];print("MAN",u)
Z=zipfile.ZipFile(io.BytesIO(urllib.request.urlopen(u,timeout=300).read()))
n=[x for x in Z.namelist() if x.endswith("PrivacyInfo.xcprivacy")];p=plistlib.loads(Z.read(n[0]));print("MAN sledzenie",p.get("NSPrivacyTracking"))
for t in p["NSPrivacyCollectedDataTypes"]: print("MAN",t["NSPrivacyCollectedDataType"][30:],"powiazane",t["NSPrivacyCollectedDataTypeLinked"],"sledzenie",t["NSPrivacyCollectedDataTypeTracking"],[x[37:] for x in t["NSPrivacyCollectedDataTypePurposes"]])
