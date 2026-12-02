# Сквозной сценарий 01→05 + скриншоты desktop (1280) и mobile (375).
# Запуск: npm run build && npx vite preview --port 4173 & python3 scripts/e2e_screens.py http://localhost:4173/
import sys, json
from playwright.sync_api import sync_playwright
BASE = sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:4173/'
OUT = sys.argv[2] if len(sys.argv) > 2 else 'qa-screens/'
import os; os.makedirs(OUT, exist_ok=True)
errors = []
def go(pg, h):
    pg.evaluate(f"location.hash = '#/{h}'")

with sync_playwright() as p:
    b = p.chromium.launch()
    for name, vp in [('d', {'width': 1280, 'height': 860}), ('m', {'width': 375, 'height': 812})]:
        ctx = b.new_context(viewport=vp, device_scale_factor=1, is_mobile=(name == 'm'), has_touch=(name == 'm'))
        pg = ctx.new_page()
        pg.on('console', lambda m: m.type == 'error' and errors.append(m.text))
        pg.on('pageerror', lambda e: errors.append(str(e)))
        pg.goto(BASE); pg.wait_for_timeout(900)
        pg.screenshot(path=f'{OUT}{name}-0home.png', full_page=True)
        # 01
        go(pg,'01'); pg.wait_for_timeout(500)
        pg.get_by_role('radio').first.click()
        pg.screenshot(path=f'{OUT}{name}-1role.png', full_page=True)
        # 02
        go(pg,'02'); pg.wait_for_timeout(500)
        cards = pg.locator('ul li button')
        for i in range(cards.count()):
            cards.nth(i).click(); pg.wait_for_timeout(250)
            if i == 2: pg.screenshot(path=f'{OUT}{name}-2dialog.png')
            pg.keyboard.press('Escape'); pg.wait_for_timeout(150)
        pg.screenshot(path=f'{OUT}{name}-2cases.png', full_page=True)
        # 03
        go(pg,'03'); pg.wait_for_timeout(500)
        arts = pg.locator('article')
        for i in range(arts.count()):
            arts.nth(i).locator('fieldset button').nth(1 if i % 2 == 0 else 0).click(); pg.wait_for_timeout(200)
        pg.wait_for_timeout(400)
        pg.screenshot(path=f'{OUT}{name}-3tickets.png', full_page=True)
        # 04
        go(pg,'04'); pg.wait_for_timeout(500)
        plus = pg.get_by_role('button', name='Добавить 10 очков', exact=False)
        for i, n in enumerate([4, 3, 3]):
            for _ in range(n): plus.nth(i).click()
        pg.wait_for_timeout(300)
        pg.screenshot(path=f'{OUT}{name}-4plan.png', full_page=True)
        # 05
        go(pg,'05'); pg.wait_for_timeout(1000)
        pg.screenshot(path=f'{OUT}{name}-5memo.png', full_page=True)
        rating = pg.locator('text=/STRONG HIRE|HIRE|HOLD/').first.inner_text()
        print(name, 'rating:', rating)
        for path in ['workflow', 'stack']:
            go(pg,path); pg.wait_for_timeout(500)
            pg.screenshot(path=f'{OUT}{name}-{path}.png', full_page=True)
        sw = pg.evaluate('document.documentElement.scrollWidth')
        print(name, 'scrollWidth', sw)
        ctx.close()
    b.close()
print('errors:', json.dumps(errors[:10], ensure_ascii=False))
sys.exit(1 if errors else 0)
