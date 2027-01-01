import { readFileSync } from 'node:fs';
import fr from '../i18n/fr.json';
import ar from '../i18n/ar.json';
import es from '../i18n/es.json';
import { translator } from './translate.js';
import { DOWNLOADS, WALLET } from '../site.config.js';

export const LANGS = { en: 'English', fr: 'Français', ar: 'العربية', es: 'Español' };
export const CODES = { en: 'EN', fr: 'FR', ar: 'ع', es: 'ES' };
// page name -> address
export const PAGES = { home: '', rooms: 'rooms', voice: 'voice', games: 'games', reels: 'reels', stickers: 'stickers', gifts: 'gifts', levels: 'levels', earn: 'earn', plans: 'plans', safety: 'safety', help: 'help', get: 'download', timeline: 'timeline' };
export const MENU = [
  ['Discover', [['rooms', 'Rooms', 'Voice, chat and cameras together'], ['voice', 'Voice and cameras', 'Hold to talk, up to 3 mics, clear sound'], ['games', 'Games and battles', 'Gift battles and XO'], ['reels', 'Reels', 'Short videos, posts and stories'], ['stickers', 'Stickers', '208, all free'], ['timeline', 'What\'s new', 'Three weeks, day by day']]],
  ['Gifts and earning', [['gifts', 'Gifts and coins', '48 gifts, and what coins cost'], ['levels', 'Levels', 'Supporter, Star and the monthly race'], ['earn', 'Earn', 'For receivers and room owners']]],
  ['Help', [['safety', 'Safety', 'Rules, privacy and control'], ['help', 'Help', 'Questions and answers']]],
];
export const path = (lang, page) => '/' + [lang === 'en' ? '' : lang, PAGES[page]].filter(Boolean).map((x) => x + '/').join('');

const dict = { en: {}, fr, ar, es };
export const words = (lang) => translator(lang, dict[lang]);

const strip = (s) => s.replace(/<[^>]+>/g, '').trim();
const file = (name) => readFileSync(`src/sections/${name}.html`, 'utf8');
export const icons = file('icons');

const ICON = { windows: '#pc', android: '#ph' };
const LABEL = { windows: 'Download for Windows', android: 'Download the APK' };
const button = (os) => DOWNLOADS[os]
  ? `<a class="btn" href="${DOWNLOADS[os]}" download><svg><use href="${ICON[os]}"/></svg>${LABEL[os]}</a>`
  : `<a class="btn" role="link" aria-disabled="true"><svg><use href="${ICON[os]}"/></svg>Coming soon</a>`;

/** A button to the wallet, or nothing while there is no wallet address. */
const wallet = (to, label) => (WALLET ? `<a class="btn" href="${WALLET}/${to}">${label}</a>` : '');
const walletBand = () => (WALLET ? `<div class="band"><div class="w"><div class="card wlt"><img src="/m/gift/chest.webp" loading="lazy" alt=""><div><h2>Your wallet on the web</h2><p class="muted">Buy coins, choose a plan, and see your diamonds and your history, on any phone or PC. Log in with the account you use in the app.</p></div>${wallet('', 'Log in to your wallet')}</div></div></div>` : '');

/** A page's HTML in one language, with its title and description for search engines. */
export function section(name, lang) {
  const say = words(lang);
  let html = file(name)
    .replace(/<!--(windows|android)-->/g, (_, os) => button(os))
    .replace(/<!--if wallet-->([\s\S]*?)<!--else-->([\s\S]*?)<!--end-->/g, (_, yes, no) => (WALLET ? yes : no))
    .replace(/<!--wallet band-->/g, walletBand)
    .replace(/<!--wallet (\S*)\|(.*?)-->/g, (_, to, label) => wallet(to, label))
    .replace(/(<div class="row cta") data-dl>/g, `$1><a class="btn" href="#get"><svg><use href="#pc"/></svg>Download for Windows</a><a class="btn two" href="#get"><svg><use href="#ph"/></svg>Android APK</a>`)
    .replace(/href="#(\w+)"/g, (m, p) => (p in PAGES ? `href="${path(lang, p)}"` : m));
  // Translate the text between tags, and the words in labels; leave styles alone.
  const amp = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const plain = (s) => s.replace(/&lt;/g, '<').replace(/&amp;/g, '&');
  html = html.split(/(<style>[\s\S]*?<\/style>|<!--[\s\S]*?-->|<[^>]+>)/).map((part) => {
    if (part.startsWith('<style') || part.startsWith('<!--')) return part;
    if (part.startsWith('<')) return part.replace(/ (placeholder|aria-label|alt|title|value)="([^"]*[A-Za-z][^"]*)"/g, (_, a, v) => ` ${a}="${say(v).replace(/"/g, '&quot;')}"`);
    return part.trim() ? amp(say(plain(part))) : part;
  }).join('');
  const h1 = strip(html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)[1]);
  const lead = html.match(/<p class="lead"[^>]*>([\s\S]*?)<\/p>/);
  return {
    html,
    title: name === 'home' ? `Hoyzo: ${h1}` : h1.includes('Hoyzo') ? h1 : `${h1} | Hoyzo`,
    description: lead && name !== 'help' ? strip(lead[1]) : say('Live rooms, reels and gifts for people 18 and over.'),
  };
}
