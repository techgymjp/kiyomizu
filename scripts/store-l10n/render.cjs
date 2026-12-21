// Google Play のストア画像 (15 言語) を作る: node scripts/store-l10n/render.cjs [ロケール]
// 文言とタイトルは data.json (タイトルは Google Play に登録済みのもの)。| は折り返してよい単語の区切り
// 出力: fastlane/metadata/android/<locale>/images/phoneScreenshots/1-4.png, featureGraphic.png
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const repo = path.join(__dirname, '..', '..');
const out = path.join(repo, 'fastlane/metadata/android');
const data = JSON.parse(fs.readFileSync(path.join(__dirname, 'data.json'), 'utf8'));
const b64 = (p) => 'data:image/png;base64,' + fs.readFileSync(p).toString('base64');
const fontsCss = 'https://fonts.googleapis.com/css2?family=Noto+Sans:wght@800&family=Noto+Sans+JP:wght@800&family=Noto+Sans+KR:wght@800&family=Noto+Sans+TC:wght@800&family=Noto+Sans+Thai:wght@800&family=Noto+Sans+Arabic:wght@800&display=block';
// | で区切った単語は途中で折り返さない (タイ語用)
const words = (t) => (t.includes('|') ? t.split('|').map((w) => `<span style="white-space:nowrap">${w}</span>`).join('<wbr>') : t);
const shots = ['1-title', '2-fly', '3-oni', '4-showa'];
const bg = b64(path.join(repo, 'assets/icon-background.png'));
const fg = b64(path.join(repo, 'assets/icon-foreground.png'));
// 文字が枠に収まるまでフォントを小さくする
const fit = `<script>
  document.fonts.ready.then(() => {
    for (const el of document.querySelectorAll('.fit')) {
      let s = parseFloat(getComputedStyle(el).fontSize);
      const box = el.parentElement;
      while ((el.scrollWidth > box.clientWidth + 1 || el.scrollHeight > box.clientHeight + 1) && s > 12) { s -= 2; el.style.fontSize = s + 'px'; }
    }
    document.body.dataset.ready = '1';
  });
</script>`;
(async () => {
  const browser = await chromium.launch({ proxy: process.env.HTTPS_PROXY ? { server: process.env.HTTPS_PROXY } : undefined });
  const only = process.argv[2];
  for (const [loc, d] of Object.entries(data)) {
    if (only && only !== loc) continue;
    const dir = path.join(out, loc, 'images');
    fs.mkdirSync(path.join(dir, 'phoneScreenshots'), { recursive: true });
    const font = `'${d.font}', 'Noto Sans', sans-serif`;
    const dirAttr = d.rtl ? 'rtl' : 'ltr';
    // 日中韓は語の途中で折り返さない (keep-all)。タイ語などは辞書による改行に任せる
    // タイ語は単語の区切り (data.json の |) でだけ折り返す
    const wb = /^(ja|ko|zh|th)/.test(loc) ? 'word-break:keep-all;overflow-wrap:anywhere' : 'word-break:normal;overflow-wrap:normal';
    const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
    for (let i = 0; i < 4; i++) {
      const shot = b64(path.join(repo, `docs/store/${d.shots}-${shots[i]}.png`));
      await page.setContent(`<!doctype html><html lang="${loc}" dir="${dirAttr}"><head><meta charset="utf-8"><link rel="stylesheet" href="${fontsCss}">
        <style>
          html,body{margin:0;width:1080px;height:1920px;overflow:hidden}
          body{background:linear-gradient(180deg,#1e88e5 0%,#5ec8ff 55%,#ffd9a0 100%);font-family:${font}}
          .band{position:absolute;left:60px;right:60px;top:50px;height:250px;display:flex;align-items:center;justify-content:center}
          .cap{margin:0;color:#fff;font-weight:800;font-size:78px;line-height:1.25;text-align:center;text-shadow:0 4px 0 rgba(20,40,90,.35),0 0 24px rgba(20,40,90,.35);${wb}}
          .shot{position:absolute;left:50%;transform:translateX(-50%);top:340px;height:1540px;border-radius:44px;border:8px solid #fff;box-shadow:0 20px 50px rgba(0,0,0,.3)}
        </style></head><body>
        <div class="band"><p class="cap fit">${words(d.caps[i])}</p></div>
        <img class="shot" src="${shot}">${fit}</body></html>`);
      await page.waitForFunction(() => document.body.dataset.ready === '1', null, { timeout: 60000 });
      await page.screenshot({ path: path.join(dir, 'phoneScreenshots', `${i + 1}.png`) });
    }
    await page.setViewportSize({ width: 1024, height: 500 });
    const textSide = d.rtl ? 'right:40px' : 'left:40px';
    const artSide = d.rtl ? 'left:-10px' : 'right:-10px';
    await page.setContent(`<!doctype html><html lang="${loc}" dir="${dirAttr}"><head><meta charset="utf-8"><link rel="stylesheet" href="${fontsCss}">
      <style>
        html,body{margin:0;width:1024px;height:500px;overflow:hidden}
        body{background:url(${bg}) center 75% / 1024px auto no-repeat;font-family:${font}}
        .art{position:absolute;${artSide};top:-25px;width:520px;height:520px}
        .box{position:absolute;${textSide};top:60px;width:560px;height:380px;display:flex;align-items:center;justify-content:center}
        .t{margin:0;font-weight:800;font-size:84px;line-height:1.2;text-align:center;color:#fff;-webkit-text-stroke:0;
           text-shadow:0 5px 0 #c92a3a,0 0 3px #c92a3a,0 0 18px rgba(120,20,30,.45);${wb}}
      </style></head><body>
      <img class="art" src="${fg}">
      <div class="box"><p class="t fit">${words(d.title)}</p></div>${fit}</body></html>`);
    await page.waitForFunction(() => document.body.dataset.ready === '1', null, { timeout: 60000 });
    await page.screenshot({ path: path.join(dir, 'featureGraphic.png') });
    await page.close();
    console.log('done', loc);
  }
  await browser.close();
})();
