// Google Play のストア画像 (15 言語) を docs/store/play/<locale>/ に作る
//   node scripts/store-l10n/play.cjs <ゲーム画面のフォルダ> [ロケール]
// ゲーム画面 (<lang>-1.png〜4.png、1080x1920) は各言語で撮ったもの。見出しは play.json (| は折り返してよい区切り)
// フィーチャーグラフィックは fastlane/metadata/android/<locale>/images/featureGraphic.png (Google Play 登録名入り) をそのまま使う
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const repo = path.join(__dirname, '..', '..');
const data = JSON.parse(fs.readFileSync(path.join(__dirname, 'play.json'), 'utf8'));
const fonts = { 'ja-JP': 'Noto Sans JP', 'ko-KR': 'Noto Sans KR', 'zh-TW': 'Noto Sans TC', th: 'Noto Sans Thai', ar: 'Noto Sans Arabic' };
const fontsCss = 'https://fonts.googleapis.com/css2?family=Noto+Sans:wght@800&family=Noto+Sans+JP:wght@800&family=Noto+Sans+KR:wght@800&family=Noto+Sans+TC:wght@800&family=Noto+Sans+Thai:wght@800&family=Noto+Sans+Arabic:wght@800&display=block';
const words = (t) => (t.includes('|') ? t.split('|').map((w) => `<span style="white-space:nowrap">${w}</span>`).join('<wbr>') : t);
const b64 = (p) => 'data:image/png;base64,' + fs.readFileSync(p).toString('base64');
(async () => {
  const raw = process.argv[2];
  const only = process.argv[3];
  const browser = await chromium.launch({ proxy: process.env.HTTPS_PROXY ? { server: process.env.HTTPS_PROXY } : undefined });
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  for (const [loc, d] of Object.entries(data)) {
    if (only && only !== loc) continue;
    const dir = path.join(repo, 'docs/store/play', loc);
    fs.mkdirSync(path.join(dir, 'screenshots'), { recursive: true });
    const font = `'${fonts[loc] || 'Noto Sans'}', 'Noto Sans', sans-serif`;
    for (let i = 0; i < d.caps.length; i++) {
      // 1 枚目は一番大きな文字で
      const size = i === 0 ? 92 : 80;
      await page.setContent(`<!doctype html><html lang="${d.lang}" dir="${d.rtl ? 'rtl' : 'ltr'}"><head><meta charset="utf-8"><link rel="stylesheet" href="${fontsCss}">
        <style>
          html,body{margin:0;width:1080px;height:1920px;overflow:hidden}
          body{background:linear-gradient(180deg,#1e88e5 0%,#5ec8ff 55%,#ffd9a0 100%);font-family:${font}}
          .band{position:absolute;left:50px;right:50px;top:40px;height:270px;display:flex;align-items:center;justify-content:center}
          .cap{margin:0;color:#fff;font-weight:800;font-size:${size}px;line-height:1.2;text-align:center;text-shadow:0 4px 0 rgba(20,40,90,.35),0 0 24px rgba(20,40,90,.35);word-break:keep-all;overflow-wrap:anywhere}
          .shot{position:absolute;left:50%;transform:translateX(-50%);top:340px;height:1540px;border-radius:44px;border:8px solid #fff;box-shadow:0 20px 50px rgba(0,0,0,.3)}
        </style></head><body>
        <div class="band"><p class="cap">${words(d.caps[i])}</p></div>
        <img class="shot" src="${b64(path.join(raw, `${d.lang}-${i + 1}.png`))}">
        <script>document.fonts.ready.then(() => { const el = document.querySelector('.cap'); let s = parseFloat(getComputedStyle(el).fontSize);
          while ((el.scrollWidth > el.parentElement.clientWidth + 1 || el.scrollHeight > el.parentElement.clientHeight + 1) && s > 12) { s -= 2; el.style.fontSize = s + 'px'; }
          document.body.dataset.ready = '1'; });</script></body></html>`);
      await page.waitForFunction(() => document.body.dataset.ready === '1', null, { timeout: 60000 });
      await page.screenshot({ path: path.join(dir, 'screenshots', `${i + 1}.jpg`), type: 'jpeg', quality: 90 });
    }
    fs.copyFileSync(path.join(repo, 'fastlane/metadata/android', loc, 'images/featureGraphic.png'), path.join(dir, 'feature-graphic.png'));
    console.log('done', loc);
  }
  await browser.close();
})();
