import asyncio, sys, base64
from playwright.async_api import async_playwright
page=sys.argv[1]; ts=[float(x) for x in sys.argv[2].split(',')]; outp=sys.argv[3]
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg = await b.new_page(viewport={'width':900,'height':1500}); errs=[]
        pg.on('pageerror', lambda e: errs.append('PAGEERR '+str(e)))
        pg.on('console', lambda m: errs.append(m.text) if m.type=='error' else None)
        await pg.goto('file://'+page)
        try: await pg.wait_for_function('window.__ready===true', timeout=60000)
        except Exception as e: print('NOT READY', errs[:5]); await b.close(); return
        for t in ts:
            d = await pg.evaluate('t=>{window.seek(t);return document.getElementById("stage").toDataURL("image/jpeg",0.85)}', t)
            open(f'{outp}_{t}.jpg','wb').write(base64.b64decode(d.split(',')[1]))
        print([e for e in errs if 'GL Driver' not in e][:6]); await b.close()
asyncio.run(main())
