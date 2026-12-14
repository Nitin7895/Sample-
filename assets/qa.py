import sys, asyncio
from playwright.sync_api import sync_playwright
URL='http://localhost:8077/index.html'
OUT='/home/user/bonbon/screenshots/'
def shot(widths):
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium', args=['--no-sandbox'])
        for w in widths:
            h=844 if w<500 else 900
            ctx=b.new_context(viewport={'width':w,'height':h},device_scale_factor=1,has_touch=w<800,is_mobile=w<500)
            pg=ctx.new_page(); errs=[]
            pg.on('console',lambda m: errs.append(m.text) if m.type=='error' else None)
            pg.on('pageerror',lambda e: errs.append(str(e)))
            pg.goto(URL,wait_until='load'); pg.wait_for_timeout(800)
            # reveal everything
            pg.add_style_tag(content='.js .reveal{opacity:1!important;transform:none!important}')
            pg.evaluate("document.querySelectorAll('img[loading=lazy]').forEach(i=>i.loading='eager')")
            pg.evaluate("async()=>{for(let y=0;y<document.body.scrollHeight;y+=500){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,60))}window.scrollTo(0,0)}"); pg.wait_for_timeout(1500)
            sw=pg.evaluate('document.documentElement.scrollWidth'); print(w,'scrollWidth',sw,'errors',[e for e in errs if 'google' not in e.lower() and 'ERR_' not in e][:5])
            pg.screenshot(path=f'{OUT}full-{w}.png',full_page=True)
            pg.screenshot(path=f'{OUT}fold-{w}.png')
            ctx.close()
        b.close()
if __name__=='__main__': shot([int(x) for x in sys.argv[1:]])
