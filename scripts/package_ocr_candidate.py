import hashlib, json, re, shutil, subprocess, zipfile
from pathlib import Path
root=Path('.')
out=Path('candidate-output')
site=out/'site'
assert not out.exists()
site.mkdir(parents=True)
files=['index.html','app.js','auth-config.js','auth.js','cloud-sync.js','rpc-restore.js','sync-health.js','restore-dry-run.js','backup-preview.js','tng-import.js','vehicle-photos.js','service-worker.js','manifest.webmanifest','.nojekyll','receipt-guard.js','receipt-integrated-ui.js']
for folder in ['assets','icons','paddle-integrated']:
    files.extend(p.as_posix() for p in Path(folder).rglob('*') if p.is_file())
for name in files:
    p=Path(name)
    assert p.is_file() and not p.is_symlink(), name
    dest=site/p
    dest.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy2(p,dest)
for p in site.rglob('*'):
    if p.is_file() and p.suffix.lower() in ('.js','.html','.css','.json','.webmanifest'):
        t=p.read_text(encoding='utf-8')
        assert 'dlbshlvyhfwkorooxbnu.supabase.co' not in t, f'Staging URL: {p}'
        assert not re.search(r'sb_secret_[A-Za-z0-9_-]{10,}',t), f'Privileged key: {p}'
manifest=json.loads((site/'paddle-integrated/offline-manifest.json').read_text())
assert manifest['cache'].startswith('mycar-paddle-production:')
assert len(manifest['files'])==len(set(manifest['files']))
assert 'index.html' in manifest['files'] and 'offline-manifest.json' in manifest['files']
for name in manifest['files']:
    p=Path(name)
    assert not p.is_absolute() and '..' not in p.parts
    assert (site/'paddle-integrated'/p).is_file(),name
assert len([n for n in manifest['files'] if n.startswith('models/') and n.endswith('.tar')])==2
def digest(p):return hashlib.sha256(p.read_bytes()).hexdigest()
sums=''.join(f'{digest(p)}  {p.relative_to(out).as_posix()}\n' for p in sorted(site.rglob('*')) if p.is_file())
(out/'SHA256SUMS.txt').write_text(sums)
(out/'BUILD_INFO.txt').write_text('NOT DEPLOYED\nCommit: '+subprocess.check_output(['git','rev-parse','HEAD'],text=True)+'Runtime dependencies and model bytes recorded; independent provenance verification pending.\n')
shutil.copy2('paddle-local/package-lock.json',out/'paddle-package-lock.json')
with zipfile.ZipFile(out/'mycar-ocr-v9-candidate-NOT-DEPLOYED.zip','w',zipfile.ZIP_DEFLATED) as z:
    for p in sorted(out.rglob('*')):
        if p.is_file() and p.suffix!='.zip':z.write(p,p.relative_to(out))
archive=out/'mycar-ocr-v9-candidate-NOT-DEPLOYED.zip'
(out/'ZIP_SHA256.txt').write_text(f'{digest(archive)}  {archive.name}\n')
print('Candidate package verified:',len(files),'files; ZIP SHA256:',digest(archive))
