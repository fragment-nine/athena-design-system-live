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
export const BOOT = "function(c,I){var g=window,o=document,A=o.documentElement,E=o.currentScript&&o.currentScript.nonce,i=g.__ADS_LIVE__={state:\"loading\",failed:!1,base:c.base,fingerprint:\"\",version:\"\",react:\"\",transformed:!1,reason:\"\"},_=!1,j=0,L=typeof AbortController==\"function\"?new AbortController:null,P=function(e){i.state=e,A.setAttribute(\"data-ads-live\",e)},D=[],T=!1,k=\"ads-live-retried\",O=function(e,n){try{return e===\"get\"?g.sessionStorage.getItem(k):e===\"set\"?g.sessionStorage.setItem(k,n):g.sessionStorage.removeItem(k)}catch{return null}};function q(){var e=Number(O(\"get\"))||0;if(!T||!D.length||Date.now()-e<6e4)return!1;O(\"set\",String(Date.now())),P(\"retrying\"),console.warn(\"[design system] \"+c.app+\" is fetching its design system fresh once: \"+i.reason);var n=!1,s=function(){n||(n=!0,g.location.reload())};return setTimeout(s,4e3),Promise.all(D.map(function(r){return fetch(r,{cache:\"reload\"}).then(function(t){return t.arrayBuffer()})})).then(s,s),!0}P(\"loading\");function N(){if(!o.querySelector(\"[data-ads-live-panel]\")){var e=o.createElement(\"style\"),n=o.createElement(\"div\"),s=o.createElement(\"p\"),r=o.createElement(\"button\");E&&(e.nonce=E),e.setAttribute(\"data-ads-live-panel-style\",\"\"),e.textContent=c.css,n.setAttribute(\"data-ads-live-panel\",\"\"),n.setAttribute(\"role\",\"alert\"),s.textContent=c.app+\" couldn't load its design system.\",r.type=\"button\",r.textContent=\"Try again\",r.onclick=function(){g.location.reload()},n.appendChild(s),n.appendChild(r),(o.head||A).appendChild(e),(o.body||A).appendChild(n)}}function U(e){if(!_){_=!0,clearTimeout(j),i.failed=!0,i.reason=String(e),P(\"failed\"),console.error(\"[design system] \"+c.app+\" couldn't load its design system from \"+i.base+\": \"+i.reason);try{L&&L.abort()}catch{}try{g.stop()}catch{}q()||N()}}function R(e,n,s){var r={};return s&&(r.cache=\"no-store\"),L&&(r.signal=L.signal),fetch(e,r).then(function(t){if(!t.ok)throw new Error(e+\" answered \"+t.status);return n?t.json():t.text()},function(t){throw new Error(e+\" could not be reached (\"+(t&&t.message||t)+\")\")})}function V(){var e=[].slice.call(o.querySelectorAll('script[type=\"ads-module\"]')),n=0,s=function(){var r=e[n++],t,f,p=!1;if(!(!r||i.failed)){var m=function(){p||(p=!0,g.removeEventListener(\"error\",m),i.next=null,s())};for(t=o.createElement(\"script\"),f=0;f<r.attributes.length;f++)r.attributes[f].name!==\"type\"&&t.setAttribute(r.attributes[f].name,r.attributes[f].value);t.type=\"module\",r.nonce&&(t.nonce=r.nonce),r.getAttribute(\"src\")?t.onload=t.onerror=m:(i.next=m,g.addEventListener(\"error\",m),t.text=r.text+`\n;window.__ADS_LIVE__.next&&window.__ADS_LIVE__.next();`),r.parentNode.replaceChild(t,r)}};s()}function F(e,n){var s=/((?:from|import)\\s*\\(?\\s*)([\"'])(\\.{1,2}\\/[^\"']+)\\2/g,r=/url\\((['\"]?)([^'\")]+)\\1\\)/g,t=function(a){return a.split(\"?\")[0]},f=function(a){return t(a).slice(i.base.length+1)},p={},m={},d=function(a){return a in p?Promise.resolve():(p[a]=\"\",R(a,!1,!1).then(function(y){p[a]=y;var h=[];return y.replace(s,function(l,u,v,b){return h.push(d(n(b,t(a)))),l}),Promise.all(h)}))},w=c.modules.map(function(a){return d(e[a])}).concat(c.stylesheets.map(function(a){return R(n(a),!1,!1).then(function(y){m[a]=y})}));return Promise.all(w).then(function(){var a={},y={},h,l;try{for(h in p)a[h]=URL.createObjectURL(new Blob([I(p[h].replace(s,function(v){return function(b,S,x,M){return S+x+n(M,t(v))+x}}(h)),f(h))],{type:\"text/javascript\"}));for(l in m)y[l]=I(m[l].replace(r,function(v){return function(b,S,x){return/^(data:|https?:|#)/.test(x)?b:\"url(\"+S+n(x,v)+S+\")\"}}(t(n(l)))),l)}catch(v){return console.warn(\"[design system] the transform failed, so the design system runs as shipped: \"+(v&&v.message||v)),null}var u=c.modules.map(function(v){return e[v]});for(h in a)e[h]=e[t(h)]=a[h];return c.modules.forEach(function(v,b){e[v]=a[u[b]]}),y})}function J(e,n,s){var r=o.head?o.head.firstChild:null,t=function(l){(o.head||A).insertBefore(l,r)},f=o.createElement(\"script\");f.type=\"importmap\",E&&(f.nonce=E),f.textContent=JSON.stringify({imports:e}),t(f);var p=c.stylesheets.map(function(l){var u;if(s&&s[l]!=null)return u=o.createElement(\"style\"),E&&(u.nonce=E),u.setAttribute(\"data-design-system-live\",l),u.textContent=s[l],t(u),null;u=o.createElement(\"link\"),u.rel=\"stylesheet\",u.setAttribute(\"data-design-system-live\",l);var v=new Promise(function(b,S){u.onload=function(){b()},u.onerror=function(){S(new Error(u.href+\" did not load\"))}});return u.href=n(l),t(u),v});if(c.icon){var m=o.createElement(\"link\");m.rel=\"icon\",m.href=n(c.icon),t(m)}for(var d=o.querySelectorAll('link[rel=\"ads-modulepreload\"]'),w=0;w<d.length;w++)d[w].rel=\"modulepreload\";var a=new Promise(function(l){o.readyState===\"loading\"?o.addEventListener(\"DOMContentLoaded\",function(){l()}):l()}),y=Promise.all(c.names.map(function(l){return import(l).catch(function(u){throw T=!0,new Error(l+\" did not load (\"+(u&&u.message||u)+\")\")})})),h=Promise.all(p.concat(a)).then(function(){i.failed||V()});return Promise.all([h,y]).then(function(){_||(_=!0,clearTimeout(j),O(\"remove\"),P(\"ready\"))})}j=setTimeout(function(){U(\"no answer within \"+c.timeout/1e3+\" seconds\")},c.timeout);try{i.base=new URL(c.base,o.baseURI).href.replace(/\\/$/,\"\");var B=\"?t=\"+Date.now();Promise.all([R(i.base+\"/version.json\"+B,!0,!0),R(i.base+\"/importmap.json\"+B,!0,!0)]).then(function(e){if(_)return null;var n=e[0]||{},s=(e[1]||{}).imports;if(!s)throw new Error(\"importmap.json names no imports\");i.fingerprint=String(n.fingerprint||\"\"),i.version=String(n.version||\"\"),i.react=String(n.react||\"\");var r=i.fingerprint?\"?v=\"+encodeURIComponent(i.fingerprint):\"\",t=function(d,w){var a=new URL(d,w||i.base+\"/\");return a.href.indexOf(i.base+\"/\")===0&&!a.search&&(a.search=r),a.href},f={},p;for(p in s)f[p]=t(s[p]);(n.modules||[]).forEach(function(d){f[i.base+\"/\"+d]=t(d)});var m=c.names.concat(c.modules).filter(function(d){return!f[d]});if(m.length)throw new Error(\"the live copy maps no \"+m.join(\", \"));return D=(n.modules||[]).concat(c.stylesheets).map(function(d){return t(d)}),(I?F(f,t):Promise.resolve(null)).then(function(d){return _?null:(i.transformed=!!d,J(f,t,d))})}).catch(function(e){U(e&&e.message||e)})}catch(e){U(e&&e.message||e)}}";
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
