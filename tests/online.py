import subprocess,time,json,os
ROOT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','public');os.chdir('/tmp')
from playwright.sync_api import sync_playwright
sv=subprocess.Popen(['python3','-m','http.server','-d',ROOT,'8125'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
U={};DB={};socks=[];er=[];down={'v':False}
def api(route):
    q=route.request;u=q.url;b=json.loads(q.post_data or '{}');H={'access-control-allow-origin':'*','access-control-allow-headers':'*'}
    def out(c,j): route.fulfill(status=c,headers=H,content_type='application/json',body=json.dumps(j))
    if q.method=='OPTIONS': return route.fulfill(status=200,headers={**H,'access-control-allow-methods':'*'})
    if down['v']: return route.abort()
    ses=lambda e:{'access_token':'T'+e,'refresh_token':'R'+e,'expires_in':3600,'user':{'id':'id-'+e,'email':e}}
    if '/signup' in u:
        if b['email'] in U: return out(422,{'error_code':'user_already_exists','msg':'x'})
        U[b['email']]=b['password'];return out(200,ses(b['email']))
    if 'grant_type=password' in u: return out(200,ses(b['email'])) if U.get(b['email'])==b['password'] else out(400,{'error_code':'invalid_credentials','msg':'x'})
    if 'grant_type=refresh' in u: return out(200,ses(b['refresh_token'][1:]))
    if '/logout' in u: return out(200,{})
    who=q.headers['authorization'][8:]
    if '/saves' in u: return out(200,[DB[who]] if who in DB else [])
    if 'save_game' in u:
        c=DB.get(who)
        if not c or b['p_force'] or (c['rev']==b['p_base'] and b['p_rev']>c['rev']):
            DB[who]={'data':b['p_data'],'rev':b['p_rev']};return out(200,b['p_rev'])
        return out(200,-1)
def wsr(ws):
    me={'ws':ws,'t':None};socks.append(me)
    def msg(m):
        m=json.loads(m)
        if m['event']=='phx_join': me['t']=m['topic'];ws.send(json.dumps({'topic':m['topic'],'event':'phx_reply','ref':m['ref'],'payload':{'status':'ok','response':{}}}))
        elif m['event']=='heartbeat': ws.send(json.dumps({'topic':'phoenix','event':'phx_reply','ref':m['ref'],'payload':{'status':'ok'}}))
        elif m['event']=='broadcast':
            for s in socks:
                if s is not me and s['t']==m['topic']:
                    try:s['ws'].send(json.dumps({'topic':m['topic'],'event':'broadcast','ref':None,'payload':m['payload']}))
                    except Exception: pass
    ws.on_message(msg)
def ok(n,c): print('PASS' if c else 'FAIL',n)
try:
  with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    def dev(w=1280,h=800):
        c=b.new_context(viewport={'width':w,'height':h});g=c.new_page();g.on('pageerror',lambda e:er.append(str(e)));g.route('**/*.supabase.co/**',api);g.route_web_socket('**/realtime/**',wsr);g.route('**fonts.g**',lambda r:r.abort());g.goto('http://localhost:8125/',wait_until='domcontentloaded');g.wait_for_timeout(500);return g
    def acct(g,up,e,pw):
        g.evaluate("document.querySelector('#dlg').close()");g.click('#acct')
        if up: g.click('#acs')
        g.fill('#acm',e);g.fill('#acp',pw);g.click('#acf .btn[type=submit]');g.wait_for_timeout(800)
    E="DUSK.S.";opn="document.querySelector('#dlg').open"
    A=dev();A.evaluate("DUSK.starter(0);DUSK.go('home')");A.click('#acct');A.wait_for_timeout(300);A.screenshot(path='ft_sign.png');acct(A,1,'a@x.co','password1');A.wait_for_timeout(1500)
    ok('signup uploads guest progress','a@x.co' in DB and DB['a@x.co']['data']['start']==0)
    A.evaluate("DUSK.S.mk=777;DUSK.save()");A.wait_for_timeout(1800);ok('later change saved',DB['a@x.co']['data']['mk']==777)
    B=dev();acct(B,0,'a@x.co','wrong');ok('bad password message','match' in B.inner_text('#ace'))
    B.fill('#acp','password1');B.click('#acf .btn[type=submit]');B.wait_for_timeout(1000);ok('second device loads account',B.evaluate(E+'mk')==777 and not B.evaluate(opn))
    B.evaluate("DUSK.S.mk=5000;DUSK.save()");B.wait_for_timeout(1800);A.evaluate("DUSK.S.mk=1;DUSK.save()");A.wait_for_timeout(2300)
    ok('conflict asks',A.evaluate(opn) and 'Which progress' in A.inner_text('#dlg'));A.click('#dlg [data-a=m0]');A.wait_for_timeout(600);ok('account kept',A.evaluate(E+'mk')==5000)
    A.evaluate("DUSK.S.mk=6000;DUSK.save()");A.wait_for_timeout(1700);ok('sync resumes',DB['a@x.co']['data']['mk']==6000)
    B.evaluate("const o=JSON.parse(localStorage['ft-1']);o.day.d='old';localStorage['ft-1']=JSON.stringify(o)");B.reload();B.wait_for_timeout(1200);ok('next day on second device: no false conflict',B.evaluate(E+'mk')==6000 and not B.evaluate(opn))
    down['v']=True;B.evaluate("DUSK.S.mk=6100;DUSK.save()");B.wait_for_timeout(1500);down['v']=False;B.reload();B.wait_for_timeout(2800);ok('offline progress survives',DB['a@x.co']['data']['mk']==6100)
    print(B.evaluate("document.querySelector('#dlg').open&&document.querySelector('#dlg').innerText.slice(0,160)"));B.click('#acct');B.wait_for_timeout(200);B.click('#dlg [data-a=m1]');B.wait_for_timeout(1000);ok('sign out clears device',B.evaluate(E+'start') is None and B.inner_text('#acct')=='Sign in' and DB['a@x.co']['data']['mk']==6100)
    # live battle, B is a guest
    B.evaluate("DUSK.starter(1)");A.evaluate("DUSK.go('online')");A.wait_for_timeout(300);A.screenshot(path='ft_online.png');A.click('[data-do=nhost]');A.wait_for_timeout(900);code=A.evaluate('DUSK.N.code')
    B.evaluate("DUSK.go('online')");B.fill('#rc',code);B.click('[data-do=njoin]');B.wait_for_timeout(2500);ok('both in battle',A.evaluate('!!DUSK.G') and B.evaluate('!!DUSK.G'))
    for g in(A,B):
        if g.locator('[data-d=keep]').count(): g.click('[data-d=keep]')
    sig="JSON.stringify([DUSK.G.g.turn,DUSK.G.g.p.map(p=>[p.bast,p.res,p.units.map(u=>[u.c,u.z,u.hp])])])"
    for t in range(4):
        A.wait_for_timeout(700)
        for g in(A,B): g.evaluate("()=>{const G=DUSK.G;if(G.done)return;G.plan=DL.think(G.g,G.me,1);DUSK.netLock()}")
        A.wait_for_timeout(1500)
        for g in(A,B): g.evaluate("()=>{DUSK.G.skip=1}")
        A.wait_for_timeout(2500)
    x,y=A.evaluate(sig),B.evaluate(sig);ok('screens agree after turns',x==y and json.loads(x)[0]>2);print(x[:160])
    A.screenshot(path='ft_battle.png')
    m=dev(390,844);m.screenshot(path='ft_phone.png');ok('phone fits',m.evaluate('document.documentElement.scrollWidth<=innerWidth'))
    print('ERRORS',er);b.close()
finally: sv.kill()
