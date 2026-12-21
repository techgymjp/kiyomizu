// 15 言語の切り替え。文章は言語ごとのファイル (src/lang/<言語>.js) にある
// 言語は 保存した設定 → 端末の言語 の順に決める (どれにも当てはまらなければ英語)。
// ページ内の文章は data-i18n の要素を差し替える (日本語は index.html のまま)
import ja from './lang/ja.js';
import en from './lang/en.js';
import es from './lang/es.js';
import pt from './lang/pt.js';
import de from './lang/de.js';
import fr from './lang/fr.js';
import it from './lang/it.js';
import ko from './lang/ko.js';
import zhTW from './lang/zh-TW.js';
import id from './lang/id.js';
import ru from './lang/ru.js';
import vi from './lang/vi.js';
import tr from './lang/tr.js';
import th from './lang/th.js';
import ar from './lang/ar.js';

const LANGS = { ja, en, es, pt, de, fr, it, ko, 'zh-TW': zhTW, id, ru, vi, tr, th, ar };
// タイトル画面の言語の選択肢 (この順に並べる)
export const LANG_LIST = Object.entries(LANGS).map(([code, l]) => [code, l.name]);

// 端末の言語 (ja-JP, zh-Hant-TW, in など) を、この 15 言語のどれかに当てはめる
function pick(tag) {
	const t = (tag || '').toLowerCase();
	if (t.startsWith('zh')) return 'zh-TW'; // 中国語は繁体字で出す
	if (t.startsWith('in')) return 'id'; // 古い Android はインドネシア語を in と言う
	const base = t.split('-')[0];
	return LANGS[base] ? base : null;
}

const saved = (() => {
	try {
		return localStorage.getItem('kiyomizu-lang');
	} catch {
		return null;
	}
})();
export const lang = LANGS[saved]
	? saved
	: [...(navigator.languages ?? []), navigator.language].map(pick).find(Boolean) ?? 'en';
const cur = LANGS[lang];

// L('key', ...引数) で文章を返す (その言語に無いものは英語、それも無ければ日本語)
export function L(key, ...args) {
	const v = cur.str[key] ?? en.str[key] ?? ja.str[key];
	return typeof v === 'function' ? v(...args) : v;
}

// 観光名所の名前 (その言語の名前が無ければ英語)
export function spotName(spot, i = spot.index) {
	if (lang === 'ja') return spot.name;
	return cur.spots?.[i] ?? spot.en ?? spot.name;
}

// 遊び方の一覧 ([キー, 説明] の配列) を <li> に
const listHtml = (items) => items.map(([k, v]) => `<li><span class="key">${k}</span><span>${v}</span></li>`).join('');

export function applyStatic() {
	const root = document.documentElement;
	root.lang = lang;
	root.dir = cur.rtl ? 'rtl' : 'ltr';
	document.body.classList.add(`lang-${lang}`);
	if (lang === 'ja') return;
	document.title = cur.title ?? en.title;
	const html = { ...en.html, ...cur.html };
	if (Array.isArray(html.howtoList)) html.howtoList = listHtml(html.howtoList);
	for (const el of document.querySelectorAll('[data-i18n]')) {
		const v = html[el.dataset.i18n];
		if (v !== undefined) el.innerHTML = v;
	}
	for (const el of document.querySelectorAll('[data-i18n-placeholder]')) {
		el.placeholder = cur.placeholder ?? en.placeholder;
	}
}
