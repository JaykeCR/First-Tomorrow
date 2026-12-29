# Plays a full battle through the real screens at desktop and phone size. python3 tests/battle.py
import subprocess,time,os,sys
from playwright.sync_api import sync_playwright
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','public');sv=subprocess.Popen(['python3','-m','http.server','-d',R,'8127'],stdout=-3,stderr=-3);time.sleep(1)
try:
  with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for w,h in((1440,900),(1000,760),(390,844)):
        er=[];g=b.new_page(viewport={'width':w,'height':h});g.on('pageerror',lambda e:er.append(str(e)));g.on('response',lambda r:r.status>=400 and 'localhost' in r.url and er.append('404 '+r.url))
        g.route('**supabase**',lambda r:r.abort());g.goto('http://localhost:8127/',wait_until='domcontentloaded');g.wait_for_timeout(400)
        g.evaluate("DUSK.starter(3);DUSK.go('skir')");g.click('[data-do=tier]');g.wait_for_timeout(500);g.click('[data-d=keep]');n=0
        for n in range(120):
            st=g.evaluate("""()=>{const d=document.querySelector('#dlg');if(d.open)return 'dlg:'+d.innerText.slice(0,200);const e=[...document.querySelectorAll('[data-d]')].filter(x=>x.offsetParent&&!x.disabled).map(x=>x.dataset.d+':'+x.innerText.slice(0,20));return e.join('|')}""")
            if n==0: print(w,st[:300])
            if n==5: g.screenshot(path=f'/tmp/b_{w}.png')
            if st.startswith('dlg:'): print(w,'steps',n,st[:120].replace('\n',' / '));break
            for sel in('[data-d=lock]','[data-d=skip]'):
                q=g.locator(sel+':visible:enabled')
                try: # Skip can vanish as the replay ends
                    if q.count(): q.first.click(timeout=2000);g.wait_for_timeout(120)
                except Exception: pass
            g.wait_for_timeout(350)
        g.screenshot(path=f'/tmp/be_{w}.png');print(w,'overflow',g.evaluate('document.documentElement.scrollWidth-innerWidth'),'errors',er[:5])
finally: sv.kill()
