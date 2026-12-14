from playwright.sync_api import sync_playwright
URL='http://localhost:8077/index.html'; OUT='/home/user/bonbon/screenshots/'
JS="""()=>[...document.querySelectorAll('img')].filter(i=>i.id!=='lb-img').map(i=>{const r=i.getBoundingClientRect();const s=Math.max(r.width/i.naturalWidth,r.height/i.naturalHeight);return {src:i.getAttribute('src'),w:Math.round(r.width),h:Math.round(r.height),nat:i.naturalWidth+'x'+i.naturalHeight,scale:+s.toFixed(2)}}).filter(x=>x.w>0)"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium',args=['--no-sandbox'])
    for w in (390,768,1024,1440,1920):
        ctx=b.new_context(viewport={'width':w,'height':900 if w>500 else 844},is_mobile=w<500,has_touch=w<800)
        pg=ctx.new_page(); errs=[]; pg.on('pageerror',lambda e: errs.append(str(e)))
        pg.goto(URL,wait_until='load')
        pg.add_style_tag(content='.js .reveal{opacity:1!important;transform:none!important;transition:none!important}')
        pg.evaluate("document.querySelectorAll('img[loading=lazy]').forEach(i=>i.loading='eager')")
        pg.evaluate("async()=>{for(let y=0;y<document.body.scrollHeight;y+=500){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,50))}window.scrollTo(0,0)}"); pg.wait_for_timeout(1200)
        bad=[x for x in pg.evaluate(JS) if x['scale']>(1.2 if ('vip' in x['src'] or 'facade' in x['src']) else 1.6)]
        print(w,'scrollW',pg.evaluate('document.documentElement.scrollWidth'),'errors',errs,'OVER 1.6x:',bad)
        for sel,name in (('#meist','about'),('#privaatruumid','rooms'),('#galerii','gallery')):
            el=pg.query_selector(sel); el.screenshot(path=f'{OUT}{name}-{w}.png')
        ctx.close()
    b.close()
