"""Stage the local design system for the Claude artifact (relative asset paths back to /_blob/<id>).

Run from the repo root: python3 design-system/tools/stage_for_artifact.py <workdir>
<workdir>/remote.json = {path: sha256} from the artifact file list. Writes only changed files to <workdir>/tree.
Send tree/ with publish_files; set lastChange in design-system.json and send it last.
source/ of LiveCoverLetterBuilder is never sent: raw capture with the test account email.
"""
import sys,json,re,pathlib,hashlib,shutil,urllib.parse,os
S=pathlib.Path(sys.argv[1]); DS=pathlib.Path('design-system').resolve()
R=json.load(open(S/'remote.json')); out=S/'tree'; shutil.rmtree(out,ignore_errors=True)
sha=lambda b:hashlib.sha256(b).hexdigest()
m={}
for g,v in json.load(open(DS/'design-system.json'))['assetGroups'].items():
    for f in v['files'].values(): m[f'assets/{g}/{f["name"]}']=f['blob']
for k,v in json.load(open(DS/'kitchen-sink/blob-map.json'))['images'].items(): m.setdefault(v['path'].removeprefix('design-system/'),k)
pat=re.compile(r'((?:\.\./)+)((?:assets|fonts/templates)/[^"\')&<>?#]+)')
unres=set(); send=[]
for p in sorted(DS.rglob('*')):
    if not p.is_file() or p.name=='.DS_Store': continue
    r=str(p.relative_to(DS))
    if r in('tokens.css','manifest.json','design-system.json') or r.startswith(('archive/','drafts/','kitchen-sink/','tools/','api/','fonts/templates/','assets/Uploads/','components/LiveCoverLetterBuilder/source/')): continue
    if r.startswith('assets/') and p.suffix not in('.md','.json'): 
        if r not in m: unres.add(('asset not in store',r))
        continue
    b=p.read_bytes()
    if p.suffix in('.html','.md','.css'):
        t=b.decode()
        def rep(x):
            base=p.parent.joinpath(x.group(1)).resolve(); q=urllib.parse.unquote(x.group(2)).strip()
            if base!=DS: return x.group(0)
            if q in m: return '/_blob/'+m[q]
            unres.add((r,q)); return x.group(0)
        if r=='components/TemplateStates/preview.html':
            t=re.sub(r'"(assets/[^"]+)"',lambda x:'"'+m[urllib.parse.unquote(x.group(1))]+'"',t); assert t.count("im.src='../../'+")==1
            t=t.replace("im.src='../../'+","im.src='/_blob/'+")
        t=pat.sub(rep,t)
        if r=='README.md':
            a=t.index(' Images, fonts and icons are plain files'); e=t.index('There is no JS bundle',a)
            t=t[:a]+' '+t[e:]
        b=t.encode()
    if R.get('project/'+r)!=sha(b):
        d=out/'project'/r; d.parent.mkdir(parents=True,exist_ok=True); d.write_bytes(b); send.append('project/'+r)
print('unresolved',len(unres),sorted(unres)[:15]); print('send',len(send),sum((out/x).stat().st_size for x in send)/1e6,'MB')
print('changed',[x for x in send if x in R]); print('new',len([x for x in send if x not in R]))
json.dump(send,open(S/'send.json','w'))
