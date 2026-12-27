from pathlib import Path
import xml.etree.ElementTree as ET
import re, json, sys, urllib.request

md = Path("README.md").read_text(encoding="utf-8")
anchors = set(re.findall(r'<a name="([\w-]+)"', md))
for heading in re.findall(r"^#+ (.+)$", md, re.M):
    label = re.sub(r"\[([^]]+)\]\([^)]+\)", r"\1", heading)
    anchors.add(re.sub(r"[^\w -]", "", label.lower()).replace(" ", "-"))
for name in re.findall(r'(?:href="|\()#([\w-]+)', md):
    assert name in anchors, name
assert md.count("<details>") == md.count("</details>")
files = set(re.findall(r'assets/[\w-]+\.svg', md))
referenced = files
files = {f.as_posix() for f in Path("assets").glob("*.svg")}
assert referenced and referenced <= files, referenced - files
for name in files:
    assert Path(name).stat().st_size < 100000
    root = ET.parse(name)
    for el in root.iter():
        assert el.tag.split("}")[-1] in {"svg","path","rect","circle","text","title","g","defs","pattern","linearGradient","stop","animate","style"}
        for k,v in el.attrib.items():
            assert not k.lower().startswith("on") and "href" not in k.lower()
    assert not re.search(r'url\((?!#)|@import|javascript:',Path(name).read_text(encoding="utf-8"),re.I)
data=json.loads(Path("snapshot.json").read_text())
urls=set(re.findall(r'https://[^\s"<>\)]+',md))
for url in urls:
    assert urllib.parse.urlparse(url).hostname in {"github.com","www.linkedin.com","karthikeyan124.github.io","jobflow-ai-delta.vercel.app","knowvera-seven.vercel.app"},url
    if url.startswith("https://github.com/KARTHIKEYAN124/"):
        assert url.split("/")[4].split("#")[0] in {r["name"] for r in data["repos"]},url
    elif url.startswith("https://github.com/openAMRobot/"):
        assert url in {a["url"] for a in data["activity"]},url
    elif "--links" in sys.argv and "linkedin.com" not in url and "github.com/" not in url:
        with urllib.request.urlopen(url,timeout=20) as r:
            assert r.status==200,url
print(len(files),"SVGs,",len(urls),"destinations,",len(anchors),"headings")
