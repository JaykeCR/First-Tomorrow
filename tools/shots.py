import sys,subprocess,time,os,glob
from playwright.sync_api import sync_playwright
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','public');sv=subprocess.Popen(['python3','-m','http.server','-d',R,'8126'],stdout=-3,stderr=-3);time.sleep(1)
have={os.path.basename(f) for f in glob.glob(R+'/img/*.jpg')};pool=sorted(f for f in have if f[1:-4].isdigit())
def img(r):
    n=r.request.url.split('/')[-1]
    if n in have: return r.continue_()
    k=[f for f in pool if f[0]==n[0]] or pool
    r.fulfill(path=R+'/img/'+k[hash(n)%len(k)])
want=sys.argv[1].split(',');W,H=(390,844) if 'm' in sys.argv[2:] else (1040,900) if 't' in sys.argv[2:] else (1440,900);full='full' in sys.argv
try:
  with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page(viewport={'width':W,'height':H});er=[];g.on('pageerror',lambda e:er.append(str(e)))
    g.route('**/img/*.jpg',img);g.route('**supabase**',lambda r:r.abort());g.goto('http://localhost:8126/',wait_until='domcontentloaded');g.wait_for_timeout(500)
    if 'new' not in want: g.evaluate("DUSK.starter(0);DUSK.S.won={N:2,K:5};DUSK.S.stat.wins=3;DUSK.S.ally='K';DUSK.S.askd=1;DUSK.S.spo=1")
    for w in want:
        if w=='duel': g.evaluate("DUSK.go('skir')");g.click('[data-do=tier]');g.wait_for_timeout(500);g.click('[data-d=keep]')
        elif w=='sign': g.evaluate("DUSK.go('home')");g.click('#acct')
        elif w=='more': g.evaluate("DUSK.go('home')");g.click('[data-go=more]')
        elif w!='new': k,*a=w.split(':');g.evaluate("([k,a])=>DUSK.go(k,a)",[k,a[0] if a else None])
        g.wait_for_timeout(1500 if w.startswith('lore') else 500);g.screenshot(path=f'/tmp/s_{w.replace(":","_")}.png',full_page=full);ov=g.evaluate('document.documentElement.scrollWidth-innerWidth');print(w,'overflow',ov)
        if w in('sign','more'):g.evaluate("document.querySelector('#dlg').close()")
    print('ERR',er);b.close()
finally: sv.kill()
