// ストア画像用に、各言語のゲーム画面を撮る (1080x1920 の PNG を 4 枚)
//   npm run build && npx vite preview --port 4180 を動かしてから
//   node scripts/store-l10n/shoot.cjs <出力フォルダ> ja en es ...   (ONLY4=1 で 4 枚目だけ撮り直す)
// そのあと node scripts/store-l10n/play.cjs <出力フォルダ> で見出しを付けて docs/store/play/ に書き出す
const { chromium } = require('playwright');
// 各言語のゲーム画面を撮る (1080x1920): 1 京都上空 / 2 鬼に追われる / 3 昭和初期 / 4 アドバルーンを割る
(async () => {
  const out = process.argv[2];
  const langs = process.argv.slice(3);
  const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'], proxy: process.env.HTTPS_PROXY ? { server: process.env.HTTPS_PROXY, bypass: 'localhost,127.0.0.1' } : undefined });
  for (const lang of langs) {
    const page = await browser.newPage({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
    await page.addInitScript((l) => { localStorage.setItem('kiyomizu-lang', l); localStorage.setItem('kiyomizu-era', 'now'); }, lang);
    page.on('pageerror', (e) => console.log(lang, 'pageerror', e.message));
    await page.goto('http://localhost:4180/');
    const K = (f, a) => page.evaluate(f, a);
    for (let i = 0; i < 100; i++) { await page.waitForTimeout(3000); if (await K(() => window.__kiyomizu?.state) === 'title') break; }
    const shot = (n) => page.screenshot({ path: `${out}/${lang}-${n}.png`, timeout: 180000 });
    // 飛んでいる間は軽く描いて、撮る直前だけくっきり描く (重いとカメラが追いつかないため)
    const sharp = (on) => K((on) => { const r = window.__kiyomizu.renderer; r.setPixelRatio(on ? 2 : 0.75); r.setSize(innerWidth, innerHeight); }, on);
    const fly = async (idx, dist, yaw, wait) => {
      await K(([idx, dist, yaw]) => {
        const k = window.__kiyomizu;
        if (k.state !== 'flying') { k.startGame(); k.jump(); }
        const p = k.balloons().items[idx].base;
        k.glider.reset(new k.Vector3(p.x - Math.sin(yaw) * dist, p.y + 60, p.z + Math.cos(yaw) * dist), yaw);
        k.glider.gamma = 0; k.glider.speed = 13; k.glider.jetFuel = 10; k.flight.grace = 1e9;
      }, [idx, dist, yaw]);
      await page.waitForTimeout(wait);
    };
    await sharp(false);
    if (!process.env.ONLY4) {
    // 1: 八坂の塔に向かって京都の上を飛ぶ
    await fly(0, 420, 0.6, 9000);
    await sharp(true); await page.waitForTimeout(1500); await shot(1); await sharp(false);
    // 2: 鬼に追われる
    await K(() => { window.__kiyomizu.oni.nextSpawn = 0; });
    await page.waitForTimeout(3000);
    await K(() => { const k = window.__kiyomizu; let best = null, bd = 1e9; for (const o of k.oni.list) { const d = o.pos.distanceTo(k.glider.position); if (d < bd) { bd = d; best = o; } } const f = k.glider.forward(new k.Vector3()); k.glider.position.set(best.pos.x - f.x * 130, best.pos.y + 4, best.pos.z - f.z * 130); k.glider.gamma = 0; k.flight.grace = 1e9; });
    await page.waitForTimeout(2200);
    await sharp(true); await page.waitForTimeout(1200); await shot(2); await sharp(false);
    // 3: 昭和初期にタイムスリップ (鬼は片づける)
    await K(() => { const k = window.__kiyomizu; k.oni.reset(); k.oni.nextSpawn = 1e9; k.setEra('showa'); });
    await fly(12, 380, Math.PI, 9000);
    await sharp(true); await page.waitForTimeout(1500); await shot(3); await sharp(false);
    }
    if (process.env.ONLY4) { await K(() => { const k = window.__kiyomizu; k.startGame(); k.jump(); k.oni.nextSpawn = 1e9; k.flight.grace = 1e9; }); await page.waitForTimeout(3000); }
    // 4: 京都タワーのアドバルーンを割る (花火とチェックポイント)
    await K(() => { const k = window.__kiyomizu; k.setEra('now'); });
    await page.waitForTimeout(2500);
    await K(() => {
      const k = window.__kiyomizu; const it = k.balloons().items[11]; const b = it.group.position; const yaw = 0.9;
      k.glider.reset(new k.Vector3(b.x - Math.sin(yaw) * 30, b.y + 1, b.z + Math.cos(yaw) * 30), yaw);
      k.glider.gamma = 0; k.glider.speed = 14; k.flight.grace = 1e9;
    });
    // 割れたら少し待って一時停止し、チェックポイントの表示を出したまま撮る
    for (let i = 0; i < 40 && !(await K(() => window.__kiyomizu.flight.checkpoints.length)); i++) await page.waitForTimeout(250);
    await page.waitForTimeout(900);
    await page.keyboard.press('KeyP');
    await K(() => { document.querySelectorAll('.screen').forEach((s) => s.classList.add('hidden')); document.getElementById('message').classList.add('show'); });
    await sharp(true); await page.waitForTimeout(1200);
    await K(() => { const m = document.getElementById('message'); m.style.transition = 'none'; m.style.opacity = '1'; m.style.transform = 'scale(1)'; });
    await shot(4);
    console.log('done', lang, await K(() => window.__kiyomizu.flight.checkpoints.length));
    await page.close();
  }
  await browser.close();
})();
