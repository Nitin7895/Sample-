from playwright.sync_api import sync_playwright
URL='http://localhost:8077/index.html'; OUT='/home/user/bonbon/screenshots/'
def new(b,w,h,touch=False):
    ctx=b.new_context(viewport={'width':w,'height':h},device_scale_factor=1,has_touch=touch,is_mobile=touch)
    pg=ctx.new_page(); errs=[]
    pg.on('console',lambda m: errs.append(m.text) if m.type=='error' else None)
    pg.on('pageerror',lambda e: errs.append(str(e)))
    pg.goto(URL,wait_until='load'); pg.wait_for_timeout(600)
    pg.add_style_tag(content='.js .reveal{opacity:1!important;transform:none!important;transition:none!important}')
    pg.evaluate("document.querySelectorAll('img[loading=lazy]').forEach(i=>i.loading='eager')")
    return ctx,pg,errs
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium',args=['--no-sandbox'])
    # --- mobile 390
    ctx,pg,errs=new(b,390,844,True)
    pg.click('.menu-btn'); pg.wait_for_timeout(700); pg.screenshot(path=OUT+'menu-390.png')
    print('menu expanded', pg.get_attribute('.menu-btn','aria-expanded'))
    pg.click('.menu__link >> text=Galerii'); pg.wait_for_timeout(900)
    print('menu closed after nav', pg.get_attribute('.menu-btn','aria-expanded'))
    pg.evaluate("document.querySelector('#reserveeri').scrollIntoView()"); pg.wait_for_timeout(900)
    print('mbar hidden at booking:', pg.evaluate("document.querySelector('#mbar').classList.contains('is-hidden')"))
    # try validation first
    pg.click('[data-pane="1"] [data-next]'); pg.wait_for_timeout(200); print('err1:',pg.inner_text('#err-1'))
    pg.click('.cal__day[data-d="20"]:not(:disabled)') if pg.query_selector('.cal__day[data-d="20"]:not(:disabled)') else None
    pg.click('.slot >> nth=9'); pg.wait_for_timeout(300)
    pg.evaluate("document.querySelector('#book').scrollIntoView()"); pg.wait_for_timeout(500)
    pg.screenshot(path=OUT+'calendar-390.png')
    pg.click('[data-pane="1"] [data-next]'); pg.wait_for_timeout(500)
    pg.click('[data-pane="2"] [data-next]'); pg.wait_for_timeout(300)
    pg.evaluate("document.querySelector('#book').scrollIntoView()"); pg.wait_for_timeout(300)
    pg.screenshot(path=OUT+'validation-390.png')
    pg.fill('#f-name','Mari Maasikas'); pg.fill('#f-phone','+372 5555 1234'); pg.fill('#f-email','mari@example.com'); pg.check('#f-age')
    pg.click('[data-pane="2"] [data-next]'); pg.wait_for_timeout(400)
    pg.evaluate("document.querySelector('#book').scrollIntoView()"); pg.screenshot(path=OUT+'summary-390.png')
    pg.click('button[type=submit]'); pg.wait_for_timeout(500)
    pg.evaluate("document.querySelector('#book').scrollIntoView()"); pg.screenshot(path=OUT+'done-390.png')
    print('done text:',pg.inner_text('#done-text'))
    # lightbox by touch
    pg.evaluate("document.querySelector('#galerii').scrollIntoView()"); pg.wait_for_timeout(500)
    pg.tap('.tile--a'); pg.wait_for_timeout(900); pg.screenshot(path=OUT+'lightbox-390.png')
    print('lb open', pg.evaluate("document.querySelector('#lightbox').classList.contains('is-open')"), pg.inner_text('#lb-count'))
    pg.keyboard.press('ArrowRight'); pg.wait_for_timeout(700); print('after arrow', pg.inner_text('#lb-count'))
    pg.keyboard.press('Escape'); pg.wait_for_timeout(700); print('lb closed', not pg.evaluate("document.querySelector('#lightbox').classList.contains('is-open')"))
    print('390 errors',errs); ctx.close()
    # --- desktop 1440
    ctx,pg,errs=new(b,1440,900)
    pg.evaluate("window.scrollTo(0,900)"); pg.wait_for_timeout(700); pg.screenshot(path=OUT+'header-solid-1440.png',clip={'x':0,'y':0,'width':1440,'height':140})
    pg.evaluate("document.querySelector('#kkk').scrollIntoView()"); pg.click('#q2'); pg.wait_for_timeout(900)
    print('faq expanded',pg.get_attribute('#q2','aria-expanded')); pg.screenshot(path=OUT+'faq-1440.png')
    pg.evaluate("document.querySelector('#book').scrollIntoView()"); pg.wait_for_timeout(300)
    pg.click('.cal__day:not(:disabled) >> nth=3'); pg.click('.slot:not(:disabled) >> nth=8'); pg.wait_for_timeout(300); pg.screenshot(path=OUT+'calendar-1440.png')
    pg.evaluate("document.querySelector('#galerii').scrollIntoView()"); pg.wait_for_timeout(400)
    pg.click('.tile--c'); pg.wait_for_timeout(900); pg.screenshot(path=OUT+'lightbox-1440.png'); pg.keyboard.press('Escape')
    pg.click('[data-room="vip2"]'); pg.wait_for_timeout(1200); print('room preselected',pg.input_value('#f-room'))
    print('1440 errors',errs); ctx.close(); b.close()
