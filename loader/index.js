/*
 * @fragment-nine/athena-design-system/loader — how an app's page loads the design system's live copy, and what it shows when
 * it cannot (docs/adopting.md, section 1; rules/design-rules.md, Behaviour).
 *
 * For an app's build (a Vite config, TypeScript or plain JS). It imports nothing: no React, no piece, no Node module.
 * The page script (BOOT) and the panel's CSS (PANEL_CSS) are written in by scripts/build-loader.mjs from src/loader/boot.js
 * and src/loader/panel.css, the panel's values from the tokens; this file in dist/ is generated, do not edit it there.
 *
 * What an app's build bakes into its page is exactly what liveHtml is given and nothing of the copy's: the app's name, the
 * copy's address, the names the app's own code leaves as bare imports, which of the copy's stylesheets it
 * loads, the time limit, and the panel. Which file each name
 * is, the fingerprint, and every file itself are read from the copy when the page opens.
 */

/** The page script, as text: one function of (C, T). */
export const BOOT = "function(f,j){var x=window,o=document,S=o.documentElement,y=o.currentScript&&o.currentScript.nonce,i=x.__ADS_LIVE__={state:\"loading\",failed:!1,base:f.base,fingerprint:\"\",version:\"\",react:\"\",transformed:!1,reason:\"\"},E=!1,R=0,L=typeof AbortController==\"function\"?new AbortController:null,k=function(e){i.state=e,S.setAttribute(\"data-ads-live\",e)};k(\"loading\");function D(){if(!o.querySelector(\"[data-ads-live-panel]\")){var e=o.createElement(\"style\"),a=o.createElement(\"div\"),c=o.createElement(\"p\"),n=o.createElement(\"button\");y&&(e.nonce=y),e.setAttribute(\"data-ads-live-panel-style\",\"\"),e.textContent=f.css,a.setAttribute(\"data-ads-live-panel\",\"\"),a.setAttribute(\"role\",\"alert\"),c.textContent=f.app+\" couldn't load its design system.\",n.type=\"button\",n.textContent=\"Try again\",n.onclick=function(){x.location.reload()},a.appendChild(c),a.appendChild(n),(o.head||S).appendChild(e),(o.body||S).appendChild(a)}}function O(e){if(!E){E=!0,clearTimeout(R),i.failed=!0,i.reason=String(e),k(\"failed\"),console.error(\"[design system] \"+f.app+\" couldn't load its design system from \"+i.base+\": \"+i.reason);try{L&&L.abort()}catch{}try{x.stop()}catch{}D()}}function P(e,a,c){var n={};return c&&(n.cache=\"no-store\"),L&&(n.signal=L.signal),fetch(e,n).then(function(t){if(!t.ok)throw new Error(e+\" answered \"+t.status);return a?t.json():t.text()},function(t){throw new Error(e+\" could not be reached (\"+(t&&t.message||t)+\")\")})}function I(){var e=[].slice.call(o.querySelectorAll('script[type=\"ads-module\"]')),a=0,c=function(){var n=e[a++],t,u,p=!1;if(!(!n||i.failed)){var d=function(){p||(p=!0,x.removeEventListener(\"error\",d),i.next=null,c())};for(t=o.createElement(\"script\"),u=0;u<n.attributes.length;u++)n.attributes[u].name!==\"type\"&&t.setAttribute(n.attributes[u].name,n.attributes[u].value);t.type=\"module\",n.nonce&&(t.nonce=n.nonce),n.getAttribute(\"src\")?t.onload=t.onerror=d:(i.next=d,x.addEventListener(\"error\",d),t.text=n.text+`\n;window.__ADS_LIVE__.next&&window.__ADS_LIVE__.next();`),n.parentNode.replaceChild(t,n)}};c()}function q(e,a){var c=/((?:from|import)\\s*\\(?\\s*)([\"'])(\\.{1,2}\\/[^\"']+)\\2/g,n=/url\\((['\"]?)([^'\")]+)\\1\\)/g,t=function(r){return r.split(\"?\")[0]},u=function(r){return t(r).slice(i.base.length+1)},p={},d={},m=function(r){return r in p?Promise.resolve():(p[r]=\"\",P(r,!1,!1).then(function(b){p[r]=b;var v=[];return b.replace(c,function(s,l,h,g){return v.push(m(a(g,t(r)))),s}),Promise.all(v)}))},w=f.modules.map(function(r){return m(e[r])}).concat(f.stylesheets.map(function(r){return P(a(r),!1,!1).then(function(b){d[r]=b})}));return Promise.all(w).then(function(){var r={},b={},v,s;try{for(v in p)r[v]=URL.createObjectURL(new Blob([j(p[v].replace(c,function(h){return function(g,_,A,T){return _+A+a(T,t(h))+A}}(v)),u(v))],{type:\"text/javascript\"}));for(s in d)b[s]=j(d[s].replace(n,function(h){return function(g,_,A){return/^(data:|https?:|#)/.test(A)?g:\"url(\"+_+a(A,h)+_+\")\"}}(t(a(s)))),s)}catch(h){return console.warn(\"[design system] the transform failed, so the design system runs as shipped: \"+(h&&h.message||h)),null}var l=f.modules.map(function(h){return e[h]});for(v in r)e[v]=e[t(v)]=r[v];return f.modules.forEach(function(h,g){e[h]=r[l[g]]}),b})}function B(e,a,c){var n=o.head?o.head.firstChild:null,t=function(s){(o.head||S).insertBefore(s,n)},u=o.createElement(\"script\");u.type=\"importmap\",y&&(u.nonce=y),u.textContent=JSON.stringify({imports:e}),t(u);var p=f.stylesheets.map(function(s){var l;if(c&&c[s]!=null)return l=o.createElement(\"style\"),y&&(l.nonce=y),l.setAttribute(\"data-design-system-live\",s),l.textContent=c[s],t(l),null;l=o.createElement(\"link\"),l.rel=\"stylesheet\",l.setAttribute(\"data-design-system-live\",s);var h=new Promise(function(g,_){l.onload=function(){g()},l.onerror=function(){_(new Error(l.href+\" did not load\"))}});return l.href=a(s),t(l),h});if(f.icon){var d=o.createElement(\"link\");d.rel=\"icon\",d.href=a(f.icon),t(d)}for(var m=o.querySelectorAll('link[rel=\"ads-modulepreload\"]'),w=0;w<m.length;w++)m[w].rel=\"modulepreload\";var r=new Promise(function(s){o.readyState===\"loading\"?o.addEventListener(\"DOMContentLoaded\",function(){s()}):s()}),b=Promise.all(f.names.map(function(s){return import(s).catch(function(l){throw new Error(s+\" did not load (\"+(l&&l.message||l)+\")\")})})),v=Promise.all(p.concat(r)).then(function(){i.failed||I()});return Promise.all([v,b]).then(function(){E||(E=!0,clearTimeout(R),k(\"ready\"))})}R=setTimeout(function(){O(\"no answer within \"+f.timeout/1e3+\" seconds\")},f.timeout);try{i.base=new URL(f.base,o.baseURI).href.replace(/\\/$/,\"\");var U=\"?t=\"+Date.now();Promise.all([P(i.base+\"/version.json\"+U,!0,!0),P(i.base+\"/importmap.json\"+U,!0,!0)]).then(function(e){if(E)return null;var a=e[0]||{},c=(e[1]||{}).imports;if(!c)throw new Error(\"importmap.json names no imports\");i.fingerprint=String(a.fingerprint||\"\"),i.version=String(a.version||\"\"),i.react=String(a.react||\"\");var n=i.fingerprint?\"?v=\"+encodeURIComponent(i.fingerprint):\"\",t=function(m,w){var r=new URL(m,w||i.base+\"/\");return r.href.indexOf(i.base+\"/\")===0&&!r.search&&(r.search=n),r.href},u={},p;for(p in c)u[p]=t(c[p]);(a.modules||[]).forEach(function(m){u[i.base+\"/\"+m]=t(m)});var d=f.names.concat(f.modules).filter(function(m){return!u[m]});if(d.length)throw new Error(\"the live copy maps no \"+d.join(\", \"));return(j?q(u,t):Promise.resolve(null)).then(function(m){return E?null:(i.transformed=!!m,B(u,t,m))})}).catch(function(e){O(e&&e.message||e)})}catch(e){O(e&&e.message||e)}}";
/** The failure panel's CSS, every value written in from the tokens (dark, and light where the person's system or the page says light). */
export const PANEL_CSS = "[data-ads-live-panel]{position:fixed;inset:0;z-index:9100;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;box-sizing:border-box;margin:0;padding:24px;background-color:#09090b;background-image:radial-gradient(80% 70% at 15% -10%, rgba(225, 109, 72, 0.14), transparent 60%), radial-gradient(60% 60% at 105% 105%, rgba(111, 159, 196, 0.10), transparent 60%);font:400 14px/1.5 \"Roboto\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", Helvetica, Arial, sans-serif;letter-spacing:normal;text-align:center;color:#e5e5e5}[data-ads-live-panel] p{margin:0;font:400 14px/1.5 \"Roboto\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", Helvetica, Arial, sans-serif;color:#e5e5e5}[data-ads-live-panel] button{display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;height:32px;margin:0;padding:0 16px;border:1px solid #e16d48;border-radius:3px;font:400 14px/1.25 \"Roboto\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", Helvetica, Arial, sans-serif;font-weight:600;line-height:1;white-space:nowrap;background:#e16d48;color:#0d0d0d;box-shadow:0 0 8px rgba(225, 109, 72, 0.35);cursor:pointer}[data-ads-live-panel] button:hover{background:#ec8059}[data-ads-live-panel] button:focus-visible{outline:none;box-shadow:inset 0 0 0 1.5px #0d0d0d}@media (prefers-color-scheme:light){:root:not([data-theme=\"dark\"]) [data-ads-live-panel]{background-color:#f4f4f1;background-image:radial-gradient(80% 70% at 15% -10%, rgba(225, 109, 72, 0.26), transparent 60%), radial-gradient(60% 60% at 105% 105%, rgba(111, 159, 196, 0.16), transparent 60%);color:#2e2e33}:root:not([data-theme=\"dark\"]) [data-ads-live-panel] p{color:#2e2e33}}:root[data-theme=\"light\"] [data-ads-live-panel]{background-color:#f4f4f1;background-image:radial-gradient(80% 70% at 15% -10%, rgba(225, 109, 72, 0.26), transparent 60%), radial-gradient(60% 60% at 105% 105%, rgba(111, 159, 196, 0.16), transparent 60%);color:#2e2e33}:root[data-theme=\"light\"] [data-ads-live-panel] p{color:#2e2e33}";
/** How long the live copy gets, in milliseconds, for everything the page loads from it. A wait past it is a failure. */
export const LIVE_TIMEOUT_MS = 8000;
/** The names an app's own code leaves as bare imports for the live copy to supply: the one shared React, the pieces, the language. */
export const LIVE_IMPORTS = Object.freeze([
  'react', 'react-dom', 'react-dom/client', 'react/jsx-runtime', 'react/jsx-dev-runtime',
  '@fragment-nine/athena-design-system/react', '@fragment-nine/athena-design-system/language',
]);
/** The design system's own modules among them: the ones that carry its class names (what a module transform is usually for). */
export const OWN_MODULES = Object.freeze(LIVE_IMPORTS.filter((name) => name.startsWith('@fragment-nine/')));
/** The copy's stylesheets a page loads unless it says otherwise: the one sheet (fonts, tokens, patterns, components). */
export const LIVE_STYLESHEETS = Object.freeze(['ads.css']);
/** What the page says while it loads, when it has loaded and when it could not: <html data-ads-live="…"> and window.__ADS_LIVE__.state. */
export const LIVE_STATES = Object.freeze(['loading', 'ready', 'failed']);

// Text inside a <script> must never read as its end.
const inScript = (text) => text.replace(/<\/(script)/gi, '<\\/$1').replace(/<!--/g, '<\\!--');
const json = (value) => JSON.stringify(value).replace(/</g, '\\u003c');

function settings(options) {
  const o = options ?? {};
  if (typeof o.app !== 'string' || !o.app.trim()) throw new Error('design system loader: "app" is the app\'s name as a person reads it ("Story"); it is required');
  if (typeof o.base !== 'string' || !o.base.trim()) throw new Error('design system loader: "base" is the live copy\'s address; it is required');
  const names = [...(o.names ?? LIVE_IMPORTS)];
  const timeout = o.timeout ?? LIVE_TIMEOUT_MS;
  if (!Number.isFinite(timeout) || timeout <= 0) throw new Error('design system loader: "timeout" is a number of milliseconds');
  const transform = o.transform ?? null;
  if (transform && typeof transform.source !== 'function') throw new Error('design system loader: "transform.source" is a function of (text, path) that returns the text to use; it runs in the page, so it uses nothing from the file it is written in');
  return {
    baked: {
      app: o.app.trim(), base: o.base.trim().replace(/\/$/, ''), names, timeout,
      stylesheets: [...(o.stylesheets ?? LIVE_STYLESHEETS)].map((f) => String(f).replace(/^\.?\//, '')),
      icon: o.icon ? String(o.icon).replace(/^\.?\//, '') : '',
      modules: transform ? [...(transform.modules ?? OWN_MODULES)] : [],
      css: PANEL_CSS,
    },
    source: transform ? String(transform.source) : 'null',
  };
}

/**
 * The <script> an app's page runs first in <head>. liveHtml puts it there; use this only to place it yourself, and then
 * every module script after it must be held (holdModules), because the script does not block the page.
 */
export function liveHead(options) {
  const { baked, source } = settings(options);
  return `<script data-design-system-live>(${inScript(BOOT)})(${json(baked)},${inScript(source)})</script>`;
}

/**
 * Hold the page's own module scripts and module preloads until the live copy's import map exists: the page script starts
 * them, in order. Without this a module script would be fetched before the map and never find the copy's React.
 */
export function holdModules(html) {
  return String(html)
    .replace(/<script\b[^>]*>/gi, (tag) => tag.replace(/(\btype\s*=\s*)(["']?)module\2/i, '$1$2ads-module$2'))
    .replace(/<link\b[^>]*>/gi, (tag) => tag.replace(/(\brel\s*=\s*)(["']?)modulepreload\2/i, '$1$2ads-modulepreload$2'));
}

/**
 * An app's index.html, live-linked: its module scripts held, and the page script first in <head>.
 * Call it from the build's last pass over the page (Vite: transformIndexHtml with order "post"), so the scripts the build
 * itself adds are held too.
 *
 *   app         the app's name as a person reads it; the panel says "<app> couldn't load its design system."
 *   base        the live copy's address (an absolute address, or a path on the app's own server)
 *   names       the names the app's own code leaves as bare imports (default LIVE_IMPORTS)
 *   timeout     the time limit in milliseconds (default LIVE_TIMEOUT_MS)
 *   stylesheets the copy's stylesheets the page loads, before the app's own (default LIVE_STYLESHEETS; [] when the app adds them itself)
 *   icon        a file of the copy to use as the tab's icon ("assets/apps/tempo/icon.svg"); default none
 *   transform   { source(text, path), modules? }: change the text of the named modules (default OWN_MODULES), of everything they
 *               import from the copy and of the stylesheets, before use
 */
export function liveHtml(html, options) {
  const head = liveHead(options);
  const held = holdModules(html);
  if (!/<head\b[^>]*>/i.test(held)) throw new Error('design system loader: the page has no <head>');
  // A function, not a string: the script's own text holds "$'", which a replacement string would expand.
  return held.replace(/<head\b[^>]*>/i, (open) => `${open}${head}`);
}

/**
 * The failure panel as a whole page, for a picture or a test: what a person sees when the copy cannot be reached.
 * theme: "dark" or "light" fixes it; left out, it follows the person's system as the real panel does.
 */
export function panelPreview({ app, theme } = {}) {
  const { baked } = settings({ app, base: '/' });
  const words = `${baked.app} couldn't load its design system.`.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  return `<!doctype html><html lang="en"${theme ? ` data-theme="${theme === 'light' ? 'light' : 'dark'}"` : ''} data-ads-live="failed"><head><meta charset="utf-8"><style data-ads-live-panel-style>${PANEL_CSS}</style></head><body><div data-ads-live-panel role="alert"><p>${words}</p><button type="button">Try again</button></div></body></html>`;
}
