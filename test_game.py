"""Run from repository root. Requires Playwright and git history."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from threading import Thread
from pathlib import Path
import subprocess
import sys
import json
from playwright.sync_api import sync_playwright


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


server = ThreadingHTTPServer(("127.0.0.1", 0), Handler)
Thread(target=server.serve_forever, daemon=True).start()
url = f"http://127.0.0.1:{server.server_port}/"
old = subprocess.check_output(["git", "show", "569171b:index.html"])
with sync_playwright() as pw:
    browser = (pw.webkit.launch() if "webkit" in sys.argv
               else pw.chromium.launch(executable_path="/usr/bin/chromium"))
    tab = browser.new_page(has_touch=True)
    tab.set_default_timeout(9000)
    errors = []
    alerts = []
    tab.on("pageerror", lambda e: errors.append(str(e)))
    tab.on("dialog", lambda d: (alerts.append(d.message), d.accept()))
    tab.route(url+"old", lambda route: route.fulfill(body=old, content_type="text/html"))
    tab.goto(url+"old")
    js = tab.evaluate
    js("action('Me llamo Diego');action('Examino la bolsa');startFight();fight('Escudo')")
    legacy = js("g")
    tab.goto(url)
    tab.locator("#continue").click()
    tab.wait_for_url("**/aethrion.html*")
    assert not errors, errors
    for k in legacy:
        if k != "people":
            assert js("g."+k) == legacy[k], k
    assert js("person('elira').mem.length===1")
    click = lambda a: tab.locator(f'[data-act="{a}"]').tap()
    go = lambda page: tab.locator(f'[data-page="{page}"]').tap()
    for width in [390, 820, 1024, 1366]:
        tab.set_viewport_size(dict(width=width, height=940))
        for page in js("pages"):
            go(page)
            assert js("document.documentElement.scrollWidth<=innerWidth"), (page,width)
    go("Personajes")
    images = js("g.people.map(portrait)")
    assert len(set(images)) == 4
    go("Inventario")
    assert js("new Set(p().inventory.map(i=>symbol(i).svg)).size") == 12
    click("inspect:5")
    click("use:5")
    assert js("p().inventory[5].qty===0&&p().mana===40")
    go("Combate")
    click("fight:Chispa")
    assert js("g.combat.round===3")
    js("g.combat=null;save()")
    go("Aventura")
    click("action:Esperar")
    assert js("person('elira').place==='Calle'&&person('bram').lines===1")
    tab.locator('#right [data-npc="nocthar"]').tap()
    click("talk")
    tab.reload()
    assert images == js("g.people.map(portrait)")
    assert js("person('nocthar').familiarity===1")
    go("Guardado")
    click("restore")
    assert alerts and js("g.elapsed>15")
    with tab.expect_download() as download:
        click("export")
    saved = Path(download.value.path()).read_bytes()
    js("action('Entrenar')")
    def load(data):
        tab.set_input_files("#file",dict(name="save.json",mimeType="application/json",buffer=data))
    load(saved)
    tab.wait_for_function("p().xp===0")
    assert js("g") == json.loads(saved)
    load(b'{"schema":1}')
    tab.wait_for_timeout(650)
    assert len(alerts)==3 and js("g")==json.loads(saved)
    js("action('Dormir');action('Entrenar');restore()")
    assert js("p().gold===46&&p().xp===0&&g.elapsed>480")
    js("g=migrate(fresh());person('stranger').place='Calle';advance(15)")
    assert js("!person('elira').trail&&person('elira').place===tavern")
    js("localStorage.setItem(key,'bad')")
    tab.reload()
    js("action('Esperar')")
    assert js("localStorage.getItem(key)==='bad'")
    js("localStorage.clear()")
    tab.goto(url)
    def do(op):
        tab.locator(f'[data-do="{op}"]:visible').first.tap()
    def state():
        return js("JSON.parse(localStorage.getItem(localStorage.getItem('cda:last')))")
    do("new")
    do("classic")
    tab.wait_for_url("**/aethrion.html*")
    js("action('Entrenar');checkpoint()")
    first = js("key")
    assert js("p().xp===15")
    tab.goto(url)
    do("new")
    do("classic")
    tab.wait_for_url("**/aethrion.html*")
    assert js("key")!=first and js("p().xp===0")
    tab.goto(url)
    do("manage")
    load(saved)
    tab.wait_for_function("document.querySelectorAll('article').length===3")
    assert state()["elapsed"]==json.loads(saved)["elapsed"]
    for width,name in [(390,'Luz'),(820,'Nora')]:
        tab.set_viewport_size(dict(width=width,height=940))
        do("home")
        do("custom")
        tab.fill('[name=seed]','prueba-7')
        tab.locator('#world .primary').tap()
        do("pick:1")
        assert tab.input_value('[name=start]')=='1'
        do('group:1')
        tab.fill('[name=name]',name)
        do('group:2')
        tab.fill('[name=job]','Librera')
        tab.locator('#hero .primary').tap()
        tab.wait_for_selector('[data-do="reply:0"]')
        assert js("document.documentElement.scrollWidth<=innerWidth")
        assert state()["state"]["hero"]["name"]==name
        if name=='Luz':
            world=state()["world"]
            for width,height in [(1024,720),(820,1080),(1194,730),(768,960),(390,800)]:
                tab.set_viewport_size(dict(width=width,height=height))
                assert js("document.documentElement.scrollHeight<=innerHeight&&document.documentElement.scrollWidth<=innerWidth")
                if width>=768:
                    assert js("document.querySelector('.story').scrollHeight<=document.querySelector('.story').clientHeight")
                for i in range(7):
                    do("tab:"+str(i))
                    assert js("document.documentElement.scrollHeight<=innerHeight&&document.documentElement.scrollWidth<=innerWidth")
                    assert js("document.querySelector('.pane').scrollWidth<=document.querySelector('.pane').clientWidth"),(width,i)
                do('tab:0')
            do('reply:1')
            assert 'Dos monedas' in tab.locator('.conversation').inner_text()
            tab.reload()
            do('continue')
            assert 'Dos monedas' in tab.locator('.conversation').inner_text()
            do('tab:4')
            assert tab.locator('.bag svg').count()>=1
            do('tab:0')
            def decline():
                if state()["state"].get("event"):
                    do("pass")
            tab.fill('#intent input','Entrar en el mercado')
            tab.locator('#intent button').tap()
            decline()
            assert state()["state"]["building"]==1
            do("room:1")
            assert state()["state"]["room"]==1
            do("enter:3")
            decline()
            do("challenge")
            tab.reload()
            do("continue")
            do("leave")
            assert "battle" not in state()["state"]
            do("tab:1")
            do("trail")
            during=state()
            tab.reload()
            do("continue")
            assert state()==during
            decline()
            do("march")
            do("explore")
            decline()
            do("trail")
            decline()
            do("march")
            do("work")
            decline()
            if state()["state"].get("chat"):
                do("respond:4")
            do("tab:3")
            do("talk:0")
            do("tab:2")
            dest=world["towns"][1]["links"][0]
            do("pick:"+str(dest))
            do("go:"+str(dest))
            decline()
            do("march")
            assert state()["state"]["place"]==dest
            original=state()
            tab.reload()
            do("continue")
            assert state()==original
            with tab.expect_download() as download:
                do("backup")
            backup=Path(download.value.path()).read_bytes()
        else:
            assert state()["world"]==world and state()["state"]["hours"]==0
    do("home")
    do("manage")
    load(backup)
    tab.wait_for_function("document.querySelectorAll('article').length===6")
    assert state()==original
    do("copy:0")
    assert tab.locator("article").count()==7
    do("delete:0")
    assert tab.locator("article").count()==6
    do("home")
    do("new")
    do("random")
    tab.locator('#hero .primary').tap()
    tab.wait_for_selector('[data-do="reply:0"]')
    do("reply:0")
    # Place the fixture one hour before the plaza crossing.
    js("""() => {
      const key=localStorage.getItem('cda:last'), c=JSON.parse(localStorage.getItem(key))
      c.state.hours=5
      c.world.towns[c.state.place].people[0].trust=5
      localStorage.setItem(key,JSON.stringify(c))
    }""")
    tab.reload()
    do("continue")
    do("tab:3")
    do("talk:0")
    assert state()["state"]["chat"]["i"]==0
    tab.reload()
    do("continue")
    assert 'buscabas trabajo' in tab.locator('.conversation').inner_text()
    tab.fill('#intent input','¿Cómo estás?')
    tab.locator('#intent button').tap()
    c=state()
    assert c['world']['towns'][c['state']['place']]['people'][0]['social']['Familiaridad']==1
    assert c['state']['chat']['used']==[0]
    do('respond:1')
    do('respond:4')
    assert 'chat' not in state()['state']
    assert state()['state']['hours']==6
    assert not errors, errors
    print(browser.browser_type.name, "OK")
    browser.close()
server.shutdown()
