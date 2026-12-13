"""Local Chromium smoke checks. Run with Playwright installed and Chrome available."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
PAGES = 'index shop gallery species care-guides contact about permits supplies cart'.split()


class LocalHandler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def checks(browser, base):
    errors = []
    page = browser.new_page(reduced_motion='reduce')
    page.set_default_timeout(5000)
    page.on('pageerror', lambda exc: errors.append(str(exc)))
    page.on('response', lambda r: errors.append(r.url) if r.status >= 400 else None)

    def visit(name):
        page.goto(base + name + '.html')
        page.evaluate('document.fonts.ready')

    for name in PAGES:
        visit(name)
        assert page.locator('h1').is_visible()
        assert page.locator('#routes a').count() == 9
        assert not page.locator('.habitat canvas').count()
        for width, height in [(320,640),(390,844),(768,1024),(1024,768),(1440,900),(1920,1080)]:
            page.set_viewport_size(dict(width=width,height=height))
            assert page.evaluate("""() => [...document.querySelectorAll('.mast *,main *,footer *')].every(el=>{
              const r=el.getBoundingClientRect();
              return !r.width || (r.right<=innerWidth+2 && r.x>=-2) ||
                el.closest('.guide-sec-full,.info-table,.search-bar,.cb-widget,.lightbox,.habitat') ||
                getComputedStyle(el).visibility==='hidden';
            })"""), (name, width)
        print('Layout:',name,flush=True)

    page.set_viewport_size(dict(width=390,height=844))
    visit('index')
    page.click('#menuToggle')
    assert page.locator('#routes').is_visible()
    page.keyboard.press('Escape')
    assert not page.locator('#routes').is_visible()
    page.click('.faq-q')
    assert page.locator('.faq-item.open .faq-ans').first.is_visible()
    page.click('#cbFloat')
    page.fill('#cbInput','Care')
    page.press('#cbInput','Enter')
    page.wait_for_selector('.bot-msg:nth-child(3)')
    page.click('#cbClose')
    page.click('#pc1 .add-btn')
    assert page.inner_text('#cartCount')=='1'
    page.click('#menuToggle')
    page.click('#routes a[href="shop.html"]')
    page.click('[data-filter="arboreal"]')
    assert page.locator('.prod-card:visible').count()==int(page.inner_text('.results-bar strong'))>0
    page.select_option('.f-sort',index=1)
    prices=[float(t.split()[-1]) for t in page.locator('.prod-card:visible .prod-price').all_inner_texts()]
    assert sorted(prices)==prices
    page.locator('.prod-card:visible .add-btn').first.click()
    assert page.inner_text('#cC')=='1'
    assert not page.evaluate("localStorage.getItem('tarantula-cart')")
    print('Navigation, FAQ, chat, shop passed',flush=True)

    visit('gallery')
    page.click('.gtag[data-cat="enclosure"]')
    assert page.locator('#emptyPhotos').is_visible()
    page.click('#emptyPhotos button')
    assert not page.locator('#emptyPhotos').is_visible()
    page.click('.gtag[data-cat="arboreal"]')
    page.locator('.gal-item:visible').first.press('Enter')
    title=page.inner_text('#lbName')
    page.keyboard.press('ArrowRight')
    assert page.inner_text('#lbName')!=title
    page.keyboard.press('Escape')
    assert not page.locator('#lightbox').is_visible()
    visit('contact')
    page.click('.submit-btn')
    assert page.locator('#contactForm').is_visible()
    for field, value in [('first','Sample'),('last','Example'),('email','visitor@example.org'),('message','Local test')]:
        page.fill('#'+field,value)
    page.click('.submit-btn')
    assert page.locator('#formSuccess').is_visible()
    print('Gallery, client-side contact form passed',flush=True)

    visit('supplies')
    page.locator('.supply-card .btn-add-cart').first.click()
    page.click('.bag')
    page.wait_for_selector('.cart-item')
    page.locator('.qty-control button').last.click()
    assert page.input_value('.qty-control input')=='2'
    page.reload()
    assert page.input_value('.qty-control input')=='2'
    page.click('.remove-btn')
    assert page.locator('.cart-empty').is_visible()
    print('Isolated supplies and cart passed',flush=True)
    assert not errors, errors
    page.close()

    for failure in ('library', 'webgl', 'model', None):
        page = browser.new_page(viewport=dict(width=1280,height=800))
        page.on('pageerror', lambda exc:errors.append(str(exc)))
        if failure=='library':
            page.route('**/vendor/**', lambda route:route.abort())
        if failure=='webgl':
            page.add_init_script('window.WebGL2RenderingContext = undefined')
        if failure=='model':
            page.route('**/*.glb', lambda route:route.abort())
        visit('index')
        if failure:
            page.wait_for_load_state('networkidle')
            assert not page.locator('#hero.live').count()
            assert page.locator('.poster').is_visible()
            assert page.locator('.primary').is_visible()
            assert page.locator('#pc1').is_visible()
        else:
            page.wait_for_selector('#hero.live',timeout=15000)
            page.click('#motion')
            assert page.get_attribute('#motion','aria-label')=='Resume motion'
            page.click('#motion')
            for frac in [.42,0]:
                page.evaluate(f"scrollTo({{top:innerHeight*{frac},behavior:'instant'}})")
                page.wait_for_selector('.field-note:visible' if frac else '.intro:visible',timeout=3500)
            page.emulate_media(reduced_motion='reduce')
            page.wait_for_selector('.poster:visible')
            assert not page.locator('#hero.live').count()
        print('Scene:',failure or 'real-time',flush=True)
        page.close()
    assert not errors, errors


if __name__=='__main__':
    with ThreadingHTTPServer(('127.0.0.1',0),partial(LocalHandler,directory=ROOT)) as server, sync_playwright() as pw:
        Thread(target=server.serve_forever,daemon=True).start()
        browser=pw.chromium.launch(channel="chrome",headless=True,args=['--enable-unsafe-swiftshader'])
        checks(browser,f'http://127.0.0.1:{server.server_port}/')
        browser.close()
        server.shutdown()
