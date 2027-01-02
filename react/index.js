import {
  ENGLISH,
  addDays,
  addMonthsClamped,
  countdown,
  dateWhen,
  dayHeading,
  dayOf,
  daysBetween,
  dueLabel,
  formatISO,
  formatTimeOfDay,
  initials,
  keyChord,
  parseTask,
  parseTimeOfDay,
  queryTokens,
  readDate,
  readDateBox,
  sameDay,
  searchRank,
  weekStartOf
} from "../chunk-I324DFJE.js";
import {
  describeViolations,
  scanIn
} from "../chunk-OAARYIGS.js";

// src/components/focusHow.ts
var MARK = "data-ad-pointer";
var watching = false;
function watchFocusHow() {
  if (watching || typeof document === "undefined" || typeof document.addEventListener !== "function") return;
  const root = document.documentElement;
  if (!root || typeof root.setAttribute !== "function" || typeof root.removeAttribute !== "function") return;
  watching = true;
  root.setAttribute(MARK, "");
  document.addEventListener("pointerdown", () => root.setAttribute(MARK, ""), true);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Tab") root.removeAttribute(MARK);
  }, true);
}
watchFocusHow();

// src/components/cx.ts
function fromControl(e) {
  const hit = e.target.closest('button,a,input,select,textarea,label,[role="checkbox"],[role="switch"],[role="menuitem"],[contenteditable="true"]');
  return !!hit && hit !== e.currentTarget && !hit.classList.contains("ad-open");
}
function cx(...parts) {
  return parts.filter(Boolean).join(" ");
}

// src/components/State/State.tsx
import { useCallback, useEffect, useRef, useState } from "react";
var read = (defaults) => {
  const out = { ...defaults };
  if (typeof window === "undefined") return out;
  const q = new URLSearchParams(window.location.search);
  for (const k of Object.keys(defaults)) {
    const v = q.get(k);
    if (v != null) out[k] = v;
  }
  return out;
};
function useViewInAddress(defaults) {
  const first = useRef(defaults);
  const [view, setState] = useState(() => read(first.current));
  useEffect(() => {
    const back = () => setState(read(first.current));
    window.addEventListener("popstate", back);
    return () => window.removeEventListener("popstate", back);
  }, []);
  const set = useCallback((patch) => {
    setState((now2) => {
      const next = { ...now2, ...patch };
      const q = new URLSearchParams(window.location.search);
      for (const k of Object.keys(first.current)) {
        if (next[k] === first.current[k] || next[k] === "") q.delete(k);
        else q.set(k, next[k]);
      }
      const search = q.toString();
      window.history.pushState(window.history.state, "", `${window.location.pathname}${search ? `?${search}` : ""}${window.location.hash}`);
      return next;
    });
  }, []);
  return [view, set];
}
var SAVE_FAILED = "Couldn't save, so it's back to what it was. Try again.";
function useSaveAsYouGo(saved, save, words2 = {}) {
  const [value, setValue] = useState(saved);
  const [failed, setFailed] = useState(null);
  const sentence = words2.failed ?? SAVE_FAILED;
  const last = useRef(saved);
  const turn2 = useRef(0);
  useEffect(() => {
    last.current = saved;
    setValue(saved);
  }, [saved]);
  const set = useCallback((next) => {
    const mine = ++turn2.current;
    setValue(next);
    setFailed(null);
    save(next).then(
      () => {
        if (mine === turn2.current) last.current = next;
      },
      () => {
        if (mine === turn2.current) {
          setValue(last.current);
          setFailed(sentence);
        }
      }
    );
  }, [save, sentence]);
  return { value, set, failed };
}

// src/components/hue.tsx
import { createContext, useContext } from "react";
var TWELVE = ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12"];
var hueNames = [
  ...TWELVE.map((n) => `project-${n}`),
  "item-phase",
  "item-milestone",
  "item-deliverable",
  "item-todo",
  "item-travel",
  "phase-early",
  "phase-design",
  "phase-build",
  "phase-rehearsal",
  "phase-show",
  "dept-lighting",
  "dept-video",
  "dept-eng",
  "dept-sfx",
  "dept-content",
  "dept-scenic",
  "dept-direction",
  "dept-admin",
  "dept-lasers",
  "dept-pm",
  "dept-choreo",
  "dept-costume",
  "dept-audio",
  "dept-automation",
  "dept-moment",
  "dept-camera",
  "dept-props"
];
var KNOWN = new Set(hueNames);
function projectHue(index) {
  const n = (Math.trunc(index) % 12 + 12) % 12;
  return `project-${TWELVE[n]}`;
}
var OFF = { project: false, item: false, department: false, inProject: false };
var HueSwitches = createContext(OFF);
function resolve(on, hue) {
  if (!hue || !KNOWN.has(hue)) return void 0;
  if (hue.startsWith("project-")) return on.project && !on.inProject ? `var(--${hue})` : void 0;
  if (hue.startsWith("dept-")) return on.department ? `var(--${hue})` : void 0;
  return on.item ? `var(--${hue})` : void 0;
}
function projectPillHue(hue) {
  return hue && /^project-(0[1-9]|1[0-2])$/.test(hue) ? `var(--${hue})` : void 0;
}
function useHue(hue) {
  return resolve(useContext(HueSwitches), hue);
}
function barColour(name, shown) {
  const stripe = !!shown && !!name && (name.startsWith("item-") || name.startsWith("phase-"));
  return { "--ad-bar": stripe ? void 0 : shown, "--ad-stripe": stripe ? shown : void 0 };
}
function useHueOf() {
  const on = useContext(HueSwitches);
  return (hue) => resolve(on, hue);
}
var SHOW_DEFAULTS = { compactRows: false, projectColours: false, itemColours: false, departmentColours: false, lightMode: false, weekendShading: true, people: false, archive: false };
var Show = createContext(SHOW_DEFAULTS);
function useShow() {
  return useContext(Show);
}

// src/components/Button/Button.tsx
import { createContext as createContext3, forwardRef, useContext as useContext3, useRef as useRef5 } from "react";

// src/components/Tooltip/Tooltip.tsx
import { cloneElement, isValidElement, useEffect as useEffect3, useId, useRef as useRef3, useState as useState3 } from "react";

// src/components/floating/floating.tsx
import { createContext as createContext2, useContext as useContext2, useEffect as useEffect2, useLayoutEffect, useRef as useRef2, useState as useState2 } from "react";
import { createPortal } from "react-dom";
import { jsx } from "react/jsx-runtime";
var useIsoLayoutEffect = typeof window === "undefined" ? useEffect2 : useLayoutEffect;
var FloatDoc = createContext2(null);
function FloatingWindow({ doc, children }) {
  return /* @__PURE__ */ jsx(FloatDoc.Provider, { value: doc, children });
}
function useFloatingDocument() {
  const d = useContext2(FloatDoc);
  return d ?? (typeof document !== "undefined" ? document : void 0);
}
function Portal({ children }) {
  const doc = useFloatingDocument();
  const [ready, setReady] = useState2(() => !!doc);
  useEffect2(() => setReady(true), []);
  return ready && doc ? createPortal(children, doc.body) : null;
}
function tokenPx(name, fallback, doc = typeof document !== "undefined" ? document : void 0) {
  const win = doc?.defaultView;
  if (!doc || !win) return fallback;
  const v = parseFloat(win.getComputedStyle(doc.documentElement).getPropertyValue(name));
  return Number.isFinite(v) ? v : fallback;
}
function useIsPhone() {
  const win = typeof window !== "undefined" ? window : void 0;
  const [phone, setPhone] = useState2(() => !!win && win.innerWidth <= tokenPx("--bp-phone", 640));
  useIsoLayoutEffect(() => {
    if (!win) return;
    const run = () => setPhone(win.innerWidth <= tokenPx("--bp-phone", 640));
    win.addEventListener("resize", run);
    return () => win.removeEventListener("resize", run);
  }, []);
  return phone;
}
function useCoarsePointer() {
  const win = typeof window !== "undefined" ? window : void 0;
  const [coarse] = useState2(() => !!win?.matchMedia?.("(pointer: coarse)").matches);
  return coarse;
}
function useStaysInWindow(box) {
  const doc = useFloatingDocument();
  const fit = useRef2(() => {
  });
  fit.current = () => {
    const el = box.current;
    if (!el) return;
    const win = doc?.defaultView ?? window;
    el.style.translate = "";
    el.style.minWidth = "";
    el.style.width = "";
    if (win.getComputedStyle(el).position !== "fixed" || el.classList.contains("ad-popover--sheet")) return;
    const edge = tokenPx("--space-2", 8, doc);
    const room = win.innerWidth - edge * 2;
    if (el.offsetWidth > room) {
      el.style.minWidth = "0";
      el.style.width = `${room}px`;
    }
    const over = el.offsetLeft + el.offsetWidth - (win.innerWidth - edge);
    const by = Math.min(Math.max(0, over), Math.max(0, el.offsetLeft - edge));
    el.style.translate = by > 0 ? `${-Math.round(by)}px 0` : "";
  };
  useIsoLayoutEffect(() => {
    fit.current();
  });
  useIsoLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    const win = doc?.defaultView ?? window;
    const run = () => fit.current();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(run) : null;
    ro?.observe(el);
    win.addEventListener("resize", run);
    return () => {
      ro?.disconnect();
      win.removeEventListener("resize", run);
    };
  }, [doc]);
}
function wholeHeight(f) {
  let past = Math.max(0, f.scrollHeight - f.clientHeight);
  f.querySelectorAll(":scope > .ad-popover__body, :scope > .ad-popover__cols > .ad-popover__body").forEach((b) => {
    past = Math.max(past, b.scrollHeight - b.clientHeight);
  });
  return f.offsetHeight + past;
}
var PLACE_BURST = 3;
var PLACE_FLIP_MS = 100;
var PLACE_LIFTS = 10;
var now = () => typeof performance !== "undefined" ? performance.now() : Date.now();
function usePlacement(open, anchor, floating, placement, within) {
  const [pos, setPos] = useState2(null);
  const doc = useFloatingDocument();
  const place = useRef2(() => {
  });
  const guard = useRef2({ count: 0, halted: false, frame: 0, history: [] });
  const placed = useRef2(null);
  const unhalt = () => {
    const g = guard.current;
    g.count = 0;
    g.halted = false;
    g.history = [];
  };
  place.current = () => {
    const f = floating.current;
    if (!f) return;
    const win = doc?.defaultView ?? window;
    const gap = tokenPx("--space-1", 4, doc);
    const edge = tokenPx("--space-2", 8, doc);
    const vw = win.innerWidth;
    const vh = win.innerHeight;
    const fw = f.offsetWidth;
    const fh = wholeHeight(f);
    const a = anchor?.current?.getBoundingClientRect();
    const room = within?.current?.getBoundingClientRect();
    const footer = placement === "side" || placement === "over" || placement === "drop" ? (doc ?? document).querySelector(".ad-footer")?.getBoundingClientRect() : void 0;
    const footerTop = footer && footer.height > 0 && footer.top > vh / 2 && footer.top < vh ? footer.top : vh;
    const toast = footer ? (doc ?? document).querySelector(".ad-footer__toast")?.getBoundingClientRect() : void 0;
    const floor = toast && toast.height > 0 && toast.top < footerTop ? toast.top : footerTop;
    const fromFoot = placement === "drop" && !!a && footerTop < vh && a.bottom > footerTop;
    const header = (placement === "side" || placement === "over" || placement === "drop") && a ? (doc ?? document).querySelector(".ad-page-header")?.getBoundingClientRect() : void 0;
    const ceiling = header && header.height > 0 && header.bottom < vh / 2 && a && a.top >= header.bottom ? header.bottom + edge : edge;
    let top;
    let left;
    if (placement === "foot" && room) {
      left = room.left;
      top = Math.min(room.bottom, vh - edge) - fh;
    } else if (placement === "top-centre" || !a) {
      top = Math.round(vh * 0.12);
      left = (vw - fw) / 2;
    } else if (placement === "side") {
      const shown = a.width > 0 || a.height > 0 || !!anchor?.current?.classList.contains("ad-menu__at");
      const right = a.right + gap, before = a.left - gap - fw;
      left = !shown ? vw - fw - edge : right + fw <= vw - edge ? right : before >= edge ? before : vw - fw - edge;
      top = Math.min(a.top, floor - fh - edge);
    } else if (placement === "over") {
      left = Math.min(a.left, vw - fw - edge);
      top = Math.min(a.top, (room ? Math.min(room.bottom, floor - edge) : floor - edge) - fh);
    } else {
      const card = anchor?.current?.closest(".ad-popover, .ad-dialog, .ad-card")?.getBoundingClientRect();
      const span = card ?? { left: edge, right: vw - edge, width: vw - edge * 2 };
      left = (a.left + a.right) / 2 > (span.left + span.right) / 2 ? a.right - fw : a.left;
      if (card && fw <= card.width) left = Math.min(Math.max(left, card.left), card.right - fw);
      left = Math.min(left, vw - fw - edge);
      const bar = f.classList.contains("ad-popover--from-bar") ? anchor?.current?.closest(".ad-page-header")?.getBoundingClientRect() : void 0;
      const down = (bar ? bar.bottom : a.bottom) + gap, below = floor - edge - down, above = a.top - gap - ceiling;
      if (fromFoot) top = fh <= floor - edge - ceiling ? floor - edge - fh : ceiling;
      else if (fh <= below) top = down;
      else if (fh <= above) top = a.top - gap - fh;
      else if (anchor?.current?.classList.contains("ad-menu__at") && fh <= floor - edge - ceiling) top = floor - edge - fh;
      else top = below >= above ? down : ceiling;
    }
    const placedTop = Math.round(Math.max(ceiling, top));
    const roof = placement === "drop" && a && !fromFoot && placedTop < a.top && !anchor?.current?.classList.contains("ad-menu__at") ? a.top - gap : floor - edge;
    let away = false;
    if (a && anchor?.current && !anchor.current.classList.contains("ad-menu__at") && (placement === "drop" || placement === "side")) {
      for (let p = anchor.current.parentElement; p && p !== (doc ?? document).body; p = p.parentElement) {
        const cs = win.getComputedStyle(p);
        if (!/(auto|scroll|hidden|clip)/.test(cs.overflowX + cs.overflowY)) continue;
        const c = p.getBoundingClientRect();
        if (a.right <= c.left + 1 || a.left >= c.right - 1 || a.bottom <= c.top + 1 || a.top >= c.bottom - 1) {
          away = true;
          break;
        }
      }
    }
    const next = { top: placedTop, left: Math.round(Math.max(edge, left)), maxHeight: Math.max(0, Math.round(roof - placedTop)), trigger: placement === "drop" && a ? Math.round(a.width) : 0, away };
    const key = `${next.top},${next.left},${next.maxHeight},${next.trigger},${away}`;
    if (key === placed.current) return;
    const g = guard.current;
    if (g.halted) return;
    const t = now();
    g.history = g.history.filter((h) => t - h.at <= PLACE_FLIP_MS);
    if (placed.current !== null && g.history.some((h) => h.key === key)) {
      g.halted = true;
      return;
    }
    if (++g.count > PLACE_BURST) {
      g.halted = true;
      return;
    }
    if (!g.frame && win.requestAnimationFrame) g.frame = win.requestAnimationFrame(() => {
      g.frame = 0;
      g.count = 0;
    });
    if (placed.current !== null) g.history = [...g.history, { key: placed.current, at: t }].slice(-2);
    placed.current = key;
    setPos((p) => p && p.top === next.top && p.left === next.left && p.maxHeight === next.maxHeight && p.trigger === next.trigger && p.away === next.away ? p : next);
  };
  const observed = useRef2({ frame: 0, missed: false });
  const onObserved = () => {
    const o = observed.current;
    if (o.frame) {
      o.missed = true;
      return;
    }
    const win = doc?.defaultView ?? window;
    o.frame = win.requestAnimationFrame ? win.requestAnimationFrame(() => {
      o.frame = 0;
      if (o.missed) {
        o.missed = false;
        place.current();
      }
    }) : 0;
    place.current();
  };
  const lifts = useRef2([]);
  const onContents = () => {
    const g = guard.current, t = now();
    lifts.current = lifts.current.filter((at) => t - at <= 1e3);
    if ((g.halted || g.history.length > 0) && lifts.current.length < PLACE_LIFTS) {
      lifts.current.push(t);
      g.halted = false;
      g.history = [];
    }
    onObserved();
  };
  const watched = useRef2(null);
  useIsoLayoutEffect(() => {
    if (!open) return;
    place.current();
    const el = floating.current;
    if (el && watched.current?.el !== el && typeof ResizeObserver !== "undefined") {
      watched.current?.ro.disconnect();
      watched.current?.mo?.disconnect();
      const ro = new ResizeObserver(onObserved);
      ro.observe(el);
      const mo = typeof MutationObserver !== "undefined" ? new MutationObserver(onContents) : void 0;
      mo?.observe(el, { childList: true, subtree: true, characterData: true });
      watched.current = { el, ro, mo };
    }
  });
  useIsoLayoutEffect(() => {
    if (!open) {
      setPos(null);
      placed.current = null;
      unhalt();
      return;
    }
    unhalt();
    const run = (e) => {
      const t = e?.target;
      if (!(e?.type === "scroll" && t instanceof Node && floating.current?.contains(t))) unhalt();
      place.current();
    };
    const win = doc?.defaultView ?? window;
    let settle = 0, late;
    const again = () => {
      unhalt();
      place.current();
    };
    const settled = () => {
      if (win.requestAnimationFrame) {
        win.cancelAnimationFrame?.(settle);
        settle = win.requestAnimationFrame(() => {
          settle = win.requestAnimationFrame(again);
        });
      }
      clearTimeout(late);
      late = setTimeout(again, 150);
    };
    const onMove = (e) => {
      run(e);
      const t = e?.target;
      if (!(e?.type === "scroll" && t instanceof Node && floating.current?.contains(t))) settled();
    };
    win.addEventListener("resize", onMove);
    win.addEventListener("scroll", onMove, true);
    const trigger = anchor?.current;
    const seen2 = trigger && typeof ResizeObserver !== "undefined" ? new ResizeObserver(() => again()) : null;
    if (trigger) seen2?.observe(trigger);
    return () => {
      watched.current?.ro.disconnect();
      watched.current?.mo?.disconnect();
      watched.current = null;
      seen2?.disconnect();
      win.cancelAnimationFrame?.(settle);
      clearTimeout(late);
      win.removeEventListener("resize", onMove);
      win.removeEventListener("scroll", onMove, true);
      const g = guard.current;
      if (g.frame) {
        win.cancelAnimationFrame?.(g.frame);
        g.frame = 0;
      }
      const o = observed.current;
      if (o.frame) {
        win.cancelAnimationFrame?.(o.frame);
        o.frame = 0;
        o.missed = false;
      }
    };
  }, [open]);
  return pos ? { position: "fixed", top: pos.top, left: pos.left, maxHeight: pos.maxHeight, ...pos.away ? { visibility: "hidden", pointerEvents: "none" } : {}, ...pos.trigger ? { "--ad-trigger-w": `${pos.trigger}px` } : {} } : { position: "fixed", top: 0, left: 0, visibility: "hidden" };
}
var layers = [];
var listening = /* @__PURE__ */ new Map();
function restack() {
  let under = 0;
  for (const l of layers) {
    const z = Math.max(l.base, under + 2);
    if (z !== l.z) {
      l.z = z;
      l.setZ(z);
    }
    under = z;
  }
}
function onPointerDown(e) {
  const t = e.target;
  if (t.closest?.("[data-ad-layer]") || t.parentElement?.closest("[data-ad-layer]")) return;
  let keep = -1;
  for (let i = layers.length - 1; i >= 0; i--) if (layers[i].boxes().some((b) => b?.contains(t))) {
    keep = i;
    break;
  }
  layers.slice(keep + 1).reverse().forEach((l) => {
    if (!l.stays) l.close();
  });
}
function onKeyDown(e) {
  if (!layers.length) return;
  const top = layers[layers.length - 1];
  if (e.key === "Tab") {
    tabOut(e, top);
    return;
  }
  if (e.key !== "Escape") return;
  e.preventDefault();
  top.close();
}
function tabOut(e, top) {
  if (top.level === "dialog") return;
  const [own, ...anchors] = top.boxes();
  const doc = top.doc;
  const at = doc.activeElement;
  if (!own || !at || !own.contains(at)) return;
  const menu = own.matches('[role="menu"]') || !!own.querySelector('[role="menu"]');
  if (!menu) {
    const stops = Array.from(own.querySelectorAll(FOCUSABLE)).filter((el) => el.offsetParent !== null || el === at);
    const i = stops.indexOf(at);
    const leaving = stops.length === 0 || (e.shiftKey ? i <= 0 : i === stops.length - 1);
    if (!leaving) return;
  }
  e.preventDefault();
  const trigger = anchors.map((a) => a?.matches(FOCUSABLE) ? a : a?.querySelector(FOCUSABLE) ?? a?.closest(FOCUSABLE)).find(Boolean) ?? null;
  top.close();
  const win = doc.defaultView ?? window;
  win.requestAnimationFrame(() => {
    const now2 = doc.activeElement;
    if (trigger && doc.contains(trigger) && (!now2 || now2 === doc.body || own.contains(now2) || !doc.contains(now2))) trigger.focus({ preventScroll: true });
  });
}
function useLayer(open, onClose, refs, level = "popover", stays = false) {
  const latest = useRef2(onClose);
  latest.current = onClose;
  const doc = useFloatingDocument() ?? document;
  const base = level === "dialog" ? tokenPx("--z-dialog", 500, doc) : tokenPx("--z-popover", 300, doc);
  const [z, setZ] = useState2(base);
  useIsoLayoutEffect(() => {
    if (!open) return;
    const layer = { boxes: () => refs.map((r) => r?.current), close: () => latest.current?.(), base, z: -1, setZ, doc, stays, level };
    const n = listening.get(doc) ?? 0;
    if (!n) {
      doc.addEventListener("pointerdown", onPointerDown, true);
      doc.addEventListener("keydown", onKeyDown);
    }
    listening.set(doc, n + 1);
    const own = layer.boxes()[0];
    const child = own ? layers.findIndex((l) => l.boxes().slice(1).some((a) => a && own.contains(a))) : -1;
    if (child >= 0) layers.splice(child, 0, layer);
    else layers.push(layer);
    restack();
    return () => {
      const i = layers.indexOf(layer);
      if (i >= 0) layers.splice(i, 1);
      layer.z = -1;
      const left = (listening.get(doc) ?? 1) - 1;
      listening.set(doc, left);
      if (!left) {
        doc.removeEventListener("pointerdown", onPointerDown, true);
        doc.removeEventListener("keydown", onKeyDown);
      }
    };
  }, [open]);
  return z;
}
var FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';
function useFocusReturn(open, box, start = "first") {
  const doc = useFloatingDocument() ?? document;
  useEffect2(() => {
    if (!open) return;
    const before = doc.activeElement;
    const id = requestAnimationFrame(() => {
      const el = box.current;
      if (!el) return;
      const now2 = doc.activeElement;
      if (now2 && now2 !== el && el.contains(now2)) return;
      const target = el.querySelector("[data-autofocus]") ?? (start === "first" ? el.querySelector(FOCUSABLE) : null) ?? el;
      target.focus({ preventScroll: true });
    });
    return () => {
      cancelAnimationFrame(id);
      const now2 = doc.activeElement;
      const inside = !now2 || now2 === doc.body || !!box.current?.contains(now2);
      if (inside && before && doc.contains(before)) before.focus({ preventScroll: true });
    };
  }, [open]);
}
function trapTab(e, box) {
  if (e.key !== "Tab" || !box) return;
  const items = Array.from(box.querySelectorAll(FOCUSABLE));
  if (!items.length) {
    e.preventDefault();
    return;
  }
  const first = items[0];
  const last = items[items.length - 1];
  const at = document.activeElement;
  const back = e.shiftKey;
  if (!at || !box.contains(at)) {
    e.preventDefault();
    (back ? last : first).focus();
    return;
  }
  const i = items.indexOf(at);
  if (i === -1) {
    const after = items.find((el) => at.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING);
    const before = [...items].reverse().find((el) => at.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_PRECEDING);
    e.preventDefault();
    (back ? before ?? last : after ?? first).focus();
    return;
  }
  if (back && at === first) {
    e.preventDefault();
    last.focus();
  } else if (!back && at === last) {
    e.preventDefault();
    first.focus();
  }
}
function usePageInert(open, boxes) {
  useEffect2(() => {
    if (!open || typeof document === "undefined") return;
    const mine = boxes.map((b) => b?.current).filter(Boolean);
    const hidden = [];
    for (const el of Array.from(document.body.children)) {
      if (mine.some((m) => el === m || el.contains(m))) continue;
      if (el.hasAttribute("inert") || el.getAttribute("aria-hidden") === "true") continue;
      if (el.hasAttribute("data-ad-layer")) continue;
      el.setAttribute("inert", "");
      el.setAttribute("aria-hidden", "true");
      hidden.push(el);
    }
    return () => {
      for (const el of hidden) {
        el.removeAttribute("inert");
        el.removeAttribute("aria-hidden");
      }
    };
  }, [open]);
}
function nextIndex(key, at, count) {
  if (!count) return null;
  if (key === "ArrowDown") return (at + 1 + count) % count;
  if (key === "ArrowUp") return (at - 1 + count) % count;
  if (key === "Home") return 0;
  if (key === "End") return count - 1;
  return null;
}
function tokenMs(name, fallback) {
  if (typeof window === "undefined") return fallback;
  const raw = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const n = parseFloat(raw);
  if (!Number.isFinite(n)) return fallback;
  return raw.endsWith("ms") ? n : n * 1e3;
}
function useScrollFade(ref) {
  useEffect2(() => {
    const el = ref.current;
    if (!el) return;
    const mark = () => {
      const below = el.scrollHeight - el.clientHeight - el.scrollTop > 1;
      const above = el.scrollTop > 1;
      if (below) el.setAttribute("data-more-below", "");
      else el.removeAttribute("data-more-below");
      if (above) el.setAttribute("data-more-above", "");
      else el.removeAttribute("data-more-above");
      const across = /auto|scroll/.test(getComputedStyle(el).overflowX);
      const right = across && el.scrollWidth - el.clientWidth - el.scrollLeft > 1;
      const left = across && el.scrollLeft > 1;
      if (right) el.setAttribute("data-more-right", "");
      else el.removeAttribute("data-more-right");
      if (left) el.setAttribute("data-more-left", "");
      else el.removeAttribute("data-more-left");
    };
    mark();
    el.addEventListener("scroll", mark, { passive: true });
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(mark) : null;
    ro?.observe(el);
    for (const c of Array.from(el.children)) ro?.observe(c);
    const mo = typeof MutationObserver !== "undefined" ? new MutationObserver(mark) : null;
    mo?.observe(el, { childList: true, subtree: true });
    return () => {
      el.removeEventListener("scroll", mark);
      ro?.disconnect();
      mo?.disconnect();
    };
  });
}

// src/components/Tooltip/Tooltip.tsx
import { Fragment, jsx as jsx2, jsxs } from "react/jsx-runtime";
function useTooltip(text, { describes = true, line = false, folds = false } = {}) {
  const opened = (el) => !folds && el.getAttribute("aria-expanded") === "true";
  const doc = useFloatingDocument();
  const id = useId();
  const timer = useRef3(void 0);
  const tip = useRef3(null);
  const [at, setAt] = useState3(null);
  const [placed, setPlaced] = useState3(null);
  const disarm = useRef3(() => {
  });
  const pressed = useRef3(false);
  const showFor = (el, now2) => {
    if (!text || opened(el)) return;
    clearTimeout(timer.current);
    disarm.current();
    const d = doc ?? document;
    const win = d.defaultView ?? window;
    const check = () => {
      if (!el.isConnected || opened(el)) hide();
    };
    const seen2 = typeof MutationObserver === "undefined" ? null : new MutationObserver(check);
    seen2?.observe(d.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ["aria-expanded"] });
    const down = (e) => {
      if (el.contains(e.target)) pressed.current = true;
      hide();
    };
    d.addEventListener("pointerdown", down, true);
    win.addEventListener("scroll", hide, true);
    disarm.current = () => {
      seen2?.disconnect();
      d.removeEventListener("pointerdown", down, true);
      win.removeEventListener("scroll", hide, true);
      disarm.current = () => {
      };
    };
    const go = () => {
      const r = el.getBoundingClientRect();
      const gap = tokenPx("--space-2", 8, doc);
      setPlaced(null);
      setAt({ top: r.bottom + gap, left: r.left + r.width / 2, above: r.top - gap, beside: el.closest(".ad-rail") ? { right: r.right + gap, middle: r.top + r.height / 2 } : void 0 });
    };
    if (now2) go();
    else timer.current = setTimeout(go, tokenMs("--delay-tip", 500));
  };
  function hide() {
    clearTimeout(timer.current);
    disarm.current();
    setAt(null);
  }
  useEffect3(() => {
    if (!at || !tip.current) return;
    const w = tip.current.offsetWidth;
    const h = tip.current.offsetHeight;
    const edge = tokenPx("--space-2", 8, doc);
    const win = doc?.defaultView ?? window;
    if (at.beside) {
      setPlaced({ left: at.beside.right + w / 2, top: Math.min(Math.max(at.beside.middle - h / 2, edge), win.innerHeight - edge - h) });
      return;
    }
    const rail = doc?.querySelector(".ad-rail")?.getBoundingClientRect();
    const floor = rail && rail.width > 0 && at.left > rail.right ? Math.max(edge, rail.right + tokenPx("--space-hair", 3, doc)) : edge;
    const left = Math.min(Math.max(at.left, floor + w / 2), win.innerWidth - edge - w / 2);
    const top = at.top + h > win.innerHeight - edge && at.above - h >= edge ? at.above - h : at.top;
    setPlaced({ left, top });
  }, [at]);
  useEffect3(() => {
    if (!at) return;
    const onKey = (e) => {
      if (e.key === "Escape") hide();
    };
    const d = doc ?? document;
    d.addEventListener("keydown", onKey);
    return () => d.removeEventListener("keydown", onKey);
  }, [at]);
  useEffect3(() => () => {
    clearTimeout(timer.current);
    disarm.current();
  }, []);
  const triggerProps = {
    "aria-describedby": at && describes ? id : void 0,
    onPointerEnter: (e) => {
      if (!pressed.current) showFor(e.currentTarget, false);
    },
    // A pointer captured and let go by the press (a drag that never moved) leaves and re-enters where it stands: only a pointer that is
    // really outside the trigger ends the press.
    onPointerLeave: (e) => {
      const r = e?.currentTarget.getBoundingClientRect();
      if (!r || e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) pressed.current = false;
      hide();
    },
    onFocus: (e) => {
      if (e.currentTarget.matches(":focus-visible")) showFor(e.currentTarget, true);
    },
    onBlur: hide,
    /** Touch has no hover: a tap shows it. A mouse press does not: `force` is for a control whose press is what asks (a help mark, an item that is off). */
    onClick: (e, force) => {
      if (force || e.nativeEvent?.pointerType === "touch") showFor(e.currentTarget, true);
    }
  };
  const node = at && text ? /* @__PURE__ */ jsx2(Portal, { children: /* @__PURE__ */ jsx2("div", { ref: tip, id, role: "tooltip", className: line ? "ad-tooltip ad-tooltip--line" : "ad-tooltip", style: { top: placed?.top ?? at.top, left: placed?.left ?? at.left, visibility: placed == null ? "hidden" : void 0 }, children: text }) }) : null;
  return { triggerProps, node };
}
function useQuietTip(text, { folds = false } = {}) {
  const { triggerProps: t, node } = useTooltip(text, { describes: false, line: true, folds });
  return { hover: { onPointerEnter: t.onPointerEnter, onPointerLeave: t.onPointerLeave, onFocus: t.onFocus, onBlur: t.onBlur }, node };
}
function Tooltip({ text, children }) {
  const { triggerProps, node } = useTooltip(text);
  if (!isValidElement(children)) return children;
  const own = children.props;
  const chain = (name) => (e) => {
    own[name]?.(e);
    triggerProps[name](e);
  };
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    cloneElement(children, {
      "aria-describedby": [children.props["aria-describedby"], triggerProps["aria-describedby"]].filter(Boolean).join(" ") || void 0,
      onPointerEnter: chain("onPointerEnter"),
      onPointerLeave: chain("onPointerLeave"),
      onFocus: chain("onFocus"),
      onBlur: chain("onBlur")
    }),
    node
  ] });
}

// src/components/Icon/glyphs.ts
var REGULAR = {
  "airplane": [
    "M235.58,128.84,160,91.06V48a32,32,0,0,0-64,0V91.06L20.42,128.84A8,8,0,0,0,16,136v32a8,8,0,0,0,9.57,7.84L96,161.76v18.93L82.34,194.34A8,8,0,0,0,80,200v32a8,8,0,0,0,11,7.43l37-14.81,37,14.81A8,8,0,0,0,176,232V200a8,8,0,0,0-2.34-5.66L160,180.69V161.76l70.43,14.08A8,8,0,0,0,240,168V136A8,8,0,0,0,235.58,128.84ZM224,158.24l-70.43-14.08A8,8,0,0,0,144,152v32a8,8,0,0,0,2.34,5.66L160,203.31v16.87l-29-11.61a8,8,0,0,0-5.94,0L96,220.18V203.31l13.66-13.65A8,8,0,0,0,112,184V152a8,8,0,0,0-9.57-7.84L32,158.24v-17.3l75.58-37.78A8,8,0,0,0,112,96V48a16,16,0,0,1,32,0V96a8,8,0,0,0,4.42,7.16L224,140.94Z"
  ],
  "align-left": [
    "M48,40V216a8,8,0,0,1-16,0V40a8,8,0,0,1,16,0Zm16,64V64A16,16,0,0,1,80,48h96a16,16,0,0,1,16,16v40a16,16,0,0,1-16,16H80A16,16,0,0,1,64,104Zm16,0h96V64H80Zm152,48v40a16,16,0,0,1-16,16H80a16,16,0,0,1-16-16V152a16,16,0,0,1,16-16H216A16,16,0,0,1,232,152Zm-16,40V152H80v40H216Z"
  ],
  "archive": [
    "M224,48H32A16,16,0,0,0,16,64V88a16,16,0,0,0,16,16v88a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V104a16,16,0,0,0,16-16V64A16,16,0,0,0,224,48ZM208,192H48V104H208ZM224,88H32V64H224V88ZM96,136a8,8,0,0,1,8-8h48a8,8,0,0,1,0,16H104A8,8,0,0,1,96,136Z"
  ],
  "armchair": [
    "M216,88.8V72a40,40,0,0,0-40-40H80A40,40,0,0,0,40,72V88.8a40,40,0,0,0,0,78.4V200a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V167.2a40,40,0,0,0,0-78.4ZM80,48h96a24,24,0,0,1,24,24V88.8A40.07,40.07,0,0,0,168,128H88A40.07,40.07,0,0,0,56,88.8V72A24,24,0,0,1,80,48ZM208.39,152H208a8,8,0,0,0-8,8v40H56V160a8,8,0,0,0-8-8h-.39A24,24,0,1,1,72,128v40a8,8,0,0,0,16,0V144h80v24a8,8,0,0,0,16,0V128a24,24,0,1,1,24.39,24Z"
  ],
  "arrow-counter-clockwise": [
    "M224,128a96,96,0,0,1-94.71,96H128A95.38,95.38,0,0,1,62.1,197.8a8,8,0,0,1,11-11.63A80,80,0,1,0,71.43,71.39a3.07,3.07,0,0,1-.26.25L44.59,96H72a8,8,0,0,1,0,16H24a8,8,0,0,1-8-8V56a8,8,0,0,1,16,0V85.8L60.25,60A96,96,0,0,1,224,128Z"
  ],
  "arrow-down": [
    "M205.66,149.66l-72,72a8,8,0,0,1-11.32,0l-72-72a8,8,0,0,1,11.32-11.32L120,196.69V40a8,8,0,0,1,16,0V196.69l58.34-58.35a8,8,0,0,1,11.32,11.32Z"
  ],
  "arrow-square-out": [
    "M224,104a8,8,0,0,1-16,0V59.32l-66.33,66.34a8,8,0,0,1-11.32-11.32L196.68,48H152a8,8,0,0,1,0-16h64a8,8,0,0,1,8,8Zm-40,24a8,8,0,0,0-8,8v72H48V80h72a8,8,0,0,0,0-16H48A16,16,0,0,0,32,80V208a16,16,0,0,0,16,16H176a16,16,0,0,0,16-16V136A8,8,0,0,0,184,128Z"
  ],
  "arrow-up-right": [
    "M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z"
  ],
  "arrow-up": [
    "M205.66,117.66a8,8,0,0,1-11.32,0L136,59.31V216a8,8,0,0,1-16,0V59.31L61.66,117.66a8,8,0,0,1-11.32-11.32l72-72a8,8,0,0,1,11.32,0l72,72A8,8,0,0,1,205.66,117.66Z"
  ],
  "arrows-clockwise": [
    "M224,48V96a8,8,0,0,1-8,8H168a8,8,0,0,1,0-16h28.69L182.06,73.37a79.56,79.56,0,0,0-56.13-23.43h-.45A79.52,79.52,0,0,0,69.59,72.71,8,8,0,0,1,58.41,61.27a96,96,0,0,1,135,.79L208,76.69V48a8,8,0,0,1,16,0ZM186.41,183.29a80,80,0,0,1-112.47-.66L59.31,168H88a8,8,0,0,0,0-16H40a8,8,0,0,0-8,8v48a8,8,0,0,0,16,0V179.31l14.63,14.63A95.43,95.43,0,0,0,130,222.06h.53a95.36,95.36,0,0,0,67.07-27.33,8,8,0,0,0-11.18-11.44Z"
  ],
  "arrows-down-up": [
    "M117.66,170.34a8,8,0,0,1,0,11.32l-32,32a8,8,0,0,1-11.32,0l-32-32a8,8,0,0,1,11.32-11.32L72,188.69V48a8,8,0,0,1,16,0V188.69l18.34-18.35A8,8,0,0,1,117.66,170.34Zm96-96-32-32a8,8,0,0,0-11.32,0l-32,32a8,8,0,0,0,11.32,11.32L168,67.31V208a8,8,0,0,0,16,0V67.31l18.34,18.35a8,8,0,0,0,11.32-11.32Z"
  ],
  "arrows-in": [
    "M144,104V64a8,8,0,0,1,16,0V84.69l42.34-42.35a8,8,0,0,1,11.32,11.32L171.31,96H192a8,8,0,0,1,0,16H152A8,8,0,0,1,144,104Zm-40,40H64a8,8,0,0,0,0,16H84.69L42.34,202.34a8,8,0,0,0,11.32,11.32L96,171.31V192a8,8,0,0,0,16,0V152A8,8,0,0,0,104,144Zm67.31,16H192a8,8,0,0,0,0-16H152a8,8,0,0,0-8,8v40a8,8,0,0,0,16,0V171.31l42.34,42.35a8,8,0,0,0,11.32-11.32ZM104,56a8,8,0,0,0-8,8V84.69L53.66,42.34A8,8,0,0,0,42.34,53.66L84.69,96H64a8,8,0,0,0,0,16h40a8,8,0,0,0,8-8V64A8,8,0,0,0,104,56Z"
  ],
  "arrows-left-right": [
    "M213.66,181.66l-32,32a8,8,0,0,1-11.32-11.32L188.69,184H48a8,8,0,0,1,0-16H188.69l-18.35-18.34a8,8,0,0,1,11.32-11.32l32,32A8,8,0,0,1,213.66,181.66Zm-139.32-64a8,8,0,0,0,11.32-11.32L67.31,88H208a8,8,0,0,0,0-16H67.31L85.66,53.66A8,8,0,0,0,74.34,42.34l-32,32a8,8,0,0,0,0,11.32Z"
  ],
  "arrows-out": [
    "M216,48V96a8,8,0,0,1-16,0V67.31l-42.34,42.35a8,8,0,0,1-11.32-11.32L188.69,56H160a8,8,0,0,1,0-16h48A8,8,0,0,1,216,48ZM98.34,146.34,56,188.69V160a8,8,0,0,0-16,0v48a8,8,0,0,0,8,8H96a8,8,0,0,0,0-16H67.31l42.35-42.34a8,8,0,0,0-11.32-11.32ZM208,152a8,8,0,0,0-8,8v28.69l-42.34-42.35a8,8,0,0,0-11.32,11.32L188.69,200H160a8,8,0,0,0,0,16h48a8,8,0,0,0,8-8V160A8,8,0,0,0,208,152ZM67.31,56H96a8,8,0,0,0,0-16H48a8,8,0,0,0-8,8V96a8,8,0,0,0,16,0V67.31l42.34,42.35a8,8,0,0,0,11.32-11.32Z"
  ],
  "at": [
    "M128,24a104,104,0,0,0,0,208c21.51,0,44.1-6.48,60.43-17.33a8,8,0,0,0-8.86-13.33C166,210.38,146.21,216,128,216a88,88,0,1,1,88-88c0,26.45-10.88,32-20,32s-20-5.55-20-32V88a8,8,0,0,0-16,0v4.26a48,48,0,1,0,5.93,65.1c6,12,16.35,18.64,30.07,18.64,22.54,0,36-17.94,36-48A104.11,104.11,0,0,0,128,24Zm0,136a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z"
  ],
  "bell": [
    "M221.8,175.94C216.25,166.38,208,139.33,208,104a80,80,0,1,0-160,0c0,35.34-8.26,62.38-13.81,71.94A16,16,0,0,0,48,200H88.81a40,40,0,0,0,78.38,0H208a16,16,0,0,0,13.8-24.06ZM128,216a24,24,0,0,1-22.62-16h45.24A24,24,0,0,1,128,216ZM48,184c7.7-13.24,16-43.92,16-80a64,64,0,1,1,128,0c0,36.05,8.28,66.73,16,80Z"
  ],
  "box-arrow-down": [
    "M223.16,68.42l-16-32A8,8,0,0,0,200,32H56a8,8,0,0,0-7.16,4.42l-16,32A8.08,8.08,0,0,0,32,72V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V72A8.08,8.08,0,0,0,223.16,68.42ZM60.94,48H195.06l8,16H52.94ZM208,208H48V80H208V208Zm-42.34-61.66a8,8,0,0,1,0,11.32l-32,32a8,8,0,0,1-11.32,0l-32-32a8,8,0,0,1,11.32-11.32L120,164.69V104a8,8,0,0,1,16,0v60.69l18.34-18.35A8,8,0,0,1,165.66,146.34Z"
  ],
  "bug": [
    "M144,92a12,12,0,1,1,12,12A12,12,0,0,1,144,92ZM100,80a12,12,0,1,0,12,12A12,12,0,0,0,100,80Zm116,64A87.76,87.76,0,0,1,213,167l22.24,9.72A8,8,0,0,1,232,192a7.89,7.89,0,0,1-3.2-.67L207.38,182a88,88,0,0,1-158.76,0L27.2,191.33A7.89,7.89,0,0,1,24,192a8,8,0,0,1-3.2-15.33L43,167A87.76,87.76,0,0,1,40,144v-8H16a8,8,0,0,1,0-16H40v-8a87.76,87.76,0,0,1,3-23L20.8,79.33a8,8,0,1,1,6.4-14.66L48.62,74a88,88,0,0,1,158.76,0l21.42-9.36a8,8,0,0,1,6.4,14.66L213,89.05a87.76,87.76,0,0,1,3,23v8h24a8,8,0,0,1,0,16H216ZM56,120H200v-8a72,72,0,0,0-144,0Zm64,95.54V136H56v8A72.08,72.08,0,0,0,120,215.54ZM200,144v-8H136v79.54A72.08,72.08,0,0,0,200,144Z"
  ],
  "buildings": [
    "M240,208H224V96a16,16,0,0,0-16-16H144V32a16,16,0,0,0-24.88-13.32L39.12,72A16,16,0,0,0,32,85.34V208H16a8,8,0,0,0,0,16H240a8,8,0,0,0,0-16ZM208,96V208H144V96ZM48,85.34,128,32V208H48ZM112,112v16a8,8,0,0,1-16,0V112a8,8,0,1,1,16,0Zm-32,0v16a8,8,0,0,1-16,0V112a8,8,0,1,1,16,0Zm0,56v16a8,8,0,0,1-16,0V168a8,8,0,0,1,16,0Zm32,0v16a8,8,0,0,1-16,0V168a8,8,0,0,1,16,0Z"
  ],
  "calendar-blank": [
    "M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Z"
  ],
  "calendar-dots": [
    "M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Zm-68-76a12,12,0,1,1-12-12A12,12,0,0,1,140,132Zm44,0a12,12,0,1,1-12-12A12,12,0,0,1,184,132ZM96,172a12,12,0,1,1-12-12A12,12,0,0,1,96,172Zm44,0a12,12,0,1,1-12-12A12,12,0,0,1,140,172Zm44,0a12,12,0,1,1-12-12A12,12,0,0,1,184,172Z"
  ],
  "calendar-slash": [
    "M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Z",
    "M34.1,37.41L210.1,229.41A8,8,0,0,0,221.9,218.59L45.9,26.59A8,8,0,0,0,34.1,37.41Z"
  ],
  "camera": [
    "M208,56H180.28L166.65,35.56A8,8,0,0,0,160,32H96a8,8,0,0,0-6.65,3.56L75.71,56H48A24,24,0,0,0,24,80V192a24,24,0,0,0,24,24H208a24,24,0,0,0,24-24V80A24,24,0,0,0,208,56Zm8,136a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V80a8,8,0,0,1,8-8H80a8,8,0,0,0,6.66-3.56L100.28,48h55.43l13.63,20.44A8,8,0,0,0,176,72h32a8,8,0,0,1,8,8ZM128,88a44,44,0,1,0,44,44A44.05,44.05,0,0,0,128,88Zm0,72a28,28,0,1,1,28-28A28,28,0,0,1,128,160Z"
  ],
  "caret-double-left": [
    "M205.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L131.31,128ZM51.31,128l74.35-74.34a8,8,0,0,0-11.32-11.32l-80,80a8,8,0,0,0,0,11.32l80,80a8,8,0,0,0,11.32-11.32Z"
  ],
  "caret-double-right": [
    "M141.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L124.69,128,50.34,53.66A8,8,0,0,1,61.66,42.34l80,80A8,8,0,0,1,141.66,133.66Zm80-11.32-80-80a8,8,0,0,0-11.32,11.32L204.69,128l-74.35,74.34a8,8,0,0,0,11.32,11.32l80-80A8,8,0,0,0,221.66,122.34Z"
  ],
  "caret-down": [
    "M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z"
  ],
  "caret-left": [
    "M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z"
  ],
  "caret-right": [
    "M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z"
  ],
  "caret-up": [
    "M213.66,165.66a8,8,0,0,1-11.32,0L128,91.31,53.66,165.66a8,8,0,0,1-11.32-11.32l80-80a8,8,0,0,1,11.32,0l80,80A8,8,0,0,1,213.66,165.66Z"
  ],
  "chain-hoist": [
    "M192.0,116.0L192.0,136.0C192.0,144.83655599655367 184.83655599655367,152.0 176.0,152.0L80.0,152.0C71.16344400344633,152.0 64.0,144.83655599655367 64.0,136.0L64.0,96.0C64.0,87.16344400344636 71.16344400344636,80.0 80.0,80.0L176.0,80.0C184.83655599655367,80.0 192.0,87.16344400344634 192.0,96.0L192.0,116.0ZM208.0,116.0L208.0,96.0C208.0,78.32688800615368 193.6731119938463,64.0 176.0,64.0L80.0,64.0C62.32688800615367,64.0 48.0,78.32688800615367 48.0,96.0L48.0,136.0C48.0,153.67311199384633 62.32688800615367,168.0 80.0,168.0L176.0,168.0C193.6731119938463,168.0 208.0,153.6731119938463 208.0,136.0L208.0,116.0ZM136.0,72.0L136.0,56.0C136.0,51.581722001353654 132.41827799864635,48.0 128.0,48.0C123.58172200135365,48.0 120.0,51.581722001353654 120.0,56.0L120.0,72.0C120.0,76.41827799864635 123.58172200135365,80.0 128.0,80.0C132.41827799864635,80.0 136.0,76.41827799864635 136.0,72.0ZM112.0,16.0C92.37311114249957,16.0 80.0,26.82647224968712 80.0,44.0C80.0,60.418277998646346 91.58172200135365,72.0 108.0,72.0L128.0,72.0C132.41827799864635,72.0 136.0,68.41827799864635 136.0,64.0C136.0,59.581722001353654 132.41827799864635,56.0 128.0,56.0L108.0,56.0C100.41827799864635,56.0 96.0,51.58172200135365 96.0,44.0C96.0,36.17352775031288 100.76974600035757,32.0 112.0,32.0C116.41827799864635,32.0 120.0,28.418277998646346 120.0,24.0C120.0,19.581722001353654 116.41827799864635,16.0 112.0,16.0ZM80.0,96.0L80.0,136.0C80.0,140.41827799864635 83.58172200135365,144.0 88.0,144.0C92.41827799864635,144.0 96.0,140.41827799864635 96.0,136.0L96.0,96.0C96.0,91.58172200135365 92.41827799864635,88.0 88.0,88.0C83.58172200135365,88.0 80.0,91.58172200135365 80.0,96.0ZM160.0,96.0L160.0,136.0C160.0,140.41827799864635 163.58172200135365,144.0 168.0,144.0C172.41827799864635,144.0 176.0,140.41827799864635 176.0,136.0L176.0,96.0C176.0,91.58172200135365 172.41827799864635,88.0 168.0,88.0C163.58172200135365,88.0 160.0,91.58172200135365 160.0,96.0ZM104.0,160.0L104.0,192.0C104.0,196.41827799864635 107.58172200135365,200.0 112.0,200.0C116.41827799864635,200.0 120.0,196.41827799864635 120.0,192.0L120.0,160.0C120.0,155.58172200135365 116.41827799864635,152.0 112.0,152.0C107.58172200135365,152.0 104.0,155.58172200135365 104.0,160.0ZM104.0,192.0L104.0,216.0C104.0,231.46397299464635 116.53602700535366,244.0 132.0,244.0C147.46397299464633,244.0 160.0,231.46397299464633 160.0,216.0C160.0,211.58172200135365 156.41827799864635,208.0 152.0,208.0C147.58172200135365,208.0 144.0,211.58172200135365 144.0,216.0C144.0,222.6274169973537 138.6274169973537,228.0 132.0,228.0C125.37258300264634,228.0 120.0,222.62741699735366 120.0,216.0L120.0,192.0C120.0,187.58172200135365 116.41827799864635,184.0 112.0,184.0C107.58172200135365,184.0 104.0,187.58172200135365 104.0,192.0ZM104.0,184.0L120.0,184.0C124.41827799864635,184.0 128.0,180.41827799864635 128.0,176.0C128.0,171.58172200135365 124.41827799864635,168.0 120.0,168.0L104.0,168.0C99.58172200135365,168.0 96.0,171.58172200135365 96.0,176.0C96.0,180.41827799864635 99.58172200135365,184.0 104.0,184.0Z"
  ],
  "chart-bar-horizontal": [
    "M224,96H184V56a8,8,0,0,0-8-8H56V40a8,8,0,0,0-16,0V216a8,8,0,0,0,16,0v-8h88a8,8,0,0,0,8-8V160h72a8,8,0,0,0,8-8V104A8,8,0,0,0,224,96ZM168,64V96H56V64ZM136,192H56V160h80Zm80-48H56V112H216Z"
  ],
  "chart-bar": [
    "M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z"
  ],
  "chart-line": [
    "M232,208a8,8,0,0,1-8,8H32a8,8,0,0,1-8-8V48a8,8,0,0,1,16,0v94.37L90.73,98a8,8,0,0,1,10.07-.38l58.81,44.11L218.73,90a8,8,0,1,1,10.54,12l-64,56a8,8,0,0,1-10.07.38L96.39,114.29,40,163.63V200H224A8,8,0,0,1,232,208Z"
  ],
  "chart-split-bar": [
    "M40,88H216a8,8,0,0,1,8,8v64a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V96A8,8,0,0,1,40,88ZM48,104v48H208V104ZM104,104h16v48H104ZM160,104h16v48H160Z"
  ],
  "chart-split-columns": [
    "M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56ZM200,112H160v16h40ZM144,144H104v16h40ZM88,168H56v16H88Z"
  ],
  "chat-circle": [
    "M128,24A104,104,0,0,0,36.18,176.88L24.83,210.93a16,16,0,0,0,20.24,20.24l34.05-11.35A104,104,0,1,0,128,24Zm0,192a87.87,87.87,0,0,1-44.06-11.81,8,8,0,0,0-6.54-.67L40,216,52.47,178.6a8,8,0,0,0-.66-6.54A88,88,0,1,1,128,216Z"
  ],
  "check": [
    "M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z"
  ],
  "circle": [
    "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Z"
  ],
  "clipboard-text": [
    "M168,152a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,152Zm-8-40H96a8,8,0,0,0,0,16h64a8,8,0,0,0,0-16Zm56-64V216a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V48A16,16,0,0,1,56,32H92.26a47.92,47.92,0,0,1,71.48,0H200A16,16,0,0,1,216,48ZM96,64h64a32,32,0,0,0-64,0ZM200,48H173.25A47.93,47.93,0,0,1,176,64v8a8,8,0,0,1-8,8H88a8,8,0,0,1-8-8V64a47.93,47.93,0,0,1,2.75-16H56V216H200Z"
  ],
  "clipboard": [
    "M216,48V216a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V48A16,16,0,0,1,56,32H92.26a47.92,47.92,0,0,1,71.48,0H200A16,16,0,0,1,216,48ZM96,64h64a32,32,0,0,0-64,0ZM200,48H173.25A47.93,47.93,0,0,1,176,64v8a8,8,0,0,1-8,8H88a8,8,0,0,1-8-8V64a47.93,47.93,0,0,1,2.75-16H56V216H200Z"
  ],
  "clock-afternoon": [
    "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm64-88a8,8,0,0,1-8,8H147.31l26.35,26.34a8,8,0,0,1-11.32,11.32l-40-40A8,8,0,0,1,128,120h56A8,8,0,0,1,192,128Z"
  ],
  "clock-counter-clockwise": [
    "M136,80v43.47l36.12,21.67a8,8,0,0,1-8.24,13.72l-40-24A8,8,0,0,1,120,128V80a8,8,0,0,1,16,0Zm-8-48A95.44,95.44,0,0,0,60.08,60.15C52.81,67.51,46.35,74.59,40,82V64a8,8,0,0,0-16,0v40a8,8,0,0,0,8,8H72a8,8,0,0,0,0-16H49c7.15-8.42,14.27-16.35,22.39-24.57a80,80,0,1,1,1.66,114.75,8,8,0,1,0-11,11.64A96,96,0,1,0,128,32Z"
  ],
  "clock": [
    "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm64-88a8,8,0,0,1-8,8H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48A8,8,0,0,1,192,128Z"
  ],
  "cloud-arrow-up": [
    "M178.34,165.66,160,147.31V208a8,8,0,0,1-16,0V147.31l-18.34,18.35a8,8,0,0,1-11.32-11.32l32-32a8,8,0,0,1,11.32,0l32,32a8,8,0,0,1-11.32,11.32ZM160,40A88.08,88.08,0,0,0,81.29,88.68,64,64,0,1,0,72,216h40a8,8,0,0,0,0-16H72a48,48,0,0,1,0-96c1.1,0,2.2,0,3.29.12A88,88,0,0,0,72,128a8,8,0,0,0,16,0,72,72,0,1,1,100.8,66,8,8,0,0,0,3.2,15.34,7.9,7.9,0,0,0,3.2-.68A88,88,0,0,0,160,40Z"
  ],
  "cloud-fog": [
    "M120,208H72a8,8,0,0,1,0-16h48a8,8,0,0,1,0,16Zm64-16H160a8,8,0,0,0,0,16h24a8,8,0,0,0,0-16Zm-24,32H104a8,8,0,0,0,0,16h56a8,8,0,0,0,0-16Zm72-124a76.08,76.08,0,0,1-76,76H76A52,52,0,0,1,76,72a53.26,53.26,0,0,1,8.92.76A76.08,76.08,0,0,1,232,100Zm-16,0A60.06,60.06,0,0,0,96,96.46a8,8,0,0,1-16-.92q.21-3.66.77-7.23A38.11,38.11,0,0,0,76,88a36,36,0,0,0,0,72h80A60.07,60.07,0,0,0,216,100Z"
  ],
  "cloud-lightning": [
    "M156,16A76.2,76.2,0,0,0,84.92,64.76,53.26,53.26,0,0,0,76,64a52,52,0,0,0,0,104h37.87L97.14,195.88A8,8,0,0,0,104,208h25.87l-16.73,27.88a8,8,0,0,0,13.72,8.24l24-40A8,8,0,0,0,144,192H118.13l14.4-24H156a76,76,0,0,0,0-152Zm0,136H76a36,36,0,0,1,0-72,38.11,38.11,0,0,1,4.78.31q-.56,3.57-.77,7.23a8,8,0,0,0,16,.92A60.06,60.06,0,1,1,156,152Z"
  ],
  "cloud-rain": [
    "M158.66,196.44l-32,48a8,8,0,1,1-13.32-8.88l32-48a8,8,0,0,1,13.32,8.88ZM232,92a76.08,76.08,0,0,1-76,76H132.28l-29.62,44.44a8,8,0,1,1-13.32-8.88L113.05,168H76A52,52,0,0,1,76,64a53.26,53.26,0,0,1,8.92.76A76.08,76.08,0,0,1,232,92Zm-16,0A60.06,60.06,0,0,0,96,88.46a8,8,0,0,1-16-.92q.21-3.66.77-7.23A38.11,38.11,0,0,0,76,80a36,36,0,0,0,0,72h80A60.07,60.07,0,0,0,216,92Z"
  ],
  "cloud-slash": [
    "M53.92,34.62A8,8,0,1,0,42.08,45.38L81.32,88.55l-.06.12A65,65,0,0,0,72,88a64,64,0,0,0,0,128h88a87.34,87.34,0,0,0,31.8-5.93l10.28,11.31a8,8,0,1,0,11.84-10.76ZM160,200H72a48,48,0,0,1,0-96c1.1,0,2.2,0,3.3.12A88.4,88.4,0,0,0,72,128a8,8,0,0,0,16,0,72.25,72.25,0,0,1,5.06-26.54l87,95.7A71.66,71.66,0,0,1,160,200Zm88-72a87.89,87.89,0,0,1-22.35,58.61A8,8,0,0,1,213.71,176,72,72,0,0,0,117.37,70a8,8,0,0,1-9.48-12.89A88,88,0,0,1,248,128Z"
  ],
  "cloud-snow": [
    "M88,196a12,12,0,1,1-12-12A12,12,0,0,1,88,196Zm28,4a12,12,0,1,0,12,12A12,12,0,0,0,116,200Zm48-16a12,12,0,1,0,12,12A12,12,0,0,0,164,184ZM68,224a12,12,0,1,0,12,12A12,12,0,0,0,68,224Zm88,0a12,12,0,1,0,12,12A12,12,0,0,0,156,224ZM232,92a76.08,76.08,0,0,1-76,76H76A52,52,0,0,1,76,64a53.26,53.26,0,0,1,8.92.76A76.08,76.08,0,0,1,232,92Zm-16,0A60.06,60.06,0,0,0,96,88.46a8,8,0,0,1-16-.92q.21-3.66.77-7.23A38.11,38.11,0,0,0,76,80a36,36,0,0,0,0,72h80A60.07,60.07,0,0,0,216,92Z"
  ],
  "cloud-warning": [
    "M160,40A88.09,88.09,0,0,0,81.29,88.67,64,64,0,1,0,72,216h88a88,88,0,0,0,0-176Zm0,160H72a48,48,0,0,1,0-96c1.1,0,2.2,0,3.29.11A88,88,0,0,0,72,128a8,8,0,0,0,16,0,72,72,0,1,1,72,72Zm-8-72V88a8,8,0,0,1,16,0v40a8,8,0,0,1-16,0Zm20,36a12,12,0,1,1-12-12A12,12,0,0,1,172,164Z"
  ],
  "cloud": [
    "M160,40A88.09,88.09,0,0,0,81.29,88.67,64,64,0,1,0,72,216h88a88,88,0,0,0,0-176Zm0,160H72a48,48,0,0,1,0-96c1.1,0,2.2,0,3.29.11A88,88,0,0,0,72,128a8,8,0,0,0,16,0,72,72,0,1,1,72,72Z"
  ],
  "copy-simple": [
    "M184,64H40a8,8,0,0,0-8,8V216a8,8,0,0,0,8,8H184a8,8,0,0,0,8-8V72A8,8,0,0,0,184,64Zm-8,144H48V80H176ZM224,40V184a8,8,0,0,1-16,0V48H72a8,8,0,0,1,0-16H216A8,8,0,0,1,224,40Z"
  ],
  "copy": [
    "M216,32H88a8,8,0,0,0-8,8V80H40a8,8,0,0,0-8,8V216a8,8,0,0,0,8,8H168a8,8,0,0,0,8-8V176h40a8,8,0,0,0,8-8V40A8,8,0,0,0,216,32ZM160,208H48V96H160Zm48-48H176V88a8,8,0,0,0-8-8H96V48H208Z"
  ],
  "crop": [
    "M240,192a8,8,0,0,1-8,8H200v32a8,8,0,0,1-16,0V200H64a8,8,0,0,1-8-8V72H24a8,8,0,0,1,0-16H56V24a8,8,0,0,1,16,0V184H232A8,8,0,0,1,240,192ZM96,72h88v88a8,8,0,0,0,16,0V64a8,8,0,0,0-8-8H96a8,8,0,0,0,0,16Z"
  ],
  "cube": [
    "M223.68,66.15,135.68,18h0a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32h0l80.34,44L128,120,47.66,76ZM40,90l80,43.78v85.79L40,175.82Zm96,129.57V133.82L216,90v85.78Z"
  ],
  "currency-dollar": [
    "M152,120H136V56h8a32,32,0,0,1,32,32,8,8,0,0,0,16,0,48.05,48.05,0,0,0-48-48h-8V24a8,8,0,0,0-16,0V40h-8a48,48,0,0,0,0,96h8v64H104a32,32,0,0,1-32-32,8,8,0,0,0-16,0,48.05,48.05,0,0,0,48,48h16v16a8,8,0,0,0,16,0V216h16a48,48,0,0,0,0-96Zm-40,0a32,32,0,0,1,0-64h8v64Zm40,80H136V136h16a32,32,0,0,1,0,64Z"
  ],
  "cursor": [
    "M168,132.69,214.08,115l.33-.13A16,16,0,0,0,213,85.07L52.92,32.8A15.95,15.95,0,0,0,32.8,52.92L85.07,213a15.82,15.82,0,0,0,14.41,11l.78,0a15.84,15.84,0,0,0,14.61-9.59l.13-.33L132.69,168,184,219.31a16,16,0,0,0,22.63,0l12.68-12.68a16,16,0,0,0,0-22.63ZM195.31,208,144,156.69a16,16,0,0,0-26,4.93c0,.11-.09.22-.13.32l-17.65,46L48,48l159.85,52.2-45.95,17.64-.32.13a16,16,0,0,0-4.93,26h0L208,195.31Z"
  ],
  "device-mobile": [
    "M176,16H80A24,24,0,0,0,56,40V216a24,24,0,0,0,24,24h96a24,24,0,0,0,24-24V40A24,24,0,0,0,176,16ZM72,64H184V192H72Zm8-32h96a8,8,0,0,1,8,8v8H72V40A8,8,0,0,1,80,32Zm96,192H80a8,8,0,0,1-8-8v-8H184v8A8,8,0,0,1,176,224Z"
  ],
  "diamond": [
    "M235.33,116.72,139.28,20.66a16,16,0,0,0-22.56,0l-96,96.06a16,16,0,0,0,0,22.56l96.05,96.06h0a16,16,0,0,0,22.56,0l96.05-96.06a16,16,0,0,0,0-22.56ZM128,224h0L32,128,128,32,224,128Z"
  ],
  "dot": [
    "M140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128Z"
  ],
  "dots-six-vertical": [
    "M104,60A12,12,0,1,1,92,48,12,12,0,0,1,104,60Zm60,12a12,12,0,1,0-12-12A12,12,0,0,0,164,72ZM92,116a12,12,0,1,0,12,12A12,12,0,0,0,92,116Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,116ZM92,184a12,12,0,1,0,12,12A12,12,0,0,0,92,184Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,184Z"
  ],
  "dots-three": [
    "M140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128Zm56-12a12,12,0,1,0,12,12A12,12,0,0,0,196,116ZM60,116a12,12,0,1,0,12,12A12,12,0,0,0,60,116Z"
  ],
  "download": [
    "M240,136v64a16,16,0,0,1-16,16H32a16,16,0,0,1-16-16V136a16,16,0,0,1,16-16H72a8,8,0,0,1,0,16H32v64H224V136H184a8,8,0,0,1,0-16h40A16,16,0,0,1,240,136Zm-117.66-2.34a8,8,0,0,0,11.32,0l48-48a8,8,0,0,0-11.32-11.32L136,108.69V24a8,8,0,0,0-16,0v84.69L85.66,74.34A8,8,0,0,0,74.34,85.66ZM200,168a12,12,0,1,0-12,12A12,12,0,0,0,200,168Z"
  ],
  "dropbox-logo": [
    "M236.55,149.42,194.05,120l42.5-29.42a8,8,0,0,0,0-13.16l-52-36a8,8,0,0,0-9.1,0L128,74.27,80.55,41.42a8,8,0,0,0-9.1,0l-52,36a8,8,0,0,0,0,13.16L62,120l-42.5,29.42a8,8,0,0,0,0,13.16l52,36a8,8,0,0,0,9.1,0L128,165.73l47.45,32.85a8,8,0,0,0,9.1,0l52-36a8,8,0,0,0,0-13.16ZM128,146.27,90.05,120l38-26.27L166,120Zm52-88.54L218,84,180,110.27,142.05,84Zm-104,0L114,84,76,110.27,38.05,84Zm0,124.54L38.05,156l38-26.27L114,156Zm104,0L142.05,156,180,129.73,218,156Zm-21.53,24.64a8,8,0,0,1-2,11.13l-23.89,16.54a8,8,0,0,1-9.1,0L99.56,218a8,8,0,0,1,9.1-13.16L128,218.27l19.34-13.39A8,8,0,0,1,158.47,206.91Z"
  ],
  "envelope-simple": [
    "M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM203.43,64,128,133.15,52.57,64ZM216,192H40V74.19l82.59,75.71a8,8,0,0,0,10.82,0L216,74.19V192Z"
  ],
  "eraser": [
    "M225,80.4,183.6,39a24,24,0,0,0-33.94,0L31,157.66a24,24,0,0,0,0,33.94l30.06,30.06A8,8,0,0,0,66.74,224H216a8,8,0,0,0,0-16h-84.7L225,114.34A24,24,0,0,0,225,80.4ZM108.68,208H70.05L42.33,180.28a8,8,0,0,1,0-11.31L96,115.31,148.69,168Zm105-105L160,156.69,107.31,104,161,50.34a8,8,0,0,1,11.32,0l41.38,41.38a8,8,0,0,1,0,11.31Z"
  ],
  "export": [
    "M216,112v96a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V112A16,16,0,0,1,56,96H80a8,8,0,0,1,0,16H56v96H200V112H176a8,8,0,0,1,0-16h24A16,16,0,0,1,216,112ZM93.66,69.66,120,43.31V136a8,8,0,0,0,16,0V43.31l26.34,26.35a8,8,0,0,0,11.32-11.32l-40-40a8,8,0,0,0-11.32,0l-40,40A8,8,0,0,0,93.66,69.66Z"
  ],
  "eye-slash": [
    "M53.92,34.62A8,8,0,1,0,42.08,45.38L61.32,66.55C25,88.84,9.38,123.2,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208a127.11,127.11,0,0,0,52.07-10.83l22,24.21a8,8,0,1,0,11.84-10.76Zm47.33,75.84,41.67,45.85a32,32,0,0,1-41.67-45.85ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.16,133.16,0,0,1,25,128c4.69-8.79,19.66-33.39,47.35-49.38l18,19.75a48,48,0,0,0,63.66,70l14.73,16.2A112,112,0,0,1,128,192Zm6-95.43a8,8,0,0,1,3-15.72,48.16,48.16,0,0,1,38.77,42.64,8,8,0,0,1-7.22,8.71,6.39,6.39,0,0,1-.75,0,8,8,0,0,1-8-7.26A32.09,32.09,0,0,0,134,96.57Zm113.28,34.69c-.42.94-10.55,23.37-33.36,43.8a8,8,0,1,1-10.67-11.92A132.77,132.77,0,0,0,231.05,128a133.15,133.15,0,0,0-23.12-30.77C185.67,75.19,158.78,64,128,64a118.37,118.37,0,0,0-19.36,1.57A8,8,0,1,1,106,49.79,134,134,0,0,1,128,48c34.88,0,66.57,13.26,91.66,38.35,18.83,18.83,27.3,37.62,27.65,38.41A8,8,0,0,1,247.31,131.26Z"
  ],
  "eye": [
    "M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231.05,128C223.84,141.46,192.43,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z"
  ],
  "fast-forward": [
    "M248.67,114.66,160.48,58.5A15.91,15.91,0,0,0,136,71.84v37.3L56.48,58.5A15.91,15.91,0,0,0,32,71.84V184.16A15.92,15.92,0,0,0,56.48,197.5L136,146.86v37.3a15.92,15.92,0,0,0,24.48,13.34l88.19-56.16a15.8,15.8,0,0,0,0-26.68ZM48,183.94V72.07L135.82,128Zm104,0V72.07L239.82,128Z"
  ],
  "file-audio": [
    "M99.06,128.61a8,8,0,0,0-8.72,1.73L68.69,152H48a8,8,0,0,0-8,8v40a8,8,0,0,0,8,8H68.69l21.65,21.66A8,8,0,0,0,104,224V136A8,8,0,0,0,99.06,128.61ZM88,204.69,77.66,194.34A8,8,0,0,0,72,192H56V168H72a8,8,0,0,0,5.66-2.34L88,155.31ZM152,180a40.55,40.55,0,0,1-20,34.91A8,8,0,0,1,124,201.09a24.49,24.49,0,0,0,0-42.18A8,8,0,0,1,132,145.09,40.55,40.55,0,0,1,152,180Zm61.66-97.66-56-56A8,8,0,0,0,152,24H56A16,16,0,0,0,40,40v80a8,8,0,0,0,16,0V40h88V88a8,8,0,0,0,8,8h48V216H168a8,8,0,0,0,0,16h32a16,16,0,0,0,16-16V88A8,8,0,0,0,213.66,82.34ZM160,51.31,188.69,80H160Z"
  ],
  "file-video": [
    "M213.66,82.34l-56-56A8,8,0,0,0,152,24H56A16,16,0,0,0,40,40v72a8,8,0,0,0,16,0V40h88V88a8,8,0,0,0,8,8h48V216h-8a8,8,0,0,0,0,16h8a16,16,0,0,0,16-16V88A8,8,0,0,0,213.66,82.34ZM160,51.31,188.69,80H160ZM155.88,145a8,8,0,0,0-8.12.22l-19.95,12.46A16,16,0,0,0,112,144H48a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h64a16,16,0,0,0,15.81-13.68l19.95,12.46A8,8,0,0,0,160,216V152A8,8,0,0,0,155.88,145ZM112,208H48V160h64v48Zm32-6.43-16-10V176.43l16-10Z"
  ],
  "film-reel": [
    "M232,216H183.36A103.95,103.95,0,1,0,128,232H232a8,8,0,0,0,0-16ZM40,128a88,88,0,1,1,88,88A88.1,88.1,0,0,1,40,128Zm88-24a24,24,0,1,0-24-24A24,24,0,0,0,128,104Zm0-32a8,8,0,1,1-8,8A8,8,0,0,1,128,72Zm24,104a24,24,0,1,0-24,24A24,24,0,0,0,152,176Zm-32,0a8,8,0,1,1,8,8A8,8,0,0,1,120,176Zm56-24a24,24,0,1,0-24-24A24,24,0,0,0,176,152Zm0-32a8,8,0,1,1-8,8A8,8,0,0,1,176,120ZM80,104a24,24,0,1,0,24,24A24,24,0,0,0,80,104Zm0,32a8,8,0,1,1,8-8A8,8,0,0,1,80,136Z"
  ],
  "film-script": [
    "M200,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V40A16,16,0,0,0,200,24Zm0,192H56V40H200V216ZM96,76A12,12,0,1,1,84,64,12,12,0,0,1,96,76Zm0,104a12,12,0,1,1-12-12A12,12,0,0,1,96,180Zm0-52a12,12,0,1,1-12-12A12,12,0,0,1,96,128Z"
  ],
  "fire": [
    "M183.89,153.34a57.6,57.6,0,0,1-46.56,46.55A8.75,8.75,0,0,1,136,200a8,8,0,0,1-1.32-15.89c16.57-2.79,30.63-16.85,33.44-33.45a8,8,0,0,1,15.78,2.68ZM216,144a88,88,0,0,1-176,0c0-27.92,11-56.47,32.66-84.85a8,8,0,0,1,11.93-.89l24.12,23.41,22-60.41a8,8,0,0,1,12.63-3.41C165.21,36,216,84.55,216,144Zm-16,0c0-46.09-35.79-85.92-58.21-106.33L119.52,98.74a8,8,0,0,1-13.09,3L80.06,76.16C64.09,99.21,56,122,56,144a72,72,0,0,0,144,0Z"
  ],
  "flag": [
    "M42.76,50A8,8,0,0,0,40,56V224a8,8,0,0,0,16,0V179.77c26.79-21.16,49.87-9.75,76.45,3.41,16.4,8.11,34.06,16.85,53,16.85,13.93,0,28.54-4.75,43.82-18a8,8,0,0,0,2.76-6V56A8,8,0,0,0,218.76,50c-28,24.23-51.72,12.49-79.21-1.12C111.07,34.76,78.78,18.79,42.76,50ZM216,172.25c-26.79,21.16-49.87,9.74-76.45-3.41-25-12.35-52.81-26.13-83.55-8.4V59.79c26.79-21.16,49.87-9.75,76.45,3.4,25,12.35,52.82,26.13,83.55,8.4Z"
  ],
  "floppy-disk": [
    "M219.31,72,184,36.69A15.86,15.86,0,0,0,172.69,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V83.31A15.86,15.86,0,0,0,219.31,72ZM168,208H88V152h80Zm40,0H184V152a16,16,0,0,0-16-16H88a16,16,0,0,0-16,16v56H48V48H172.69L208,83.31ZM160,72a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h56A8,8,0,0,1,160,72Z"
  ],
  "folder": [
    "M216,72H131.31L104,44.69A15.86,15.86,0,0,0,92.69,40H40A16,16,0,0,0,24,56V200.62A15.4,15.4,0,0,0,39.38,216H216.89A15.13,15.13,0,0,0,232,200.89V88A16,16,0,0,0,216,72ZM40,56H92.69l16,16H40ZM216,200H40V88H216Z"
  ],
  "frame-corners": [
    "M200,80v32a8,8,0,0,1-16,0V88H160a8,8,0,0,1,0-16h32A8,8,0,0,1,200,80ZM96,168H72V144a8,8,0,0,0-16,0v32a8,8,0,0,0,8,8H96a8,8,0,0,0,0-16ZM232,56V200a16,16,0,0,1-16,16H40a16,16,0,0,1-16-16V56A16,16,0,0,1,40,40H216A16,16,0,0,1,232,56ZM216,200V56H40V200H216Z"
  ],
  "funnel": [
    "M230.6,49.53A15.81,15.81,0,0,0,216,40H40A16,16,0,0,0,28.19,66.76l.08.09L96,139.17V216a16,16,0,0,0,24.87,13.32l32-21.34A16,16,0,0,0,160,194.66V139.17l67.74-72.32.08-.09A15.8,15.8,0,0,0,230.6,49.53ZM40,56h0Zm106.18,74.58A8,8,0,0,0,144,136v58.66L112,216V136a8,8,0,0,0-2.16-5.47L40,56H216Z"
  ],
  "gear-six": [
    "M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm109.94-52.79a8,8,0,0,0-3.89-5.4l-29.83-17-.12-33.62a8,8,0,0,0-2.83-6.08,111.91,111.91,0,0,0-36.72-20.67,8,8,0,0,0-6.46.59L128,41.85,97.88,25a8,8,0,0,0-6.47-.6A112.1,112.1,0,0,0,54.73,45.15a8,8,0,0,0-2.83,6.07l-.15,33.65-29.83,17a8,8,0,0,0-3.89,5.4,106.47,106.47,0,0,0,0,41.56,8,8,0,0,0,3.89,5.4l29.83,17,.12,33.62a8,8,0,0,0,2.83,6.08,111.91,111.91,0,0,0,36.72,20.67,8,8,0,0,0,6.46-.59L128,214.15,158.12,231a7.91,7.91,0,0,0,3.9,1,8.09,8.09,0,0,0,2.57-.42,112.1,112.1,0,0,0,36.68-20.73,8,8,0,0,0,2.83-6.07l.15-33.65,29.83-17a8,8,0,0,0,3.89-5.4A106.47,106.47,0,0,0,237.94,107.21Zm-15,34.91-28.57,16.25a8,8,0,0,0-3,3c-.58,1-1.19,2.06-1.81,3.06a7.94,7.94,0,0,0-1.22,4.21l-.15,32.25a95.89,95.89,0,0,1-25.37,14.3L134,199.13a8,8,0,0,0-3.91-1h-.19c-1.21,0-2.43,0-3.64,0a8.08,8.08,0,0,0-4.1,1l-28.84,16.1A96,96,0,0,1,67.88,201l-.11-32.2a8,8,0,0,0-1.22-4.22c-.62-1-1.23-2-1.8-3.06a8.09,8.09,0,0,0-3-3.06l-28.6-16.29a90.49,90.49,0,0,1,0-28.26L61.67,97.63a8,8,0,0,0,3-3c.58-1,1.19-2.06,1.81-3.06a7.94,7.94,0,0,0,1.22-4.21l.15-32.25a95.89,95.89,0,0,1,25.37-14.3L122,56.87a8,8,0,0,0,4.1,1c1.21,0,2.43,0,3.64,0a8.08,8.08,0,0,0,4.1-1l28.84-16.1A96,96,0,0,1,188.12,55l.11,32.2a8,8,0,0,0,1.22,4.22c.62,1,1.23,2,1.8,3.06a8.09,8.09,0,0,0,3,3.06l28.6,16.29A90.49,90.49,0,0,1,222.9,142.12Z"
  ],
  "gear": [
    "M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm88-29.84q.06-2.16,0-4.32l14.92-18.64a8,8,0,0,0,1.48-7.06,107.21,107.21,0,0,0-10.88-26.25,8,8,0,0,0-6-3.93l-23.72-2.64q-1.48-1.56-3-3L186,40.54a8,8,0,0,0-3.94-6,107.71,107.71,0,0,0-26.25-10.87,8,8,0,0,0-7.06,1.49L130.16,40Q128,40,125.84,40L107.2,25.11a8,8,0,0,0-7.06-1.48A107.6,107.6,0,0,0,73.89,34.51a8,8,0,0,0-3.93,6L67.32,64.27q-1.56,1.49-3,3L40.54,70a8,8,0,0,0-6,3.94,107.71,107.71,0,0,0-10.87,26.25,8,8,0,0,0,1.49,7.06L40,125.84Q40,128,40,130.16L25.11,148.8a8,8,0,0,0-1.48,7.06,107.21,107.21,0,0,0,10.88,26.25,8,8,0,0,0,6,3.93l23.72,2.64q1.49,1.56,3,3L70,215.46a8,8,0,0,0,3.94,6,107.71,107.71,0,0,0,26.25,10.87,8,8,0,0,0,7.06-1.49L125.84,216q2.16.06,4.32,0l18.64,14.92a8,8,0,0,0,7.06,1.48,107.21,107.21,0,0,0,26.25-10.88,8,8,0,0,0,3.93-6l2.64-23.72q1.56-1.48,3-3L215.46,186a8,8,0,0,0,6-3.94,107.71,107.71,0,0,0,10.87-26.25,8,8,0,0,0-1.49-7.06Zm-16.1-6.5a73.93,73.93,0,0,1,0,8.68,8,8,0,0,0,1.74,5.48l14.19,17.73a91.57,91.57,0,0,1-6.23,15L187,173.11a8,8,0,0,0-5.1,2.64,74.11,74.11,0,0,1-6.14,6.14,8,8,0,0,0-2.64,5.1l-2.51,22.58a91.32,91.32,0,0,1-15,6.23l-17.74-14.19a8,8,0,0,0-5-1.75h-.48a73.93,73.93,0,0,1-8.68,0,8,8,0,0,0-5.48,1.74L100.45,215.8a91.57,91.57,0,0,1-15-6.23L82.89,187a8,8,0,0,0-2.64-5.1,74.11,74.11,0,0,1-6.14-6.14,8,8,0,0,0-5.1-2.64L46.43,170.6a91.32,91.32,0,0,1-6.23-15l14.19-17.74a8,8,0,0,0,1.74-5.48,73.93,73.93,0,0,1,0-8.68,8,8,0,0,0-1.74-5.48L40.2,100.45a91.57,91.57,0,0,1,6.23-15L69,82.89a8,8,0,0,0,5.1-2.64,74.11,74.11,0,0,1,6.14-6.14A8,8,0,0,0,82.89,69L85.4,46.43a91.32,91.32,0,0,1,15-6.23l17.74,14.19a8,8,0,0,0,5.48,1.74,73.93,73.93,0,0,1,8.68,0,8,8,0,0,0,5.48-1.74L155.55,40.2a91.57,91.57,0,0,1,15,6.23L173.11,69a8,8,0,0,0,2.64,5.1,74.11,74.11,0,0,1,6.14,6.14,8,8,0,0,0,5.1,2.64l22.58,2.51a91.32,91.32,0,0,1,6.23,15l-14.19,17.74A8,8,0,0,0,199.87,123.66Z"
  ],
  "globe": [
    "M128,24h0A104,104,0,1,0,232,128,104.12,104.12,0,0,0,128,24Zm88,104a87.61,87.61,0,0,1-3.33,24H174.16a157.44,157.44,0,0,0,0-48h38.51A87.61,87.61,0,0,1,216,128ZM102,168H154a115.11,115.11,0,0,1-26,45A115.27,115.27,0,0,1,102,168Zm-3.9-16a140.84,140.84,0,0,1,0-48h59.88a140.84,140.84,0,0,1,0,48ZM40,128a87.61,87.61,0,0,1,3.33-24H81.84a157.44,157.44,0,0,0,0,48H43.33A87.61,87.61,0,0,1,40,128ZM154,88H102a115.11,115.11,0,0,1,26-45A115.27,115.27,0,0,1,154,88Zm52.33,0H170.71a135.28,135.28,0,0,0-22.3-45.6A88.29,88.29,0,0,1,206.37,88ZM107.59,42.4A135.28,135.28,0,0,0,85.29,88H49.63A88.29,88.29,0,0,1,107.59,42.4ZM49.63,168H85.29a135.28,135.28,0,0,0,22.3,45.6A88.29,88.29,0,0,1,49.63,168Zm98.78,45.6a135.28,135.28,0,0,0,22.3-45.6h35.66A88.29,88.29,0,0,1,148.41,213.6Z"
  ],
  "google-drive-logo": [
    "M237.6,143.78,169.13,31.52A15.91,15.91,0,0,0,155.56,24H100.43a15.89,15.89,0,0,0-13.56,7.52l-.05.07L18.44,143.7a16,16,0,0,0-.33,16.42l27.32,47.82A16,16,0,0,0,59.32,216H196.67a16,16,0,0,0,13.89-8.06l27.32-47.82A15.91,15.91,0,0,0,237.6,143.78ZM219,144H172.52L137.33,85.33l22.75-37.92Zm-116.87,0L128,100.88,153.87,144Zm61.34,16,24,40H68.53l24-40ZM128,69.78,110.12,40l35.78-.05ZM95.91,47.41l22.76,37.92L83.47,144H37ZM36.54,160H73.87L54.72,191.92Zm164.74,31.93L182.12,160h37.41Z"
  ],
  "grid-nine": [
    "M216,48H40A16,16,0,0,0,24,64V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V64A16,16,0,0,0,216,48ZM104,144V112h48v32Zm48,16v32H104V160ZM40,112H88v32H40Zm64-16V64h48V96Zm64,16h48v32H168Zm48-16H168V64h48ZM88,64V96H40V64ZM40,160H88v32H40Zm176,32H168V160h48v32Z"
  ],
  "hand": [
    "M188,48a27.75,27.75,0,0,0-12,2.71V44a28,28,0,0,0-54.65-8.6A28,28,0,0,0,80,60v64l-3.82-6.13a28,28,0,0,0-48.6,27.82c16,33.77,28.93,57.72,43.72,72.69C86.24,233.54,103.2,240,128,240a88.1,88.1,0,0,0,88-88V76A28,28,0,0,0,188,48Zm12,104a72.08,72.08,0,0,1-72,72c-20.38,0-33.51-4.88-45.33-16.85C69.44,193.74,57.26,171,41.9,138.58a6.36,6.36,0,0,0-.3-.58,12,12,0,0,1,20.79-12,1.76,1.76,0,0,0,.14.23l18.67,30A8,8,0,0,0,96,152V60a12,12,0,0,1,24,0v60a8,8,0,0,0,16,0V44a12,12,0,0,1,24,0v76a8,8,0,0,0,16,0V76a12,12,0,0,1,24,0Z"
  ],
  "handshake": [
    "M254.3,107.91,228.78,56.85a16,16,0,0,0-21.47-7.15L182.44,62.13,130.05,48.27a8.14,8.14,0,0,0-4.1,0L73.56,62.13,48.69,49.7a16,16,0,0,0-21.47,7.15L1.7,107.9a16,16,0,0,0,7.15,21.47l27,13.51,55.49,39.63a8.06,8.06,0,0,0,2.71,1.25l64,16a8,8,0,0,0,7.6-2.1l55.07-55.08,26.42-13.21a16,16,0,0,0,7.15-21.46Zm-54.89,33.37L165,113.72a8,8,0,0,0-10.68.61C136.51,132.27,116.66,130,104,122L147.24,80h31.81l27.21,54.41ZM41.53,64,62,74.22,36.43,125.27,16,115.06Zm116,119.13L99.42,168.61l-49.2-35.14,28-56L128,64.28l9.8,2.59-45,43.68-.08.09a16,16,0,0,0,2.72,24.81c20.56,13.13,45.37,11,64.91-5L188,152.66Zm62-57.87-25.52-51L214.47,64,240,115.06Zm-87.75,92.67a8,8,0,0,1-7.75,6.06,8.13,8.13,0,0,1-1.95-.24L80.41,213.33a7.89,7.89,0,0,1-2.71-1.25L51.35,193.26a8,8,0,0,1,9.3-13l25.11,17.94L126,208.24A8,8,0,0,1,131.82,217.94Z"
  ],
  "hash": [
    "M224,88H175.4l8.47-46.57a8,8,0,0,0-15.74-2.86l-9,49.43H111.4l8.47-46.57a8,8,0,0,0-15.74-2.86L95.14,88H48a8,8,0,0,0,0,16H92.23L83.5,152H32a8,8,0,0,0,0,16H80.6l-8.47,46.57a8,8,0,0,0,6.44,9.3A7.79,7.79,0,0,0,80,224a8,8,0,0,0,7.86-6.57l9-49.43H144.6l-8.47,46.57a8,8,0,0,0,6.44,9.3A7.79,7.79,0,0,0,144,224a8,8,0,0,0,7.86-6.57l9-49.43H208a8,8,0,0,0,0-16H163.77l8.73-48H224a8,8,0,0,0,0-16Zm-76.5,64H99.77l8.73-48h47.73Z"
  ],
  "image": [
    "M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm0,16V158.75l-26.07-26.06a16,16,0,0,0-22.63,0l-20,20-44-44a16,16,0,0,0-22.62,0L40,149.37V56ZM40,172l52-52,80,80H40Zm176,28H194.63l-36-36,20-20L216,181.38V200ZM144,100a12,12,0,1,1,12,12A12,12,0,0,1,144,100Z"
  ],
  "images": [
    "M216,40H72A16,16,0,0,0,56,56V72H40A16,16,0,0,0,24,88V200a16,16,0,0,0,16,16H184a16,16,0,0,0,16-16V184h16a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM72,56H216v62.75l-10.07-10.06a16,16,0,0,0-22.63,0l-20,20-44-44a16,16,0,0,0-22.62,0L72,109.37ZM184,200H40V88H56v80a16,16,0,0,0,16,16H184Zm32-32H72V132l36-36,49.66,49.66a8,8,0,0,0,11.31,0L194.63,120,216,141.38V168ZM160,84a12,12,0,1,1,12,12A12,12,0,0,1,160,84Z"
  ],
  "info": [
    "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm16-40a8,8,0,0,1-8,8,16,16,0,0,1-16-16V128a8,8,0,0,1,0-16,16,16,0,0,1,16,16v40A8,8,0,0,1,144,176ZM112,84a12,12,0,1,1,12,12A12,12,0,0,1,112,84Z"
  ],
  "kanban": [
    "M216,48H40a8,8,0,0,0-8,8V208a16,16,0,0,0,16,16H88a16,16,0,0,0,16-16V160h48v16a16,16,0,0,0,16,16h40a16,16,0,0,0,16-16V56A8,8,0,0,0,216,48ZM88,208H48V128H88Zm0-96H48V64H88Zm64,32H104V64h48Zm56,32H168V128h40Zm0-64H168V64h40Z"
  ],
  "layout": [
    "M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm0,16V96H40V56ZM40,112H96v88H40Zm176,88H112V112H216v88Z"
  ],
  "lightbulb-filament": [
    "M176,232a8,8,0,0,1-8,8H88a8,8,0,0,1,0-16h80A8,8,0,0,1,176,232Zm40-128a87.55,87.55,0,0,1-33.64,69.21A16.24,16.24,0,0,0,176,186v6a16,16,0,0,1-16,16H96a16,16,0,0,1-16-16v-6a16,16,0,0,0-6.23-12.66A87.59,87.59,0,0,1,40,104.5C39.74,56.83,78.26,17.15,125.88,16A88,88,0,0,1,216,104Zm-16,0a72,72,0,0,0-73.74-72c-39,.92-70.47,33.39-70.26,72.39a71.64,71.64,0,0,0,27.64,56.3h0A32,32,0,0,1,96,186v6h24V147.31L90.34,117.66a8,8,0,0,1,11.32-11.32L128,132.69l26.34-26.35a8,8,0,0,1,11.32,11.32L136,147.31V192h24v-6a32.12,32.12,0,0,1,12.47-25.35A71.65,71.65,0,0,0,200,104Z"
  ],
  "lightning": [
    "M215.79,118.17a8,8,0,0,0-5-5.66L153.18,90.9l14.66-73.33a8,8,0,0,0-13.69-7l-112,120a8,8,0,0,0,3,13l57.63,21.61L88.16,238.43a8,8,0,0,0,13.69,7l112-120A8,8,0,0,0,215.79,118.17ZM109.37,214l10.47-52.38a8,8,0,0,0-5-9.06L62,132.71l84.62-90.66L136.16,94.43a8,8,0,0,0,5,9.06l52.8,19.8Z"
  ],
  "lights-half": [
    "M176,232a8,8,0,0,1-8,8H88a8,8,0,0,1,0-16h80A8,8,0,0,1,176,232ZM216,104a87.55,87.55,0,0,1-33.64,69.21A16.24,16.24,0,0,0,176,186v6a16,16,0,0,1-16,16H96a16,16,0,0,1-16-16v-6a16,16,0,0,0-6.23-12.66A87.59,87.59,0,0,1,40,104.5C39.74,56.83,78.26,17.15,125.88,16A88,88,0,0,1,216,104Zm-16,0a72,72,0,0,0-73.74-72c-39,.92-70.47,33.39-70.26,72.39a71.64,71.64,0,0,0,27.64,56.3A32,32,0,0,1,96,186v6h64v-6a32.12,32.12,0,0,1,12.47-25.35A71.65,71.65,0,0,0,200,104Z",
    "M56,104.39a71.64,71.64,0,0,0,27.64,56.3A32,32,0,0,1,96,186v6h64v-6a32.12,32.12,0,0,1,12.47-25.35A71.65,71.65,0,0,0,200,104Z"
  ],
  "lights-localised": [
    "M176,232a8,8,0,0,1-8,8H88a8,8,0,0,1,0-16h80A8,8,0,0,1,176,232ZM216,104a87.55,87.55,0,0,1-33.64,69.21A16.24,16.24,0,0,0,176,186v6a16,16,0,0,1-16,16H96a16,16,0,0,1-16-16v-6a16,16,0,0,0-6.23-12.66A87.59,87.59,0,0,1,40,104.5C39.74,56.83,78.26,17.15,125.88,16A88,88,0,0,1,216,104Zm-16,0a72,72,0,0,0-73.74-72c-39,.92-70.47,33.39-70.26,72.39a71.64,71.64,0,0,0,27.64,56.3A32,32,0,0,1,96,186v6h64v-6a32.12,32.12,0,0,1,12.47-25.35A71.65,71.65,0,0,0,200,104Z",
    "M152,104a24,24,0,1,1-24-24A24,24,0,0,1,152,104Z"
  ],
  "lights-off": [
    "M176,232a8,8,0,0,1-8,8H88a8,8,0,0,1,0-16h80A8,8,0,0,1,176,232ZM216,104a87.55,87.55,0,0,1-33.64,69.21A16.24,16.24,0,0,0,176,186v6a16,16,0,0,1-16,16H96a16,16,0,0,1-16-16v-6a16,16,0,0,0-6.23-12.66A87.59,87.59,0,0,1,40,104.5C39.74,56.83,78.26,17.15,125.88,16A88,88,0,0,1,216,104Zm-16,0a72,72,0,0,0-73.74-72c-39,.92-70.47,33.39-70.26,72.39a71.64,71.64,0,0,0,27.64,56.3A32,32,0,0,1,96,186v6h64v-6a32.12,32.12,0,0,1,12.47-25.35A71.65,71.65,0,0,0,200,104Z"
  ],
  "lights-on": [
    "M176,232a8,8,0,0,1-8,8H88a8,8,0,0,1,0-16h80A8,8,0,0,1,176,232ZM216,104a87.55,87.55,0,0,1-33.64,69.21A16.24,16.24,0,0,0,176,186v6a16,16,0,0,1-16,16H96a16,16,0,0,1-16-16v-6a16,16,0,0,0-6.23-12.66A87.59,87.59,0,0,1,40,104.5C39.74,56.83,78.26,17.15,125.88,16A88,88,0,0,1,216,104Z"
  ],
  "link": [
    "M240,88.23a54.43,54.43,0,0,1-16,37L189.25,160a54.27,54.27,0,0,1-38.63,16h-.05A54.63,54.63,0,0,1,96,119.84a8,8,0,0,1,16,.45A38.62,38.62,0,0,0,150.58,160h0a38.39,38.39,0,0,0,27.31-11.31l34.75-34.75a38.63,38.63,0,0,0-54.63-54.63l-11,11A8,8,0,0,1,135.7,59l11-11A54.65,54.65,0,0,1,224,48,54.86,54.86,0,0,1,240,88.23ZM109,185.66l-11,11A38.41,38.41,0,0,1,70.6,208h0a38.63,38.63,0,0,1-27.29-65.94L78,107.31A38.63,38.63,0,0,1,144,135.71a8,8,0,0,0,16,.45A54.86,54.86,0,0,0,144,96a54.65,54.65,0,0,0-77.27,0L32,130.75A54.62,54.62,0,0,0,70.56,224h0a54.28,54.28,0,0,0,38.64-16l11-11A8,8,0,0,0,109,185.66Z"
  ],
  "list-checks": [
    "M224,128a8,8,0,0,1-8,8H128a8,8,0,0,1,0-16h88A8,8,0,0,1,224,128ZM128,72h88a8,8,0,0,0,0-16H128a8,8,0,0,0,0,16Zm88,112H128a8,8,0,0,0,0,16h88a8,8,0,0,0,0-16ZM82.34,42.34,56,68.69,45.66,58.34A8,8,0,0,0,34.34,69.66l16,16a8,8,0,0,0,11.32,0l32-32A8,8,0,0,0,82.34,42.34Zm0,64L56,132.69,45.66,122.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32,0l32-32a8,8,0,0,0-11.32-11.32Zm0,64L56,196.69,45.66,186.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32,0l32-32a8,8,0,0,0-11.32-11.32Z"
  ],
  "list": [
    "M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128ZM40,72H216a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16ZM216,184H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z"
  ],
  "lock-open": [
    "M208,80H96V56a32,32,0,0,1,32-32c15.37,0,29.2,11,32.16,25.59a8,8,0,0,0,15.68-3.18C171.32,24.15,151.2,8,128,8A48.05,48.05,0,0,0,80,56V80H48A16,16,0,0,0,32,96V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V96A16,16,0,0,0,208,80Zm0,128H48V96H208V208Zm-68-56a12,12,0,1,1-12-12A12,12,0,0,1,140,152Z"
  ],
  "lock": [
    "M208,80H176V56a48,48,0,0,0-96,0V80H48A16,16,0,0,0,32,96V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V96A16,16,0,0,0,208,80ZM96,56a32,32,0,0,1,64,0V80H96ZM208,208H48V96H208V208Zm-68-56a12,12,0,1,1-12-12A12,12,0,0,1,140,152Z"
  ],
  "magnet": [
    "M207,50.25A87.46,87.46,0,0,0,144.6,24h-.33A87.48,87.48,0,0,0,82,49.81L20.61,112a16,16,0,0,0,.06,22.56l28.66,28.66a15.92,15.92,0,0,0,11.32,4.69h.09a16,16,0,0,0,11.36-4.82L133,100.69a16.08,16.08,0,0,1,22.41-.21,15.6,15.6,0,0,1,4.73,11.19,16.89,16.89,0,0,1-4.85,12L93,183.88a16,16,0,0,0-.17,22.79l28.66,28.66a16.06,16.06,0,0,0,22.52.12L205.81,175C240.26,140.5,240.79,84.56,207,50.25ZM60.65,151.89,32,123.24,55.8,99.12l28.52,28.52ZM132.79,224l-28.68-28.65,24.38-23.57L157,200.32Zm61.76-60.44-26.11,25.54L140,160.68l26.44-25.57.1-.09a33,33,0,0,0,9.57-23.5A31.44,31.44,0,0,0,166.47,89a32.2,32.2,0,0,0-44.9.5L95.49,116.18,67,87.74,93.35,61.09A71.51,71.51,0,0,1,144.27,40h.27a71.55,71.55,0,0,1,51.05,21.48C223.25,89.55,222.75,135.38,194.55,163.58Z"
  ],
  "magnifying-glass": [
    "M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z"
  ],
  "megaphone": [
    "M248,120a48.05,48.05,0,0,0-48-48H160.2c-2.91-.17-53.62-3.74-101.91-44.24A16,16,0,0,0,32,40V200a16,16,0,0,0,26.29,12.25c37.77-31.68,77-40.76,93.71-43.3v31.72A16,16,0,0,0,159.12,214l11,7.33A16,16,0,0,0,194.5,212l11.77-44.36A48.07,48.07,0,0,0,248,120ZM48,199.93V40h0c42.81,35.91,86.63,45,104,47.24v65.48C134.65,155,90.84,164.07,48,199.93Zm131,8,0,.11-11-7.33V168h21.6ZM200,152H168V88h32a32,32,0,1,1,0,64Z"
  ],
  "metronome": [
    "M187.14,114.84l26.78-29.46a8,8,0,0,0-11.84-10.76l-20.55,22.6-17.2-54.07A15.94,15.94,0,0,0,149.08,32H106.91A15.94,15.94,0,0,0,91.66,43.15l-50.91,160A16,16,0,0,0,56,224H200a16,16,0,0,0,15.25-20.85ZM184.72,160H146.08l28.62-31.48ZM106.91,48h42.17l20,62.9L124.46,160H71.27ZM56,208l10.18-32H189.81L200,208Z"
  ],
  "microphone-stage": [
    "M168,16A72.07,72.07,0,0,0,96,88a73.29,73.29,0,0,0,.63,9.42L27.12,192.22A15.93,15.93,0,0,0,28.71,213L43,227.29a15.93,15.93,0,0,0,20.78,1.59l94.81-69.53A73.29,73.29,0,0,0,168,160a72,72,0,1,0,0-144Zm56,72a55.72,55.72,0,0,1-11.16,33.52L134.49,43.16A56,56,0,0,1,224,88ZM54.32,216,40,201.68,102.14,117A72.37,72.37,0,0,0,139,153.86ZM112,88a55.67,55.67,0,0,1,11.16-33.51l78.34,78.34A56,56,0,0,1,112,88Zm-2.35,58.34a8,8,0,0,1,0,11.31l-8,8a8,8,0,1,1-11.31-11.31l8-8A8,8,0,0,1,109.67,146.33Z"
  ],
  "milestone-diamond": [
    "M128,40L216,128L128,216L40,128ZM128,62.6L62.6,128L128,193.4L193.4,128Z"
  ],
  "minus": [
    "M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128Z"
  ],
  "monitor-play": [
    "M208,40H48A24,24,0,0,0,24,64V176a24,24,0,0,0,24,24H208a24,24,0,0,0,24-24V64A24,24,0,0,0,208,40Zm8,136a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V64a8,8,0,0,1,8-8H208a8,8,0,0,1,8,8Zm-48,48a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,224Zm-3.56-110.66-48-32A8,8,0,0,0,104,88v64a8,8,0,0,0,12.44,6.66l48-32a8,8,0,0,0,0-13.32ZM120,137.05V103l25.58,17Z"
  ],
  "monitor": [
    "M208,40H48A24,24,0,0,0,24,64V176a24,24,0,0,0,24,24H208a24,24,0,0,0,24-24V64A24,24,0,0,0,208,40Zm8,136a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V64a8,8,0,0,1,8-8H208a8,8,0,0,1,8,8Zm-48,48a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,224Z"
  ],
  "moon": [
    "M233.54,142.23a8,8,0,0,0-8-2,88.08,88.08,0,0,1-109.8-109.8,8,8,0,0,0-10-10,104.84,104.84,0,0,0-52.91,37A104,104,0,0,0,136,224a103.09,103.09,0,0,0,62.52-20.88,104.84,104.84,0,0,0,37-52.91A8,8,0,0,0,233.54,142.23ZM188.9,190.34A88,88,0,0,1,65.66,67.11a89,89,0,0,1,31.4-26A106,106,0,0,0,96,56,104.11,104.11,0,0,0,200,160a106,106,0,0,0,14.92-1.06A89,89,0,0,1,188.9,190.34Z"
  ],
  "music-notes": [
    "M212.92,17.69a8,8,0,0,0-6.86-1.45l-128,32A8,8,0,0,0,72,56V166.08A36,36,0,1,0,88,196V110.25l112-28v51.83A36,36,0,1,0,216,164V24A8,8,0,0,0,212.92,17.69ZM52,216a20,20,0,1,1,20-20A20,20,0,0,1,52,216ZM88,93.75V62.25l112-28v31.5ZM180,184a20,20,0,1,1,20-20A20,20,0,0,1,180,184Z"
  ],
  "note-blank": [
    "M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H156.69A15.86,15.86,0,0,0,168,219.31L219.31,168A15.86,15.86,0,0,0,224,156.69V48A16,16,0,0,0,208,32ZM48,48H208V152H160a8,8,0,0,0-8,8v48H48ZM196.69,168,168,196.69V168Z"
  ],
  "note": [
    "M88,96a8,8,0,0,1,8-8h64a8,8,0,0,1,0,16H96A8,8,0,0,1,88,96Zm8,40h64a8,8,0,0,0,0-16H96a8,8,0,0,0,0,16Zm32,16H96a8,8,0,0,0,0,16h32a8,8,0,0,0,0-16ZM224,48V156.69A15.86,15.86,0,0,1,219.31,168L168,219.31A15.86,15.86,0,0,1,156.69,224H48a16,16,0,0,1-16-16V48A16,16,0,0,1,48,32H208A16,16,0,0,1,224,48ZM48,208H152V160a8,8,0,0,1,8-8h48V48H48Zm120-40v28.7L196.69,168Z"
  ],
  "notebook": [
    "M184,112a8,8,0,0,1-8,8H112a8,8,0,0,1,0-16h64A8,8,0,0,1,184,112Zm-8,24H112a8,8,0,0,0,0,16h64a8,8,0,0,0,0-16Zm48-88V208a16,16,0,0,1-16,16H48a16,16,0,0,1-16-16V48A16,16,0,0,1,48,32H208A16,16,0,0,1,224,48ZM48,208H72V48H48Zm160,0V48H88V208H208Z"
  ],
  "number-square-one": [
    "M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32Zm0,176H48V48H208V208ZM140,80v96a8,8,0,0,1-16,0V95l-11.56,7.71a8,8,0,1,1-8.88-13.32l24-16A8,8,0,0,1,140,80Z"
  ],
  "package": [
    "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.34,44-29.77,16.3-80.35-44ZM128,120,47.66,76l33.9-18.56,80.34,44ZM40,90l80,43.78v85.79L40,175.82Zm176,85.78h0l-80,43.79V133.82l32-17.51V152a8,8,0,0,0,16,0V107.55L216,90v85.77Z"
  ],
  "paint-brush": [
    "M232,32a8,8,0,0,0-8-8c-44.08,0-89.31,49.71-114.43,82.63A60,60,0,0,0,32,164c0,30.88-19.54,44.73-20.47,45.37A8,8,0,0,0,16,224H92a60,60,0,0,0,57.37-77.57C182.3,121.31,232,76.08,232,32ZM92,208H34.63C41.38,198.41,48,183.92,48,164a44,44,0,1,1,44,44Zm32.42-94.45q5.14-6.66,10.09-12.55A76.23,76.23,0,0,1,155,121.49q-5.9,4.94-12.55,10.09A60.54,60.54,0,0,0,124.42,113.55Zm42.7-2.68a92.57,92.57,0,0,0-22-22c31.78-34.53,55.75-45,69.9-47.91C212.17,55.12,201.65,79.09,167.12,110.87Z"
  ],
  "palette": [
    "M200.77,53.89A103.27,103.27,0,0,0,128,24h-1.07A104,104,0,0,0,24,128c0,43,26.58,79.06,69.36,94.17A32,32,0,0,0,136,192a16,16,0,0,1,16-16h46.21a31.81,31.81,0,0,0,31.2-24.88,104.43,104.43,0,0,0,2.59-24A103.28,103.28,0,0,0,200.77,53.89Zm13,93.71A15.89,15.89,0,0,1,198.21,160H152a32,32,0,0,0-32,32,16,16,0,0,1-21.31,15.07C62.49,194.3,40,164,40,128a88,88,0,0,1,87.09-88h.9a88.35,88.35,0,0,1,88,87.25A88.86,88.86,0,0,1,213.81,147.6ZM140,76a12,12,0,1,1-12-12A12,12,0,0,1,140,76ZM96,100A12,12,0,1,1,84,88,12,12,0,0,1,96,100Zm0,56a12,12,0,1,1-12-12A12,12,0,0,1,96,156Zm88-56a12,12,0,1,1-12-12A12,12,0,0,1,184,100Z"
  ],
  "paper-plane-tilt": [
    "M227.32,28.68a16,16,0,0,0-15.66-4.08l-.15,0L19.57,82.84a16,16,0,0,0-2.49,29.8L102,154l41.3,84.87A15.86,15.86,0,0,0,157.74,248q.69,0,1.38-.06a15.88,15.88,0,0,0,14-11.51l58.2-191.94c0-.05,0-.1,0-.15A16,16,0,0,0,227.32,28.68ZM157.83,231.85l-.05.14,0-.07-40.06-82.3,48-48a8,8,0,0,0-11.31-11.31l-48,48L24.08,98.25l-.07,0,.14,0L216,40Z"
  ],
  "paperclip": [
    "M209.66,122.34a8,8,0,0,1,0,11.32l-82.05,82a56,56,0,0,1-79.2-79.21L147.67,35.73a40,40,0,1,1,56.61,56.55L105,193A24,24,0,1,1,71,159L154.3,74.38A8,8,0,1,1,165.7,85.6L82.39,170.31a8,8,0,1,0,11.27,11.36L192.93,81A24,24,0,1,0,159,47L59.76,147.68a40,40,0,1,0,56.53,56.62l82.06-82A8,8,0,0,1,209.66,122.34Z"
  ],
  "path": [
    "M200,168a32.06,32.06,0,0,0-31,24H72a32,32,0,0,1,0-64h96a40,40,0,0,0,0-80H72a8,8,0,0,0,0,16h96a24,24,0,0,1,0,48H72a48,48,0,0,0,0,96h97a32,32,0,1,0,31-40Zm0,48a16,16,0,1,1,16-16A16,16,0,0,1,200,216Z"
  ],
  "pause": [
    "M200,32H160a16,16,0,0,0-16,16V208a16,16,0,0,0,16,16h40a16,16,0,0,0,16-16V48A16,16,0,0,0,200,32Zm0,176H160V48h40ZM96,32H56A16,16,0,0,0,40,48V208a16,16,0,0,0,16,16H96a16,16,0,0,0,16-16V48A16,16,0,0,0,96,32Zm0,176H56V48H96Z"
  ],
  "pen": [
    "M227.32,73.37,182.63,28.69a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31l83.67-83.66,3.48,13.9-36.8,36.79a8,8,0,0,0,11.31,11.32l40-40a8,8,0,0,0,2.11-7.6l-6.9-27.61L227.32,96A16,16,0,0,0,227.32,73.37ZM48,179.31,76.69,208H48Zm48,25.38L51.31,160,136,75.31,180.69,120Zm96-96L147.32,64l24-24L216,84.69Z"
  ],
  "pencil-simple": [
    "M227.31,73.37,182.63,28.68a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM92.69,208H48V163.31l88-88L180.69,120ZM192,108.68,147.31,64l24-24L216,84.68Z"
  ],
  "person-simple-run": [
    "M152,88a32,32,0,1,0-32-32A32,32,0,0,0,152,88Zm0-48a16,16,0,1,1-16,16A16,16,0,0,1,152,40Zm67.31,100.68c-.61.28-7.49,3.28-19.67,3.28-13.85,0-34.55-3.88-60.69-20a169.31,169.31,0,0,1-15.41,32.34,104.29,104.29,0,0,1,31.31,15.81C173.92,186.65,184,207.35,184,232a8,8,0,0,1-16,0c0-41.7-34.69-56.71-54.14-61.85-.55.7-1.12,1.41-1.69,2.1-19.64,23.8-44.25,36.18-71.63,36.18A92.29,92.29,0,0,1,31.2,208,8,8,0,0,1,32.8,192c25.92,2.58,48.47-7.49,67-30,12.49-15.14,21-33.61,25.25-47C86.13,92.35,61.27,111.63,61,111.84A8,8,0,1,1,51,99.36c1.5-1.2,37.22-29,89.51,6.57,45.47,30.91,71.93,20.31,72.18,20.19a8,8,0,1,1,6.63,14.56Z"
  ],
  "phase-bar": [
    "M48,104H208a24,24,0,0,1,0,48H48a24,24,0,0,1,0-48Z"
  ],
  "play": [
    "M232.4,114.49,88.32,26.35a16,16,0,0,0-16.2-.3A15.86,15.86,0,0,0,64,39.87V216.13A15.94,15.94,0,0,0,80,232a16.07,16.07,0,0,0,8.36-2.35L232.4,141.51a15.81,15.81,0,0,0,0-27ZM80,215.94V40l143.83,88Z"
  ],
  "plus": [
    "M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z"
  ],
  "presentation": [
    "M216,40H136V24a8,8,0,0,0-16,0V40H40A16,16,0,0,0,24,56V176a16,16,0,0,0,16,16H79.36L57.75,219a8,8,0,0,0,12.5,10l29.59-37h56.32l29.59,37a8,8,0,1,0,12.5-10l-21.61-27H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm0,136H40V56H216V176Z"
  ],
  "printer": [
    "M214.67,72H200V40a8,8,0,0,0-8-8H64a8,8,0,0,0-8,8V72H41.33C27.36,72,16,82.77,16,96v80a8,8,0,0,0,8,8H56v32a8,8,0,0,0,8,8H192a8,8,0,0,0,8-8V184h32a8,8,0,0,0,8-8V96C240,82.77,228.64,72,214.67,72ZM72,48H184V72H72ZM184,208H72V160H184Zm40-40H200V152a8,8,0,0,0-8-8H64a8,8,0,0,0-8,8v16H32V96c0-4.41,4.19-8,9.33-8H214.67c5.14,0,9.33,3.59,9.33,8Zm-24-52a12,12,0,1,1-12-12A12,12,0,0,1,200,116Z"
  ],
  "push-pin": [
    "M235.32,81.37,174.63,20.69a16,16,0,0,0-22.63,0L98.37,74.49c-10.66-3.34-35-7.37-60.4,13.14a16,16,0,0,0-1.29,23.78L85,159.71,42.34,202.34a8,8,0,0,0,11.32,11.32L96.29,171l48.29,48.29A16,16,0,0,0,155.9,224c.38,0,.75,0,1.13,0a15.93,15.93,0,0,0,11.64-6.33c19.64-26.1,17.75-47.32,13.19-60L235.33,104A16,16,0,0,0,235.32,81.37ZM224,92.69h0l-57.27,57.46a8,8,0,0,0-1.49,9.22c9.46,18.93-1.8,38.59-9.34,48.62L48,100.08c12.08-9.74,23.64-12.31,32.48-12.31A40.13,40.13,0,0,1,96.81,91a8,8,0,0,0,9.25-1.51L163.32,32,224,92.68Z"
  ],
  "question": [
    "M140,180a12,12,0,1,1-12-12A12,12,0,0,1,140,180ZM128,72c-22.06,0-40,16.15-40,36v4a8,8,0,0,0,16,0v-4c0-11,10.77-20,24-20s24,9,24,20-10.77,20-24,20a8,8,0,0,0-8,8v8a8,8,0,0,0,16,0v-.72c18.24-3.35,32-17.9,32-35.28C168,88.15,150.06,72,128,72Zm104,56A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"
  ],
  "repeat": [
    "M24,128A72.08,72.08,0,0,1,96,56H204.69L194.34,45.66a8,8,0,0,1,11.32-11.32l24,24a8,8,0,0,1,0,11.32l-24,24a8,8,0,0,1-11.32-11.32L204.69,72H96a56.06,56.06,0,0,0-56,56,8,8,0,0,1-16,0Zm200-8a8,8,0,0,0-8,8,56.06,56.06,0,0,1-56,56H51.31l10.35-10.34a8,8,0,0,0-11.32-11.32l-24,24a8,8,0,0,0,0,11.32l24,24a8,8,0,0,0,11.32-11.32L51.31,200H160a72.08,72.08,0,0,0,72-72A8,8,0,0,0,224,120Z"
  ],
  "rewind": [
    "M223.77,58a16,16,0,0,0-16.25.53L128,109.14V71.84A15.91,15.91,0,0,0,103.52,58.5L15.33,114.66a15.8,15.8,0,0,0,0,26.68l88.19,56.16A15.91,15.91,0,0,0,128,184.16v-37.3l79.52,50.64A15.91,15.91,0,0,0,232,184.16V71.84A15.83,15.83,0,0,0,223.77,58ZM112,183.93,24.18,128,112,72.06Zm104,0L128.18,128,216,72.06Z"
  ],
  "scissors": [
    "M157.73,113.13A8,8,0,0,1,159.82,102L227.48,55.7a8,8,0,0,1,9,13.21l-67.67,46.3a7.92,7.92,0,0,1-4.51,1.4A8,8,0,0,1,157.73,113.13Zm80.87,85.09a8,8,0,0,1-11.12,2.08L136,137.7,93.49,166.78a36,36,0,1,1-9-13.19L121.83,128,84.44,102.41a35.86,35.86,0,1,1,9-13.19l143,97.87A8,8,0,0,1,238.6,198.22ZM80,180a20,20,0,1,0-5.86,14.14A19.85,19.85,0,0,0,80,180ZM74.14,90.13a20,20,0,1,0-28.28,0A19.85,19.85,0,0,0,74.14,90.13Z"
  ],
  "seal-check": [
    "M225.86,102.82c-3.77-3.94-7.67-8-9.14-11.57-1.36-3.27-1.44-8.69-1.52-13.94-.15-9.76-.31-20.82-8-28.51s-18.75-7.85-28.51-8c-5.25-.08-10.67-.16-13.94-1.52-3.56-1.47-7.63-5.37-11.57-9.14C146.28,23.51,138.44,16,128,16s-18.27,7.51-25.18,14.14c-3.94,3.77-8,7.67-11.57,9.14C88,40.64,82.56,40.72,77.31,40.8c-9.76.15-20.82.31-28.51,8S41,67.55,40.8,77.31c-.08,5.25-.16,10.67-1.52,13.94-1.47,3.56-5.37,7.63-9.14,11.57C23.51,109.72,16,117.56,16,128s7.51,18.27,14.14,25.18c3.77,3.94,7.67,8,9.14,11.57,1.36,3.27,1.44,8.69,1.52,13.94.15,9.76.31,20.82,8,28.51s18.75,7.85,28.51,8c5.25.08,10.67.16,13.94,1.52,3.56,1.47,7.63,5.37,11.57,9.14C109.72,232.49,117.56,240,128,240s18.27-7.51,25.18-14.14c3.94-3.77,8-7.67,11.57-9.14,3.27-1.36,8.69-1.44,13.94-1.52,9.76-.15,20.82-.31,28.51-8s7.85-18.75,8-28.51c.08-5.25.16-10.67,1.52-13.94,1.47-3.56,5.37-7.63,9.14-11.57C232.49,146.28,240,138.44,240,128S232.49,109.73,225.86,102.82Zm-11.55,39.29c-4.79,5-9.75,10.17-12.38,16.52-2.52,6.1-2.63,13.07-2.73,19.82-.1,7-.21,14.33-3.32,17.43s-10.39,3.22-17.43,3.32c-6.75.1-13.72.21-19.82,2.73-6.35,2.63-11.52,7.59-16.52,12.38S132,224,128,224s-9.15-4.92-14.11-9.69-10.17-9.75-16.52-12.38c-6.1-2.52-13.07-2.63-19.82-2.73-7-.1-14.33-.21-17.43-3.32s-3.22-10.39-3.32-17.43c-.1-6.75-.21-13.72-2.73-19.82-2.63-6.35-7.59-11.52-12.38-16.52S32,132,32,128s4.92-9.15,9.69-14.11,9.75-10.17,12.38-16.52c2.52-6.1,2.63-13.07,2.73-19.82.1-7,.21-14.33,3.32-17.43S70.51,56.9,77.55,56.8c6.75-.1,13.72-.21,19.82-2.73,6.35-2.63,11.52-7.59,16.52-12.38S124,32,128,32s9.15,4.92,14.11,9.69,10.17,9.75,16.52,12.38c6.1,2.52,13.07,2.63,19.82,2.73,7,.1,14.33.21,17.43,3.32s3.22,10.39,3.32,17.43c.1,6.75.21,13.72,2.73,19.82,2.63,6.35,7.59,11.52,12.38,16.52S224,124,224,128,219.08,137.15,214.31,142.11ZM173.66,98.34a8,8,0,0,1,0,11.32l-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35A8,8,0,0,1,173.66,98.34Z"
  ],
  "selection": [
    "M152,40a8,8,0,0,1-8,8H112a8,8,0,0,1,0-16h32A8,8,0,0,1,152,40Zm-8,168H112a8,8,0,0,0,0,16h32a8,8,0,0,0,0-16ZM208,32H184a8,8,0,0,0,0,16h24V72a8,8,0,0,0,16,0V48A16,16,0,0,0,208,32Zm8,72a8,8,0,0,0-8,8v32a8,8,0,0,0,16,0V112A8,8,0,0,0,216,104Zm0,72a8,8,0,0,0-8,8v24H184a8,8,0,0,0,0,16h24a16,16,0,0,0,16-16V184A8,8,0,0,0,216,176ZM40,152a8,8,0,0,0,8-8V112a8,8,0,0,0-16,0v32A8,8,0,0,0,40,152Zm32,56H48V184a8,8,0,0,0-16,0v24a16,16,0,0,0,16,16H72a8,8,0,0,0,0-16ZM72,32H48A16,16,0,0,0,32,48V72a8,8,0,0,0,16,0V48H72a8,8,0,0,0,0-16Z"
  ],
  "shooting-star": [
    "M239.35,70.08a13.41,13.41,0,0,0-11.77-9.28l-36.94-2.92L176.43,24.22a13.51,13.51,0,0,0-24.86,0L137.36,57.88,100.42,60.8a13.39,13.39,0,0,0-7.66,23.58l28.06,23.68-8.56,35.39a13.32,13.32,0,0,0,5.1,13.91,13.51,13.51,0,0,0,15,.69L164,139l31.65,19.06a13.54,13.54,0,0,0,15-.69,13.34,13.34,0,0,0,5.09-13.91l-8.56-35.39,28.06-23.68A13.32,13.32,0,0,0,239.35,70.08ZM193.08,99a8,8,0,0,0-2.61,8l8.28,34.21L168.13,122.8a8,8,0,0,0-8.25,0l-30.62,18.43L137.54,107a8,8,0,0,0-2.62-8L108,76.26l35.52-2.81a8,8,0,0,0,6.74-4.87L164,35.91l13.79,32.67a8,8,0,0,0,6.74,4.87l35.53,2.81Zm-105,24.18L29.66,181.66a8,8,0,0,1-11.32-11.32l58.45-58.45a8,8,0,0,1,11.32,11.32Zm10.81,49.87a8,8,0,0,1,0,11.31L45.66,237.66a8,8,0,0,1-11.32-11.32l53.27-53.26A8,8,0,0,1,98.92,173.08Zm73-1a8,8,0,0,1,0,11.32l-54.28,54.28a8,8,0,0,1-11.32-11.32l54.29-54.28A8,8,0,0,1,171.94,172.06Z"
  ],
  "sidebar-simple": [
    "M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM40,56H80V200H40ZM216,200H96V56H216V200Z"
  ],
  "skip-back": [
    "M199.81,34a16,16,0,0,0-16.24.43L64,109.23V40a8,8,0,0,0-16,0V216a8,8,0,0,0,16,0V146.77l119.57,74.78A15.95,15.95,0,0,0,208,208.12V47.88A15.86,15.86,0,0,0,199.81,34ZM192,208,64.16,128,192,48.07Z"
  ],
  "skip-forward": [
    "M200,32a8,8,0,0,0-8,8v69.23L72.43,34.45A15.95,15.95,0,0,0,48,47.88V208.12a16,16,0,0,0,24.43,13.43L192,146.77V216a8,8,0,0,0,16,0V40A8,8,0,0,0,200,32ZM64,207.93V48.05l127.84,80Z"
  ],
  "sliders-horizontal": [
    "M40,88H73a32,32,0,0,0,62,0h81a8,8,0,0,0,0-16H135a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16Zm64-24A16,16,0,1,1,88,80,16,16,0,0,1,104,64ZM216,168H199a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16h97a32,32,0,0,0,62,0h17a8,8,0,0,0,0-16Zm-48,24a16,16,0,1,1,16-16A16,16,0,0,1,168,192Z"
  ],
  "smiley": [
    "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216ZM80,108a12,12,0,1,1,12,12A12,12,0,0,1,80,108Zm96,0a12,12,0,1,1-12-12A12,12,0,0,1,176,108Zm-1.07,48c-10.29,17.79-27.4,28-46.93,28s-36.63-10.2-46.92-28a8,8,0,1,1,13.84-8c7.47,12.91,19.21,20,33.08,20s25.61-7.1,33.07-20a8,8,0,0,1,13.86,8Z"
  ],
  "sparkle": [
    "M197.58,129.06,146,110l-19-51.62a15.92,15.92,0,0,0-29.88,0L78,110l-51.62,19a15.92,15.92,0,0,0,0,29.88L78,178l19,51.62a15.92,15.92,0,0,0,29.88,0L146,178l51.62-19a15.92,15.92,0,0,0,0-29.88ZM137,164.22a8,8,0,0,0-4.74,4.74L112,223.85,91.78,169A8,8,0,0,0,87,164.22L32.15,144,87,123.78A8,8,0,0,0,91.78,119L112,64.15,132.22,119a8,8,0,0,0,4.74,4.74L191.85,144ZM144,40a8,8,0,0,1,8-8h16V16a8,8,0,0,1,16,0V32h16a8,8,0,0,1,0,16H184V64a8,8,0,0,1-16,0V48H152A8,8,0,0,1,144,40ZM248,88a8,8,0,0,1-8,8h-8v8a8,8,0,0,1-16,0V96h-8a8,8,0,0,1,0-16h8V72a8,8,0,0,1,16,0v8h8A8,8,0,0,1,248,88Z"
  ],
  "speaker-crossed": [
    "M195.51,24.81a8,8,0,0,0-8.42.88L117.25,80H72A16,16,0,0,0,56,96v64a16,16,0,0,0,16,16h45.25l69.84,54.31A8,8,0,0,0,200,224V32A8,8,0,0,0,195.51,24.81ZM72,96h40v64H72ZM184,207.64,128,164.09V91.91l56-43.55Z",
    "M221.66,210.34a8,8,0,0,1-11.32,11.32L128,139.31,45.66,221.66a8,8,0,0,1-11.32-11.32L116.69,128,34.34,45.66A8,8,0,0,1,45.66,34.34L128,116.69l82.34,-82.34a8,8,0,0,1,11.32,11.32L139.31,128Z"
  ],
  "speaker-high": [
    "M155.51,24.81a8,8,0,0,0-8.42.88L77.25,80H32A16,16,0,0,0,16,96v64a16,16,0,0,0,16,16H77.25l69.84,54.31A8,8,0,0,0,160,224V32A8,8,0,0,0,155.51,24.81ZM32,96H72v64H32ZM144,207.64,88,164.09V91.91l56-43.55Zm54-106.08a40,40,0,0,1,0,52.88,8,8,0,0,1-12-10.58,24,24,0,0,0,0-31.72,8,8,0,0,1,12-10.58ZM248,128a79.9,79.9,0,0,1-20.37,53.34,8,8,0,0,1-11.92-10.67,64,64,0,0,0,0-85.33,8,8,0,1,1,11.92-10.67A79.83,79.83,0,0,1,248,128Z"
  ],
  "speaker-x": [
    "M155.51,24.81a8,8,0,0,0-8.42.88L77.25,80H32A16,16,0,0,0,16,96v64a16,16,0,0,0,16,16H77.25l69.84,54.31A8,8,0,0,0,160,224V32A8,8,0,0,0,155.51,24.81ZM32,96H72v64H32ZM144,207.64,88,164.09V91.91l56-43.55Zm101.66-61.3a8,8,0,0,1-11.32,11.32L216,139.31l-18.34,18.35a8,8,0,0,1-11.32-11.32L204.69,128l-18.35-18.34a8,8,0,0,1,11.32-11.32L216,116.69l18.34-18.35a8,8,0,0,1,11.32,11.32L227.31,128Z"
  ],
  "squares-four": [
    "M104,40H56A16,16,0,0,0,40,56v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,104,40Zm0,64H56V56h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm0,64H152V56h48v48Zm-96,32H56a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,104,136Zm0,64H56V152h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,200,136Zm0,64H152V152h48v48Z"
  ],
  "star": [
    "M239.18,97.26A16.38,16.38,0,0,0,224.92,86l-59-4.76L143.14,26.15a16.36,16.36,0,0,0-30.27,0L90.11,81.23,31.08,86a16.46,16.46,0,0,0-9.37,28.86l45,38.83L53,211.75a16.38,16.38,0,0,0,24.5,17.82L128,198.49l50.53,31.08A16.4,16.4,0,0,0,203,211.75l-13.76-58.07,45-38.83A16.43,16.43,0,0,0,239.18,97.26Zm-15.34,5.47-48.7,42a8,8,0,0,0-2.56,7.91l14.88,62.8a.37.37,0,0,1-.17.48c-.18.14-.23.11-.38,0l-54.72-33.65a8,8,0,0,0-8.38,0L69.09,215.94c-.15.09-.19.12-.38,0a.37.37,0,0,1-.17-.48l14.88-62.8a8,8,0,0,0-2.56-7.91l-48.7-42c-.12-.1-.23-.19-.13-.5s.18-.27.33-.29l63.92-5.16A8,8,0,0,0,103,91.86l24.62-59.61c.08-.17.11-.25.35-.25s.27.08.35.25L153,91.86a8,8,0,0,0,6.75,4.92l63.92,5.16c.15,0,.24,0,.33.29S224,102.63,223.84,102.73Z"
  ],
  "sun-horizon": [
    "M240,152H199.55a73.54,73.54,0,0,0,.45-8,72,72,0,0,0-144,0,73.54,73.54,0,0,0,.45,8H16a8,8,0,0,0,0,16H240a8,8,0,0,0,0-16ZM72,144a56,56,0,1,1,111.41,8H72.59A56.13,56.13,0,0,1,72,144Zm144,56a8,8,0,0,1-8,8H48a8,8,0,0,1,0-16H208A8,8,0,0,1,216,200ZM72.84,43.58a8,8,0,0,1,14.32-7.16l8,16a8,8,0,0,1-14.32,7.16Zm-56,48.84a8,8,0,0,1,10.74-3.57l16,8a8,8,0,0,1-7.16,14.31l-16-8A8,8,0,0,1,16.84,92.42Zm192,15.16a8,8,0,0,1,3.58-10.73l16-8a8,8,0,1,1,7.16,14.31l-16,8a8,8,0,0,1-10.74-3.58Zm-48-55.16,8-16a8,8,0,0,1,14.32,7.16l-8,16a8,8,0,1,1-14.32-7.16Z"
  ],
  "sun": [
    "M120,40V16a8,8,0,0,1,16,0V40a8,8,0,0,1-16,0Zm72,88a64,64,0,1,1-64-64A64.07,64.07,0,0,1,192,128Zm-16,0a48,48,0,1,0-48,48A48.05,48.05,0,0,0,176,128ZM58.34,69.66A8,8,0,0,0,69.66,58.34l-16-16A8,8,0,0,0,42.34,53.66Zm0,116.68-16,16a8,8,0,0,0,11.32,11.32l16-16a8,8,0,0,0-11.32-11.32ZM192,72a8,8,0,0,0,5.66-2.34l16-16a8,8,0,0,0-11.32-11.32l-16,16A8,8,0,0,0,192,72Zm5.66,114.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32-11.32ZM48,128a8,8,0,0,0-8-8H16a8,8,0,0,0,0,16H40A8,8,0,0,0,48,128Zm80,80a8,8,0,0,0-8,8v24a8,8,0,0,0,16,0V216A8,8,0,0,0,128,208Zm112-88H216a8,8,0,0,0,0,16h24a8,8,0,0,0,0-16Z"
  ],
  "t-shirt": [
    "M247.59,61.22,195.83,33A8,8,0,0,0,192,32H160a8,8,0,0,0-8,8,24,24,0,0,1-48,0,8,8,0,0,0-8-8H64a8,8,0,0,0-3.84,1L8.41,61.22A15.76,15.76,0,0,0,1.82,82.48l19.27,36.81A16.37,16.37,0,0,0,35.67,128H56v80a16,16,0,0,0,16,16H184a16,16,0,0,0,16-16V128h20.34a16.37,16.37,0,0,0,14.58-8.71l19.27-36.81A15.76,15.76,0,0,0,247.59,61.22ZM35.67,112a.62.62,0,0,1-.41-.13L16.09,75.26,56,53.48V112ZM184,208H72V48h16.8a40,40,0,0,0,78.38,0H184Zm36.75-96.14a.55.55,0,0,1-.41.14H200V53.48l39.92,21.78Z"
  ],
  "table": [
    "M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM40,112H80v32H40Zm56,0H216v32H96ZM216,64V96H40V64ZM40,160H80v32H40Zm176,32H96V160H216v32Z"
  ],
  "tag": [
    "M243.31,136,144,36.69A15.86,15.86,0,0,0,132.69,32H40a8,8,0,0,0-8,8v92.69A15.86,15.86,0,0,0,36.69,144L136,243.31a16,16,0,0,0,22.63,0l84.68-84.68a16,16,0,0,0,0-22.63Zm-96,96L48,132.69V48h84.69L232,147.31ZM96,84A12,12,0,1,1,84,72,12,12,0,0,1,96,84Z"
  ],
  "text-t": [
    "M208,56V88a8,8,0,0,1-16,0V64H136V192h24a8,8,0,0,1,0,16H96a8,8,0,0,1,0-16h24V64H64V88a8,8,0,0,1-16,0V56a8,8,0,0,1,8-8H200A8,8,0,0,1,208,56Z"
  ],
  "todo-dots": [
    "M98,40a30,30 0 1,0 60,0a30,30 0 1,0 -60,0ZM112,40a16,16 0 1,1 32,0a16,16 0 1,1 -32,0ZM98,128a30,30 0 1,0 60,0a30,30 0 1,0 -60,0ZM112,128a16,16 0 1,1 32,0a16,16 0 1,1 -32,0ZM98,216a30,30 0 1,0 60,0a30,30 0 1,0 -60,0ZM112,216a16,16 0 1,1 32,0a16,16 0 1,1 -32,0Z"
  ],
  "trash": [
    "M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm96,168H64V64H192ZM112,104v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z"
  ],
  "tray": [
    "M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32Zm0,16V152h-28.7A15.86,15.86,0,0,0,168,156.69L148.69,176H107.31L88,156.69A15.86,15.86,0,0,0,76.69,152H48V48Zm0,160H48V168H76.69L96,187.31A15.86,15.86,0,0,0,107.31,192h41.38A15.86,15.86,0,0,0,160,187.31L179.31,168H208v40Z"
  ],
  "upload": [
    "M240,136v64a16,16,0,0,1-16,16H32a16,16,0,0,1-16-16V136a16,16,0,0,1,16-16H80a8,8,0,0,1,0,16H32v64H224V136H176a8,8,0,0,1,0-16h48A16,16,0,0,1,240,136ZM85.66,77.66,120,43.31V128a8,8,0,0,0,16,0V43.31l34.34,34.35a8,8,0,0,0,11.32-11.32l-48-48a8,8,0,0,0-11.32,0l-48,48A8,8,0,0,0,85.66,77.66ZM200,168a12,12,0,1,0-12,12A12,12,0,0,0,200,168Z"
  ],
  "user-focus": [
    "M224,40V76a8,8,0,0,1-16,0V48H180a8,8,0,0,1,0-16h36A8,8,0,0,1,224,40Zm-8,132a8,8,0,0,0-8,8v28H180a8,8,0,0,0,0,16h36a8,8,0,0,0,8-8V180A8,8,0,0,0,216,172ZM76,208H48V180a8,8,0,0,0-16,0v36a8,8,0,0,0,8,8H76a8,8,0,0,0,0-16ZM40,84a8,8,0,0,0,8-8V48H76a8,8,0,0,0,0-16H40a8,8,0,0,0-8,8V76A8,8,0,0,0,40,84Zm136,92a8,8,0,0,1-6.41-3.19,52,52,0,0,0-83.2,0,8,8,0,1,1-12.8-9.62A67.94,67.94,0,0,1,101,141.51a40,40,0,1,1,53.94,0,67.94,67.94,0,0,1,27.43,21.68A8,8,0,0,1,176,176Zm-48-40a24,24,0,1,0-24-24A24,24,0,0,0,128,136Z"
  ],
  "user-sound": [
    "M144,165.68a68,68,0,1,0-71.9,0c-20.65,6.76-39.23,19.39-54.17,37.17a8,8,0,0,0,12.25,10.3C50.25,189.19,77.91,176,108,176s57.75,13.19,77.88,37.15a8,8,0,1,0,12.25-10.3C183.18,185.07,164.6,172.44,144,165.68ZM56,108a52,52,0,1,1,52,52A52.06,52.06,0,0,1,56,108ZM207.36,65.6a108.36,108.36,0,0,1,0,84.8,8,8,0,0,1-7.36,4.86,8,8,0,0,1-7.36-11.15,92.26,92.26,0,0,0,0-72.22,8,8,0,0,1,14.72-6.29ZM248,108a139,139,0,0,1-11.29,55.15,8,8,0,0,1-14.7-6.3,124.43,124.43,0,0,0,0-97.7,8,8,0,1,1,14.7-6.3A139,139,0,0,1,248,108Z"
  ],
  "user": [
    "M230.92,212c-15.23-26.33-38.7-45.21-66.09-54.16a72,72,0,1,0-73.66,0C63.78,166.78,40.31,185.66,25.08,212a8,8,0,1,0,13.85,8c18.84-32.56,52.14-52,89.07-52s70.23,19.44,89.07,52a8,8,0,1,0,13.85-8ZM72,96a56,56,0,1,1,56,56A56.06,56.06,0,0,1,72,96Z"
  ],
  "users": [
    "M117.25,157.92a60,60,0,1,0-66.5,0A95.83,95.83,0,0,0,3.53,195.63a8,8,0,1,0,13.4,8.74,80,80,0,0,1,134.14,0,8,8,0,0,0,13.4-8.74A95.83,95.83,0,0,0,117.25,157.92ZM40,108a44,44,0,1,1,44,44A44.05,44.05,0,0,1,40,108Zm210.14,98.7a8,8,0,0,1-11.07-2.33A79.83,79.83,0,0,0,172,168a8,8,0,0,1,0-16,44,44,0,1,0-16.34-84.87,8,8,0,1,1-5.94-14.85,60,60,0,0,1,55.53,105.64,95.83,95.83,0,0,1,47.22,37.71A8,8,0,0,1,250.14,206.7Z"
  ],
  "video-camera": [
    "M251.77,73a8,8,0,0,0-8.21.39L208,97.05V72a16,16,0,0,0-16-16H32A16,16,0,0,0,16,72V184a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V159l35.56,23.71A8,8,0,0,0,248,184a8,8,0,0,0,8-8V80A8,8,0,0,0,251.77,73ZM192,184H32V72H192V184Zm48-22.95-32-21.33V116.28L240,95Z"
  ],
  "warning": [
    "M236.8,188.09,149.35,36.22h0a24.76,24.76,0,0,0-42.7,0L19.2,188.09a23.51,23.51,0,0,0,0,23.72A24.35,24.35,0,0,0,40.55,224h174.9a24.35,24.35,0,0,0,21.33-12.19A23.51,23.51,0,0,0,236.8,188.09ZM222.93,203.8a8.5,8.5,0,0,1-7.48,4.2H40.55a8.5,8.5,0,0,1-7.48-4.2,7.59,7.59,0,0,1,0-7.72L120.52,44.21a8.75,8.75,0,0,1,15,0l87.45,151.87A7.59,7.59,0,0,1,222.93,203.8ZM120,144V104a8,8,0,0,1,16,0v40a8,8,0,0,1-16,0Zm20,36a12,12,0,1,1-12-12A12,12,0,0,1,140,180Z"
  ],
  "waveform": [
    "M56,96v64a8,8,0,0,1-16,0V96a8,8,0,0,1,16,0ZM88,24a8,8,0,0,0-8,8V224a8,8,0,0,0,16,0V32A8,8,0,0,0,88,24Zm40,32a8,8,0,0,0-8,8V192a8,8,0,0,0,16,0V64A8,8,0,0,0,128,56Zm40,32a8,8,0,0,0-8,8v64a8,8,0,0,0,16,0V96A8,8,0,0,0,168,88Zm40-16a8,8,0,0,0-8,8v96a8,8,0,0,0,16,0V80A8,8,0,0,0,208,72Z"
  ],
  "wrench": [
    "M226.76,69a8,8,0,0,0-12.84-2.88l-40.3,37.19-17.23-3.7-3.7-17.23,37.19-40.3A8,8,0,0,0,187,29.24,72,72,0,0,0,88,96,72.34,72.34,0,0,0,94,124.94L33.79,177c-.15.12-.29.26-.43.39a32,32,0,0,0,45.26,45.26c.13-.13.27-.28.39-.42L131.06,162A72,72,0,0,0,232,96,71.56,71.56,0,0,0,226.76,69ZM160,152a56.14,56.14,0,0,1-27.07-7,8,8,0,0,0-9.92,1.77L67.11,211.51a16,16,0,0,1-22.62-22.62L109.18,133a8,8,0,0,0,1.77-9.93,56,56,0,0,1,58.36-82.31l-31.2,33.81a8,8,0,0,0-1.94,7.1L141.83,108a8,8,0,0,0,6.14,6.14l26.35,5.66a8,8,0,0,0,7.1-1.94l33.81-31.2A56.06,56.06,0,0,1,160,152Z"
  ],
  "x": [
    "M189.66,178.34a8,8,0,0,1-11.32,11.32L128,139.31,77.66,189.66a8,8,0,0,1-11.32-11.32L116.69,128,66.34,77.66A8,8,0,0,1,77.66,66.34L128,116.69l50.34-50.35a8,8,0,0,1,11.32,11.32L139.31,128Z"
  ],
  "zzz": [
    "M32,136L120,136A8,8,0,0,0,120,120L32,120A8,8,0,0,0,32,136ZM114.34,122.34L26.34,210.34A8,8,0,0,0,37.66,221.66L125.66,133.66A8,8,0,0,0,114.34,122.34ZM32,224L120,224A8,8,0,0,0,120,208L32,208A8,8,0,0,0,32,224ZM136,80L196,80A8,8,0,0,0,196,64L136,64A8,8,0,0,0,136,80ZM190.34,66.34L130.34,126.34A8,8,0,0,0,141.66,137.66L201.66,77.66A8,8,0,0,0,190.34,66.34ZM136,140L196,140A8,8,0,0,0,196,124L136,124A8,8,0,0,0,136,140ZM204,39L236,39A7,7,0,0,0,236,25L204,25A7,7,0,0,0,204,39ZM231.05,27.05L199.05,59.05A7,7,0,0,0,208.95,68.95L240.95,36.95A7,7,0,0,0,231.05,27.05ZM204,71L236,71A7,7,0,0,0,236,57L204,57A7,7,0,0,0,204,71Z"
  ]
};
var FILL = {
  "airplane": [
    "M240,136v32a8,8,0,0,1-8,8,7.61,7.61,0,0,1-1.57-.16L156,161v23.73l17.66,17.65A8,8,0,0,1,176,208v24a8,8,0,0,1-11,7.43l-37-14.81L91,239.43A8,8,0,0,1,80,232V208a8,8,0,0,1,2.34-5.66L100,184.69V161L25.57,175.84A7.61,7.61,0,0,1,24,176a8,8,0,0,1-8-8V136a8,8,0,0,1,4.42-7.16L100,89.06V44a28,28,0,0,1,56,0V89.06l79.58,39.78A8,8,0,0,1,240,136Z"
  ],
  "align-left": [
    "M232,152v40a16,16,0,0,1-16,16H80a16,16,0,0,1-16-16V152a16,16,0,0,1,16-16H216A16,16,0,0,1,232,152ZM40,32a8,8,0,0,0-8,8V216a8,8,0,0,0,16,0V40A8,8,0,0,0,40,32Zm40,88h96a16,16,0,0,0,16-16V64a16,16,0,0,0-16-16H80A16,16,0,0,0,64,64v40A16,16,0,0,0,80,120Z"
  ],
  "archive": [
    "M224,48H32A16,16,0,0,0,16,64V88a16,16,0,0,0,16,16v88a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V104a16,16,0,0,0,16-16V64A16,16,0,0,0,224,48Zm-72,96H104a8,8,0,0,1,0-16h48a8,8,0,0,1,0,16Zm72-56H32V64H224V88Z"
  ],
  "arrow-counter-clockwise": [
    "M224,128a96,96,0,0,1-94.71,96H128A95.38,95.38,0,0,1,62.1,197.8a8,8,0,0,1,11-11.63A80,80,0,1,0,71.43,71.39a3.07,3.07,0,0,1-.26.25L60.63,81.29l17,17A8,8,0,0,1,72,112H24a8,8,0,0,1-8-8V56A8,8,0,0,1,29.66,50.3L49.31,70,60.25,60A96,96,0,0,1,224,128Z"
  ],
  "arrow-down": [
    "M205.66,149.66l-72,72a8,8,0,0,1-11.32,0l-72-72A8,8,0,0,1,56,136h64V40a8,8,0,0,1,16,0v96h64a8,8,0,0,1,5.66,13.66Z"
  ],
  "arrow-square-out": [
    "M192,136v72a16,16,0,0,1-16,16H48a16,16,0,0,1-16-16V80A16,16,0,0,1,48,64h72a8,8,0,0,1,0,16H48V208H176V136a8,8,0,0,1,16,0Zm32-96a8,8,0,0,0-8-8H152a8,8,0,0,0-5.66,13.66L172.69,72l-42.35,42.34a8,8,0,0,0,11.32,11.32L184,83.31l26.34,26.35A8,8,0,0,0,224,104Z"
  ],
  "arrow-up-right": [
    "M200,64V168a8,8,0,0,1-13.66,5.66L140,127.31,69.66,197.66a8,8,0,0,1-11.32-11.32L128.69,116,82.34,69.66A8,8,0,0,1,88,56H192A8,8,0,0,1,200,64Z"
  ],
  "arrow-up": [
    "M207.39,115.06A8,8,0,0,1,200,120H136v96a8,8,0,0,1-16,0V120H56a8,8,0,0,1-5.66-13.66l72-72a8,8,0,0,1,11.32,0l72,72A8,8,0,0,1,207.39,115.06Z"
  ],
  "arrows-clockwise": [
    "M224,48V96a8,8,0,0,1-8,8H168a8,8,0,0,1-5.66-13.66L180.65,72a79.48,79.48,0,0,0-54.72-22.09h-.45A79.52,79.52,0,0,0,69.59,72.71,8,8,0,0,1,58.41,61.27,96,96,0,0,1,192,60.7l18.36-18.36A8,8,0,0,1,224,48ZM186.41,183.29A80,80,0,0,1,75.35,184l18.31-18.31A8,8,0,0,0,88,152H40a8,8,0,0,0-8,8v48a8,8,0,0,0,13.66,5.66L64,195.3a95.42,95.42,0,0,0,66,26.76h.53a95.36,95.36,0,0,0,67.07-27.33,8,8,0,0,0-11.18-11.44Z"
  ],
  "arrows-down-up": [
    "M119.39,172.94a8,8,0,0,1-1.73,8.72l-32,32a8,8,0,0,1-11.32,0l-32-32A8,8,0,0,1,48,168H72V48a8,8,0,0,1,16,0V168h24A8,8,0,0,1,119.39,172.94Zm94.27-98.6-32-32a8,8,0,0,0-11.32,0l-32,32A8,8,0,0,0,144,88h24V208a8,8,0,0,0,16,0V88h24a8,8,0,0,0,5.66-13.66Z"
  ],
  "arrows-in": [
    "M144,104V64a8,8,0,0,1,13.66-5.66L172,72.69l30.34-30.35a8,8,0,0,1,11.32,11.32L183.31,84l14.35,14.34A8,8,0,0,1,192,112H152A8,8,0,0,1,144,104Zm-40,40H64a8,8,0,0,0-5.66,13.66L72.69,172,42.34,202.34a8,8,0,0,0,11.32,11.32L84,183.31l14.34,14.35A8,8,0,0,0,112,192V152A8,8,0,0,0,104,144Zm3.06-87.39a8,8,0,0,0-8.72,1.73L84,72.69,53.66,42.34A8,8,0,0,0,42.34,53.66L72.69,84,58.34,98.34A8,8,0,0,0,64,112h40a8,8,0,0,0,8-8V64A8,8,0,0,0,107.06,56.61ZM183.31,172l14.35-14.34A8,8,0,0,0,192,144H152a8,8,0,0,0-8,8v40a8,8,0,0,0,13.66,5.66L172,183.31l30.34,30.35a8,8,0,0,0,11.32-11.32Z"
  ],
  "arrows-left-right": [
    "M42.34,85.66a8,8,0,0,1,0-11.32l32-32A8,8,0,0,1,88,48V72H208a8,8,0,0,1,0,16H88v24a8,8,0,0,1-13.66,5.66Zm171.32,84.68-32-32A8,8,0,0,0,168,144v24H48a8,8,0,0,0,0,16H168v24a8,8,0,0,0,13.66,5.66l32-32A8,8,0,0,0,213.66,170.34Z"
  ],
  "arrows-out": [
    "M109.66,146.34a8,8,0,0,1,0,11.32L83.31,184l18.35,18.34A8,8,0,0,1,96,216H48a8,8,0,0,1-8-8V160a8,8,0,0,1,13.66-5.66L72,172.69l26.34-26.35A8,8,0,0,1,109.66,146.34ZM83.31,72l18.35-18.34A8,8,0,0,0,96,40H48a8,8,0,0,0-8,8V96a8,8,0,0,0,13.66,5.66L72,83.31l26.34,26.35a8,8,0,0,0,11.32-11.32ZM208,40H160a8,8,0,0,0-5.66,13.66L172.69,72,146.34,98.34a8,8,0,0,0,11.32,11.32L184,83.31l18.34,18.35A8,8,0,0,0,216,96V48A8,8,0,0,0,208,40Zm3.06,112.61a8,8,0,0,0-8.72,1.73L184,172.69l-26.34-26.35a8,8,0,0,0-11.32,11.32L172.69,184l-18.35,18.34A8,8,0,0,0,160,216h48a8,8,0,0,0,8-8V160A8,8,0,0,0,211.06,152.61Z"
  ],
  "at": [
    "M232,128c0,.51,0,1,0,1.52-.34,14.26-5.63,30.48-28,30.48-23.14,0-28-17.4-28-32V88a8,8,0,0,0-8.53-8A8.17,8.17,0,0,0,160,88.27v4a48,48,0,1,0,6.73,64.05,40.19,40.19,0,0,0,3.38,5C175.48,168,185.71,176,204,176a54.81,54.81,0,0,0,9.22-.75,4,4,0,0,1,4.09,6A104.05,104.05,0,0,1,125.91,232C71.13,230.9,26.2,186.86,24.08,132.11A104,104,0,1,1,232,128ZM96,128a32,32,0,1,0,32-32A32,32,0,0,0,96,128Z"
  ],
  "bell": [
    "M221.8,175.94C216.25,166.38,208,139.33,208,104a80,80,0,1,0-160,0c0,35.34-8.26,62.38-13.81,71.94A16,16,0,0,0,48,200H88.81a40,40,0,0,0,78.38,0H208a16,16,0,0,0,13.8-24.06ZM128,216a24,24,0,0,1-22.62-16h45.24A24,24,0,0,1,128,216Z"
  ],
  "box-arrow-down": [
    "M223.16,68.42l-16-32A8,8,0,0,0,200,32H56a8,8,0,0,0-7.16,4.42l-16,32A8.08,8.08,0,0,0,32,72V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V72A8.08,8.08,0,0,0,223.16,68.42Zm-57.5,89.24-32,32a8,8,0,0,1-11.32,0l-32-32a8,8,0,0,1,11.32-11.32L120,164.69V104a8,8,0,0,1,16,0v60.69l18.34-18.35a8,8,0,0,1,11.32,11.32ZM52.94,64l8-16H195.06l8,16Z"
  ],
  "buildings": [
    "M239.73,208H224V96a16,16,0,0,0-16-16H164a4,4,0,0,0-4,4V208H144V32.41a16.43,16.43,0,0,0-6.16-13,16,16,0,0,0-18.72-.69L39.12,72A16,16,0,0,0,32,85.34V208H16.27A8.18,8.18,0,0,0,8,215.47,8,8,0,0,0,16,224H240a8,8,0,0,0,8-8.53A8.18,8.18,0,0,0,239.73,208ZM76,184a8,8,0,0,1-8.53,8A8.18,8.18,0,0,1,60,183.72V168.27A8.19,8.19,0,0,1,67.47,160,8,8,0,0,1,76,168Zm0-56a8,8,0,0,1-8.53,8A8.19,8.19,0,0,1,60,127.72V112.27A8.19,8.19,0,0,1,67.47,104,8,8,0,0,1,76,112Zm40,56a8,8,0,0,1-8.53,8,8.18,8.18,0,0,1-7.47-8.26V168.27a8.19,8.19,0,0,1,7.47-8.26,8,8,0,0,1,8.53,8Zm0-56a8,8,0,0,1-8.53,8,8.19,8.19,0,0,1-7.47-8.26V112.27a8.19,8.19,0,0,1,7.47-8.26,8,8,0,0,1,8.53,8Z"
  ],
  "calendar-blank": [
    "M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32Zm0,48H48V48H72v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24Z"
  ],
  "calendar-dots": [
    "M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM84,184a12,12,0,1,1,12-12A12,12,0,0,1,84,184Zm44,0a12,12,0,1,1,12-12A12,12,0,0,1,128,184Zm0-40a12,12,0,1,1,12-12A12,12,0,0,1,128,144Zm44,40a12,12,0,1,1,12-12A12,12,0,0,1,172,184Zm0-40a12,12,0,1,1,12-12A12,12,0,0,1,172,144Zm36-64H48V48H72v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24Z"
  ],
  "camera": [
    "M208,56H180.28L166.65,35.56A8,8,0,0,0,160,32H96a8,8,0,0,0-6.65,3.56L75.71,56H48A24,24,0,0,0,24,80V192a24,24,0,0,0,24,24H208a24,24,0,0,0,24-24V80A24,24,0,0,0,208,56Zm-44,76a36,36,0,1,1-36-36A36,36,0,0,1,164,132Z"
  ],
  "caret-down": [
    "M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,48,88H208a8,8,0,0,1,5.66,13.66Z"
  ],
  "caret-left": [
    "M168,48V208a8,8,0,0,1-13.66,5.66l-80-80a8,8,0,0,1,0-11.32l80-80A8,8,0,0,1,168,48Z"
  ],
  "caret-right": [
    "M181.66,133.66l-80,80A8,8,0,0,1,88,208V48a8,8,0,0,1,13.66-5.66l80,80A8,8,0,0,1,181.66,133.66Z"
  ],
  "caret-up": [
    "M215.39,163.06A8,8,0,0,1,208,168H48a8,8,0,0,1-5.66-13.66l80-80a8,8,0,0,1,11.32,0l80,80A8,8,0,0,1,215.39,163.06Z"
  ],
  "chart-bar-horizontal": [
    "M232,112v32a8,8,0,0,1-8,8H56v16h88a8,8,0,0,1,8,8v24a8,8,0,0,1-8,8H56v8a8,8,0,0,1-16,0V40a8,8,0,0,1,16,0v8H176a8,8,0,0,1,8,8V80a8,8,0,0,1-8,8H56v16H224A8,8,0,0,1,232,112Z"
  ],
  "chart-line": [
    "M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM200,176a8,8,0,0,1,0,16H56a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v62.92l34.88-29.07a8,8,0,0,1,9.56-.51l43,28.69,43.41-36.18a8,8,0,0,1,10.24,12.3l-48,40a8,8,0,0,1-9.56.51l-43-28.69L64,155.75V176Z"
  ],
  "chat-circle": [
    "M232,128A104,104,0,0,1,79.12,219.82L45.07,231.17a16,16,0,0,1-20.24-20.24l11.35-34.05A104,104,0,1,1,232,128Z"
  ],
  "check": [
    "M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM205.66,85.66l-96,96a8,8,0,0,1-11.32,0l-40-40a8,8,0,0,1,11.32-11.32L104,164.69l90.34-90.35a8,8,0,0,1,11.32,11.32Z"
  ],
  "circle": [
    "M232,128A104,104,0,1,1,128,24,104.13,104.13,0,0,1,232,128Z"
  ],
  "clipboard-text": [
    "M200,32H163.74a47.92,47.92,0,0,0-71.48,0H56A16,16,0,0,0,40,48V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V48A16,16,0,0,0,200,32Zm-72,0a32,32,0,0,1,32,32H96A32,32,0,0,1,128,32Zm32,128H96a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Zm0-32H96a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Z"
  ],
  "clipboard": [
    "M200,32H163.74a47.92,47.92,0,0,0-71.48,0H56A16,16,0,0,0,40,48V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V48A16,16,0,0,0,200,32Zm-72,0a32,32,0,0,1,32,32H96A32,32,0,0,1,128,32Z"
  ],
  "clock-afternoon": [
    "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm56,112H147.31l26.35,26.34a8,8,0,0,1-11.32,11.32l-40-40A8,8,0,0,1,128,120h56a8,8,0,0,1,0,16Z"
  ],
  "clock-counter-clockwise": [
    "M224,128A96,96,0,0,1,62.11,197.82a8,8,0,1,1,11-11.64A80,80,0,1,0,71.43,71.43C67.9,75,64.58,78.51,61.35,82L77.66,98.34A8,8,0,0,1,72,112H32a8,8,0,0,1-8-8V64a8,8,0,0,1,13.66-5.66L50,70.7c3.22-3.49,6.54-7,10.06-10.55A96,96,0,0,1,224,128ZM128,72a8,8,0,0,0-8,8v48a8,8,0,0,0,3.88,6.86l40,24a8,8,0,1,0,8.24-13.72L136,123.47V80A8,8,0,0,0,128,72Z"
  ],
  "clock": [
    "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm56,112H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48a8,8,0,0,1,0,16Z"
  ],
  "cloud-arrow-up": [
    "M247.93,124.52C246.11,77.54,207.07,40,160.06,40A88.1,88.1,0,0,0,81.29,88.67h0A87.48,87.48,0,0,0,72,127.73,8.18,8.18,0,0,1,64.57,136,8,8,0,0,1,56,128a103.66,103.66,0,0,1,5.34-32.92,4,4,0,0,0-4.75-5.18A64.09,64.09,0,0,0,8,152c0,35.19,29.75,64,65,64H160A88.09,88.09,0,0,0,247.93,124.52Zm-50.27,9.14a8,8,0,0,1-11.32,0L168,115.31V176a8,8,0,0,1-16,0V115.31l-18.34,18.35a8,8,0,0,1-11.32-11.32l32-32a8,8,0,0,1,11.32,0l32,32A8,8,0,0,1,197.66,133.66Z"
  ],
  "cloud-slash": [
    "M248,128.72A87.74,87.74,0,0,1,222.41,190a4,4,0,0,1-5.77-.16L103.78,65.67a4,4,0,0,1,.39-5.76A87.82,87.82,0,0,1,160.87,40C209.15,40.47,248.38,80.43,248,128.72ZM53.92,34.62A8,8,0,1,0,42.08,45.38L81.33,88.56l-.06.11A64,64,0,0,0,8,153c.53,35.12,29.84,63,65,63h87a87.65,87.65,0,0,0,31.78-5.95l10.3,11.33a8,8,0,0,0,11.33.52,8.32,8.32,0,0,0,.29-11.52Z"
  ],
  "cloud-warning": [
    "M247.93,124.52C246.11,77.54,207.07,40,160.06,40A88.1,88.1,0,0,0,81.29,88.67h0A87.48,87.48,0,0,0,72,127.73,8.18,8.18,0,0,1,64.57,136,8,8,0,0,1,56,128a103.66,103.66,0,0,1,5.34-32.92,4,4,0,0,0-4.75-5.18A64.09,64.09,0,0,0,8,152c0,35.19,29.75,64,65,64H160A88.09,88.09,0,0,0,247.93,124.52ZM152,88a8,8,0,0,1,16,0v40a8,8,0,0,1-16,0Zm8,88a12,12,0,1,1,12-12A12,12,0,0,1,160,176Z"
  ],
  "copy-simple": [
    "M192,72V216a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V72a8,8,0,0,1,8-8H184A8,8,0,0,1,192,72Zm24-40H72a8,8,0,0,0,0,16H208V184a8,8,0,0,0,16,0V40A8,8,0,0,0,216,32Z"
  ],
  "copy": [
    "M216,32H88a8,8,0,0,0-8,8V80H40a8,8,0,0,0-8,8V216a8,8,0,0,0,8,8H168a8,8,0,0,0,8-8V176h40a8,8,0,0,0,8-8V40A8,8,0,0,0,216,32Zm-8,128H176V88a8,8,0,0,0-8-8H96V48H208Z"
  ],
  "crop": [
    "M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM120,80h48a8,8,0,0,1,8,8v48a8,8,0,0,1-16,0V96H120a8,8,0,0,1,0-16Zm72,96H176v16a8,8,0,0,1-16,0V176H88a8,8,0,0,1-8-8V96H64a8,8,0,0,1,0-16H80V64a8,8,0,0,1,16,0v96h96a8,8,0,0,1,0,16Z"
  ],
  "cube": [
    "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,120,47.65,76,128,32l80.35,44Zm8,99.64V133.83l80-43.78v85.76Z"
  ],
  "cursor": [
    "M220.49,207.8,207.8,220.49a12,12,0,0,1-17,0l-56.57-56.57L115,214.08l-.13.33A15.84,15.84,0,0,1,100.26,224l-.78,0a15.82,15.82,0,0,1-14.41-11L32.8,52.92A15.95,15.95,0,0,1,52.92,32.8L213,85.07a16,16,0,0,1,1.41,29.8l-.33.13-50.16,19.27,56.57,56.56A12,12,0,0,1,220.49,207.8Z"
  ],
  "device-mobile": [
    "M176,16H80A24,24,0,0,0,56,40V216a24,24,0,0,0,24,24h96a24,24,0,0,0,24-24V40A24,24,0,0,0,176,16ZM80,32h96a8,8,0,0,1,8,8v8H72V40A8,8,0,0,1,80,32Zm96,192H80a8,8,0,0,1-8-8v-8H184v8A8,8,0,0,1,176,224Z"
  ],
  "diamond": [
    "M240,128a15.85,15.85,0,0,1-4.67,11.28l-96.05,96.06a16,16,0,0,1-22.56,0h0l-96-96.06a16,16,0,0,1,0-22.56l96.05-96.06a16,16,0,0,1,22.56,0l96.05,96.06A15.85,15.85,0,0,1,240,128Z"
  ],
  "dot": [
    "M128,80a48,48,0,1,0,48,48A48,48,0,0,0,128,80Zm0,60a12,12,0,1,1,12-12A12,12,0,0,1,128,140Z"
  ],
  "dots-six-vertical": [
    "M192,16H64A16,16,0,0,0,48,32V224a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V32A16,16,0,0,0,192,16ZM100,200a12,12,0,1,1,12-12A12,12,0,0,1,100,200Zm0-60a12,12,0,1,1,12-12A12,12,0,0,1,100,140Zm0-60a12,12,0,1,1,12-12A12,12,0,0,1,100,80Zm56,120a12,12,0,1,1,12-12A12,12,0,0,1,156,200Zm0-60a12,12,0,1,1,12-12A12,12,0,0,1,156,140Zm0-60a12,12,0,1,1,12-12A12,12,0,0,1,156,80Z"
  ],
  "dots-three": [
    "M224,80H32A16,16,0,0,0,16,96v64a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V96A16,16,0,0,0,224,80ZM60,140a12,12,0,1,1,12-12A12,12,0,0,1,60,140Zm68,0a12,12,0,1,1,12-12A12,12,0,0,1,128,140Zm68,0a12,12,0,1,1,12-12A12,12,0,0,1,196,140Z"
  ],
  "download": [
    "M74.34,85.66A8,8,0,0,1,85.66,74.34L120,108.69V24a8,8,0,0,1,16,0v84.69l34.34-34.35a8,8,0,0,1,11.32,11.32l-48,48a8,8,0,0,1-11.32,0ZM240,136v64a16,16,0,0,1-16,16H32a16,16,0,0,1-16-16V136a16,16,0,0,1,16-16H84.4a4,4,0,0,1,2.83,1.17L111,145A24,24,0,0,0,145,145l23.8-23.8A4,4,0,0,1,171.6,120H224A16,16,0,0,1,240,136Zm-40,32a12,12,0,1,0-12,12A12,12,0,0,0,200,168Z"
  ],
  "dropbox-logo": [
    "M188,120,128,80l55.56-37a8,8,0,0,1,8.88,0L238,73.34a8,8,0,0,1,0,13.32ZM72.44,43a8,8,0,0,0-8.88,0L18,73.34a8,8,0,0,0,0,13.32L68,120l60-40ZM238,153.34,188,120l-60,40,55.56,37a8,8,0,0,0,8.88,0L238,166.66A8,8,0,0,0,238,153.34Zm-220,0a8,8,0,0,0,0,13.32L63.56,197a8,8,0,0,0,8.88,0L128,160,68,120Zm150.61,52.95-38.37-25.58a4,4,0,0,0-4.44,0L87.41,206.29a4,4,0,0,0,0,6.65L123.56,237a8,8,0,0,0,8.88,0l36.15-24.1A4,4,0,0,0,168.59,206.29Z"
  ],
  "envelope-simple": [
    "M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48Zm-8,144H40V74.19l82.59,75.71a8,8,0,0,0,10.82,0L216,74.19V192Z"
  ],
  "eraser": [
    "M225,80.4,183.6,39a24,24,0,0,0-33.94,0L31,157.66a24,24,0,0,0,0,33.94l30.06,30.06A8,8,0,0,0,66.74,224H216a8,8,0,0,0,0-16h-84.7L225,114.34A24,24,0,0,0,225,80.4ZM213.67,103,160,156.69,107.31,104,161,50.34a8,8,0,0,1,11.32,0l41.38,41.38a8,8,0,0,1,0,11.31Z"
  ],
  "eye-slash": [
    "M96.68,57.87a4,4,0,0,1,2.08-6.6A130.13,130.13,0,0,1,128,48c34.88,0,66.57,13.26,91.66,38.35,18.83,18.83,27.3,37.62,27.65,38.41a8,8,0,0,1,0,6.5c-.35.79-8.82,19.57-27.65,38.4q-4.28,4.26-8.79,8.07a4,4,0,0,1-5.55-.36ZM213.92,210.62a8,8,0,1,1-11.84,10.76L180,197.13A127.21,127.21,0,0,1,128,208c-34.88,0-66.57-13.26-91.66-38.34C17.51,150.83,9,132.05,8.69,131.26a8,8,0,0,1,0-6.5C9,124,17.51,105.18,36.34,86.35a135,135,0,0,1,25-19.78L42.08,45.38A8,8,0,1,1,53.92,34.62Zm-65.49-48.25-52.69-58a40,40,0,0,0,52.69,58Z"
  ],
  "eye": [
    "M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,168a40,40,0,1,1,40-40A40,40,0,0,1,128,168Z"
  ],
  "fast-forward": [
    "M256,128a15.76,15.76,0,0,1-7.33,13.34L160.48,197.5A15.91,15.91,0,0,1,136,184.16v-37.3L56.48,197.5A15.91,15.91,0,0,1,32,184.16V71.84A15.91,15.91,0,0,1,56.48,58.5L136,109.14V71.84A15.91,15.91,0,0,1,160.48,58.5l88.19,56.16A15.76,15.76,0,0,1,256,128Z"
  ],
  "file-audio": [
    "M152,180a40.55,40.55,0,0,1-20,34.91A8,8,0,0,1,124,201.09a24.49,24.49,0,0,0,0-42.18A8,8,0,0,1,132,145.09,40.55,40.55,0,0,1,152,180ZM99.06,128.61a8,8,0,0,0-8.72,1.73L68.69,152H48a8,8,0,0,0-8,8v40a8,8,0,0,0,8,8H68.69l21.65,21.66A8,8,0,0,0,104,224V136A8,8,0,0,0,99.06,128.61ZM216,88V216a16,16,0,0,1-16,16H168a8,8,0,0,1,0-16h32V96H152a8,8,0,0,1-8-8V40H56v80a8,8,0,0,1-16,0V40A16,16,0,0,1,56,24h96a8,8,0,0,1,5.66,2.34l56,56A8,8,0,0,1,216,88Zm-56-8h28.69L160,51.31Z"
  ],
  "file-video": [
    "M213.66,82.34l-56-56A8,8,0,0,0,152,24H56A16,16,0,0,0,40,40v72a8,8,0,0,0,16,0V40h88V88a8,8,0,0,0,8,8h48V216h-8a8,8,0,0,0,0,16h8a16,16,0,0,0,16-16V88A8,8,0,0,0,213.66,82.34ZM160,51.31,188.69,80H160ZM155.88,145a8,8,0,0,0-8.12.22l-19.95,12.46A16,16,0,0,0,112,144H48a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h64a16,16,0,0,0,15.81-13.68l19.95,12.46A8,8,0,0,0,160,216V152A8,8,0,0,0,155.88,145ZM144,201.57l-16-10V176.43l16-10Z"
  ],
  "film-script": [
    "M200,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V40A16,16,0,0,0,200,24ZM76,188a12,12,0,1,1,12-12A12,12,0,0,1,76,188Zm0-48a12,12,0,1,1,12-12A12,12,0,0,1,76,140Zm0-48A12,12,0,1,1,88,80,12,12,0,0,1,76,92Z"
  ],
  "fire": [
    "M143.38,17.85a8,8,0,0,0-12.63,3.41l-22,60.41L84.59,58.26a8,8,0,0,0-11.93.89C51,87.53,40,116.08,40,144a88,88,0,0,0,176,0C216,84.55,165.21,36,143.38,17.85Zm40.51,135.49a57.6,57.6,0,0,1-46.56,46.55A7.65,7.65,0,0,1,136,200a8,8,0,0,1-1.32-15.89c16.57-2.79,30.63-16.85,33.44-33.45a8,8,0,0,1,15.78,2.68Z"
  ],
  "flag": [
    "M232,56V176a8,8,0,0,1-2.76,6c-15.28,13.23-29.89,18-43.82,18-18.91,0-36.57-8.74-53-16.85C105.87,170,82.79,158.61,56,179.77V224a8,8,0,0,1-16,0V56a8,8,0,0,1,2.77-6h0c36-31.18,68.31-15.21,96.79-1.12C167,62.46,190.79,74.2,218.76,50A8,8,0,0,1,232,56Z"
  ],
  "floppy-disk": [
    "M219.31,72,184,36.69A15.86,15.86,0,0,0,172.69,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V83.31A15.86,15.86,0,0,0,219.31,72ZM208,208H184V152a16,16,0,0,0-16-16H88a16,16,0,0,0-16,16v56H48V48H172.69L208,83.31ZM160,72a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h56A8,8,0,0,1,160,72Z"
  ],
  "folder": [
    "M216,72H131.31L104,44.69A15.88,15.88,0,0,0,92.69,40H40A16,16,0,0,0,24,56V200.62A15.41,15.41,0,0,0,39.39,216h177.5A15.13,15.13,0,0,0,232,200.89V88A16,16,0,0,0,216,72ZM40,56H92.69l16,16H40Z"
  ],
  "frame-corners": [
    "M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM88,192H56a8,8,0,0,1-8-8V152a8,8,0,0,1,16,0v24H88a8,8,0,0,1,0,16Zm120-88a8,8,0,0,1-16,0V80H168a8,8,0,0,1,0-16h32a8,8,0,0,1,8,8Z"
  ],
  "funnel": [
    "M227.81,66.76l-.08.09L160,139.17v55.49A16,16,0,0,1,152.87,208l-32,21.34A16,16,0,0,1,96,216V139.17L28.27,66.85l-.08-.09A16,16,0,0,1,40,40H216a16,16,0,0,1,11.84,26.76Z"
  ],
  "gear": [
    "M216,130.16q.06-2.16,0-4.32l14.92-18.64a8,8,0,0,0,1.48-7.06,107.6,107.6,0,0,0-10.88-26.25,8,8,0,0,0-6-3.93l-23.72-2.64q-1.48-1.56-3-3L186,40.54a8,8,0,0,0-3.94-6,107.29,107.29,0,0,0-26.25-10.86,8,8,0,0,0-7.06,1.48L130.16,40Q128,40,125.84,40L107.2,25.11a8,8,0,0,0-7.06-1.48A107.6,107.6,0,0,0,73.89,34.51a8,8,0,0,0-3.93,6L67.32,64.27q-1.56,1.49-3,3L40.54,70a8,8,0,0,0-6,3.94,107.71,107.71,0,0,0-10.87,26.25,8,8,0,0,0,1.49,7.06L40,125.84Q40,128,40,130.16L25.11,148.8a8,8,0,0,0-1.48,7.06,107.6,107.6,0,0,0,10.88,26.25,8,8,0,0,0,6,3.93l23.72,2.64q1.49,1.56,3,3L70,215.46a8,8,0,0,0,3.94,6,107.71,107.71,0,0,0,26.25,10.87,8,8,0,0,0,7.06-1.49L125.84,216q2.16.06,4.32,0l18.64,14.92a8,8,0,0,0,7.06,1.48,107.21,107.21,0,0,0,26.25-10.88,8,8,0,0,0,3.93-6l2.64-23.72q1.56-1.48,3-3L215.46,186a8,8,0,0,0,6-3.94,107.71,107.71,0,0,0,10.87-26.25,8,8,0,0,0-1.49-7.06ZM128,168a40,40,0,1,1,40-40A40,40,0,0,1,128,168Z"
  ],
  "google-drive-logo": [
    "M237.6,143.78,169.13,31.52A15.91,15.91,0,0,0,155.56,24H100.43a15.89,15.89,0,0,0-13.56,7.52l-.05.07L18.44,143.7a16,16,0,0,0-.33,16.42l27.32,47.82A16,16,0,0,0,59.32,216H196.67a16,16,0,0,0,13.89-8.06l27.32-47.82A15.91,15.91,0,0,0,237.6,143.78ZM219,144H172.52L137.33,85.33l22.75-37.92ZM92.53,160h70.94l24,40H68.53Zm9.6-16L128,100.88,153.87,144ZM95.91,47.41l22.76,37.92L83.47,144H37Z"
  ],
  "hand": [
    "M216,64v90.93c0,46.2-36.85,84.55-83,85.06A83.71,83.71,0,0,1,72.6,215.4C50.79,192.33,26.15,136,26.15,136a16,16,0,0,1,6.53-22.23c7.66-4,17.1-.84,21.4,6.62l21,36.44a6.09,6.09,0,0,0,6,3.09l.12,0A8.19,8.19,0,0,0,88,151.74V48a16,16,0,0,1,16.77-16c8.61.4,15.23,7.82,15.23,16.43V112a8,8,0,0,0,8.53,8,8.17,8.17,0,0,0,7.47-8.25V32a16,16,0,0,1,16.77-16c8.61.4,15.23,7.82,15.23,16.43V120a8,8,0,0,0,8.53,8,8.17,8.17,0,0,0,7.47-8.25V64.45c0-8.61,6.62-16,15.23-16.43A16,16,0,0,1,216,64Z"
  ],
  "handshake": [
    "M254.3,107.91,228.78,56.85a16,16,0,0,0-21.47-7.15L182.44,62.13,130.05,48.27a8.14,8.14,0,0,0-4.1,0L73.56,62.13,48.69,49.7a16,16,0,0,0-21.47,7.15L1.7,107.9a16,16,0,0,0,7.15,21.47l27,13.51,55.49,39.63a8.06,8.06,0,0,0,2.71,1.25l64,16a8,8,0,0,0,7.6-2.1l40-40,15.08-15.08,26.42-13.21a16,16,0,0,0,7.15-21.46Zm-54.89,33.37L165,113.72a8,8,0,0,0-10.68.61C136.51,132.27,116.66,130,104,122L147.24,80h31.81l27.21,54.41Zm-41.87,41.86L99.42,168.61l-49.2-35.14,28-56L128,64.28l9.8,2.59-45,43.68-.08.09a16,16,0,0,0,2.72,24.81c20.56,13.13,45.37,11,64.91-5L188,152.66Zm-25.72,34.8a8,8,0,0,1-7.75,6.06,8.13,8.13,0,0,1-1.95-.24L80.41,213.33a7.89,7.89,0,0,1-2.71-1.25L51.35,193.26a8,8,0,0,1,9.3-13l25.11,17.94L126,208.24A8,8,0,0,1,131.82,217.94Z"
  ],
  "hash": [
    "M116.25,112h31.5l-8,32h-31.5ZM224,48V208a16,16,0,0,1-16,16H48a16,16,0,0,1-16-16V48A16,16,0,0,1,48,32H208A16,16,0,0,1,224,48Zm-16,56a8,8,0,0,0-8-8H168.25l7.51-30.06a8,8,0,0,0-15.52-3.88L151.75,96h-31.5l7.51-30.06a8,8,0,0,0-15.52-3.88L103.75,96H64a8,8,0,0,0,0,16H99.75l-8,32H56a8,8,0,0,0,0,16H87.75l-7.51,30.06a8,8,0,0,0,5.82,9.7,8.13,8.13,0,0,0,2,.24,8,8,0,0,0,7.75-6.06L104.25,160h31.5l-7.51,30.06a8,8,0,0,0,5.82,9.7A8.13,8.13,0,0,0,136,200a8,8,0,0,0,7.75-6.06L152.25,160H192a8,8,0,0,0,0-16H156.25l8-32H200A8,8,0,0,0,208,104Z"
  ],
  "image": [
    "M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM156,88a12,12,0,1,1-12,12A12,12,0,0,1,156,88Zm60,112H40V160.69l46.34-46.35a8,8,0,0,1,11.32,0h0L165,181.66a8,8,0,0,0,11.32-11.32l-17.66-17.65L173,138.34a8,8,0,0,1,11.31,0L216,170.07V200Z"
  ],
  "images": [
    "M216,40H72A16,16,0,0,0,56,56V72H40A16,16,0,0,0,24,88V200a16,16,0,0,0,16,16H184a16,16,0,0,0,16-16V184h16a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM172,72a12,12,0,1,1-12,12A12,12,0,0,1,172,72Zm12,128H40V88H56v80a16,16,0,0,0,16,16H184Zm32-32H72V120.69l30.34-30.35a8,8,0,0,1,11.32,0L163.31,140,189,114.34a8,8,0,0,1,11.31,0L216,130.07V168Z"
  ],
  "info": [
    "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm-4,48a12,12,0,1,1-12,12A12,12,0,0,1,124,72Zm12,112a16,16,0,0,1-16-16V128a8,8,0,0,1,0-16,16,16,0,0,1,16,16v40a8,8,0,0,1,0,16Z"
  ],
  "kanban": [
    "M160,56v96a8,8,0,0,1-8,8H112a8,8,0,0,1-8-8V56a8,8,0,0,1,8-8h40A8,8,0,0,1,160,56Zm64-8H184a8,8,0,0,0-8,8v52a4,4,0,0,0,4,4h48a4,4,0,0,0,4-4V56A8,8,0,0,0,224,48Zm4,80H180a4,4,0,0,0-4,4v44a16,16,0,0,0,16,16h24a16,16,0,0,0,16-16V132A4,4,0,0,0,228,128ZM80,48H40a8,8,0,0,0-8,8v52a4,4,0,0,0,4,4H84a4,4,0,0,0,4-4V56A8,8,0,0,0,80,48Zm4,80H36a4,4,0,0,0-4,4v76a16,16,0,0,0,16,16H72a16,16,0,0,0,16-16V132A4,4,0,0,0,84,128Z"
  ],
  "layout": [
    "M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM40,56H216V96H40ZM216,200H112V112H216v88Z"
  ],
  "lightbulb-filament": [
    "M176,232a8,8,0,0,1-8,8H88a8,8,0,0,1,0-16h80A8,8,0,0,1,176,232Zm40-128a87.55,87.55,0,0,1-33.64,69.21A16.24,16.24,0,0,0,176,186v6a16,16,0,0,1-16,16H96a16,16,0,0,1-16-16v-6a16,16,0,0,0-6.23-12.66A87.59,87.59,0,0,1,40,104.49C39.74,56.83,78.26,17.14,125.88,16A88,88,0,0,1,216,104Zm-50.34,2.34a8,8,0,0,0-11.32,0L128,132.69l-26.34-26.35a8,8,0,0,0-11.32,11.32L120,147.31V184a8,8,0,0,0,16,0V147.31l29.66-29.65A8,8,0,0,0,165.66,106.34Z"
  ],
  "lightning": [
    "M213.85,125.46l-112,120a8,8,0,0,1-13.69-7l14.66-73.33L45.19,143.49a8,8,0,0,1-3-13l112-120a8,8,0,0,1,13.69,7L153.18,90.9l57.63,21.61a8,8,0,0,1,3,12.95Z"
  ],
  "link": [
    "M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM115.7,192.49a43.31,43.31,0,0,1-55-66.43l25.37-25.37a43.35,43.35,0,0,1,61.25,0,42.9,42.9,0,0,1,9.95,15.43,8,8,0,1,1-15,5.6A27.33,27.33,0,0,0,97.37,112L72,137.37a27.32,27.32,0,0,0,34.68,41.91,8,8,0,1,1,9,13.21Zm79.61-62.55-25.37,25.37A43,43,0,0,1,139.32,168h0a43.35,43.35,0,0,1-40.53-28.12,8,8,0,1,1,15-5.6A27.35,27.35,0,0,0,139.28,152h0a27.14,27.14,0,0,0,19.32-8L184,118.63a27.32,27.32,0,0,0-34.68-41.91,8,8,0,1,1-9-13.21,43.32,43.32,0,0,1,55,66.43Z"
  ],
  "list-checks": [
    "M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM117.66,149.66l-32,32a8,8,0,0,1-11.32,0l-16-16a8,8,0,0,1,11.32-11.32L80,164.69l26.34-26.35a8,8,0,0,1,11.32,11.32Zm0-64-32,32a8,8,0,0,1-11.32,0l-16-16A8,8,0,0,1,69.66,90.34L80,100.69l26.34-26.35a8,8,0,0,1,11.32,11.32ZM192,168H144a8,8,0,0,1,0-16h48a8,8,0,0,1,0,16Zm0-64H144a8,8,0,0,1,0-16h48a8,8,0,0,1,0,16Z"
  ],
  "list": [
    "M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM192,184H64a8,8,0,0,1,0-16H192a8,8,0,0,1,0,16Zm0-48H64a8,8,0,0,1,0-16H192a8,8,0,0,1,0,16Zm0-48H64a8,8,0,0,1,0-16H192a8,8,0,0,1,0,16Z"
  ],
  "lock-open": [
    "M208,80H96V56a32,32,0,0,1,32-32c15.37,0,29.2,11,32.16,25.59a8,8,0,0,0,15.68-3.18C171.32,24.15,151.2,8,128,8A48.05,48.05,0,0,0,80,56V80H48A16,16,0,0,0,32,96V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V96A16,16,0,0,0,208,80Zm-80,84a12,12,0,1,1,12-12A12,12,0,0,1,128,164Z"
  ],
  "lock": [
    "M208,80H176V56a48,48,0,0,0-96,0V80H48A16,16,0,0,0,32,96V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V96A16,16,0,0,0,208,80Zm-80,84a12,12,0,1,1,12-12A12,12,0,0,1,128,164Zm32-84H96V56a32,32,0,0,1,64,0Z"
  ],
  "magnet": [
    "M207,50.25A87.46,87.46,0,0,0,144.6,24h-.33A87.48,87.48,0,0,0,82,49.81L20.61,112a16,16,0,0,0,.06,22.56l28.66,28.66a15.92,15.92,0,0,0,11.32,4.69h.09a16,16,0,0,0,11.36-4.82L133,100.69a16.08,16.08,0,0,1,22.41-.21,15.6,15.6,0,0,1,4.73,11.19,16.89,16.89,0,0,1-4.85,12L93,183.88a16,16,0,0,0-.17,22.79l28.66,28.66a16.06,16.06,0,0,0,22.52.12L205.81,175C240.26,140.5,240.79,84.56,207,50.25ZM60.65,151.89,32,123.24,61.42,93.43,89.9,121.91ZM132.79,224l-28.68-28.65,30.13-29.13,28.49,28.48Z"
  ],
  "magnifying-glass": [
    "M168,112a56,56,0,1,1-56-56A56,56,0,0,1,168,112Zm61.66,117.66a8,8,0,0,1-11.32,0l-50.06-50.07a88,88,0,1,1,11.32-11.31l50.06,50.06A8,8,0,0,1,229.66,229.66ZM112,184a72,72,0,1,0-72-72A72.08,72.08,0,0,0,112,184Z"
  ],
  "megaphone": [
    "M200,72H160.2c-2.91-.17-53.62-3.74-101.91-44.24A16,16,0,0,0,32,40V200a16,16,0,0,0,26.29,12.25c37.77-31.68,77-40.76,93.71-43.3v31.72A16,16,0,0,0,159.12,214l11,7.33A16,16,0,0,0,194.5,212l11.77-44.36A48,48,0,0,0,200,72ZM179,207.89l0,.11-11-7.33V168h21.6ZM200,152H168V88h32a32,32,0,1,1,0,64Z"
  ],
  "metronome": [
    "M187.14,114.84l26.78-29.46a8,8,0,0,0-11.84-10.76l-20.55,22.6-17.2-54.07A15.94,15.94,0,0,0,149.08,32H106.91A15.94,15.94,0,0,0,91.66,43.15l-50.91,160A16,16,0,0,0,56,224H200a16,16,0,0,0,15.25-20.85ZM71.27,160,106.91,48h42.17l20,62.9L124.46,160Zm74.81,0,28.62-31.48,10,31.48Z"
  ],
  "milestone-diamond": [
    "M128,40L216,128L128,216L40,128Z"
  ],
  "minus": [
    "M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM184,136H72a8,8,0,0,1,0-16H184a8,8,0,0,1,0,16Z"
  ],
  "monitor-play": [
    "M168,224a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,224ZM232,64V176a24,24,0,0,1-24,24H48a24,24,0,0,1-24-24V64A24,24,0,0,1,48,40H208A24,24,0,0,1,232,64Zm-68,56a8,8,0,0,0-3.41-6.55l-40-28A8,8,0,0,0,108,92v56a8,8,0,0,0,12.59,6.55l40-28A8,8,0,0,0,164,120Z"
  ],
  "monitor": [
    "M232,64V176a24,24,0,0,1-24,24H48a24,24,0,0,1-24-24V64A24,24,0,0,1,48,40H208A24,24,0,0,1,232,64ZM160,216H96a8,8,0,0,0,0,16h64a8,8,0,0,0,0-16Z"
  ],
  "moon": [
    "M235.54,150.21a104.84,104.84,0,0,1-37,52.91A104,104,0,0,1,32,120,103.09,103.09,0,0,1,52.88,57.48a104.84,104.84,0,0,1,52.91-37,8,8,0,0,1,10,10,88.08,88.08,0,0,0,109.8,109.8,8,8,0,0,1,10,10Z"
  ],
  "music-notes": [
    "M212.92,17.71a7.89,7.89,0,0,0-6.86-1.46l-128,32A8,8,0,0,0,72,56V166.1A36,36,0,1,0,88,196V102.25l112-28V134.1A36,36,0,1,0,216,164V24A8,8,0,0,0,212.92,17.71Z"
  ],
  "note-blank": [
    "M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H156.69A15.86,15.86,0,0,0,168,219.31L219.31,168A15.86,15.86,0,0,0,224,156.69V48A16,16,0,0,0,208,32ZM160,204.69V160h44.69Z"
  ],
  "note": [
    "M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H156.69A15.92,15.92,0,0,0,168,219.31L219.31,168A15.92,15.92,0,0,0,224,156.69V48A16,16,0,0,0,208,32ZM96,88h64a8,8,0,0,1,0,16H96a8,8,0,0,1,0-16Zm32,80H96a8,8,0,0,1,0-16h32a8,8,0,0,1,0,16ZM96,136a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Zm64,68.69V160h44.7Z"
  ],
  "notebook": [
    "M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM80,208H48V48H80Zm96-56H112a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Zm0-32H112a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Z"
  ],
  "package": [
    "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.35,44L178.57,92.29l-80.35-44Zm0,88L47.65,76,81.56,57.43l80.35,44Zm88,55.85h0l-80,43.79V133.83l32-17.51V152a8,8,0,0,0,16,0V107.56l32-17.51v85.76Z"
  ],
  "paint-brush": [
    "M232,32a8,8,0,0,0-8-8c-44.08,0-89.31,49.71-114.43,82.63A60,60,0,0,0,32,164c0,30.88-19.54,44.73-20.47,45.37A8,8,0,0,0,16,224H92a60,60,0,0,0,57.37-77.57C182.3,121.31,232,76.08,232,32ZM124.42,113.55q5.14-6.66,10.09-12.55A76.23,76.23,0,0,1,155,121.49q-5.9,4.94-12.55,10.09A60.54,60.54,0,0,0,124.42,113.55Zm42.7-2.68a92.57,92.57,0,0,0-22-22c31.78-34.53,55.75-45,69.9-47.91C212.17,55.12,201.65,79.09,167.12,110.87Z"
  ],
  "palette": [
    "M200.77,53.89A103.27,103.27,0,0,0,128,24h-1.07A104,104,0,0,0,24,128c0,43,26.58,79.06,69.36,94.17A32,32,0,0,0,136,192a16,16,0,0,1,16-16h46.21a31.81,31.81,0,0,0,31.2-24.88,104.43,104.43,0,0,0,2.59-24A103.28,103.28,0,0,0,200.77,53.89ZM84,168a12,12,0,1,1,12-12A12,12,0,0,1,84,168Zm0-56a12,12,0,1,1,12-12A12,12,0,0,1,84,112Zm44-24a12,12,0,1,1,12-12A12,12,0,0,1,128,88Zm44,24a12,12,0,1,1,12-12A12,12,0,0,1,172,112Z"
  ],
  "paper-plane-tilt": [
    "M231.4,44.34s0,.1,0,.15l-58.2,191.94a15.88,15.88,0,0,1-14,11.51q-.69.06-1.38.06a15.86,15.86,0,0,1-14.42-9.15L107,164.15a4,4,0,0,1,.77-4.58l57.92-57.92a8,8,0,0,0-11.31-11.31L96.43,148.26a4,4,0,0,1-4.58.77L17.08,112.64a16,16,0,0,1,2.49-29.8l191.94-58.2.15,0A16,16,0,0,1,231.4,44.34Z"
  ],
  "paperclip": [
    "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm37.66,50.34a8,8,0,0,0-11.32,0L87.09,143A24,24,0,1,0,121,177l49.32-50.32a8,8,0,1,1,11.42,11.2l-49.37,50.38a40,40,0,1,1-56.62-56.51L143,63.09A24,24,0,1,1,177,97L109.71,165.6a8,8,0,1,1-11.42-11.2L165.6,85.71a8,8,0,0,0,.06-11.37Z"
  ],
  "path": [
    "M228,200a28,28,0,0,1-54.83,8H72a48,48,0,0,1,0-96h96a24,24,0,0,0,0-48H72a8,8,0,0,1,0-16h96a40,40,0,0,1,0,80H72a32,32,0,0,0,0,64H173.17A28,28,0,0,1,228,200Z"
  ],
  "pause": [
    "M216,48V208a16,16,0,0,1-16,16H160a16,16,0,0,1-16-16V48a16,16,0,0,1,16-16h40A16,16,0,0,1,216,48ZM96,32H56A16,16,0,0,0,40,48V208a16,16,0,0,0,16,16H96a16,16,0,0,0,16-16V48A16,16,0,0,0,96,32Z"
  ],
  "pen": [
    "M227.32,73.37,182.63,28.69a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31l83.67-83.66,3.48,13.9-36.8,36.79a8,8,0,0,0,11.31,11.32l40-40a8,8,0,0,0,2.11-7.6l-6.9-27.61L227.32,96A16,16,0,0,0,227.32,73.37ZM192,108.69,147.32,64l24-24L216,84.69Z"
  ],
  "pencil-simple": [
    "M227.31,73.37,182.63,28.68a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM192,108.68,147.31,64l24-24L216,84.68Z"
  ],
  "phase-bar": [
    "M48,104H208a24,24,0,0,1,0,48H48a24,24,0,0,1,0-48Z"
  ],
  "play": [
    "M240,128a15.74,15.74,0,0,1-7.6,13.51L88.32,229.65a16,16,0,0,1-16.2.3A15.86,15.86,0,0,1,64,216.13V39.87a15.86,15.86,0,0,1,8.12-13.82,16,16,0,0,1,16.2.3L232.4,114.49A15.74,15.74,0,0,1,240,128Z"
  ],
  "plus": [
    "M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM184,136H136v48a8,8,0,0,1-16,0V136H72a8,8,0,0,1,0-16h48V72a8,8,0,0,1,16,0v48h48a8,8,0,0,1,0,16Z"
  ],
  "presentation": [
    "M216,40H136V24a8,8,0,0,0-16,0V40H40A16,16,0,0,0,24,56V176a16,16,0,0,0,16,16H79.36L57.75,219a8,8,0,0,0,12.5,10l29.59-37h56.32l29.59,37a8,8,0,1,0,12.5-10l-21.61-27H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Z"
  ],
  "printer": [
    "M240,96v80a8,8,0,0,1-8,8H200v32a8,8,0,0,1-8,8H64a8,8,0,0,1-8-8V184H24a8,8,0,0,1-8-8V96c0-13.23,11.36-24,25.33-24H56V40a8,8,0,0,1,8-8H192a8,8,0,0,1,8,8V72h14.67C228.64,72,240,82.77,240,96ZM72,72H184V48H72Zm112,88H72v48H184Zm16-44a12,12,0,1,0-12,12A12,12,0,0,0,200,116Z"
  ],
  "push-pin": [
    "M235.33,104l-53.47,53.65c4.56,12.67,6.45,33.89-13.19,60A15.93,15.93,0,0,1,157,224c-.38,0-.75,0-1.13,0a16,16,0,0,1-11.32-4.69L96.29,171,53.66,213.66a8,8,0,0,1-11.32-11.32L85,159.71l-48.3-48.3A16,16,0,0,1,38,87.63c25.42-20.51,49.75-16.48,60.4-13.14L152,20.7a16,16,0,0,1,22.63,0l60.69,60.68A16,16,0,0,1,235.33,104Z"
  ],
  "question": [
    "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,168a12,12,0,1,1,12-12A12,12,0,0,1,128,192Zm8-48.72V144a8,8,0,0,1-16,0v-8a8,8,0,0,1,8-8c13.23,0,24-9,24-20s-10.77-20-24-20-24,9-24,20v4a8,8,0,0,1-16,0v-4c0-19.85,17.94-36,40-36s40,16.15,40,36C168,125.38,154.24,139.93,136,143.28Z"
  ],
  "repeat": [
    "M24,128A72.08,72.08,0,0,1,96,56h96V40a8,8,0,0,1,13.66-5.66l24,24a8,8,0,0,1,0,11.32l-24,24A8,8,0,0,1,192,88V72H96a56.06,56.06,0,0,0-56,56,8,8,0,0,1-16,0Zm200-8a8,8,0,0,0-8,8,56.06,56.06,0,0,1-56,56H64V168a8,8,0,0,0-13.66-5.66l-24,24a8,8,0,0,0,0,11.32l24,24A8,8,0,0,0,64,216V200h96a72.08,72.08,0,0,0,72-72A8,8,0,0,0,224,120Z"
  ],
  "rewind": [
    "M232,71.84V184.16a15.92,15.92,0,0,1-24.48,13.34L128,146.86v37.3a15.92,15.92,0,0,1-24.48,13.34L15.33,141.34a15.8,15.8,0,0,1,0-26.68L103.52,58.5A15.91,15.91,0,0,1,128,71.84v37.3L207.52,58.5A15.91,15.91,0,0,1,232,71.84Z"
  ],
  "scissors": [
    "M236.52,187.09l-143-97.87a36,36,0,1,0-14.38,17.27l21.39,21.69L79.15,149.54l0,0a35.91,35.91,0,1,0,14.38,17.27l26.91-18.41L170,198.64a32.26,32.26,0,0,0,22.7,9.37,31.52,31.52,0,0,0,4.11-.27l.28,0,36.27-6.11a8,8,0,0,0,3.19-14.5Zm-162.38-97A20,20,0,1,1,80,76,20,20,0,0,1,74.14,90.13Zm0,104A20,20,0,1,1,80,180,20,20,0,0,1,74.14,194.15Zm61-101.5L169.94,57.4a32.19,32.19,0,0,1,26.84-9.14l.28,0,36,6.07a8.21,8.21,0,0,1,6.09,4.42,8,8,0,0,1-2.67,10.12l-69.93,47.85a4,4,0,0,1-4.51,0l-26.31-18A4,4,0,0,1,135.18,92.65Z"
  ],
  "seal-check": [
    "M225.86,102.82c-3.77-3.94-7.67-8-9.14-11.57-1.36-3.27-1.44-8.69-1.52-13.94-.15-9.76-.31-20.82-8-28.51s-18.75-7.85-28.51-8c-5.25-.08-10.67-.16-13.94-1.52-3.56-1.47-7.63-5.37-11.57-9.14C146.28,23.51,138.44,16,128,16s-18.27,7.51-25.18,14.14c-3.94,3.77-8,7.67-11.57,9.14C88,40.64,82.56,40.72,77.31,40.8c-9.76.15-20.82.31-28.51,8S41,67.55,40.8,77.31c-.08,5.25-.16,10.67-1.52,13.94-1.47,3.56-5.37,7.63-9.14,11.57C23.51,109.72,16,117.56,16,128s7.51,18.27,14.14,25.18c3.77,3.94,7.67,8,9.14,11.57,1.36,3.27,1.44,8.69,1.52,13.94.15,9.76.31,20.82,8,28.51s18.75,7.85,28.51,8c5.25.08,10.67.16,13.94,1.52,3.56,1.47,7.63,5.37,11.57,9.14C109.72,232.49,117.56,240,128,240s18.27-7.51,25.18-14.14c3.94-3.77,8-7.67,11.57-9.14,3.27-1.36,8.69-1.44,13.94-1.52,9.76-.15,20.82-.31,28.51-8s7.85-18.75,8-28.51c.08-5.25.16-10.67,1.52-13.94,1.47-3.56,5.37-7.63,9.14-11.57C232.49,146.28,240,138.44,240,128S232.49,109.73,225.86,102.82Zm-52.2,6.84-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z"
  ],
  "selection": [
    "M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM104,200H72a16,16,0,0,1-16-16V152a8,8,0,0,1,16,0v32h32a8,8,0,0,1,0,16Zm0-128H72v32a8,8,0,0,1-16,0V72A16,16,0,0,1,72,56h32a8,8,0,0,1,0,16Zm96,112a16,16,0,0,1-16,16H152a8,8,0,0,1,0-16h32V152a8,8,0,0,1,16,0Zm0-80a8,8,0,0,1-16,0V72H152a8,8,0,0,1,0-16h32a16,16,0,0,1,16,16Z"
  ],
  "sidebar-simple": [
    "M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm0,160H88V56H216V200Z"
  ],
  "skip-back": [
    "M208,47.88V208.12a16,16,0,0,1-24.43,13.43L64,146.77V216a8,8,0,0,1-16,0V40a8,8,0,0,1,16,0v69.23L183.57,34.45A15.95,15.95,0,0,1,208,47.88Z"
  ],
  "skip-forward": [
    "M208,40V216a8,8,0,0,1-16,0V146.77L72.43,221.55A15.95,15.95,0,0,1,48,208.12V47.88A15.95,15.95,0,0,1,72.43,34.45L192,109.23V40a8,8,0,0,1,16,0Z"
  ],
  "sliders-horizontal": [
    "M32,80a8,8,0,0,1,8-8H77.17a28,28,0,0,1,53.66,0H216a8,8,0,0,1,0,16H130.83a28,28,0,0,1-53.66,0H40A8,8,0,0,1,32,80Zm184,88H194.83a28,28,0,0,0-53.66,0H40a8,8,0,0,0,0,16H141.17a28,28,0,0,0,53.66,0H216a8,8,0,0,0,0-16Z"
  ],
  "smiley": [
    "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM92,96a12,12,0,1,1-12,12A12,12,0,0,1,92,96Zm82.92,60c-10.29,17.79-27.39,28-46.92,28s-36.63-10.2-46.92-28a8,8,0,1,1,13.84-8c7.47,12.91,19.21,20,33.08,20s25.61-7.1,33.08-20a8,8,0,1,1,13.84,8ZM164,120a12,12,0,1,1,12-12A12,12,0,0,1,164,120Z"
  ],
  "sparkle": [
    "M208,144a15.78,15.78,0,0,1-10.42,14.94L146,178l-19,51.62a15.92,15.92,0,0,1-29.88,0L78,178l-51.62-19a15.92,15.92,0,0,1,0-29.88L78,110l19-51.62a15.92,15.92,0,0,1,29.88,0L146,110l51.62,19A15.78,15.78,0,0,1,208,144ZM152,48h16V64a8,8,0,0,0,16,0V48h16a8,8,0,0,0,0-16H184V16a8,8,0,0,0-16,0V32H152a8,8,0,0,0,0,16Zm88,32h-8V72a8,8,0,0,0-16,0v8h-8a8,8,0,0,0,0,16h8v8a8,8,0,0,0,16,0V96h8a8,8,0,0,0,0-16Z"
  ],
  "speaker-x": [
    "M245.66,146.34a8,8,0,0,1-11.32,11.32L216,139.31l-18.34,18.35a8,8,0,0,1-11.32-11.32L204.69,128l-18.35-18.34a8,8,0,0,1,11.32-11.32L216,116.69l18.34-18.35a8,8,0,0,1,11.32,11.32L227.31,128ZM60,80H32A16,16,0,0,0,16,96v64a16,16,0,0,0,16,16H60a4,4,0,0,0,4-4V84A4,4,0,0,0,60,80Zm97.15-54.15a8,8,0,0,0-10-.16l-65.57,51A4,4,0,0,0,80,79.84v96.32a4,4,0,0,0,1.55,3.15l65.57,51a8,8,0,0,0,9,.56,8.29,8.29,0,0,0,3.91-7.18V32.25A8.27,8.27,0,0,0,157.12,25.85Z"
  ],
  "squares-four": [
    "M120,56v48a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V56A16,16,0,0,1,56,40h48A16,16,0,0,1,120,56Zm80-16H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm-96,96H56a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,104,136Zm96,0H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,200,136Z"
  ],
  "star": [
    "M234.29,114.85l-45,38.83L203,211.75a16.4,16.4,0,0,1-24.5,17.82L128,198.49,77.47,229.57A16.4,16.4,0,0,1,53,211.75l13.76-58.07-45-38.83A16.46,16.46,0,0,1,31.08,86l59-4.76,22.76-55.08a16.36,16.36,0,0,1,30.27,0l22.75,55.08,59,4.76a16.46,16.46,0,0,1,9.37,28.86Z"
  ],
  "sun-horizon": [
    "M248,160a8,8,0,0,1-8,8H16a8,8,0,0,1,0-16H56.45a73.54,73.54,0,0,1-.45-8,72,72,0,0,1,144,0,73.54,73.54,0,0,1-.45,8H240A8,8,0,0,1,248,160Zm-40,32H48a8,8,0,0,0,0,16H208a8,8,0,0,0,0-16ZM80.84,59.58a8,8,0,0,0,14.32-7.16l-8-16a8,8,0,0,0-14.32,7.16ZM20.42,103.16l16,8a8,8,0,1,0,7.16-14.31l-16-8a8,8,0,1,0-7.16,14.31ZM216,112a8,8,0,0,0,3.57-.84l16-8a8,8,0,1,0-7.16-14.31l-16,8A8,8,0,0,0,216,112ZM164.42,63.16a8,8,0,0,0,10.74-3.58l8-16a8,8,0,0,0-14.32-7.16l-8,16A8,8,0,0,0,164.42,63.16Z"
  ],
  "tag": [
    "M243.31,136,144,36.69A15.86,15.86,0,0,0,132.69,32H40a8,8,0,0,0-8,8v92.69A15.86,15.86,0,0,0,36.69,144L136,243.31a16,16,0,0,0,22.63,0l84.68-84.68a16,16,0,0,0,0-22.63ZM84,96A12,12,0,1,1,96,84,12,12,0,0,1,84,96Z"
  ],
  "text-t": [
    "M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM184,96a8,8,0,0,1-16,0V88H136v88h12a8,8,0,0,1,0,16H108a8,8,0,0,1,0-16h12V88H88v8a8,8,0,0,1-16,0V80a8,8,0,0,1,8-8h96a8,8,0,0,1,8,8Z"
  ],
  "todo-dots": [
    "M98,40a30,30 0 1,0 60,0a30,30 0 1,0 -60,0ZM98,128a30,30 0 1,0 60,0a30,30 0 1,0 -60,0ZM98,216a30,30 0 1,0 60,0a30,30 0 1,0 -60,0Z"
  ],
  "trash": [
    "M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM112,168a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm0-120H96V40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8Z"
  ],
  "tray": [
    "M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32Zm0,176H48V168H76.69L96,187.32A15.89,15.89,0,0,0,107.31,192h41.38A15.86,15.86,0,0,0,160,187.31L179.31,168H208v40Z"
  ],
  "upload": [
    "M74.34,77.66a8,8,0,0,1,0-11.32l48-48a8,8,0,0,1,11.32,0l48,48a8,8,0,0,1-11.32,11.32L136,43.31V128a8,8,0,0,1-16,0V43.31L85.66,77.66A8,8,0,0,1,74.34,77.66ZM240,136v64a16,16,0,0,1-16,16H32a16,16,0,0,1-16-16V136a16,16,0,0,1,16-16h68a4,4,0,0,1,4,4v3.46c0,13.45,11,24.79,24.46,24.54A24,24,0,0,0,152,128v-4a4,4,0,0,1,4-4h68A16,16,0,0,1,240,136Zm-40,32a12,12,0,1,0-12,12A12,12,0,0,0,200,168Z"
  ],
  "user-focus": [
    "M224,40V76a8,8,0,0,1-16,0V48H180a8,8,0,0,1,0-16h36A8,8,0,0,1,224,40Zm-8,132a8,8,0,0,0-8,8v28H180a8,8,0,0,0,0,16h36a8,8,0,0,0,8-8V180A8,8,0,0,0,216,172ZM76,208H48V180a8,8,0,0,0-16,0v36a8,8,0,0,0,8,8H76a8,8,0,0,0,0-16ZM40,84a8,8,0,0,0,8-8V48H76a8,8,0,0,0,0-16H40a8,8,0,0,0-8,8V76A8,8,0,0,0,40,84Zm61,57.51A67.94,67.94,0,0,0,73.6,163.19,8,8,0,0,0,80,176h96a8,8,0,0,0,6.4-12.81A67.94,67.94,0,0,0,155,141.51a40,40,0,1,0-53.94,0Z"
  ],
  "user-sound": [
    "M198.13,202.85A8,8,0,0,1,192,216H24a8,8,0,0,1-6.12-13.15c14.94-17.78,33.52-30.41,54.17-37.17a68,68,0,1,1,71.9,0C164.6,172.44,183.18,185.07,198.13,202.85ZM196.86,61.39a8,8,0,0,0-4.22,10.5,92.26,92.26,0,0,1,0,72.22,8,8,0,1,0,14.72,6.29,108.36,108.36,0,0,0,0-84.8A8,8,0,0,0,196.86,61.39Zm39.85-8.54a8,8,0,1,0-14.7,6.3,124.43,124.43,0,0,1,0,97.7,8,8,0,1,0,14.7,6.3,140.34,140.34,0,0,0,0-110.3Z"
  ],
  "user": [
    "M230.93,220a8,8,0,0,1-6.93,4H32a8,8,0,0,1-6.92-12c15.23-26.33,38.7-45.21,66.09-54.16a72,72,0,1,1,73.66,0c27.39,8.95,50.86,27.83,66.09,54.16A8,8,0,0,1,230.93,220Z"
  ],
  "users": [
    "M164.47,195.63a8,8,0,0,1-6.7,12.37H10.23a8,8,0,0,1-6.7-12.37,95.83,95.83,0,0,1,47.22-37.71,60,60,0,1,1,66.5,0A95.83,95.83,0,0,1,164.47,195.63Zm87.91-.15a95.87,95.87,0,0,0-47.13-37.56A60,60,0,0,0,144.7,54.59a4,4,0,0,0-1.33,6A75.83,75.83,0,0,1,147,150.53a4,4,0,0,0,1.07,5.53,112.32,112.32,0,0,1,29.85,30.83,23.92,23.92,0,0,1,3.65,16.47,4,4,0,0,0,3.95,4.64h60.3a8,8,0,0,0,7.73-5.93A8.22,8.22,0,0,0,252.38,195.48Z"
  ],
  "video-camera": [
    "M192,72V184a16,16,0,0,1-16,16H32a16,16,0,0,1-16-16V72A16,16,0,0,1,32,56H176A16,16,0,0,1,192,72Zm58,.25a8.23,8.23,0,0,0-6.63,1.22L209.78,95.86A4,4,0,0,0,208,99.19v57.62a4,4,0,0,0,1.78,3.33l33.78,22.52a8,8,0,0,0,8.58.19,8.33,8.33,0,0,0,3.86-7.17V80A8,8,0,0,0,250,72.25Z"
  ],
  "warning": [
    "M236.8,188.09,149.35,36.22h0a24.76,24.76,0,0,0-42.7,0L19.2,188.09a23.51,23.51,0,0,0,0,23.72A24.35,24.35,0,0,0,40.55,224h174.9a24.35,24.35,0,0,0,21.33-12.19A23.51,23.51,0,0,0,236.8,188.09ZM120,104a8,8,0,0,1,16,0v40a8,8,0,0,1-16,0Zm8,88a12,12,0,1,1,12-12A12,12,0,0,1,128,192Z"
  ],
  "waveform": [
    "M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM72,152a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm32,32a8,8,0,0,1-16,0V72a8,8,0,0,1,16,0Zm32-16a8,8,0,0,1-16,0V88a8,8,0,0,1,16,0Zm32-16a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm32,8a8,8,0,0,1-16,0V96a8,8,0,0,1,16,0Z"
  ],
  "wrench": [
    "M232,96a72,72,0,0,1-100.94,66L79,222.22c-.12.14-.26.29-.39.42a32,32,0,0,1-45.26-45.26c.14-.13.28-.27.43-.39L94,124.94a72.07,72.07,0,0,1,83.54-98.78,8,8,0,0,1,3.93,13.19L144,80l5.66,26.35L176,112l40.65-37.52a8,8,0,0,1,13.19,3.93A72.6,72.6,0,0,1,232,96Z"
  ],
  "x": [
    "M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM181.66,170.34a8,8,0,0,1-11.32,11.32L128,139.31,85.66,181.66a8,8,0,0,1-11.32-11.32L116.69,128,74.34,85.66A8,8,0,0,1,85.66,74.34L128,116.69l42.34-42.35a8,8,0,0,1,11.32,11.32L139.31,128Z"
  ]
};
var LIGHT = {
  "airplane": [
    "M234.68,130.63,158,92.29V48a30,30,0,0,0-60,0V92.29L21.32,130.63A6,6,0,0,0,18,136v32a6,6,0,0,0,7.18,5.88L98,159.32v22.19L83.76,195.76A6,6,0,0,0,82,200v32a6,6,0,0,0,8.23,5.57L128,222.46l37.77,15.11A6,6,0,0,0,174,232V200a6,6,0,0,0-1.76-4.24L158,181.51V159.32l72.82,14.56A6,6,0,0,0,238,168V136A6,6,0,0,0,234.68,130.63ZM226,160.68l-72.82-14.56A6,6,0,0,0,146,152v32a6,6,0,0,0,1.76,4.24L162,202.49v20.65l-31.77-12.71a6,6,0,0,0-4.46,0L94,223.14V202.49l14.24-14.25A6,6,0,0,0,110,184V152a6,6,0,0,0-7.18-5.88L30,160.68v-21l76.68-38.34A6,6,0,0,0,110,96V48a18,18,0,0,1,36,0V96a6,6,0,0,0,3.32,5.37L226,139.71Z"
  ],
  "align-left": [
    "M46,40V216a6,6,0,0,1-12,0V40a6,6,0,0,1,12,0Zm20,64V64A14,14,0,0,1,80,50h96a14,14,0,0,1,14,14v40a14,14,0,0,1-14,14H80A14,14,0,0,1,66,104Zm12,0a2,2,0,0,0,2,2h96a2,2,0,0,0,2-2V64a2,2,0,0,0-2-2H80a2,2,0,0,0-2,2Zm152,48v40a14,14,0,0,1-14,14H80a14,14,0,0,1-14-14V152a14,14,0,0,1,14-14H216A14,14,0,0,1,230,152Zm-12,0a2,2,0,0,0-2-2H80a2,2,0,0,0-2,2v40a2,2,0,0,0,2,2H216a2,2,0,0,0,2-2Z"
  ],
  "archive": [
    "M224,50H32A14,14,0,0,0,18,64V88a14,14,0,0,0,14,14h2v90a14,14,0,0,0,14,14H208a14,14,0,0,0,14-14V102h2a14,14,0,0,0,14-14V64A14,14,0,0,0,224,50ZM210,192a2,2,0,0,1-2,2H48a2,2,0,0,1-2-2V102H210ZM226,88a2,2,0,0,1-2,2H32a2,2,0,0,1-2-2V64a2,2,0,0,1,2-2H224a2,2,0,0,1,2,2ZM98,136a6,6,0,0,1,6-6h48a6,6,0,0,1,0,12H104A6,6,0,0,1,98,136Z"
  ],
  "arrow-counter-clockwise": [
    "M222,128a94,94,0,0,1-92.74,94H128a93.43,93.43,0,0,1-64.5-25.65,6,6,0,1,1,8.24-8.72A82,82,0,1,0,70,70l-.19.19L39.44,98H72a6,6,0,0,1,0,12H24a6,6,0,0,1-6-6V56a6,6,0,0,1,12,0V90.34L61.63,61.4A94,94,0,0,1,222,128Z"
  ],
  "arrow-down": [
    "M204.24,148.24l-72,72a6,6,0,0,1-8.48,0l-72-72a6,6,0,0,1,8.48-8.48L122,201.51V40a6,6,0,0,1,12,0V201.51l61.76-61.75a6,6,0,0,1,8.48,8.48Z"
  ],
  "arrow-square-out": [
    "M222,104a6,6,0,0,1-12,0V54.49l-69.75,69.75a6,6,0,0,1-8.48-8.48L201.51,46H152a6,6,0,0,1,0-12h64a6,6,0,0,1,6,6Zm-38,26a6,6,0,0,0-6,6v72a2,2,0,0,1-2,2H48a2,2,0,0,1-2-2V80a2,2,0,0,1,2-2h72a6,6,0,0,0,0-12H48A14,14,0,0,0,34,80V208a14,14,0,0,0,14,14H176a14,14,0,0,0,14-14V136A6,6,0,0,0,184,130Z"
  ],
  "arrow-up": [
    "M204.24,116.24a6,6,0,0,1-8.48,0L134,54.49V216a6,6,0,0,1-12,0V54.49L60.24,116.24a6,6,0,0,1-8.48-8.48l72-72a6,6,0,0,1,8.48,0l72,72A6,6,0,0,1,204.24,116.24Z"
  ],
  "arrows-clockwise": [
    "M222,48V96a6,6,0,0,1-6,6H168a6,6,0,0,1,0-12h33.52L183.47,72a81.51,81.51,0,0,0-57.53-24h-.46A81.5,81.5,0,0,0,68.19,71.28a6,6,0,1,1-8.38-8.58,93.38,93.38,0,0,1,65.67-26.76H126a93.45,93.45,0,0,1,66,27.53l18,18V48a6,6,0,0,1,12,0ZM187.81,184.72a81.5,81.5,0,0,1-57.29,23.34h-.46a81.51,81.51,0,0,1-57.53-24L54.48,166H88a6,6,0,0,0,0-12H40a6,6,0,0,0-6,6v48a6,6,0,0,0,12,0V174.48l18,18.05a93.45,93.45,0,0,0,66,27.53h.52a93.38,93.38,0,0,0,65.67-26.76,6,6,0,1,0-8.38-8.58Z"
  ],
  "arrows-down-up": [
    "M116.24,171.76a6,6,0,0,1,0,8.48l-32,32a6,6,0,0,1-8.48,0l-32-32a6,6,0,0,1,8.48-8.48L74,193.51V48a6,6,0,0,1,12,0V193.51l21.76-21.75A6,6,0,0,1,116.24,171.76Zm96-96-32-32a6,6,0,0,0-8.48,0l-32,32a6,6,0,0,0,8.48,8.48L170,62.49V208a6,6,0,0,0,12,0V62.49l21.76,21.75a6,6,0,0,0,8.48-8.48Z"
  ],
  "arrows-left-right": [
    "M212.24,171.76a6,6,0,0,1,0,8.48l-32,32a6,6,0,0,1-8.48-8.48L193.51,182H48a6,6,0,0,1,0-12H193.51l-21.75-21.76a6,6,0,0,1,8.48-8.48ZM75.76,116.24a6,6,0,0,0,8.48-8.48L62.49,86H208a6,6,0,0,0,0-12H62.49L84.24,52.24a6,6,0,0,0-8.48-8.48l-32,32a6,6,0,0,0,0,8.48Z"
  ],
  "bell": [
    "M220.07,176.94C214.41,167.2,206,139.73,206,104a78,78,0,1,0-156,0c0,35.74-8.42,63.2-14.08,72.94A14,14,0,0,0,48,198H90.48a38,38,0,0,0,75,0H208a14,14,0,0,0,12.06-21.06ZM128,218a26,26,0,0,1-25.29-20h50.58A26,26,0,0,1,128,218Zm81.71-33a1.9,1.9,0,0,1-1.7,1H48a1.9,1.9,0,0,1-1.7-1,2,2,0,0,1,0-2C53.87,170,62,139.69,62,104a66,66,0,1,1,132,0c0,35.68,8.14,65.95,15.71,79A2,2,0,0,1,209.71,185Z"
  ],
  "box-arrow-down": [
    "M221.37,69.32l-16-32A6,6,0,0,0,200,34H56a6,6,0,0,0-5.37,3.32l-16,32A6.07,6.07,0,0,0,34,72V208a14,14,0,0,0,14,14H208a14,14,0,0,0,14-14V72A6.07,6.07,0,0,0,221.37,69.32ZM59.71,46H196.29l10,20H49.71ZM208,210H48a2,2,0,0,1-2-2V78H210V208A2,2,0,0,1,208,210Zm-43.76-62.24a6,6,0,0,1,0,8.48l-32,32a6,6,0,0,1-8.48,0l-32-32a6,6,0,0,1,8.48-8.48L122,169.51V104a6,6,0,0,1,12,0v65.51l21.76-21.75A6,6,0,0,1,164.24,147.76Z"
  ],
  "buildings": [
    "M240,210H222V96a14,14,0,0,0-14-14H142V32a14,14,0,0,0-21.77-11.64l-80,53.33A14,14,0,0,0,34,85.34V210H16a6,6,0,0,0,0,12H240a6,6,0,0,0,0-12ZM208,94a2,2,0,0,1,2,2V210H142V94ZM46,85.34a2,2,0,0,1,.89-1.66l80-53.34A2,2,0,0,1,130,32V210H46ZM110,112v16a6,6,0,0,1-12,0V112a6,6,0,0,1,12,0Zm-32,0v16a6,6,0,0,1-12,0V112a6,6,0,0,1,12,0Zm0,56v16a6,6,0,0,1-12,0V168a6,6,0,0,1,12,0Zm32,0v16a6,6,0,0,1-12,0V168a6,6,0,0,1,12,0Z"
  ],
  "calendar-blank": [
    "M208,34H182V24a6,6,0,0,0-12,0V34H86V24a6,6,0,0,0-12,0V34H48A14,14,0,0,0,34,48V208a14,14,0,0,0,14,14H208a14,14,0,0,0,14-14V48A14,14,0,0,0,208,34ZM48,46H74V56a6,6,0,0,0,12,0V46h84V56a6,6,0,0,0,12,0V46h26a2,2,0,0,1,2,2V82H46V48A2,2,0,0,1,48,46ZM208,210H48a2,2,0,0,1-2-2V94H210V208A2,2,0,0,1,208,210Z"
  ],
  "caret-double-left": [
    "M204.24,203.76a6,6,0,1,1-8.48,8.48l-80-80a6,6,0,0,1,0-8.48l80-80a6,6,0,0,1,8.48,8.48L128.49,128ZM48.49,128l75.75-75.76a6,6,0,0,0-8.48-8.48l-80,80a6,6,0,0,0,0,8.48l80,80a6,6,0,1,0,8.48-8.48Z"
  ],
  "caret-double-right": [
    "M140.24,132.24l-80,80a6,6,0,0,1-8.48-8.48L127.51,128,51.76,52.24a6,6,0,0,1,8.48-8.48l80,80A6,6,0,0,1,140.24,132.24Zm80-8.48-80-80a6,6,0,0,0-8.48,8.48L207.51,128l-75.75,75.76a6,6,0,1,0,8.48,8.48l80-80A6,6,0,0,0,220.24,123.76Z"
  ],
  "caret-down": [
    "M212.24,100.24l-80,80a6,6,0,0,1-8.48,0l-80-80a6,6,0,0,1,8.48-8.48L128,167.51l75.76-75.75a6,6,0,0,1,8.48,8.48Z"
  ],
  "caret-left": [
    "M164.24,203.76a6,6,0,1,1-8.48,8.48l-80-80a6,6,0,0,1,0-8.48l80-80a6,6,0,0,1,8.48,8.48L88.49,128Z"
  ],
  "caret-right": [
    "M180.24,132.24l-80,80a6,6,0,0,1-8.48-8.48L167.51,128,91.76,52.24a6,6,0,0,1,8.48-8.48l80,80A6,6,0,0,1,180.24,132.24Z"
  ],
  "caret-up": [
    "M212.24,164.24a6,6,0,0,1-8.48,0L128,88.49,52.24,164.24a6,6,0,0,1-8.48-8.48l80-80a6,6,0,0,1,8.48,0l80,80A6,6,0,0,1,212.24,164.24Z"
  ],
  "chart-bar-horizontal": [
    "M224,98H182V56a6,6,0,0,0-6-6H54V40a6,6,0,0,0-12,0V216a6,6,0,0,0,12,0V206h90a6,6,0,0,0,6-6V158h74a6,6,0,0,0,6-6V104A6,6,0,0,0,224,98ZM170,62V98H54V62ZM138,194H54V158h84Zm80-48H54V110H218Z"
  ],
  "chart-line": [
    "M230,208a6,6,0,0,1-6,6H32a6,6,0,0,1-6-6V48a6,6,0,0,1,12,0v98.78l54.05-47.3a6,6,0,0,1,7.55-.28l60.11,45.08,60.34-52.8a6,6,0,0,1,7.9,9l-64,56a6,6,0,0,1-7.55.28L96.29,111.72,38,162.72V202H224A6,6,0,0,1,230,208Z"
  ],
  "check": [
    "M228.24,76.24l-128,128a6,6,0,0,1-8.48,0l-56-56a6,6,0,0,1,8.48-8.48L96,191.51,219.76,67.76a6,6,0,0,1,8.48,8.48Z"
  ],
  "circle": [
    "M128,26A102,102,0,1,0,230,128,102.12,102.12,0,0,0,128,26Zm0,192a90,90,0,1,1,90-90A90.1,90.1,0,0,1,128,218Z"
  ],
  "clipboard-text": [
    "M166,152a6,6,0,0,1-6,6H96a6,6,0,0,1,0-12h64A6,6,0,0,1,166,152Zm-6-38H96a6,6,0,0,0,0,12h64a6,6,0,0,0,0-12Zm54-66V216a14,14,0,0,1-14,14H56a14,14,0,0,1-14-14V48A14,14,0,0,1,56,34H93.17a45.91,45.91,0,0,1,69.66,0H200A14,14,0,0,1,214,48ZM94,64v2h68V64a34,34,0,0,0-68,0ZM202,48a2,2,0,0,0-2-2H170.33A45.77,45.77,0,0,1,174,64v8a6,6,0,0,1-6,6H88a6,6,0,0,1-6-6V64a45.77,45.77,0,0,1,3.67-18H56a2,2,0,0,0-2,2V216a2,2,0,0,0,2,2H200a2,2,0,0,0,2-2Z"
  ],
  "clipboard": [
    "M214,48V216a14,14,0,0,1-14,14H56a14,14,0,0,1-14-14V48A14,14,0,0,1,56,34H93.17a45.91,45.91,0,0,1,69.66,0H200A14,14,0,0,1,214,48ZM94,64v2h68V64a34,34,0,0,0-68,0ZM202,48a2,2,0,0,0-2-2H170.33A45.77,45.77,0,0,1,174,64v8a6,6,0,0,1-6,6H88a6,6,0,0,1-6-6V64a45.77,45.77,0,0,1,3.67-18H56a2,2,0,0,0-2,2V216a2,2,0,0,0,2,2H200a2,2,0,0,0,2-2Z"
  ],
  "clock-afternoon": [
    "M128,26A102,102,0,1,0,230,128,102.12,102.12,0,0,0,128,26Zm0,192a90,90,0,1,1,90-90A90.1,90.1,0,0,1,128,218Zm62-90a6,6,0,0,1-6,6H142.49l29.75,29.76a6,6,0,1,1-8.48,8.48l-40-40A6,6,0,0,1,128,122h56A6,6,0,0,1,190,128Z"
  ],
  "clock": [
    "M128,26A102,102,0,1,0,230,128,102.12,102.12,0,0,0,128,26Zm0,192a90,90,0,1,1,90-90A90.1,90.1,0,0,1,128,218Zm62-90a6,6,0,0,1-6,6H128a6,6,0,0,1-6-6V72a6,6,0,0,1,12,0v50h50A6,6,0,0,1,190,128Z"
  ],
  "cloud-arrow-up": [
    "M188.24,164.24a6,6,0,0,1-8.48,0L158,142.49V208a6,6,0,0,1-12,0V142.49l-21.76,21.75a6,6,0,0,1-8.48-8.48l32-32a6,6,0,0,1,8.48,0l32,32A6,6,0,0,1,188.24,164.24ZM160,42A86.1,86.1,0,0,0,82.43,90.88,62,62,0,1,0,72,214h40a6,6,0,0,0,0-12H72a50,50,0,0,1,0-100,50.68,50.68,0,0,1,5.91.36A85.54,85.54,0,0,0,74,128a6,6,0,0,0,12,0,74,74,0,1,1,103.6,67.85,6,6,0,0,0,4.8,11A86,86,0,0,0,160,42Z"
  ],
  "copy-simple": [
    "M184,66H40a6,6,0,0,0-6,6V216a6,6,0,0,0,6,6H184a6,6,0,0,0,6-6V72A6,6,0,0,0,184,66Zm-6,144H46V78H178ZM222,40V184a6,6,0,0,1-12,0V46H72a6,6,0,0,1,0-12H216A6,6,0,0,1,222,40Z"
  ],
  "copy": [
    "M216,34H88a6,6,0,0,0-6,6V82H40a6,6,0,0,0-6,6V216a6,6,0,0,0,6,6H168a6,6,0,0,0,6-6V174h42a6,6,0,0,0,6-6V40A6,6,0,0,0,216,34ZM162,210H46V94H162Zm48-48H174V88a6,6,0,0,0-6-6H94V46H210Z"
  ],
  "cube": [
    "M222.72,67.9l-88-48.17a13.9,13.9,0,0,0-13.44,0l-88,48.18A14,14,0,0,0,26,80.18v95.64a14,14,0,0,0,7.28,12.27l88,48.18a13.92,13.92,0,0,0,13.44,0l88-48.18A14,14,0,0,0,230,175.82V80.18A14,14,0,0,0,222.72,67.9ZM127,30.25a2,2,0,0,1,1.92,0L212.51,76,128,122.24,43.49,76ZM39,177.57a2,2,0,0,1-1-1.75V86.66l84,46V223Zm177.92,0L134,223V132.64l84-46v89.16A2,2,0,0,1,217,177.57Z"
  ],
  "device-mobile": [
    "M176,18H80A22,22,0,0,0,58,40V216a22,22,0,0,0,22,22h96a22,22,0,0,0,22-22V40A22,22,0,0,0,176,18ZM70,62H186V194H70ZM80,30h96a10,10,0,0,1,10,10V50H70V40A10,10,0,0,1,80,30Zm96,196H80a10,10,0,0,1-10-10V206H186v10A10,10,0,0,1,176,226Z"
  ],
  "diamond": [
    "M233.92,118.14,137.86,22.08a14,14,0,0,0-19.72,0L22.08,118.14a14,14,0,0,0,0,19.72l96.06,96.06h0a14,14,0,0,0,19.72,0l96-96.06a13.94,13.94,0,0,0,0-19.72Zm-8.49,11.24-96.05,96.06a2,2,0,0,1-2.76,0L30.57,129.38a2,2,0,0,1,0-2.76l96.05-96.06a2,2,0,0,1,2.76,0l96.05,96.06a2,2,0,0,1,0,2.76Z"
  ],
  "dot": [
    "M138,128a10,10,0,1,1-10-10A10,10,0,0,1,138,128Z"
  ],
  "dots-six-vertical": [
    "M102,60A10,10,0,1,1,92,50,10,10,0,0,1,102,60Zm62,10a10,10,0,1,0-10-10A10,10,0,0,0,164,70ZM92,118a10,10,0,1,0,10,10A10,10,0,0,0,92,118Zm72,0a10,10,0,1,0,10,10A10,10,0,0,0,164,118ZM92,186a10,10,0,1,0,10,10A10,10,0,0,0,92,186Zm72,0a10,10,0,1,0,10,10A10,10,0,0,0,164,186Z"
  ],
  "dots-three": [
    "M138,128a10,10,0,1,1-10-10A10,10,0,0,1,138,128ZM60,118a10,10,0,1,0,10,10A10,10,0,0,0,60,118Zm136,0a10,10,0,1,0,10,10A10,10,0,0,0,196,118Z"
  ],
  "eye": [
    "M245.48,125.57c-.34-.78-8.66-19.23-27.24-37.81C201,70.54,171.38,50,128,50S55,70.54,37.76,87.76c-18.58,18.58-26.9,37-27.24,37.81a6,6,0,0,0,0,4.88c.34.77,8.66,19.22,27.24,37.8C55,185.47,84.62,206,128,206s73-20.53,90.24-37.75c18.58-18.58,26.9-37,27.24-37.8A6,6,0,0,0,245.48,125.57ZM128,194c-31.38,0-58.78-11.42-81.45-33.93A134.77,134.77,0,0,1,22.69,128,134.56,134.56,0,0,1,46.55,95.94C69.22,73.42,96.62,62,128,62s58.78,11.42,81.45,33.94A134.56,134.56,0,0,1,233.31,128C226.94,140.21,195,194,128,194Zm0-112a46,46,0,1,0,46,46A46.06,46.06,0,0,0,128,82Zm0,80a34,34,0,1,1,34-34A34,34,0,0,1,128,162Z"
  ],
  "fire": [
    "M181.92,153A55.58,55.58,0,0,1,137,197.92a7,7,0,0,1-1,.08,6,6,0,0,1-1-11.92c17.38-2.92,32.13-17.68,35.08-35.08a6,6,0,1,1,11.84,2ZM214,144a86,86,0,0,1-172,0c0-27.47,10.85-55.61,32.25-83.64a6,6,0,0,1,9-.67l26.34,25.56,23.09-63.31a6,6,0,0,1,9.47-2.56C163.72,37.33,214,85.4,214,144Zm-12,0c0-48.4-38.65-89.84-61.07-109.8L117.64,98.06a6,6,0,0,1-9.82,2.25l-28-27.22C62.67,97.13,54,121,54,144a74,74,0,0,0,148,0Z"
  ],
  "flag": [
    "M44.08,51.37A6,6,0,0,0,42,55.9V224a6,6,0,0,0,12,0V178.78c28.08-22.79,51.88-11,79.34,2.57,16.12,8,33.49,16.58,52,16.58,13.57,0,27.76-4.6,42.56-17.42A6,6,0,0,0,230,176V55.9a6,6,0,0,0-9.93-4.54c-29,25.12-53.28,13.09-81.41-.84C110.77,36.71,79,21.16,44.08,51.37ZM218,173.17c-28.08,22.8-51.88,11-79.34-2.58C113.4,158.08,85.09,144.07,54,164V58.72c28.08-22.8,51.88-11,79.34,2.56C158.6,73.79,186.91,87.8,218,67.91Z"
  ],
  "floppy-disk": [
    "M217.9,73.42,182.58,38.1a13.9,13.9,0,0,0-9.89-4.1H48A14,14,0,0,0,34,48V208a14,14,0,0,0,14,14H208a14,14,0,0,0,14-14V83.31A13.9,13.9,0,0,0,217.9,73.42ZM170,210H86V152a2,2,0,0,1,2-2h80a2,2,0,0,1,2,2Zm40-2a2,2,0,0,1-2,2H182V152a14,14,0,0,0-14-14H88a14,14,0,0,0-14,14v58H48a2,2,0,0,1-2-2V48a2,2,0,0,1,2-2H172.69a2,2,0,0,1,1.41.58L209.42,81.9a2,2,0,0,1,.58,1.41ZM158,72a6,6,0,0,1-6,6H96a6,6,0,0,1,0-12h56A6,6,0,0,1,158,72Z"
  ],
  "funnel": [
    "M228.77,50.34A13.8,13.8,0,0,0,216,42H40A14,14,0,0,0,29.67,65.42l.06.07L98,138.38V216a14,14,0,0,0,21.77,11.64l32-21.33A14,14,0,0,0,158,194.66V138.38l68.33-73A13.82,13.82,0,0,0,228.77,50.34Zm-11.26,6.94L147.62,131.9A6,6,0,0,0,146,136v58.66a2,2,0,0,1-.89,1.67l-32,21.33A2,2,0,0,1,110,216V136a6,6,0,0,0-1.62-4.1L38.53,57.32A2,2,0,0,1,40,54H216a1.9,1.9,0,0,1,1.83,1.19A1.86,1.86,0,0,1,217.51,57.28Z"
  ],
  "gear": [
    "M128,82a46,46,0,1,0,46,46A46.06,46.06,0,0,0,128,82Zm0,80a34,34,0,1,1,34-34A34,34,0,0,1,128,162ZM214,130.84c.06-1.89.06-3.79,0-5.68L229.33,106a6,6,0,0,0,1.11-5.29A105.34,105.34,0,0,0,219.76,74.9a6,6,0,0,0-4.53-3l-24.45-2.71q-1.93-2.07-4-4l-2.72-24.46a6,6,0,0,0-3-4.53,105.65,105.65,0,0,0-25.77-10.66A6,6,0,0,0,150,26.68l-19.2,15.37c-1.89-.06-3.79-.06-5.68,0L106,26.67a6,6,0,0,0-5.29-1.11A105.34,105.34,0,0,0,74.9,36.24a6,6,0,0,0-3,4.53L69.23,65.22q-2.07,1.94-4,4L40.76,72a6,6,0,0,0-4.53,3,105.65,105.65,0,0,0-10.66,25.77A6,6,0,0,0,26.68,106l15.37,19.2c-.06,1.89-.06,3.79,0,5.68L26.67,150.05a6,6,0,0,0-1.11,5.29A105.34,105.34,0,0,0,36.24,181.1a6,6,0,0,0,4.53,3l24.45,2.71q1.94,2.07,4,4L72,215.24a6,6,0,0,0,3,4.53,105.65,105.65,0,0,0,25.77,10.66,6,6,0,0,0,5.29-1.11L125.16,214c1.89.06,3.79.06,5.68,0l19.21,15.38a6,6,0,0,0,3.75,1.31,6.2,6.2,0,0,0,1.54-.2,105.34,105.34,0,0,0,25.76-10.68,6,6,0,0,0,3-4.53l2.71-24.45q2.07-1.93,4-4l24.46-2.72a6,6,0,0,0,4.53-3,105.49,105.49,0,0,0,10.66-25.77,6,6,0,0,0-1.11-5.29Zm-3.1,41.63-23.64,2.63a6,6,0,0,0-3.82,2,75.14,75.14,0,0,1-6.31,6.31,6,6,0,0,0-2,3.82l-2.63,23.63A94.28,94.28,0,0,1,155.14,218l-18.57-14.86a6,6,0,0,0-3.75-1.31h-.36a78.07,78.07,0,0,1-8.92,0,6,6,0,0,0-4.11,1.3L100.87,218a94.13,94.13,0,0,1-17.34-7.17L80.9,187.21a6,6,0,0,0-2-3.82,75.14,75.14,0,0,1-6.31-6.31,6,6,0,0,0-3.82-2l-23.63-2.63A94.28,94.28,0,0,1,38,155.14l14.86-18.57a6,6,0,0,0,1.3-4.11,78.07,78.07,0,0,1,0-8.92,6,6,0,0,0-1.3-4.11L38,100.87a94.13,94.13,0,0,1,7.17-17.34L68.79,80.9a6,6,0,0,0,3.82-2,75.14,75.14,0,0,1,6.31-6.31,6,6,0,0,0,2-3.82l2.63-23.63A94.28,94.28,0,0,1,100.86,38l18.57,14.86a6,6,0,0,0,4.11,1.3,78.07,78.07,0,0,1,8.92,0,6,6,0,0,0,4.11-1.3L155.13,38a94.13,94.13,0,0,1,17.34,7.17l2.63,23.64a6,6,0,0,0,2,3.82,75.14,75.14,0,0,1,6.31,6.31,6,6,0,0,0,3.82,2l23.63,2.63A94.28,94.28,0,0,1,218,100.86l-14.86,18.57a6,6,0,0,0-1.3,4.11,78.07,78.07,0,0,1,0,8.92,6,6,0,0,0,1.3,4.11L218,155.13A94.13,94.13,0,0,1,210.85,172.47Z"
  ],
  "globe": [
    "M128,26A102,102,0,1,0,230,128,102.12,102.12,0,0,0,128,26Zm81.57,64H169.19a132.58,132.58,0,0,0-25.73-50.67A90.29,90.29,0,0,1,209.57,90ZM218,128a89.7,89.7,0,0,1-3.83,26H171.81a155.43,155.43,0,0,0,0-52h42.36A89.7,89.7,0,0,1,218,128Zm-90,87.83a110,110,0,0,1-15.19-19.45A124.24,124.24,0,0,1,99.35,166h57.3a124.24,124.24,0,0,1-13.46,30.38A110,110,0,0,1,128,215.83ZM96.45,154a139.18,139.18,0,0,1,0-52h63.1a139.18,139.18,0,0,1,0,52ZM38,128a89.7,89.7,0,0,1,3.83-26H84.19a155.43,155.43,0,0,0,0,52H41.83A89.7,89.7,0,0,1,38,128Zm90-87.83a110,110,0,0,1,15.19,19.45A124.24,124.24,0,0,1,156.65,90H99.35a124.24,124.24,0,0,1,13.46-30.38A110,110,0,0,1,128,40.17Zm-15.46-.84A132.58,132.58,0,0,0,86.81,90H46.43A90.29,90.29,0,0,1,112.54,39.33ZM46.43,166H86.81a132.58,132.58,0,0,0,25.73,50.67A90.29,90.29,0,0,1,46.43,166Zm97,50.67A132.58,132.58,0,0,0,169.19,166h40.38A90.29,90.29,0,0,1,143.46,216.67Z"
  ],
  "handshake": [
    "M252.51,108.8,227,57.75a14,14,0,0,0-18.78-6.27L182.66,64.26,129.53,50.2a6.1,6.1,0,0,0-3.06,0L73.34,64.26,47.79,51.48A14,14,0,0,0,29,57.75L3.49,108.8a14,14,0,0,0,6.26,18.78L36.9,141.16l55.61,39.72a6,6,0,0,0,2,.94l64,16A6.08,6.08,0,0,0,160,198a6,6,0,0,0,4.24-1.76l55.31-55.31,26.7-13.35a14,14,0,0,0,6.26-18.78Zm-53,35.16-35.8-28.68a6,6,0,0,0-8,.45c-18.65,18.79-39.5,16.42-52.79,7.92a2,2,0,0,1-.94-1.5,1.9,1.9,0,0,1,.51-1.55L146.43,78h33.86l28.41,56.82ZM14.11,115.69a2,2,0,0,1,.11-1.52L39.74,63.11a2,2,0,0,1,1.8-1.1,2,2,0,0,1,.89.21l22.21,11.1L37.32,128l-22.21-11.1A2,2,0,0,1,14.11,115.69Zm144.05,69.67-59.6-14.9L47.66,134.1,76.84,75.75,128,62.21l14.8,3.92a5.92,5.92,0,0,0-3,1.57L94.1,112.05a14,14,0,0,0,2.39,21.72c20.22,12.92,44.75,10.49,63.8-5.89L191,152.5Zm83.73-69.67a2,2,0,0,1-1,1.16L218.68,128,191.36,73.32l22.21-11.1a2,2,0,0,1,1.53-.11,2,2,0,0,1,1.16,1l25.52,51.06A2,2,0,0,1,241.89,115.69Zm-112,101.76a6,6,0,0,1-7.27,4.37L80.89,211.39a5.88,5.88,0,0,1-2-.94L52.52,191.64a6,6,0,1,1,7-9.77L84.91,200l40.61,10.15A6,6,0,0,1,129.88,217.45Z"
  ],
  "hash": [
    "M224,90H173l8.89-48.93a6,6,0,1,0-11.8-2.14L160.81,90H109l8.89-48.93a6,6,0,0,0-11.8-2.14L96.81,90H48a6,6,0,0,0,0,12H94.63l-9.46,52H32a6,6,0,0,0,0,12H83L74.1,214.93a6,6,0,0,0,4.83,7A5.64,5.64,0,0,0,80,222a6,6,0,0,0,5.89-4.93L95.19,166H147l-8.89,48.93a6,6,0,0,0,4.83,7,5.64,5.64,0,0,0,1.08.1,6,6,0,0,0,5.89-4.93L159.19,166H208a6,6,0,0,0,0-12H161.37l9.46-52H224a6,6,0,0,0,0-12Zm-74.83,64H97.37l9.46-52h51.8Z"
  ],
  "info": [
    "M142,176a6,6,0,0,1-6,6,14,14,0,0,1-14-14V128a2,2,0,0,0-2-2,6,6,0,0,1,0-12,14,14,0,0,1,14,14v40a2,2,0,0,0,2,2A6,6,0,0,1,142,176ZM124,94a10,10,0,1,0-10-10A10,10,0,0,0,124,94Zm106,34A102,102,0,1,1,128,26,102.12,102.12,0,0,1,230,128Zm-12,0a90,90,0,1,0-90,90A90.1,90.1,0,0,0,218,128Z"
  ],
  "kanban": [
    "M216,50H40a6,6,0,0,0-6,6V208a14,14,0,0,0,14,14H88a14,14,0,0,0,14-14V158h52v18a14,14,0,0,0,14,14h40a14,14,0,0,0,14-14V56A6,6,0,0,0,216,50Zm-6,64H166V62h44ZM90,62v52H46V62Zm0,146a2,2,0,0,1-2,2H48a2,2,0,0,1-2-2V126H90Zm12-62V62h52v84Zm106,32H168a2,2,0,0,1-2-2V126h44v50A2,2,0,0,1,208,178Z"
  ],
  "layout": [
    "M216,42H40A14,14,0,0,0,26,56V200a14,14,0,0,0,14,14H216a14,14,0,0,0,14-14V56A14,14,0,0,0,216,42ZM40,54H216a2,2,0,0,1,2,2V98H38V56A2,2,0,0,1,40,54ZM38,200V110H98v92H40A2,2,0,0,1,38,200Zm178,2H110V110H218v90A2,2,0,0,1,216,202Z"
  ],
  "lightbulb-filament": [
    "M174,232a6,6,0,0,1-6,6H88a6,6,0,0,1,0-12h80A6,6,0,0,1,174,232Zm40-128a85.56,85.56,0,0,1-32.88,67.64A18.23,18.23,0,0,0,174,186v6a14,14,0,0,1-14,14H96a14,14,0,0,1-14-14v-6a18,18,0,0,0-7-14.23h0a85.59,85.59,0,0,1-33-67.25C41.74,57.91,79.39,19.12,125.93,18A86,86,0,0,1,214,104Zm-12,0a74,74,0,0,0-75.79-74C86.17,31,53.78,64.34,54,104.42a73.67,73.67,0,0,0,28.4,57.87A29.92,29.92,0,0,1,94,186v6a2,2,0,0,0,2,2h26V146.49L91.76,116.24a6,6,0,0,1,8.48-8.48L128,135.52l27.76-27.76a6,6,0,0,1,8.48,8.48L134,146.49V194h26a2,2,0,0,0,2-2v-6a30.18,30.18,0,0,1,11.7-23.78A73.59,73.59,0,0,0,202,104Z"
  ],
  "lightning": [
    "M213.84,118.63a6,6,0,0,0-3.73-4.25L150.88,92.17l15-75a6,6,0,0,0-10.27-5.27l-112,120a6,6,0,0,0,2.28,9.71l59.23,22.21-15,75a6,6,0,0,0,3.14,6.52A6.07,6.07,0,0,0,96,246a6,6,0,0,0,4.39-1.91l112-120A6,6,0,0,0,213.84,118.63ZM106,220.46l11.85-59.28a6,6,0,0,0-3.77-6.8l-55.6-20.85,91.46-98L138.12,94.82a6,6,0,0,0,3.77,6.8l55.6,20.85Z"
  ],
  "list-checks": [
    "M222,128a6,6,0,0,1-6,6H128a6,6,0,0,1,0-12h88A6,6,0,0,1,222,128ZM128,70h88a6,6,0,0,0,0-12H128a6,6,0,0,0,0,12Zm88,116H128a6,6,0,0,0,0,12h88a6,6,0,0,0,0-12ZM83.76,43.76,56,71.51,44.24,59.76a6,6,0,0,0-8.48,8.48l16,16a6,6,0,0,0,8.48,0l32-32a6,6,0,0,0-8.48-8.48Zm0,64L56,135.51,44.24,123.76a6,6,0,1,0-8.48,8.48l16,16a6,6,0,0,0,8.48,0l32-32a6,6,0,0,0-8.48-8.48Zm0,64L56,199.51,44.24,187.76a6,6,0,0,0-8.48,8.48l16,16a6,6,0,0,0,8.48,0l32-32a6,6,0,0,0-8.48-8.48Z"
  ],
  "list": [
    "M222,128a6,6,0,0,1-6,6H40a6,6,0,0,1,0-12H216A6,6,0,0,1,222,128ZM40,70H216a6,6,0,0,0,0-12H40a6,6,0,0,0,0,12ZM216,186H40a6,6,0,0,0,0,12H216a6,6,0,0,0,0-12Z"
  ],
  "lock-open": [
    "M208,82H94V56a34,34,0,0,1,34-34c16.3,0,31,11.69,34.12,27.19a6,6,0,0,0,11.76-2.38C169.55,25.48,150.26,10,128,10A46.06,46.06,0,0,0,82,56V82H48A14,14,0,0,0,34,96V208a14,14,0,0,0,14,14H208a14,14,0,0,0,14-14V96A14,14,0,0,0,208,82Zm2,126a2,2,0,0,1-2,2H48a2,2,0,0,1-2-2V96a2,2,0,0,1,2-2H208a2,2,0,0,1,2,2Zm-72-56a10,10,0,1,1-10-10A10,10,0,0,1,138,152Z"
  ],
  "lock": [
    "M208,82H174V56a46,46,0,0,0-92,0V82H48A14,14,0,0,0,34,96V208a14,14,0,0,0,14,14H208a14,14,0,0,0,14-14V96A14,14,0,0,0,208,82ZM94,56a34,34,0,0,1,68,0V82H94ZM210,208a2,2,0,0,1-2,2H48a2,2,0,0,1-2-2V96a2,2,0,0,1,2-2H208a2,2,0,0,1,2,2Zm-72-56a10,10,0,1,1-10-10A10,10,0,0,1,138,152Z"
  ],
  "magnifying-glass": [
    "M228.24,219.76l-51.38-51.38a86.15,86.15,0,1,0-8.48,8.48l51.38,51.38a6,6,0,0,0,8.48-8.48ZM38,112a74,74,0,1,1,74,74A74.09,74.09,0,0,1,38,112Z"
  ],
  "megaphone": [
    "M246,120a46.05,46.05,0,0,0-46-46H160.15c-2.58-.15-54.1-3.57-103.15-44.71A14,14,0,0,0,34,40V200a13.85,13.85,0,0,0,8.07,12.68A14.16,14.16,0,0,0,48,214a13.9,13.9,0,0,0,9-3.3c40-33.52,81.57-42,97-44.07v34a14,14,0,0,0,6.23,11.65l11,7.33a14,14,0,0,0,21.32-8.17l12.13-45.71A46.07,46.07,0,0,0,246,120ZM49.29,201.52A2,2,0,0,1,46,200V40a1.9,1.9,0,0,1,1.15-1.8A2.08,2.08,0,0,1,48,38a1.91,1.91,0,0,1,1.26.48c44,36.92,89,45.19,104.71,47v69C138.29,156.33,93.3,164.61,49.29,201.52Zm131.64,7a2,2,0,0,1-3.05,1.18l-11-7.33a2,2,0,0,1-.89-1.67V166h26.2ZM200,154H166V86h34a34,34,0,1,1,0,68Z"
  ],
  "milestone-diamond": [
    "M128,40L216,128L128,216L40,128ZM128,57L57,128L128,199L199,128Z"
  ],
  "minus": [
    "M222,128a6,6,0,0,1-6,6H40a6,6,0,0,1,0-12H216A6,6,0,0,1,222,128Z"
  ],
  "monitor-play": [
    "M163.33,115l-48-32A6,6,0,0,0,106,88v64a6,6,0,0,0,9.33,5l48-32a6,6,0,0,0,0-10ZM118,140.79V99.21L149.18,120ZM208,42H48A22,22,0,0,0,26,64V176a22,22,0,0,0,22,22H208a22,22,0,0,0,22-22V64A22,22,0,0,0,208,42Zm10,134a10,10,0,0,1-10,10H48a10,10,0,0,1-10-10V64A10,10,0,0,1,48,54H208a10,10,0,0,1,10,10Zm-52,48a6,6,0,0,1-6,6H96a6,6,0,0,1,0-12h64A6,6,0,0,1,166,224Z"
  ],
  "monitor": [
    "M208,42H48A22,22,0,0,0,26,64V176a22,22,0,0,0,22,22H208a22,22,0,0,0,22-22V64A22,22,0,0,0,208,42Zm10,134a10,10,0,0,1-10,10H48a10,10,0,0,1-10-10V64A10,10,0,0,1,48,54H208a10,10,0,0,1,10,10Zm-52,48a6,6,0,0,1-6,6H96a6,6,0,0,1,0-12h64A6,6,0,0,1,166,224Z"
  ],
  "moon": [
    "M232.13,143.64a6,6,0,0,0-6-1.49A90.07,90.07,0,0,1,113.86,29.85a6,6,0,0,0-7.49-7.48A102.88,102.88,0,0,0,54.48,58.68,102,102,0,0,0,197.32,201.52a102.88,102.88,0,0,0,36.31-51.89A6,6,0,0,0,232.13,143.64Zm-42,48.29a90,90,0,0,1-126-126A90.9,90.9,0,0,1,99.65,37.66,102.06,102.06,0,0,0,218.34,156.35,90.9,90.9,0,0,1,190.1,191.93Z"
  ],
  "music-notes": [
    "M211.69,19.27a6,6,0,0,0-5.15-1.09l-128,32A6,6,0,0,0,74,56V170.11A34,34,0,1,0,86,196V108.68l116-29v58.43A34,34,0,1,0,214,164V24A6,6,0,0,0,211.69,19.27ZM52,218a22,22,0,1,1,22-22A22,22,0,0,1,52,218ZM86,96.32V60.68l116-29V67.32ZM180,186a22,22,0,1,1,22-22A22,22,0,0,1,180,186Z"
  ],
  "note": [
    "M90,96a6,6,0,0,1,6-6h64a6,6,0,0,1,0,12H96A6,6,0,0,1,90,96Zm6,38h64a6,6,0,0,0,0-12H96a6,6,0,0,0,0,12Zm32,20H96a6,6,0,0,0,0,12h32a6,6,0,0,0,0-12ZM222,48V156.69a13.94,13.94,0,0,1-4.1,9.9L166.59,217.9a13.94,13.94,0,0,1-9.9,4.1H48a14,14,0,0,1-14-14V48A14,14,0,0,1,48,34H208A14,14,0,0,1,222,48ZM48,210H154V160a6,6,0,0,1,6-6h50V48a2,2,0,0,0-2-2H48a2,2,0,0,0-2,2V208A2,2,0,0,0,48,210Zm153.52-44H166v35.52Z"
  ],
  "notebook": [
    "M182,112a6,6,0,0,1-6,6H112a6,6,0,0,1,0-12h64A6,6,0,0,1,182,112Zm-6,26H112a6,6,0,0,0,0,12h64a6,6,0,0,0,0-12Zm46-90V208a14,14,0,0,1-14,14H48a14,14,0,0,1-14-14V48A14,14,0,0,1,48,34H208A14,14,0,0,1,222,48ZM48,210H74V46H48a2,2,0,0,0-2,2V208A2,2,0,0,0,48,210ZM210,48a2,2,0,0,0-2-2H86V210H208a2,2,0,0,0,2-2Z"
  ],
  "package": [
    "M222.72,67.91l-88-48.18a13.9,13.9,0,0,0-13.44,0l-88,48.18A14,14,0,0,0,26,80.18v95.64a14,14,0,0,0,7.28,12.27l88,48.18a13.92,13.92,0,0,0,13.44,0l88-48.18A14,14,0,0,0,230,175.82V80.18A14,14,0,0,0,222.72,67.91ZM127,30.25a2,2,0,0,1,1.92,0L212.51,76,178.57,94.57,94.05,48.31ZM122,223,39,177.57a2,2,0,0,1-1-1.75V86.66l84,46ZM43.49,76,81.56,55.15l84.51,46.26L128,122.24ZM218,175.82a2,2,0,0,1-1,1.75h0L134,223V132.64l36-19.71V152a6,6,0,0,0,12,0V106.37l36-19.71Z"
  ],
  "paint-brush": [
    "M224,26c-20.8,0-44.11,11.41-69.3,33.9C136.62,76.06,121,94.9,110.3,109A58,58,0,0,0,34,164c0,32.07-20.43,46.39-21.35,47A6,6,0,0,0,16,222H92a58,58,0,0,0,55-76.3c14.08-10.67,32.92-26.32,49.08-44.4C218.59,76.11,230,52.8,230,32A6,6,0,0,0,224,26ZM92,210H30.65C37.92,200.85,46,185.78,46,164a46,46,0,1,1,46,46Zm29.49-95.91c3.6-4.67,7.88-10,12.71-15.69a78.17,78.17,0,0,1,23.4,23.4c-5.67,4.83-11,9.11-15.69,12.71A58.38,58.38,0,0,0,121.49,114.09Zm45.2-.3a90.24,90.24,0,0,0-24.48-24.48C163.05,66.46,191,42,217.56,38.44,214,65,189.54,93,166.69,113.79Z"
  ],
  "paper-plane-tilt": [
    "M225.88,30.12a13.83,13.83,0,0,0-13.7-3.58l-.11,0L20.14,84.77A14,14,0,0,0,18,110.85l85.56,41.64L145.12,238a13.87,13.87,0,0,0,12.61,8c.4,0,.81,0,1.21-.05a13.9,13.9,0,0,0,12.29-10.09l58.2-191.93,0-.11A13.83,13.83,0,0,0,225.88,30.12Zm-8,10.4L159.73,232.43l0,.11a2,2,0,0,1-3.76.26l-40.68-83.58,49-49a6,6,0,1,0-8.49-8.49l-49,49L23.15,100a2,2,0,0,1,.31-3.74l.11,0L215.48,38.08a1.94,1.94,0,0,1,1.92.52A2,2,0,0,1,217.92,40.52Z"
  ],
  "path": [
    "M200,170a30.05,30.05,0,0,0-29.4,24H72a34,34,0,0,1,0-68h96a38,38,0,0,0,0-76H72a6,6,0,0,0,0,12h96a26,26,0,0,1,0,52H72a46,46,0,0,0,0,92h98.6A30,30,0,1,0,200,170Zm0,48a18,18,0,1,1,18-18A18,18,0,0,1,200,218Z"
  ],
  "pencil-simple": [
    "M225.9,74.78,181.21,30.09a14,14,0,0,0-19.8,0L38.1,153.41a13.94,13.94,0,0,0-4.1,9.9V208a14,14,0,0,0,14,14H92.69a13.94,13.94,0,0,0,9.9-4.1L225.9,94.58a14,14,0,0,0,0-19.8ZM94.1,209.41a2,2,0,0,1-1.41.59H48a2,2,0,0,1-2-2V163.31a2,2,0,0,1,.59-1.41L136,72.48,183.51,120ZM217.41,86.1,192,111.51,144.49,64,169.9,38.58a2,2,0,0,1,2.83,0l44.68,44.69a2,2,0,0,1,0,2.83Z"
  ],
  "phase-bar": [
    "M48,104H208a24,24,0,0,1,0,48H48a24,24,0,0,1,0-48Z"
  ],
  "plus": [
    "M222,128a6,6,0,0,1-6,6H134v82a6,6,0,0,1-12,0V134H40a6,6,0,0,1,0-12h82V40a6,6,0,0,1,12,0v82h82A6,6,0,0,1,222,128Z"
  ],
  "printer": [
    "M214.67,74H198V40a6,6,0,0,0-6-6H64a6,6,0,0,0-6,6V74H41.33C28.47,74,18,83.87,18,96v80a6,6,0,0,0,6,6H58v34a6,6,0,0,0,6,6H192a6,6,0,0,0,6-6V182h34a6,6,0,0,0,6-6V96C238,83.87,227.53,74,214.67,74ZM70,46H186V74H70ZM186,210H70V158H186Zm40-40H198V152a6,6,0,0,0-6-6H64a6,6,0,0,0-6,6v18H30V96c0-5.51,5.08-10,11.33-10H214.67C220.92,86,226,90.49,226,96Zm-28-54a10,10,0,1,1-10-10A10,10,0,0,1,198,116Z"
  ],
  "push-pin": [
    "M233.91,82.79,173.22,22.1a14,14,0,0,0-19.81,0L98.93,76.77c-9.52-3.25-34-8.34-59.71,12.41A14,14,0,0,0,38.1,110l49.71,49.71-44.05,44a6,6,0,1,0,8.48,8.48l44.05-44.05L146,217.89a14,14,0,0,0,9.9,4.11q.49,0,1,0a14,14,0,0,0,10.19-5.54c19.72-26.21,17.15-47.23,12.46-59.3l54.37-54.55A14,14,0,0,0,233.91,82.79ZM225.42,94.1h0l-57.27,57.46a6,6,0,0,0-1.11,6.92c9.94,19.88-1.71,40.32-9.54,50.72a2,2,0,0,1-3,.2L46.58,101.51a2,2,0,0,1,.18-3c12.5-10.09,24.5-12.76,33.7-12.76a42.13,42.13,0,0,1,17.25,3.41A6,6,0,0,0,104.64,88L161.9,30.59a2,2,0,0,1,2.83,0l60.69,60.68A2,2,0,0,1,225.42,94.1Z"
  ],
  "question": [
    "M138,180a10,10,0,1,1-10-10A10,10,0,0,1,138,180ZM128,74c-21,0-38,15.25-38,34v4a6,6,0,0,0,12,0v-4c0-12.13,11.66-22,26-22s26,9.87,26,22-11.66,22-26,22a6,6,0,0,0-6,6v8a6,6,0,0,0,12,0v-2.42c18.11-2.58,32-16.66,32-33.58C166,89.25,149,74,128,74Zm102,54A102,102,0,1,1,128,26,102.12,102.12,0,0,1,230,128Zm-12,0a90,90,0,1,0-90,90A90.1,90.1,0,0,0,218,128Z"
  ],
  "repeat": [
    "M26,128A70.08,70.08,0,0,1,96,58H209.51L195.76,44.24a6,6,0,0,1,8.48-8.48l24,24a6,6,0,0,1,0,8.48l-24,24a6,6,0,0,1-8.48-8.48L209.51,70H96a58.07,58.07,0,0,0-58,58,6,6,0,0,1-12,0Zm198-6a6,6,0,0,0-6,6,58.07,58.07,0,0,1-58,58H46.49l13.75-13.76a6,6,0,0,0-8.48-8.48l-24,24a6,6,0,0,0,0,8.48l24,24a6,6,0,0,0,8.48-8.48L46.49,198H160a70.08,70.08,0,0,0,70-70A6,6,0,0,0,224,122Z"
  ],
  "seal-check": [
    "M224.42,104.2c-3.9-4.07-7.93-8.27-9.55-12.18-1.5-3.63-1.58-9-1.67-14.68-.14-9.38-.3-20-7.42-27.12S188,42.94,178.66,42.8c-5.68-.09-11-.17-14.68-1.67-3.91-1.62-8.11-5.65-12.18-9.55C145.16,25.22,137.64,18,128,18s-17.16,7.22-23.8,13.58c-4.07,3.9-8.27,7.93-12.18,9.55-3.63,1.5-9,1.58-14.68,1.67-9.38.14-20,.3-27.12,7.42S42.94,68,42.8,77.34c-.09,5.68-.17,11-1.67,14.68-1.62,3.91-5.65,8.11-9.55,12.18C25.22,110.84,18,118.36,18,128s7.22,17.16,13.58,23.8c3.9,4.07,7.93,8.27,9.55,12.18,1.5,3.63,1.58,9,1.67,14.68.14,9.38.3,20,7.42,27.12S68,213.06,77.34,213.2c5.68.09,11,.17,14.68,1.67,3.91,1.62,8.11,5.65,12.18,9.55C110.84,230.78,118.36,238,128,238s17.16-7.22,23.8-13.58c4.07-3.9,8.27-7.93,12.18-9.55,3.63-1.5,9-1.58,14.68-1.67,9.38-.14,20-.3,27.12-7.42s7.28-17.74,7.42-27.12c.09-5.68.17-11,1.67-14.68,1.62-3.91,5.65-8.11,9.55-12.18C230.78,145.16,238,137.64,238,128S230.78,110.84,224.42,104.2Zm-8.66,39.3c-4.67,4.86-9.5,9.9-12,15.9-2.38,5.74-2.48,12.52-2.58,19.08-.11,7.44-.23,15.14-3.9,18.82s-11.38,3.79-18.82,3.9c-6.56.1-13.34.2-19.08,2.58-6,2.48-11,7.31-15.91,12-5.25,5-10.68,10.24-15.49,10.24s-10.24-5.21-15.5-10.24c-4.86-4.67-9.9-9.5-15.9-12-5.74-2.38-12.52-2.48-19.08-2.58-7.44-.11-15.14-.23-18.82-3.9s-3.79-11.38-3.9-18.82c-.1-6.56-.2-13.34-2.58-19.08-2.48-6-7.31-11-12-15.91C35.21,138.24,30,132.81,30,128s5.21-10.24,10.24-15.5c4.67-4.86,9.5-9.9,12-15.9,2.38-5.74,2.48-12.52,2.58-19.08.11-7.44.23-15.14,3.9-18.82s11.38-3.79,18.82-3.9c6.56-.1,13.34-.2,19.08-2.58,6-2.48,11-7.31,15.91-12C117.76,35.21,123.19,30,128,30s10.24,5.21,15.5,10.24c4.86,4.67,9.9,9.5,15.9,12,5.74,2.38,12.52,2.48,19.08,2.58,7.44.11,15.14.23,18.82,3.9s3.79,11.38,3.9,18.82c.1,6.56.2,13.34,2.58,19.08,2.48,6,7.31,11,12,15.91,5,5.25,10.24,10.68,10.24,15.49S220.79,138.24,215.76,143.5ZM172.24,99.76a6,6,0,0,1,0,8.48l-56,56a6,6,0,0,1-8.48,0l-24-24a6,6,0,0,1,8.48-8.48L112,151.51l51.76-51.75A6,6,0,0,1,172.24,99.76Z"
  ],
  "sidebar-simple": [
    "M216,42H40A14,14,0,0,0,26,56V200a14,14,0,0,0,14,14H216a14,14,0,0,0,14-14V56A14,14,0,0,0,216,42ZM38,200V56a2,2,0,0,1,2-2H82V202H40A2,2,0,0,1,38,200Zm180,0a2,2,0,0,1-2,2H94V54H216a2,2,0,0,1,2,2Z"
  ],
  "sliders-horizontal": [
    "M40,86H74.6a30,30,0,0,0,58.8,0H216a6,6,0,0,0,0-12H133.4a30,30,0,0,0-58.8,0H40a6,6,0,0,0,0,12Zm64-24A18,18,0,1,1,86,80,18,18,0,0,1,104,62ZM216,170H197.4a30,30,0,0,0-58.8,0H40a6,6,0,0,0,0,12h98.6a30,30,0,0,0,58.8,0H216a6,6,0,0,0,0-12Zm-48,24a18,18,0,1,1,18-18A18,18,0,0,1,168,194Z"
  ],
  "sparkle": [
    "M196.89,130.94,144.4,111.6,125.06,59.11a13.92,13.92,0,0,0-26.12,0L79.6,111.6,27.11,130.94a13.92,13.92,0,0,0,0,26.12L79.6,176.4l19.34,52.49a13.92,13.92,0,0,0,26.12,0L144.4,176.4l52.49-19.34a13.92,13.92,0,0,0,0-26.12Zm-4.15,14.86-55.08,20.3a6,6,0,0,0-3.56,3.56l-20.3,55.08a1.92,1.92,0,0,1-3.6,0L89.9,169.66a6,6,0,0,0-3.56-3.56L31.26,145.8a1.92,1.92,0,0,1,0-3.6l55.08-20.3a6,6,0,0,0,3.56-3.56l20.3-55.08a1.92,1.92,0,0,1,3.6,0l20.3,55.08a6,6,0,0,0,3.56,3.56l55.08,20.3a1.92,1.92,0,0,1,0,3.6ZM146,40a6,6,0,0,1,6-6h18V16a6,6,0,0,1,12,0V34h18a6,6,0,0,1,0,12H182V64a6,6,0,0,1-12,0V46H152A6,6,0,0,1,146,40ZM246,88a6,6,0,0,1-6,6H230v10a6,6,0,0,1-12,0V94H208a6,6,0,0,1,0-12h10V72a6,6,0,0,1,12,0V82h10A6,6,0,0,1,246,88Z"
  ],
  "squares-four": [
    "M104,42H56A14,14,0,0,0,42,56v48a14,14,0,0,0,14,14h48a14,14,0,0,0,14-14V56A14,14,0,0,0,104,42Zm2,62a2,2,0,0,1-2,2H56a2,2,0,0,1-2-2V56a2,2,0,0,1,2-2h48a2,2,0,0,1,2,2Zm94-62H152a14,14,0,0,0-14,14v48a14,14,0,0,0,14,14h48a14,14,0,0,0,14-14V56A14,14,0,0,0,200,42Zm2,62a2,2,0,0,1-2,2H152a2,2,0,0,1-2-2V56a2,2,0,0,1,2-2h48a2,2,0,0,1,2,2Zm-98,34H56a14,14,0,0,0-14,14v48a14,14,0,0,0,14,14h48a14,14,0,0,0,14-14V152A14,14,0,0,0,104,138Zm2,62a2,2,0,0,1-2,2H56a2,2,0,0,1-2-2V152a2,2,0,0,1,2-2h48a2,2,0,0,1,2,2Zm94-62H152a14,14,0,0,0-14,14v48a14,14,0,0,0,14,14h48a14,14,0,0,0,14-14V152A14,14,0,0,0,200,138Zm2,62a2,2,0,0,1-2,2H152a2,2,0,0,1-2-2V152a2,2,0,0,1,2-2h48a2,2,0,0,1,2,2Z"
  ],
  "star": [
    "M237.28,97.87A14.18,14.18,0,0,0,224.76,88l-60.25-4.87-23.22-56.2a14.37,14.37,0,0,0-26.58,0L91.49,83.11,31.24,88a14.18,14.18,0,0,0-12.52,9.89A14.43,14.43,0,0,0,23,113.32L69,152.93l-14,59.25a14.4,14.4,0,0,0,5.59,15,14.1,14.1,0,0,0,15.91.6L128,196.12l51.58,31.71a14.1,14.1,0,0,0,15.91-.6,14.4,14.4,0,0,0,5.59-15l-14-59.25L233,113.32A14.43,14.43,0,0,0,237.28,97.87Zm-12.14,6.37-48.69,42a6,6,0,0,0-1.92,5.92l14.88,62.79a2.35,2.35,0,0,1-.95,2.57,2.24,2.24,0,0,1-2.6.1L131.14,184a6,6,0,0,0-6.28,0L70.14,217.61a2.24,2.24,0,0,1-2.6-.1,2.35,2.35,0,0,1-1-2.57l14.88-62.79a6,6,0,0,0-1.92-5.92l-48.69-42a2.37,2.37,0,0,1-.73-2.65,2.28,2.28,0,0,1,2.07-1.65l63.92-5.16a6,6,0,0,0,5.06-3.69l24.63-59.6a2.35,2.35,0,0,1,4.38,0l24.63,59.6a6,6,0,0,0,5.06,3.69l63.92,5.16a2.28,2.28,0,0,1,2.07,1.65A2.37,2.37,0,0,1,225.14,104.24Z"
  ],
  "sun-horizon": [
    "M240,154H197.28a70.91,70.91,0,0,0,.72-10,70,70,0,0,0-140,0,70.91,70.91,0,0,0,.72,10H16a6,6,0,0,0,0,12H240a6,6,0,0,0,0-12ZM70,144a58,58,0,1,1,115.13,10H70.87A58.63,58.63,0,0,1,70,144Zm144,56a6,6,0,0,1-6,6H48a6,6,0,0,1,0-12H208A6,6,0,0,1,214,200ZM74.63,42.69a6,6,0,0,1,10.74-5.37l8,16a6,6,0,0,1-10.74,5.36Zm-56,50.63a6,6,0,0,1,8.05-2.69l16,8a6,6,0,0,1-5.36,10.74l-16-8A6,6,0,0,1,18.63,93.32Zm192,13.36a6,6,0,0,1,2.69-8.05l16-8a6,6,0,1,1,5.36,10.74l-16,8a6,6,0,0,1-8.05-2.69Zm-48-53.36,8-16a6,6,0,0,1,10.74,5.37l-8,16a6,6,0,1,1-10.74-5.36Z"
  ],
  "tag": [
    "M241.91,137.42,142.59,38.1a13.94,13.94,0,0,0-9.9-4.1H40a6,6,0,0,0-6,6v92.69a13.94,13.94,0,0,0,4.1,9.9l99.32,99.32a14,14,0,0,0,19.8,0l84.69-84.69A14,14,0,0,0,241.91,137.42Zm-8.49,11.31-84.69,84.69a2,2,0,0,1-2.83,0L46.59,134.1a2,2,0,0,1-.59-1.41V46h86.69a2,2,0,0,1,1.41.59l99.32,99.31A2,2,0,0,1,233.42,148.73ZM94,84A10,10,0,1,1,84,74,10,10,0,0,1,94,84Z"
  ],
  "todo-dots": [
    "M102,40a26,26 0 1,0 52,0a26,26 0 1,0 -52,0ZM114,40a14,14 0 1,1 28,0a14,14 0 1,1 -28,0ZM102,128a26,26 0 1,0 52,0a26,26 0 1,0 -52,0ZM114,128a14,14 0 1,1 28,0a14,14 0 1,1 -28,0ZM102,216a26,26 0 1,0 52,0a26,26 0 1,0 -52,0ZM114,216a14,14 0 1,1 28,0a14,14 0 1,1 -28,0Z"
  ],
  "trash": [
    "M216,50H174V40a22,22,0,0,0-22-22H104A22,22,0,0,0,82,40V50H40a6,6,0,0,0,0,12H50V208a14,14,0,0,0,14,14H192a14,14,0,0,0,14-14V62h10a6,6,0,0,0,0-12ZM94,40a10,10,0,0,1,10-10h48a10,10,0,0,1,10,10V50H94ZM194,208a2,2,0,0,1-2,2H64a2,2,0,0,1-2-2V62H194ZM110,104v64a6,6,0,0,1-12,0V104a6,6,0,0,1,12,0Zm48,0v64a6,6,0,0,1-12,0V104a6,6,0,0,1,12,0Z"
  ],
  "tray": [
    "M208,34H48A14,14,0,0,0,34,48V208a14,14,0,0,0,14,14H208a14,14,0,0,0,14-14V48A14,14,0,0,0,208,34ZM48,46H208a2,2,0,0,1,2,2V154H179.31a13.94,13.94,0,0,0-9.9,4.1L150.1,177.41a2,2,0,0,1-1.41.59H107.31a2,2,0,0,1-1.41-.58L86.59,158.1a13.94,13.94,0,0,0-9.9-4.1H46V48A2,2,0,0,1,48,46ZM208,210H48a2,2,0,0,1-2-2V166H76.69a2,2,0,0,1,1.41.58L97.41,185.9a13.94,13.94,0,0,0,9.9,4.1h41.38a13.94,13.94,0,0,0,9.9-4.1l19.31-19.31a2,2,0,0,1,1.41-.59H210v42A2,2,0,0,1,208,210Z"
  ],
  "user-focus": [
    "M222,40V76a6,6,0,0,1-12,0V46H180a6,6,0,0,1,0-12h36A6,6,0,0,1,222,40Zm-6,134a6,6,0,0,0-6,6v30H180a6,6,0,0,0,0,12h36a6,6,0,0,0,6-6V180A6,6,0,0,0,216,174ZM76,210H46V180a6,6,0,0,0-12,0v36a6,6,0,0,0,6,6H76a6,6,0,0,0,0-12ZM40,82a6,6,0,0,0,6-6V46H76a6,6,0,0,0,0-12H40a6,6,0,0,0-6,6V76A6,6,0,0,0,40,82Zm136,92a6,6,0,0,1-4.8-2.4,54,54,0,0,0-86.4,0,6,6,0,1,1-9.6-7.2,65.65,65.65,0,0,1,29.69-22.26,38,38,0,1,1,46.22,0A65.65,65.65,0,0,1,180.8,164.4,6,6,0,0,1,176,174Zm-48-36a26,26,0,1,0-26-26A26,26,0,0,0,128,138Z"
  ],
  "user": [
    "M229.19,213c-15.81-27.32-40.63-46.49-69.47-54.62a70,70,0,1,0-63.44,0C67.44,166.5,42.62,185.67,26.81,213a6,6,0,1,0,10.38,6C56.4,185.81,90.34,166,128,166s71.6,19.81,90.81,53a6,6,0,1,0,10.38-6ZM70,96a58,58,0,1,1,58,58A58.07,58.07,0,0,1,70,96Z"
  ],
  "video-camera": [
    "M250.83,74.71a6,6,0,0,0-6.16.3L206,100.79V72a14,14,0,0,0-14-14H32A14,14,0,0,0,18,72V184a14,14,0,0,0,14,14H192a14,14,0,0,0,14-14V155.21L244.67,181a6,6,0,0,0,9.33-5V80A6,6,0,0,0,250.83,74.71ZM194,184a2,2,0,0,1-2,2H32a2,2,0,0,1-2-2V72a2,2,0,0,1,2-2H192a2,2,0,0,1,2,2Zm48-19.21-36-24V115.21l36-24Z"
  ],
  "warning": [
    "M235.07,189.09,147.61,37.22h0a22.75,22.75,0,0,0-39.22,0L20.93,189.09a21.53,21.53,0,0,0,0,21.72A22.35,22.35,0,0,0,40.55,222h174.9a22.35,22.35,0,0,0,19.6-11.19A21.53,21.53,0,0,0,235.07,189.09ZM224.66,204.8a10.46,10.46,0,0,1-9.21,5.2H40.55a10.46,10.46,0,0,1-9.21-5.2,9.51,9.51,0,0,1,0-9.72L118.79,43.21a10.75,10.75,0,0,1,18.42,0l87.46,151.87A9.51,9.51,0,0,1,224.66,204.8ZM122,144V104a6,6,0,0,1,12,0v40a6,6,0,0,1-12,0Zm16,36a10,10,0,1,1-10-10A10,10,0,0,1,138,180Z"
  ],
  "wrench": [
    "M224.91,69.75a6,6,0,0,0-9.63-2.16l-41.07,37.9L154.7,101.3l-4.19-19.51,37.9-41.07a6,6,0,0,0-2.16-9.63,70,70,0,0,0-89.77,94.39l-61.39,53c-.11.09-.21.19-.32.3A30,30,0,0,0,77.2,221.23c.11-.11.21-.21.3-.32l53-61.39a70,70,0,0,0,94.39-89.77ZM160,154a58,58,0,0,1-28-7.22,6,6,0,0,0-7.45,1.33L68.57,212.88a18,18,0,0,1-25.45-25.45l64.76-55.94A6,6,0,0,0,109.2,124a58,58,0,0,1,64-84.53L139.58,75.93a6,6,0,0,0-1.45,5.33l5.65,26.35a6,6,0,0,0,4.61,4.61l26.35,5.65a6,6,0,0,0,5.33-1.45L216.49,82.8A58.06,58.06,0,0,1,160,154Z"
  ],
  "x": [
    "M188.24,179.76a6,6,0,1,1-8.48,8.48L128,136.49,76.24,188.24a6,6,0,0,1-8.48-8.48L119.51,128,67.76,76.24a6,6,0,0,1,8.48-8.48L128,119.51l51.76-51.75a6,6,0,0,1,8.48,8.48L136.49,128Z"
  ]
};
var JOBS = {
  "alert": "warning",
  "app-calendar": "calendar-dots",
  "app-drive": "google-drive-logo",
  "app-dropbox": "dropbox-logo",
  "app-frame": "frame-corners",
  "app-mail": "envelope-simple",
  "app-story": "film-script",
  "approve": "seal-check",
  "archive": "box-arrow-down",
  "arrow-down": "arrow-down",
  "arrow-up": "arrow-up",
  "bell": "bell",
  "board": "kanban",
  "building": "buildings",
  "calendar": "calendar-blank",
  "canvases": "note",
  "check": "check",
  "chevron-down": "caret-down",
  "chevron-left": "caret-left",
  "chevron-right": "caret-right",
  "export": "printer",
  "share": "link",
  "show-note": "microphone-stage",
  "chart-kind-columns": "chart-bar",
  "chart-kind-split-columns": "chart-split-columns",
  "chart-kind-bars": "chart-bar-horizontal",
  "chart-kind-line": "chart-line",
  "chart-kind-split-bar": "chart-split-bar",
  "chart-kind-day-grid": "grid-nine",
  "chart-kind-table": "table",
  "chart-kind-figure": "number-square-one",
  "lights-half": "lights-half",
  "lights-localised": "lights-localised",
  "lights-off": "lights-off",
  "lights-on": "lights-on",
  "year-back": "caret-double-left",
  "year-forward": "caret-double-right",
  "chevron-up": "caret-up",
  "clients": "handshake",
  "clock": "clock",
  "cloud-art": "paint-brush",
  "copy": "copy",
  "dashboard": "squares-four",
  "deadline": "paper-plane-tilt",
  "day-planner": "clock-afternoon",
  "dept-admin": "clipboard-text",
  "dept-choreo": "person-simple-run",
  "dept-costume": "t-shirt",
  "dept-audio": "speaker-high",
  "dept-automation": "chain-hoist",
  "dept-moment": "shooting-star",
  "dept-camera": "film-reel",
  "dept-props": "armchair",
  "dept-content": "monitor-play",
  "dept-direction": "megaphone",
  "dept-eng": "wrench",
  "dept-lasers": "lightning",
  "dept-lighting": "lightbulb-filament",
  "dept-pm": "notebook",
  "dept-scenic": "cube",
  "dept-sfx": "fire",
  "dept-video": "video-camera",
  "drag": "dots-six-vertical",
  "edit": "pencil-simple",
  "everything": "globe",
  "external": "arrow-square-out",
  "filter": "funnel",
  "flag": "flag",
  "from": "user-sound",
  "group": "squares-four",
  "hash": "hash",
  "help": "question",
  "inbox": "tray",
  "info": "info",
  "kind-deliverable": "package",
  "kind-milestone": "milestone-diamond",
  "kind-phase": "phase-bar",
  "kind-task": "circle",
  "kind-track": "music-notes",
  "list": "list",
  "lock": "lock",
  "menu": "sidebar-simple",
  "minus": "minus",
  "moon": "moon",
  "more": "dots-three",
  "my-plate": "user-focus",
  "offline": "cloud-slash",
  "phone": "device-mobile",
  "pin": "push-pin",
  "plane": "airplane",
  "plus": "plus",
  "print": "printer",
  "project": "hash",
  "refresh": "arrows-clockwise",
  "repeat": "arrows-clockwise",
  "reports": "chart-line",
  "restore": "arrow-counter-clockwise",
  "review date": "eye",
  "resourcing": "chart-bar-horizontal",
  "roadmap": "path",
  "save": "floppy-disk",
  "save-refused": "cloud-warning",
  "screen": "monitor",
  "search": "magnifying-glass",
  "settings": "gear",
  "snag-list": "list-checks",
  "sort": "arrows-down-up",
  "sparkle": "sparkle",
  "star": "star",
  "swap": "arrows-left-right",
  "sync": "cloud-arrow-up",
  "tag": "tag",
  "service": "currency-dollar",
  "template": "copy-simple",
  "time-off": "sun-horizon",
  "timeline": "align-left",
  "today": "calendar-blank",
  "todos": "todo-dots",
  "trash": "trash",
  "unlock": "lock-open",
  "user": "user",
  "view": "sliders-horizontal",
  "snooze": "moon",
  "no date": "calendar-slash",
  "weather-clear": "sun",
  "weather-cloudy": "cloud",
  "weather-rain": "cloud-rain",
  "weather-snow": "cloud-snow",
  "weather-storm": "cloud-lightning",
  "weather-fog": "cloud-fog",
  "x": "x",
  "play": "play",
  "pause": "pause",
  "previous-track": "skip-back",
  "next-track": "skip-forward",
  "skip-back-10": "rewind",
  "skip-forward-10": "fast-forward",
  "mute": "speaker-crossed",
  "bug": "bug",
  "picture": "image",
  "pictures": "images",
  "crop": "crop",
  "hide": "eye-slash",
  "upload": "upload",
  "download": "download",
  "paste": "clipboard",
  "tool-select": "cursor",
  "tool-pan": "hand",
  "tool-text": "text-t",
  "sticky-note": "note-blank",
  "tool-pen": "pen",
  "tool-arrow": "arrow-up-right",
  "camera": "camera",
  "colour": "palette",
  "expand": "arrows-out",
  "collapse": "arrows-in",
  "waveform": "waveform",
  "comment": "chat-circle",
  "link": "link",
  "attach": "paperclip",
  "mention": "at",
  "people": "users",
  "history": "clock-counter-clockwise",
  "split": "scissors",
  "snap": "magnet",
  "deck": "presentation",
  "file-audio": "file-audio",
  "file-video": "file-video",
  "folder": "folder",
  "reaction": "smiley",
  "tool-eraser": "eraser",
  "tool-area": "selection",
  "metronome": "metronome"
};

// src/components/Icon/Icon.tsx
import { jsx as jsx3 } from "react/jsx-runtime";
var isJob = (s) => Object.prototype.hasOwnProperty.call(JOBS, s);
function slotIcon(icon, props = {}) {
  if (icon == null || icon === false || icon === "") return null;
  if (typeof icon === "string") return isJob(icon) ? /* @__PURE__ */ jsx3(Icon, { job: icon, ...props }) : /* @__PURE__ */ jsx3(Icon, { name: icon, ...props });
  return /* @__PURE__ */ jsx3("span", { className: "ad-icon-slot--own", "data-ad-own-drawing": "", children: icon });
}
var ITEM_TYPES = /* @__PURE__ */ new Set(["phase", "milestone", "deliverable", "todo", "travel"]);
var LIT = /* @__PURE__ */ new Set(["lights-on", "lights-half", "lights-localised"]);
function Icon(props) {
  const { name, job, size = "md", fill, weight, label, tint, className, resolved } = props;
  if (tint && ITEM_TYPES.has(tint) && resolved === void 0) return /* @__PURE__ */ jsx3(TintedIcon, { ...props });
  const glyph = job ? JOBS[job] : name;
  const paths = fill && FILL[glyph] || weight === "light" && LIGHT[glyph] || REGULAR[glyph];
  if (!paths) throw new Error(`Icon: "${String(job ?? name)}" is not a glyph or a job in the icon map (assets/icons/README.md). One set: nothing outside it is drawn.`);
  return /* @__PURE__ */ jsx3("svg", { viewBox: "0 0 256 256", className: cx("ad-icon", `ad-icon--${size}`, job && LIT.has(job) && "ad-icon--lit", className), role: label ? "img" : void 0, "aria-label": label, "aria-hidden": label ? void 0 : true, focusable: "false", "data-tint": resolved ? tint : void 0, style: resolved ? { color: resolved } : void 0, children: paths.map((d, i) => /* @__PURE__ */ jsx3("path", { fill: "currentColor", d }, i)) });
}
function TintedIcon(props) {
  const resolved = useHue(`item-${props.tint}`) ?? null;
  return Icon({ ...props, resolved });
}
function NameMark({ icon, label }) {
  return /* @__PURE__ */ jsx3("span", { className: "ad-name-mark", role: "img", "aria-label": label, title: label, children: slotIcon(icon, { size: "sm" }) });
}

// src/components/Avatar/Avatar.tsx
import { useState as useState5 } from "react";

// src/components/Status/Status.tsx
import { useLayoutEffect as useLayoutEffect2, useRef as useRef4, useState as useState4 } from "react";
import { jsx as jsx4, jsxs as jsxs2 } from "react/jsx-runtime";
var pickColours = ["grey", "blue", "teal", "green", "amber", "orange", "red", "purple", "white", "black"];
var PICKABLE = new Set(pickColours);
function useNamedColour(name) {
  const isPick = !!name && PICKABLE.has(name);
  const shown = useHue(isPick ? void 0 : name);
  return isPick ? `var(--pick-${name})` : shown;
}
var HEX_FREE = /^#[0-9a-f]{6}$/i;
function useFreeColour(colour) {
  const free = !!colour && HEX_FREE.test(colour);
  const named = useNamedColour(free ? void 0 : colour);
  return { drawn: free ? colour : named, free };
}
function Dot({ tone = "neutral", hue, priority, colour: picked, swatch, className, ...rest }) {
  const own = useFreeColour(picked && (PICKABLE.has(picked) || HEX_FREE.test(picked)) ? picked : hue);
  const colour = own.drawn;
  return /* @__PURE__ */ jsx4("span", { "aria-hidden": "true", ...rest, "data-coloured": colour ? true : void 0, "data-free": own.free || void 0, style: colour ? { ["--ad-dot"]: colour } : void 0, className: cx("ad-dot", `ad-dot--${tone}`, priority && `ad-dot--p${priority}`, swatch && "ad-dot--swatch", className) });
}
function Status({ label, tone = "neutral", colour, className, ...rest }) {
  return /* @__PURE__ */ jsxs2("span", { ...rest, className: cx("ad-status", className), children: [
    /* @__PURE__ */ jsx4(Dot, { tone, colour }),
    /* @__PURE__ */ jsx4("span", { className: "ad-status__word", children: label })
  ] });
}
function Health({ state, reason, labels: l = {} }) {
  if (state !== "at-risk" && state !== "off-track") return null;
  const word = state === "at-risk" ? l.atRisk ?? "At risk" : l.offTrack ?? "Off track";
  const said = reason ? `${word}: ${String(reason)}` : word;
  return /* @__PURE__ */ jsx4("span", { role: "img", "aria-label": said, title: said, className: "ad-health", children: /* @__PURE__ */ jsx4(Dot, { tone: state === "at-risk" ? "waiting" : "problem" }) });
}
var HEX6 = /^#[0-9a-f]{6}$/i;
function Swatch({ colour, size = "md", label, className }) {
  const named = useNamedColour(colour && !colour.startsWith("#") ? colour : void 0);
  const drawn = colour && HEX6.test(colour) ? colour : named;
  return /* @__PURE__ */ jsx4(
    "span",
    {
      role: label ? "img" : void 0,
      "aria-label": label,
      "aria-hidden": label ? void 0 : true,
      "data-coloured": drawn ? true : void 0,
      style: drawn ? { ["--ad-swatch"]: drawn } : void 0,
      className: cx("ad-swatch", `ad-swatch--${size}`, !drawn && "ad-swatch--empty", className)
    }
  );
}
function SideStripe({ colour, priority, side = "left", inline, width, children }) {
  const own = useFreeColour(colour);
  const drawn = priority ? priority < 4 ? `var(--priority-p${priority})` : null : own.drawn;
  return /* @__PURE__ */ jsx4(
    "span",
    {
      "data-coloured": drawn ? true : void 0,
      "data-free": !priority && own.free || void 0,
      "data-priority": priority,
      style: drawn ? { ["--ad-stripe"]: drawn } : void 0,
      className: cx("ad-side-stripe", `ad-side-stripe--${side}`, inline && "ad-side-stripe--inline", width === "bar" && "ad-side-stripe--bar"),
      children
    }
  );
}
function useFillInk(ref, fill) {
  const [ink, setInk] = useState4("dark");
  useLayoutEffect2(() => {
    const el = ref.current;
    if (!el || !fill) {
      setInk("dark");
      return;
    }
    const measure = () => {
      const m = getComputedStyle(el).backgroundColor.match(/[\d.]+/g);
      if (!m || m.length < 3) return;
      const lin = (v) => {
        const c = v / 255;
        return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
      };
      const l = 0.2126 * lin(+m[0]) + 0.7152 * lin(+m[1]) + 0.0722 * lin(+m[2]);
      setInk(l > 0.179 ? "dark" : "light");
    };
    measure();
    if (typeof MutationObserver === "undefined") return;
    const seen2 = new MutationObserver(measure);
    seen2.observe(el.ownerDocument.documentElement, { attributes: true });
    if (el.ownerDocument.body) seen2.observe(el.ownerDocument.body, { attributes: true });
    return () => seen2.disconnect();
  }, [ref, fill]);
  return ink;
}
function LabelBlock({ colour, children, className, style, ...rest }) {
  const ref = useRef4(null);
  const named = useNamedColour(colour && !colour.startsWith("#") ? colour : void 0);
  const fill = colour && HEX6.test(colour) ? colour : named;
  const ink = useFillInk(ref, fill);
  return /* @__PURE__ */ jsx4("span", { ...rest, ref, "data-ink": fill ? ink : void 0, style: fill ? { ...style, ["--ad-label-fill"]: fill } : style, className: cx("ad-label-block", fill && "ad-label-block--filled", className), children });
}

// src/components/Avatar/Avatar.tsx
import { jsx as jsx5, jsxs as jsxs3 } from "react/jsx-runtime";
function Avatar({ name, initials: initials2, src, size = "sm", decorative, presence, className, style }) {
  const [failed, setFailed] = useState5();
  const broken = !!src && failed === src;
  return /* @__PURE__ */ jsxs3("span", { role: decorative ? void 0 : "img", "aria-label": decorative ? void 0 : presence ? `${name}, ${presence.label}` : name, "aria-hidden": decorative || void 0, title: presence ? `${name}, ${presence.label}` : name, className: cx("ad-avatar", `ad-avatar--${size}`, className), style, children: [
    src && !broken ? /* @__PURE__ */ jsx5("img", { src, alt: "", onError: () => setFailed(src) }) : /* @__PURE__ */ jsx5("span", { "aria-hidden": "true", children: initials2 ?? initials(name) }),
    presence && /* @__PURE__ */ jsx5(Dot, { colour: presence.colour, className: "ad-avatar__presence" })
  ] });
}
function AvatarStack({ people, max = 3, size = "sm", plane = "base", className }) {
  if (!people.length) return null;
  const shown = people.slice(0, max);
  const rest = people.length - shown.length;
  return /* @__PURE__ */ jsxs3("span", { className: cx("ad-avatar-stack", `ad-plane--${plane}`, className), role: "group", "aria-label": people.map((p) => p.name).join(", "), children: [
    shown.map((p, i) => /* @__PURE__ */ jsx5(Avatar, { ...p, initials: (p.initials ?? initials(p.name)).slice(0, 1), size, decorative: true, style: { zIndex: shown.length - i } }, p.id ?? `${p.name}-${i}`)),
    rest > 0 && /* @__PURE__ */ jsx5("span", { className: cx("ad-avatar", `ad-avatar--${size}`, "ad-avatar-stack__more"), "aria-hidden": "true", children: "\u2026" })
  ] });
}
function Person({ name, initials: initials2, src, className }) {
  return /* @__PURE__ */ jsxs3("span", { className: cx("ad-person", className), children: [
    /* @__PURE__ */ jsx5(Avatar, { name, initials: initials2, src, decorative: true }),
    /* @__PURE__ */ jsx5("span", { className: "ad-person__name ad-clamp-line", children: name })
  ] });
}

// src/components/Button/Button.tsx
import { Fragment as Fragment2, jsx as jsx6, jsxs as jsxs4 } from "react/jsx-runtime";
var Place = createContext3("md");
function ButtonSizeScope({ size, children }) {
  return /* @__PURE__ */ jsx6(Place.Provider, { value: size, children });
}
function useButtonSize() {
  return useContext3(Place);
}
var Button = forwardRef(function Button2({ variant = "quiet", icon, face, dot, danger, active, block, unavailable, className, type = "button", children, ...rest }, ref) {
  const size = useContext3(Place);
  const why = useTooltip(unavailable);
  delete rest.size;
  return /* @__PURE__ */ jsxs4(Fragment2, { children: [
    /* @__PURE__ */ jsxs4(
      "button",
      {
        ref,
        type,
        ...rest,
        ...unavailable ? why.triggerProps : {},
        disabled: rest.disabled || !!unavailable,
        "data-unavailable": unavailable ? true : void 0,
        className: cx("ad-button", `ad-button--${variant}`, `ad-button--${size}`, danger && variant !== "main" && "ad-button--danger", active && "ad-button--active", block && "ad-button--block", className),
        children: [
          face ? /* @__PURE__ */ jsx6(Avatar, { name: face.name, src: face.src, size: "sm", decorative: true }) : dot ? /* @__PURE__ */ jsx6(Dot, { tone: dot }) : slotIcon(icon),
          children
        ]
      }
    ),
    unavailable ? why.node : null
  ] });
});
function FileButton({ accept, multiple, onFiles, tip, onPointerEnter, onPointerLeave, onFocus, onBlur, ...button }) {
  const input = useRef5(null);
  const quiet = useQuietTip(tip);
  return /* @__PURE__ */ jsxs4(Fragment2, { children: [
    /* @__PURE__ */ jsx6(
      Button,
      {
        "aria-label": tip,
        ...button,
        onClick: () => input.current?.click(),
        onPointerEnter: (e) => {
          onPointerEnter?.(e);
          quiet.hover.onPointerEnter(e);
        },
        onPointerLeave: (e) => {
          onPointerLeave?.(e);
          quiet.hover.onPointerLeave(e);
        },
        onFocus: (e) => {
          onFocus?.(e);
          quiet.hover.onFocus(e);
        },
        onBlur: (e) => {
          onBlur?.(e);
          quiet.hover.onBlur();
        }
      }
    ),
    quiet.node,
    /* @__PURE__ */ jsx6(
      "input",
      {
        ref: input,
        type: "file",
        accept,
        multiple,
        hidden: true,
        "aria-hidden": "true",
        tabIndex: -1,
        onChange: (e) => {
          const files = [...e.target.files ?? []];
          if (files.length) onFiles(files);
          e.target.value = "";
        }
      }
    )
  ] });
}
var IconButton = forwardRef(function IconButton2({ label, active, danger, href, files, unavailable, className, type = "button", children, onPointerEnter, onPointerLeave, onFocus, onBlur, ...rest }, ref) {
  const chooser = useRef5(null);
  const size = useContext3(Place);
  delete rest.size;
  const { triggerProps: tip, node } = useTooltip(unavailable ? `${label}. ${unavailable}` : label, { describes: false });
  const shared = {
    "aria-label": label,
    onPointerEnter: (e) => {
      onPointerEnter?.(e);
      tip.onPointerEnter(e);
    },
    onPointerLeave: (e) => {
      onPointerLeave?.(e);
      tip.onPointerLeave(e);
    },
    onFocus: (e) => {
      onFocus?.(e);
      tip.onFocus(e);
    },
    onBlur: (e) => {
      onBlur?.(e);
      tip.onBlur();
    },
    className: cx("ad-icon-button", `ad-icon-button--${size}`, active && "ad-icon-button--active", danger && "ad-button--danger", className)
  };
  if (href != null) {
    const { onClick: onClick2, id } = rest;
    return /* @__PURE__ */ jsxs4(Fragment2, { children: [
      /* @__PURE__ */ jsx6("a", { ref, href, target: "_blank", rel: "noopener noreferrer", id, onClick: onClick2, ...shared, children }),
      node
    ] });
  }
  const { onClick } = rest;
  return /* @__PURE__ */ jsxs4(Fragment2, { children: [
    /* @__PURE__ */ jsx6(
      "button",
      {
        ref,
        type,
        ...rest,
        ...shared,
        disabled: rest.disabled || !!unavailable,
        "data-unavailable": unavailable ? true : void 0,
        "aria-description": unavailable || void 0,
        onClick: files ? (e) => {
          onClick?.(e);
          if (!e.defaultPrevented) chooser.current?.click();
        } : onClick,
        children
      }
    ),
    files && /* @__PURE__ */ jsx6(
      "input",
      {
        ref: chooser,
        type: "file",
        accept: files.accept,
        multiple: files.multiple,
        hidden: true,
        "aria-hidden": "true",
        tabIndex: -1,
        onChange: (e) => {
          const chosen = [...e.target.files ?? []];
          if (chosen.length) files.onFiles(chosen);
          e.target.value = "";
        }
      }
    ),
    node
  ] });
});

// src/components/Field/Help.tsx
import { Fragment as Fragment3, jsx as jsx7, jsxs as jsxs5 } from "react/jsx-runtime";
function HelpMark({ text }) {
  const { triggerProps, node } = useTooltip(text, { describes: false });
  return /* @__PURE__ */ jsxs5(Fragment3, { children: [
    /* @__PURE__ */ jsx7("button", { type: "button", className: "ad-field-row__help", "aria-label": text, ...triggerProps, onClick: (e) => triggerProps.onClick(e, true), onPointerLeave: triggerProps.onPointerLeave, onBlur: triggerProps.onBlur, children: /* @__PURE__ */ jsx7(Icon, { name: "question", size: "sm" }) }),
    node
  ] });
}
var Help = HelpMark;

// src/components/Field/Field.tsx
import { Children, createContext as createContext8, forwardRef as forwardRef2, isValidElement as isValidElement3, useContext as useContext9, useEffect as useEffect9, useId as useId6, useImperativeHandle, useRef as useRef14, useState as useState12 } from "react";

// src/components/GroupHeading/GroupHeading.tsx
import { useId as useId2 } from "react";
import { Fragment as Fragment4, jsx as jsx8, jsxs as jsxs6 } from "react/jsx-runtime";
function GroupHeading({ children, number, rule = "above", needsYou, lead, end, collapsible, collapsed = false, onToggle, controls, level = 3, help, className }) {
  const id = useId2();
  const Tag = `h${level}`;
  const num = number == null ? null : typeof number === "number" ? String(number).padStart(3, "0") : number;
  const inner = /* @__PURE__ */ jsxs6(Fragment4, { children: [
    collapsible && /* @__PURE__ */ jsx8(Icon, { name: "caret-down", size: "sm", className: "ad-group-heading__chevron" }),
    num != null && /* @__PURE__ */ jsx8("span", { className: "ad-group-heading__numeral", children: num }),
    lead && /* @__PURE__ */ jsx8("span", { className: "ad-group-heading__lead", children: lead }),
    /* @__PURE__ */ jsx8("span", { className: "ad-group-heading__name", id, title: typeof children === "string" ? children : void 0, children })
  ] });
  return /* @__PURE__ */ jsxs6("div", { className: cx("ad-group-heading", `ad-group-heading--rule-${rule}`, className), "data-needs-you": needsYou || void 0, "data-collapsed": collapsible ? String(collapsed) : void 0, children: [
    /* @__PURE__ */ jsx8(Tag, { className: "ad-group-heading__title", children: collapsible ? /* @__PURE__ */ jsx8("button", { type: "button", className: "ad-group-heading__button", "aria-expanded": !collapsed, "aria-controls": controls, onClick: onToggle, children: inner }) : inner }),
    help && /* @__PURE__ */ jsx8(Help, { text: help }),
    end && /* @__PURE__ */ jsx8("span", { className: "ad-group-heading__end", children: end })
  ] });
}

// src/components/Field/rowLabel.ts
import { createContext as createContext4, useContext as useContext4 } from "react";
var RowLabel = createContext4(void 0);
function useRowLabel(own, namesItself = false) {
  const row = useContext4(RowLabel);
  if (own["aria-labelledby"] != null) return own["aria-labelledby"];
  if (own["aria-label"] != null || namesItself) return void 0;
  return row;
}

// src/components/Pickers/Pickers.tsx
import { cloneElement as cloneElement2, isValidElement as isValidElement2, useContext as useContext8, useEffect as useEffect8, useRef as useRef13, useState as useState11 } from "react";

// src/components/Pickers/PickList.tsx
import { useId as useId3, useLayoutEffect as useLayoutEffect3, useMemo, useRef as useRef6, useState as useState6 } from "react";
import { Fragment as Fragment5, jsx as jsx9, jsxs as jsxs7 } from "react/jsx-runtime";
function searchOptions(options, query) {
  if (!query.trim()) return options;
  const exact = query.trim().toLowerCase();
  const found = options.flatMap((o) => {
    const rank = searchRank(query, String(o.label), o.keywords);
    if (rank == null) return [];
    const none = String(o.id).startsWith("__ad-");
    return [{ o, rank: none ? rank + 1e6 : String(o.label).trim().toLowerCase() === exact ? rank - 1e6 : rank }];
  });
  const best = /* @__PURE__ */ new Map();
  for (const { o, rank } of found) best.set(o.group, Math.min(best.get(o.group) ?? rank, rank));
  const order = [...best.keys()];
  return found.sort((a, b) => best.get(a.o.group) - best.get(b.o.group) || order.indexOf(a.o.group) - order.indexOf(b.o.group) || a.rank - b.rank).map((m) => m.o);
}
var ADD_ROW = "__ad-add";
function PickList({ options, value, onPick, searchLabel, noMatch = "Nothing matches", noSearch, query, onQuery, onAdd, addLabel, footer, className, startLit }) {
  const [own, setOwn] = useState6("");
  const searching = !noSearch && (options.length > 8 || !!onAdd || !!onQuery);
  const q = query ?? own;
  const setQ = (v) => {
    setOwn(v);
    onQuery?.(v);
  };
  const listId = useId3();
  const picked = new Set(value == null ? [] : Array.isArray(value) ? value : [value]);
  const many = Array.isArray(value);
  const shown = useMemo(() => {
    const found = onQuery ? options : searchOptions(options, q);
    const words2 = q.trim();
    if (!onAdd || !words2 || options.some((o) => String(o.label).toLowerCase() === words2.toLowerCase())) return found;
    return [...found, { id: ADD_ROW, label: addLabel ? addLabel(words2) : `Add "${words2}"`, lead: /* @__PURE__ */ jsx9(Icon, { job: "plus", size: "sm" }) }];
  }, [options, q, onQuery, onAdd, addLabel]);
  const pick = (id) => {
    if (id === ADD_ROW) onAdd?.(q.trim());
    else onPick(id);
  };
  const live = shown.filter((o) => !o.disabled);
  const firstReal = live.findIndex((o) => !String(o.id).startsWith("__ad-"));
  const start = Math.max(0, live.findIndex((o) => picked.has(o.id)) >= 0 ? live.findIndex((o) => picked.has(o.id)) : startLit && firstReal >= 0 ? firstReal : 0);
  const [at, setAt] = useState6(start);
  const [lit, setLit] = useState6(!!startLit);
  useLayoutEffect3(() => {
    if (startLit) {
      setLit(true);
      setAt(start);
    }
  }, [startLit]);
  const cur = live[Math.min(at, live.length - 1)];
  const listRef = useRef6(null);
  useScrollFade(listRef);
  useLayoutEffect3(() => {
    const list = listRef.current, row2 = list?.querySelector('[aria-selected="true"]');
    if (list && row2 && list.scrollHeight > list.clientHeight) list.scrollTop = Math.max(0, row2.offsetTop - (list.clientHeight - row2.offsetHeight) / 2);
  }, []);
  const layerRef = useRef6(null);
  const [hover, setHover] = useState6(null);
  const optId = (o) => `${listId}-${o.id}`;
  useLayoutEffect3(() => {
    const frame = listRef.current, layer = layerRef.current;
    if (!frame || !layer) return;
    const place = () => {
      const items = Array.from(layer.children);
      const at2 = (el) => frame.querySelector(`[data-ad-anchor="${CSS.escape(el.dataset.adFor ?? "")}"]`);
      for (const el of items) {
        const a = at2(el);
        if (a) el.style.top = `${a.offsetTop}px`;
      }
    };
    place();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(place);
    ro.observe(frame);
    for (const c of Array.from(layer.children)) ro.observe(c);
    return () => ro.disconnect();
  });
  const move = (i) => {
    setAt(i);
    setLit(true);
    requestAnimationFrame(() => listRef.current?.querySelector(`[data-active]`)?.scrollIntoView({ block: "nearest" }));
  };
  const onKeyDown2 = (e) => {
    if (e.target.closest?.(".ad-picklist__layer, .ad-picklist__footer")) return;
    const n = !lit && (e.key === "ArrowDown" || e.key === "ArrowUp") ? Math.min(at, live.length - 1) : nextIndex(e.key, Math.min(at, live.length - 1), live.length);
    if (n != null && (e.key === "ArrowDown" || e.key === "ArrowUp" || !searching)) {
      e.preventDefault();
      move(n);
      return;
    }
    if (e.key === "Enter" && cur && lit) {
      e.preventDefault();
      pick(cur.id);
    }
  };
  const row = (o, layer) => {
    const control = (node, cls) => /* @__PURE__ */ jsx9("span", { className: cx(cls, layer ? "ad-picklist__control" : "ad-picklist__place"), children: node });
    return /* @__PURE__ */ jsxs7(Fragment5, { children: [
      o.leadControl != null ? control(o.leadControl, "ad-picklist__lead") : o.lead != null && /* @__PURE__ */ jsx9("span", { className: "ad-picklist__lead", children: o.lead }),
      /* @__PURE__ */ jsx9("span", { className: "ad-picklist__label ad-clamp-line", children: o.label }),
      o.hintControl != null ? control(o.hintControl, "ad-picklist__hint") : o.hint != null && /* @__PURE__ */ jsx9("span", { className: "ad-picklist__hint", children: o.hint }),
      picked.has(o.id) ? /* @__PURE__ */ jsx9("span", { className: "ad-picklist__check", "aria-hidden": "true", children: /* @__PURE__ */ jsx9(Icon, { name: "check", size: "sm" }) }) : picked.size > 0 && /* @__PURE__ */ jsx9("span", { className: "ad-picklist__check", "data-off": "", "aria-hidden": "true", children: /* @__PURE__ */ jsx9(Icon, { name: "check", size: "sm" }) })
    ] });
  };
  const next = shown.find((o) => o.actions != null && picked.has(o.id));
  let lastGroup;
  return /* @__PURE__ */ jsxs7("div", { className: cx("ad-picklist", className), "data-keyed": lit || void 0, onKeyDown: onKeyDown2, children: [
    searching && /* @__PURE__ */ jsxs7("div", { className: "ad-field ad-picklist__search", children: [
      /* @__PURE__ */ jsx9("span", { className: "ad-field__icon", "aria-hidden": "true", children: /* @__PURE__ */ jsx9(Icon, { name: "magnifying-glass" }) }),
      /* @__PURE__ */ jsx9(
        "input",
        {
          className: "ad-field__input",
          "data-autofocus": true,
          role: "combobox",
          "aria-expanded": "true",
          "aria-controls": listId,
          "aria-activedescendant": lit && cur ? optId(cur) : void 0,
          "aria-autocomplete": "list",
          "aria-label": searchLabel,
          placeholder: searchLabel,
          value: q,
          onChange: (e) => {
            setQ(e.target.value);
            setAt(0);
            setLit(!!e.target.value.trim());
          }
        }
      )
    ] }),
    /* @__PURE__ */ jsxs7("div", { ref: listRef, className: "ad-picklist__list", children: [
      /* @__PURE__ */ jsxs7("div", { id: listId, role: "listbox", "aria-label": searchLabel, tabIndex: 0, "data-autofocus": !searching || void 0, "aria-activedescendant": lit && cur ? optId(cur) : void 0, "aria-multiselectable": Array.isArray(value) || void 0, className: "ad-picklist__box", children: [
        shown.length === 0 && /* @__PURE__ */ jsx9("div", { className: "ad-picklist__empty", children: noMatch }),
        shown.map((o) => {
          const head = o.group && o.group !== lastGroup ? o.group : null;
          lastGroup = o.group;
          const active = lit && o === cur;
          return /* @__PURE__ */ jsxs7("div", { role: "presentation", children: [
            head && /* @__PURE__ */ jsx9("div", { className: "ad-picklist__group", role: "presentation", children: head }),
            /* @__PURE__ */ jsx9(
              "div",
              {
                ...o.rowProps,
                id: optId(o),
                role: "option",
                "aria-selected": picked.has(o.id),
                "aria-disabled": o.disabled || void 0,
                "data-active": active || void 0,
                "data-hover": hover === o.id || void 0,
                "data-ad-anchor": `${o.id}:row`,
                onPointerMove: () => {
                  const i = live.indexOf(o);
                  if (i >= 0 && (i !== at || !lit)) {
                    setAt(i);
                    setLit(true);
                  }
                },
                onClick: () => !o.disabled && pick(o.id),
                className: "ad-picklist__option",
                children: row(o, false)
              }
            )
          ] }, o.id);
        })
      ] }),
      /* @__PURE__ */ jsx9("div", { ref: layerRef, className: "ad-picklist__layer", children: shown.map((o) => [
        (o.leadControl != null || o.hintControl != null) && /* @__PURE__ */ jsx9(
          "div",
          {
            "data-ad-for": `${o.id}:row`,
            "data-hover": hover === o.id || void 0,
            className: "ad-picklist__over",
            onPointerEnter: () => setHover(o.id),
            onPointerLeave: () => setHover((h) => h === o.id ? null : h),
            children: row(o, true)
          },
          `${o.id}:row`
        )
      ]) })
    ] }),
    next && /* @__PURE__ */ jsx9("div", { role: "group", "aria-label": next.label, className: "ad-picklist__next", children: /* @__PURE__ */ jsx9(ButtonSizeScope, { size: "row", children: next.actions }) }),
    footer != null && /* @__PURE__ */ jsx9("div", { className: "ad-picklist__footer", children: footer })
  ] });
}

// src/components/Navigation/Navigation.tsx
import { useLayoutEffect as useLayoutEffect4, useMemo as useMemo2, useRef as useRef8, useState as useState7 } from "react";

// src/components/dropLine.ts
function dropLineProps(at, axis = "y") {
  if (!at) return {};
  return { "data-ad-drop": axis === "x" ? `${at}-x` : at };
}

// src/components/Navigation/MenuPieces.tsx
import { createContext as createContext5, useContext as useContext5, useEffect as useEffect4, useRef as useRef7 } from "react";

// src/components/Navigation/menuFoots.ts
var heard = /* @__PURE__ */ new Set();
var tell = () => heard.forEach((f) => f());
function onMenuFootsChange(f) {
  heard.add(f);
  return () => {
    heard.delete(f);
  };
}
function watchMenuFoot(el) {
  tell();
  const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(tell) : null;
  ro?.observe(el);
  return () => {
    ro?.disconnect();
    tell();
  };
}

// src/components/Navigation/MenuPieces.tsx
import { jsx as jsx10, jsxs as jsxs8 } from "react/jsx-runtime";
var strip = (h) => {
  if (!h) return {};
  const { className: _c, style: _s, ...rest } = h;
  return rest;
};
var Folded = createContext5(false);
var InList = createContext5(false);
function MenuFrame({ rail = false, ariaLabel, children, frameProps }) {
  return /* @__PURE__ */ jsx10(Folded.Provider, { value: rail, children: /* @__PURE__ */ jsx10("nav", { ...strip(frameProps), "aria-label": ariaLabel, className: cx(rail ? "ad-rail" : "ad-side", "ad-menu-frame"), children }) });
}
function MenuList({ children, listProps, form }) {
  const rail = useContext5(Folded);
  const cls = rail ? cx(form === "nested" ? "ad-rail__pinned" : "ad-rail__group", form === "projects" && "ad-rail__group--projects") : cx("ad-side__list", form === "nested" && "ad-side__list--nested");
  const list = useRef7(null);
  useScrollFade(list);
  return /* @__PURE__ */ jsx10("ul", { ref: list, ...strip(listProps), className: cx(cls, "ad-menu__list"), children: /* @__PURE__ */ jsx10(InList.Provider, { value: true, children }) });
}
function MenuItem({ danger, icon, home, pill, label, current, onPress, trail, children, itemProps, ariaLabel, codeSlot, expanded }) {
  const rail = useContext5(Folded);
  const Row3 = useContext5(InList) ? "li" : "div";
  const name = ariaLabel ?? (typeof label === "string" ? label : void 0);
  const tip = useQuietTip(home || rail ? name : void 0, { folds: true });
  return /* @__PURE__ */ jsxs8(Row3, { ...strip(itemProps), className: "ad-menu__row", children: [
    /* @__PURE__ */ jsxs8("div", { className: "ad-menu__line", children: [
      /* @__PURE__ */ jsxs8("button", { type: "button", className: cx(rail ? pill ? "ad-rail__project" : "ad-rail__item" : "ad-side__item", home && (rail ? "ad-rail__home" : "ad-side__home"), danger && !rail && "ad-side__item--danger"), "aria-current": current ? "page" : void 0, "aria-expanded": expanded, "aria-label": rail || home ? name : void 0, ...home || rail ? tip.hover : {}, onClick: onPress, children: [
        home ? rail ? /* @__PURE__ */ jsx10("span", { className: "ad-rail__x", "aria-hidden": "true" }) : /* @__PURE__ */ jsx10("span", { className: "ad-side__icon", "aria-hidden": "true", children: /* @__PURE__ */ jsx10("span", { className: "ad-rail__x" }) }) : pill ? !rail && codeSlot ? /* @__PURE__ */ jsx10("span", { className: "ad-side__icon ad-menu__code", "aria-hidden": "true", children: /* @__PURE__ */ jsx10(ProjectPill, { code: pill.code, current: pill.current, color: pill.color }) }) : /* @__PURE__ */ jsx10(ProjectPill, { code: pill.code, current: pill.current, color: pill.color }) : icon != null && /* @__PURE__ */ jsx10("span", { className: rail ? void 0 : cx("ad-side__icon", codeSlot && "ad-menu__code"), "aria-hidden": typeof label === "string" ? true : void 0, children: typeof icon === "string" ? slotIcon(icon, { size: "lg", weight: "light" }) : icon }),
        !rail && !home && /* @__PURE__ */ jsx10("span", { className: cx("ad-menu__label", "ad-clamp-line", pill && "ad-menu__label--project"), children: label })
      ] }),
      (home || rail) && tip.node,
      !rail && trail != null && /* @__PURE__ */ jsx10("span", { className: "ad-menu__trail", children: /* @__PURE__ */ jsx10(ButtonSizeScope, { size: "row", children: trail }) })
    ] }),
    children
  ] });
}
function MenuFoot({ children }) {
  const rail = useContext5(Folded);
  const foot = useRef7(null);
  useEffect4(() => foot.current ? watchMenuFoot(foot.current) : void 0, []);
  return /* @__PURE__ */ jsx10("div", { ref: foot, className: cx(rail ? "ad-rail__foot" : "ad-side__foot", "ad-menu__foot"), children });
}
function MenuSeparator({ itemProps, onRemove, removeLabel = "Remove separator" }) {
  if (useContext5(InList)) return /* @__PURE__ */ jsxs8("li", { ...strip(itemProps), className: cx("ad-menu__sep", onRemove && "ad-menu__sep--removable"), children: [
    /* @__PURE__ */ jsx10("span", { role: "separator" }),
    onRemove && /* @__PURE__ */ jsx10(ButtonSizeScope, { size: "row", children: /* @__PURE__ */ jsx10(IconButton, { className: "ad-menu__sep-remove", label: removeLabel, onClick: onRemove, children: /* @__PURE__ */ jsx10(Icon, { job: "x" }) }) })
  ] });
  const Row3 = "div";
  return /* @__PURE__ */ jsx10(Row3, { ...strip(itemProps), role: "separator", className: "ad-menu__sep" });
}

// src/components/Navigation/Navigation.tsx
import { jsx as jsx11, jsxs as jsxs9 } from "react/jsx-runtime";
var dataOnly = (hooks) => hooks ? Object.fromEntries(Object.entries(hooks).filter(([k]) => k.startsWith("data-"))) : {};
var isSep = (s) => s.kind === "separator";
var landBeside = (ids, id, target) => {
  const down = ids.indexOf(id) < ids.indexOf(target);
  const n = ids.filter((x) => x !== id);
  n.splice(n.indexOf(target) + (down ? 1 : 0), 0, id);
  return n;
};
function useMenuDrag(onReorder) {
  const [drag, setDrag] = useState7(null);
  const [over, setOver] = useState7(null);
  return (group, id, ids) => onReorder ? {
    draggable: true,
    ...dropLineProps(over === id && drag?.group === group && drag.id !== id ? ids.indexOf(drag.id) < ids.indexOf(id) ? "after" : "before" : null),
    onDragStart: (e) => {
      e.stopPropagation();
      e.dataTransfer.effectAllowed = "move";
      setDrag({ group, id });
    },
    onDragOver: (e) => {
      if (drag?.group === group) {
        e.preventDefault();
        e.stopPropagation();
        setOver(id);
      }
    },
    onDragEnd: () => {
      setDrag(null);
      setOver(null);
    },
    onDrop: (e) => {
      if (drag?.group !== group) return;
      e.preventDefault();
      e.stopPropagation();
      if (drag.id !== id) onReorder(group, landBeside(ids, drag.id, id));
      setDrag(null);
      setOver(null);
    },
    onKeyDown: (e) => {
      if (!e.altKey || e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
      const row = e.target.closest('[draggable="true"], li');
      if (row !== e.currentTarget) return;
      e.preventDefault();
      e.stopPropagation();
      const at = ids.indexOf(id), to = at + (e.key === "ArrowUp" ? -1 : 1);
      if (to < 0 || to >= ids.length) return;
      const n = [...ids];
      n.splice(at, 1);
      n.splice(to, 0, id);
      const held = e.target;
      onReorder(group, n);
      requestAnimationFrame(() => held.focus());
    }
  } : {};
}
var X = () => /* @__PURE__ */ jsx11("span", { className: "ad-rail__x", "aria-hidden": "true" });
function ProjectPill({ code: code2, current, color, onPress, pressLabel, column }) {
  const hue = projectPillHue(color);
  const shown = hue && !current ? hue : void 0;
  const style = { ["--ad-code-len"]: code2.length, ...shown ? { ["--ad-pill"]: shown } : {} };
  if (onPress) return /* @__PURE__ */ jsx11("button", { type: "button", "aria-label": pressLabel ?? code2, onClick: (e) => {
    e.stopPropagation();
    onPress();
  }, className: cx("ad-project-pill", "ad-project-pill--press", current && "ad-project-pill--current", column && "ad-project-pill--column"), style, "data-coloured": shown ? true : void 0, children: code2 });
  return /* @__PURE__ */ jsx11("span", { className: cx("ad-project-pill", current && "ad-project-pill--current", column && "ad-project-pill--column"), style, "data-coloured": shown ? true : void 0, children: code2 });
}
function Rail({ foot = [], screens, projects, projectsScreen, current, onSelect, onHome, onSettings, onToggle, onReorder, labels: l = {} }) {
  const L = { home: "Home", settings: "Settings", expand: "Open the menu", menu: "Main", ...l };
  const movable = useMenuDrag(onReorder);
  const projectIds = projects.map((x) => x.id);
  const nested = !!projectsScreen && screens.some((x) => x.id === projectsScreen);
  const pills = projects.map((p) => /* @__PURE__ */ jsx11(MenuItem, { pill: { code: p.code, current: current === p.id, color: p.color }, label: p.name, ariaLabel: `${p.code} ${p.name}`, current: current === p.id, onPress: () => onSelect(p.id), itemProps: { ...dataOnly(p.hooks), ...movable("projects", p.id, projectIds) } }, p.id));
  return /* @__PURE__ */ jsxs9(MenuFrame, { rail: true, ariaLabel: L.menu, children: [
    onToggle ? /* @__PURE__ */ jsx11(MenuItem, { home: true, label: L.expand, expanded: false, onPress: onToggle }) : /* @__PURE__ */ jsx11(MenuItem, { home: true, label: L.home, onPress: onHome ?? (() => {
    }) }),
    /* @__PURE__ */ jsx11(MenuList, { children: screens.map((s) => isSep(s) ? /* @__PURE__ */ jsx11(MenuSeparator, { itemProps: { ...dataOnly(s.hooks), ...movable("screens", s.id, screens.map((x) => x.id)) } }, s.id) : /* @__PURE__ */ jsx11(MenuItem, { icon: s.icon, label: s.label, current: current === s.id, onPress: () => onSelect(s.id), itemProps: { ...dataOnly(s.hooks), ...movable("screens", s.id, screens.map((x) => x.id)) }, children: nested && projectsScreen === s.id && projects.length > 0 && /* @__PURE__ */ jsx11(MenuList, { form: "nested", children: pills }) }, s.id)) }),
    !nested && projects.length > 0 && /* @__PURE__ */ jsx11(MenuList, { form: "projects", children: pills }),
    /* @__PURE__ */ jsxs9(MenuFoot, { children: [
      foot.map((s) => /* @__PURE__ */ jsx11(MenuItem, { icon: s.icon, label: s.label, current: current === s.id, onPress: () => onSelect(s.id), itemProps: dataOnly(s.hooks) }, s.id)),
      /* @__PURE__ */ jsx11(MenuItem, { icon: "gear", label: L.settings, current: current === "settings", onPress: onSettings })
    ] })
  ] });
}
function SideMenu({ foot = [], screens, projects, views = [], current, onSelect, onHome, onSettings, onToggle, onReorder, onAddSeparator, onRemoveSeparator, projectsScreen, labels: l = {} }) {
  const L = { home: "Home", menu: "Main", settings: "Settings", fold: "Fold the menu", addSeparator: "Add a separator here", removeSeparator: "Remove separator", ...l };
  const [gap, setGap] = useState7(null);
  const findGap = (e) => {
    const list = e.currentTarget, nav = list.closest(".ad-menu-frame");
    if (!nav) return;
    const nb = nav.getBoundingClientRect(), lb = list.getBoundingClientRect();
    const items = Array.from(list.children).slice(1);
    let best = null, dist = tokenPx("--space-2", 8) + 1;
    for (let i = 0; i + 1 < items.length && i + 1 < screens.length; i++) {
      if (isSep(screens[i]) || isSep(screens[i + 1])) continue;
      const y = (items[i].getBoundingClientRect().bottom + items[i + 1].getBoundingClientRect().top) / 2;
      const d = Math.abs(e.clientY - y);
      if (d < dist) {
        dist = d;
        best = { after: screens[i].id, y: y - nb.top + nav.scrollTop, x: lb.left - nb.left, w: lb.width };
      }
    }
    setGap((was) => was && best && was.after === best.after && was.y === best.y ? was : best);
  };
  const movable = useMenuDrag(onReorder);
  const nested = !!projectsScreen && screens.some((x) => x.id === projectsScreen);
  const projectIds = projects.map((x) => x.id);
  const projectRows = projects.map((p) => /* @__PURE__ */ jsx11(MenuItem, { pill: { code: p.code, current: current === p.id, color: p.color }, label: p.name, current: current === p.id, onPress: () => onSelect(p.id), itemProps: { ...dataOnly(p.hooks), ...movable("projects", p.id, projectIds) } }, p.id));
  return /* @__PURE__ */ jsxs9(MenuFrame, { ariaLabel: L.menu, children: [
    /* @__PURE__ */ jsxs9(MenuList, { listProps: onAddSeparator ? { onPointerMove: findGap, onPointerLeave: (e) => {
      if (!e.relatedTarget?.closest?.(".ad-insert")) setGap(null);
    } } : void 0, children: [
      onToggle ? /* @__PURE__ */ jsx11(MenuItem, { home: true, label: L.fold, expanded: true, onPress: onToggle }) : /* @__PURE__ */ jsx11(MenuItem, { home: true, label: L.home, onPress: onHome ?? (() => {
      }) }),
      screens.map((s) => isSep(s) ? /* @__PURE__ */ jsx11(MenuSeparator, { onRemove: onRemoveSeparator ? () => onRemoveSeparator(s.id) : void 0, removeLabel: L.removeSeparator, itemProps: { ...dataOnly(s.hooks), ...movable("screens", s.id, screens.map((x) => x.id)) } }, s.id) : /* @__PURE__ */ jsx11(MenuItem, { icon: s.icon, label: s.label, current: current === s.id, onPress: () => onSelect(s.id), itemProps: { ...dataOnly(s.hooks), ...movable("screens", s.id, screens.map((x) => x.id)) }, children: projectsScreen === s.id && projects.length > 0 && /* @__PURE__ */ jsx11(MenuList, { form: "nested", children: projectRows }) }, s.id))
    ] }),
    gap && onAddSeparator && /* @__PURE__ */ jsx11("div", { className: "ad-insert ad-insert--row ad-menu__insert", style: { left: gap.x, top: gap.y, width: gap.w }, onPointerLeave: () => setGap(null), children: /* @__PURE__ */ jsx11("button", { type: "button", className: "ad-insert__mark", "aria-label": L.addSeparator, title: L.addSeparator, onClick: () => {
      const g = gap;
      setGap(null);
      onAddSeparator(g.after);
    }, children: /* @__PURE__ */ jsx11(Icon, { name: "plus", size: "sm" }) }) }),
    !nested && projects.length > 0 && /* @__PURE__ */ jsx11(MenuList, { children: projectRows }),
    views.length > 0 && /* @__PURE__ */ jsx11(MenuList, { children: views.map((v) => /* @__PURE__ */ jsx11(MenuItem, { icon: "star", label: v.label, current: current === v.id, onPress: () => onSelect(v.id), itemProps: dataOnly(v.hooks) }, v.id)) }),
    (foot.length > 0 || onSettings) && /* @__PURE__ */ jsxs9(MenuFoot, { children: [
      foot.map((s) => /* @__PURE__ */ jsx11(MenuItem, { icon: s.icon, label: s.label, current: current === s.id, onPress: () => onSelect(s.id), itemProps: dataOnly(s.hooks) }, s.id)),
      onSettings && /* @__PURE__ */ jsx11(MenuItem, { icon: "gear", label: L.settings, current: current === "settings", onPress: onSettings })
    ] })
  ] });
}
var TITLE_STEPS = 3;
function useFitTitle(text) {
  const ref = useRef8(null);
  const [step, setStep] = useState7(0);
  const [cut, setCut] = useState7(false);
  useLayoutEffect4(() => {
    const el = ref.current;
    if (!el) return void 0;
    const fit = () => {
      for (let i = 0; i < TITLE_STEPS; i += 1) {
        el.dataset.fit = String(i);
        const line = parseFloat(getComputedStyle(el).lineHeight) || 0;
        const fits = el.scrollWidth <= el.clientWidth + 0.5 && (line === 0 || el.scrollHeight <= line * 2 + 1);
        if (fits || i === TITLE_STEPS - 1) {
          setStep(i);
          setCut(!fits);
          return;
        }
      }
    };
    fit();
    if (typeof ResizeObserver === "undefined") return void 0;
    let width = -1;
    const ro = new ResizeObserver((entries) => {
      const w = Math.round(entries[entries.length - 1]?.contentRect.width ?? -1);
      if (w === width) return;
      width = w;
      fit();
    });
    ro.observe(el.parentElement ?? el);
    return () => ro.disconnect();
  }, [text]);
  return { ref, step, cut };
}
function PageList({ ariaLabel, head, search, groups: given, current, onPick, onReorder, order, inline, onToggle, lead, foot = [], onSettings, labels: l = {} }) {
  const searching = !!search && search.value.trim() !== "" && search.results != null;
  const top = !!onToggle || !!lead;
  const L = { fold: "Fold the menu", settings: "Settings", ...l };
  const groups = useMemo2(() => {
    if (!order || order.length === 0) return given;
    const rank = new Map(order.map((id, i) => [id, i]));
    return given.map((g) => ({ ...g, pages: [...g.pages.filter((p) => rank.has(p.id)).sort((a, b) => rank.get(a.id) - rank.get(b.id)), ...g.pages.filter((p) => !rank.has(p.id))] }));
  }, [given, order]);
  const movable = useMenuDrag(onReorder ? (group, ids) => onReorder(groups.flatMap((g, i) => String(i) === group ? ids : g.pages.map((p) => p.id))) : void 0);
  const foldTip = useQuietTip(L.fold, { folds: true }), gearTip = useQuietTip(L.settings);
  const title = useFitTitle(head?.title);
  const titleTip = useQuietTip(title.cut && typeof head?.title === "string" ? head.title : void 0);
  const pagesRef = useRef8(null);
  useScrollFade(pagesRef);
  return /* @__PURE__ */ jsxs9("nav", { className: cx("ad-side ad-page-list", inline && "ad-page-list--inline", top && "ad-page-list--menu"), "aria-label": ariaLabel, children: [
    top && /* @__PURE__ */ jsxs9("div", { className: "ad-page-list__top", children: [
      onToggle && /* @__PURE__ */ jsx11("button", { type: "button", className: "ad-rail__item ad-page-list__x", "aria-label": L.fold, ...foldTip.hover, "aria-expanded": true, onClick: onToggle, children: /* @__PURE__ */ jsx11(X, {}) }),
      onToggle && foldTip.node,
      lead && /* @__PURE__ */ jsx11("span", { className: "ad-page-list__lead", ...dataOnly(lead.hooks), children: /* @__PURE__ */ jsx11(IconButton, { label: lead.label, onClick: lead.onPress, children: slotIcon(lead.icon, { size: "lg", weight: "light" }) }) })
    ] }),
    head && /* @__PURE__ */ jsxs9("div", { className: "ad-page-list__head", children: [
      head.eyebrow != null && /* @__PURE__ */ jsx11("span", { className: "ad-page-list__eyebrow ad-type-caption", children: head.eyebrow }),
      /* @__PURE__ */ jsx11("span", { ref: title.ref, className: "ad-page-list__title", "data-fit": title.step, tabIndex: titleTip.node ? 0 : void 0, ...titleTip.hover, children: head.title }),
      titleTip.node,
      head.sub != null && /* @__PURE__ */ jsx11("span", { className: "ad-page-list__sub", children: head.sub }),
      head.state != null && /* @__PURE__ */ jsx11("span", { className: "ad-page-list__state", children: head.state })
    ] }),
    search && /* @__PURE__ */ jsx11("div", { className: "ad-page-list__search", children: /* @__PURE__ */ jsx11(
      TextField,
      {
        wide: true,
        icon: "search",
        "aria-label": search.label ?? search.placeholder ?? "Search",
        placeholder: search.placeholder,
        value: search.value,
        end: search.value ? /* @__PURE__ */ jsx11(ButtonSizeScope, { size: "row", children: /* @__PURE__ */ jsx11(IconButton, { label: search.clearLabel ?? "Clear search", onClick: () => search.onChange(""), children: /* @__PURE__ */ jsx11(Icon, { job: "x" }) }) }) : void 0,
        onChange: (e) => search.onChange(e.target.value),
        onKeyDown: (e) => {
          if (e.key === "Escape" && search.value) {
            e.preventDefault();
            e.stopPropagation();
            search.onChange("");
          }
          if (e.key === "ArrowDown") {
            const first = e.currentTarget.closest(".ad-page-list")?.querySelector(".ad-page-list__results button, .ad-page-list__results [tabindex], .ad-page-list__group button");
            if (first) {
              e.preventDefault();
              first.focus();
            }
          }
        }
      }
    ) }),
    /* @__PURE__ */ jsxs9("div", { ref: pagesRef, className: "ad-page-list__pages", children: [
      searching && /* @__PURE__ */ jsx11("div", { className: "ad-page-list__results", children: search.results }),
      !searching && groups.map((g, gi) => /* @__PURE__ */ jsxs9("div", { className: "ad-page-list__group", children: [
        g.label !== "" && /* @__PURE__ */ jsx11(GroupHeading, { rule: "none", children: g.label }),
        /* @__PURE__ */ jsx11("ul", { className: "ad-side__list", children: g.pages.map((p) => /* @__PURE__ */ jsxs9("li", { ...dataOnly(p.hooks), ...movable(String(gi), p.id, g.pages.map((x) => x.id)), children: [
          /* @__PURE__ */ jsxs9("button", { type: "button", className: "ad-side__item", "aria-current": p.id === current ? "page" : void 0, onClick: () => onPick(p.id), children: [
            (p.face || p.icon) && /* @__PURE__ */ jsx11("span", { className: "ad-side__icon", "aria-hidden": "true", children: p.face ? /* @__PURE__ */ jsx11(Avatar, { name: p.face.name, src: p.face.src, decorative: true }) : slotIcon(p.icon) }),
            /* @__PURE__ */ jsx11("span", { className: "ad-menu__label ad-clamp-line", children: p.label }),
            p.count != null && /* @__PURE__ */ jsx11("span", { className: "ad-page-list__count", children: p.count })
          ] }),
          p.pages != null && p.pages.length > 0 && /* @__PURE__ */ jsx11("ul", { className: "ad-side__list ad-side__list--nested ad-page-list__inside", children: p.pages.map((s) => /* @__PURE__ */ jsx11("li", { ...dataOnly(s.hooks), children: /* @__PURE__ */ jsxs9("button", { type: "button", className: "ad-side__item", "aria-current": s.id === current ? "page" : void 0, onClick: () => onPick(s.id), children: [
            s.icon && /* @__PURE__ */ jsx11("span", { className: "ad-side__icon", "aria-hidden": "true", children: slotIcon(s.icon) }),
            /* @__PURE__ */ jsx11("span", { className: "ad-menu__label ad-clamp-line", children: s.label })
          ] }) }, s.id)) })
        ] }, p.id)) })
      ] }, g.label || g.pages[0]?.id))
    ] }),
    (foot.length > 0 || onSettings) && /* @__PURE__ */ jsxs9(MenuFoot, { children: [
      foot.map((s) => /* @__PURE__ */ jsx11(MenuItem, { icon: s.icon, label: s.label, current: current === s.id, onPress: () => onPick(s.id), itemProps: dataOnly(s.hooks) }, s.id)),
      onSettings && /* @__PURE__ */ jsx11("button", { type: "button", className: "ad-rail__item ad-page-list__gear", "aria-label": L.settings, ...gearTip.hover, "aria-current": current === "settings" ? "page" : void 0, onClick: onSettings, children: slotIcon("gear", { size: "lg", weight: "light" }) }),
      onSettings && gearTip.node
    ] })
  ] });
}

// src/components/Popover/Popover.tsx
import { createContext as createContext6, useCallback as useCallback2, useContext as useContext6, useEffect as useEffect6, useId as useId4, useLayoutEffect as useLayoutEffect7, useRef as useRef10, useState as useState9 } from "react";

// src/components/Writing/TokenInput.tsx
import { useEffect as useEffect5, useLayoutEffect as useLayoutEffect5, useRef as useRef9, useState as useState8 } from "react";

// src/components/Tag/Tag.tsx
import { Fragment as Fragment6, jsx as jsx12, jsxs as jsxs10 } from "react/jsx-runtime";
function FilterTag({ axis, value, icon, face, onRemove, removeLabel = "Remove filter", size = "bar", className }) {
  return /* @__PURE__ */ jsxs10("span", { className: cx("ad-filter-tag", size === "row" && "ad-filter-tag--row", className), children: [
    (face || icon != null) && /* @__PURE__ */ jsx12("span", { className: "ad-filter-tag__icon", "aria-hidden": "true", children: face ? /* @__PURE__ */ jsx12(Avatar, { name: face.name, src: face.src, size: "sm", decorative: true }) : slotIcon(icon, { size: "sm" }) }),
    axis != null && /* @__PURE__ */ jsx12("span", { className: "ad-filter-tag__axis", children: axis }),
    /* @__PURE__ */ jsx12("span", { className: "ad-filter-tag__value ad-clamp-line", title: typeof value === "string" ? value : void 0, children: value }),
    /* @__PURE__ */ jsx12(ButtonSizeScope, { size: "row", children: /* @__PURE__ */ jsx12(IconButton, { className: "ad-filter-tag__remove", label: removeLabel, onClick: onRemove, children: /* @__PURE__ */ jsx12(Icon, { job: "x" }) }) })
  ] });
}
function ActiveFilters({ filters, onRemove, onClear, clearLabel = "Clear", label = "Active filters" }) {
  if (!filters.length) return null;
  return /* @__PURE__ */ jsxs10("div", { className: "ad-active-filters", role: "group", "aria-label": label, children: [
    filters.map((f) => /* @__PURE__ */ jsx12(FilterTag, { icon: f.icon, axis: f.axis, value: f.value, onRemove: () => onRemove(f.id), removeLabel: `Remove filter ${f.axis}: ${f.value}` }, f.id)),
    onClear && /* @__PURE__ */ jsx12(ButtonSizeScope, { size: "bar", children: /* @__PURE__ */ jsx12(Button, { onClick: onClear, children: clearLabel }) })
  ] });
}
function TokenPill({ children }) {
  return /* @__PURE__ */ jsx12("span", { className: "ad-token", children: String(children) });
}
function UnreadDot({ label = "unread", className }) {
  return /* @__PURE__ */ jsx12("span", { role: "img", "aria-label": label, className: cx("ad-unread", className) });
}
function CommentPin({ count, label, mine, mineLabel = "waiting on you", className, type = "button", onPointerEnter, onPointerLeave, onFocus, onBlur, ...rest }) {
  const { triggerProps: tip, node } = useTooltip(label, { describes: false });
  return /* @__PURE__ */ jsxs10(Fragment6, { children: [
    /* @__PURE__ */ jsx12(
      "button",
      {
        type,
        ...rest,
        "aria-label": mine && count > 0 ? `${label}, ${mineLabel}` : label,
        "data-open": count > 0 || void 0,
        onPointerEnter: (e) => {
          onPointerEnter?.(e);
          tip.onPointerEnter(e);
        },
        onPointerLeave: (e) => {
          onPointerLeave?.(e);
          tip.onPointerLeave(e);
        },
        onFocus: (e) => {
          onFocus?.(e);
          tip.onFocus(e);
        },
        onBlur: (e) => {
          onBlur?.(e);
          tip.onBlur();
        },
        className: cx("ad-comment-pin", className),
        children: /* @__PURE__ */ jsx12(Icon, { job: "comment", size: "sm", fill: count > 0 })
      }
    ),
    node
  ] });
}

// src/components/Writing/TokenInput.tsx
import { jsx as jsx13, jsxs as jsxs11 } from "react/jsx-runtime";
var CHIP = { project: "project", track: "kind-track", from: "from", date: "calendar", deadline: "calendar", priority: "flag", person: "user", recurrence: "repeat", reminder: "bell" };
var DEPTS = /* @__PURE__ */ new Set(["lighting", "video", "eng", "sfx", "content", "scenic", "direction", "admin", "pm", "lasers"]);
function readTokens(value, read2) {
  if (read2.kind === "query") return queryTokens(value, read2.vocabulary);
  const { projects, sections } = read2.vocabulary;
  return parseTask(value, { today: read2.today, vocabulary: read2.vocabulary, projectId: read2.projectId, fromSign: read2.fromSign }).tokens.map((t) => {
    let icon;
    let resolved = t.meaning;
    if (t.kind === "project") resolved = projects.find((p) => p.id === t.id)?.name ?? t.meaning;
    if (t.kind === "section") {
      const name = sections.find((x) => x.id === t.id)?.name ?? t.meaning;
      resolved = name.charAt(0).toUpperCase() + name.slice(1);
      const dept = name.toLowerCase();
      if (DEPTS.has(dept)) icon = `dept-${dept}`;
    } else if (CHIP[t.kind]) icon = CHIP[t.kind];
    return { start: t.start, end: t.end, label: t.label, resolved, icon };
  });
}
var useIso = typeof window === "undefined" ? useEffect5 : useLayoutEffect5;
function readRaw(root) {
  let s = "";
  root.childNodes.forEach((n) => {
    if (n.nodeType === Node.TEXT_NODE) s += n.textContent ?? "";
    else if (n instanceof HTMLElement) s += n.dataset.raw ?? n.textContent ?? "";
  });
  return s.replace(/\u00a0/g, " ");
}
function caretOffset(root) {
  const sel = window.getSelection();
  if (!sel || !sel.rangeCount || !root.contains(sel.anchorNode)) return null;
  let off = 0;
  for (const n of Array.from(root.childNodes)) {
    if (n === sel.anchorNode || n.contains(sel.anchorNode)) {
      if (n.nodeType === Node.TEXT_NODE) return off + sel.anchorOffset;
      return off + (n.dataset.raw ?? "").length;
    }
    off += n.nodeType === Node.TEXT_NODE ? (n.textContent ?? "").length : (n.dataset.raw ?? n.textContent ?? "").length;
  }
  if (sel.anchorNode === root) {
    let o = 0;
    Array.from(root.childNodes).slice(0, sel.anchorOffset).forEach((n) => {
      o += n.nodeType === Node.TEXT_NODE ? (n.textContent ?? "").length : (n.dataset.raw ?? "").length;
    });
    return o;
  }
  return off;
}
function placeCaret(root, at) {
  const sel = window.getSelection();
  if (!sel) return;
  const range = document.createRange();
  let off = 0;
  for (const n of Array.from(root.childNodes)) {
    const len = n.nodeType === Node.TEXT_NODE ? (n.textContent ?? "").length : (n.dataset.raw ?? "").length;
    if (at <= off + len) {
      if (n.nodeType === Node.TEXT_NODE) range.setStart(n, at - off);
      else range.setStartAfter(n);
      range.collapse(true);
      sel.removeAllRanges();
      sel.addRange(range);
      return;
    }
    off += len;
  }
  range.selectNodeContents(root);
  range.collapse(false);
  sel.removeAllRanges();
  sel.addRange(range);
}
function TokenInput({ value, onChange, read: read2, onSubmit, label, placeholder, suggestions, lead, showResolved = true, onRemoveToken, removeLabel = "Remove", resolvedLabel = "Understood", onKeyDown: onKeys, size, caretTo, onCaret, autoFocus, onFocus, onBlur, className }) {
  const kind = read2.kind;
  const box = useRef9(null);
  const caret = useRef9(null);
  const blurred = useRef9(false);
  const composing = useRef9(false);
  const justComposed = useRef9(false);
  const [moved, setMoved] = useState8(0);
  const tokens = readTokens(value, read2);
  const refresh = (leaving = false) => {
    const el = box.current;
    if (!el) return;
    blurred.current = leaving;
    caret.current = leaving ? null : caretOffset(el);
    setMoved((n) => n + 1);
  };
  useIso(() => {
    const el = box.current;
    if (!el || composing.current) return;
    const at = blurred.current || document.activeElement !== el ? null : caret.current ?? caretOffset(el);
    const frag = document.createDocumentFragment();
    let i = 0;
    for (const t of tokens) {
      const live = at != null && at > t.start && at < t.end;
      if (live) continue;
      if (t.start > i) frag.append(document.createTextNode(value.slice(i, t.start)));
      const pill = document.createElement("span");
      pill.className = "ad-token";
      pill.contentEditable = "false";
      pill.dataset.raw = value.slice(t.start, t.end);
      pill.textContent = t.label;
      frag.append(pill);
      i = t.end;
    }
    if (i < value.length) frag.append(document.createTextNode(value.slice(i)));
    el.replaceChildren(frag);
    if (at != null) placeCaret(el, at);
    caret.current = null;
    onCaret?.(at);
  }, [value, moved]);
  const placed = useRef9(null);
  useIso(() => {
    if (!caretTo || placed.current === caretTo.key || !box.current) return;
    placed.current = caretTo.key;
    box.current.focus();
    blurred.current = false;
    caret.current = caretTo.at;
    setMoved((n) => n + 1);
  }, [caretTo?.key]);
  useEffect5(() => {
    if (!autoFocus || !box.current) return;
    box.current.focus();
    placeCaret(box.current, value.length);
    onCaret?.(value.length);
  }, []);
  const onInput = () => {
    const el = box.current;
    if (!el || composing.current) return;
    caret.current = caretOffset(el);
    onChange(readRaw(el));
  };
  const onKeyDown2 = (e) => {
    if (e.nativeEvent.isComposing || composing.current || e.keyCode === 229 || justComposed.current) return;
    onKeys?.(e);
    if (e.defaultPrevented) return;
    if (e.key === "Enter") {
      e.preventDefault();
      onSubmit?.(value);
    }
  };
  return /* @__PURE__ */ jsxs11("div", { className: cx("ad-token-input", `ad-token-input--${kind}`, size === "roomy" && "ad-token-input--roomy", className), children: [
    /* @__PURE__ */ jsxs11("div", { className: "ad-token-input__field", onClick: (e) => {
      if (e.target === e.currentTarget) box.current?.focus();
    }, children: [
      lead && /* @__PURE__ */ jsx13("span", { className: "ad-token-input__lead", children: lead }),
      /* @__PURE__ */ jsx13(
        "div",
        {
          ref: box,
          role: "textbox",
          "aria-label": label,
          "aria-multiline": "false",
          contentEditable: true,
          suppressContentEditableWarning: true,
          "data-empty": value ? void 0 : "",
          "data-placeholder": placeholder ?? label,
          spellCheck: kind === "todo",
          className: "ad-token-input__box",
          onInput,
          onCompositionStart: () => {
            composing.current = true;
          },
          onCompositionEnd: () => {
            composing.current = false;
            justComposed.current = true;
            setTimeout(() => {
              justComposed.current = false;
            }, 0);
            onInput();
          },
          onKeyDown: onKeyDown2,
          onKeyUp: (e) => {
            if (e.key.startsWith("Arrow") || e.key === "Home" || e.key === "End") refresh();
            else if (box.current) onCaret?.(caretOffset(box.current));
          },
          onMouseUp: () => refresh(),
          onFocus: () => {
            blurred.current = false;
            onFocus?.();
          },
          onBlur: () => {
            refresh(true);
            onBlur?.();
          },
          onPaste: (e) => {
            e.preventDefault();
            document.execCommand("insertText", false, e.clipboardData.getData("text/plain").replace(/\n/g, " "));
          }
        }
      )
    ] }),
    suggestions,
    showResolved && tokens.length > 0 && /* @__PURE__ */ jsx13("div", { className: "ad-token-input__resolved", role: "group", "aria-label": resolvedLabel, children: tokens.map((t, i) => /* @__PURE__ */ jsx13(
      FilterTag,
      {
        size: "row",
        icon: t.icon,
        value: t.resolved ?? t.label,
        removeLabel: `${removeLabel} ${t.resolved ?? t.label}`,
        onRemove: () => {
          if (onRemoveToken) return onRemoveToken(t, i);
          const before = value.slice(0, t.start).replace(/\s+$/, "");
          const after = value.slice(t.end).replace(/^\s+/, "");
          onChange(before && after ? `${before} ${after}` : before + after);
        }
      },
      i
    )) })
  ] });
}

// src/components/keyScroll.ts
import { useLayoutEffect as useLayoutEffect6 } from "react";
var REACHABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"]), [contenteditable="true"]';
function useKeyScroll(ref) {
  useLayoutEffect6(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      const over = el.scrollHeight > el.clientHeight + 1 || el.scrollWidth > el.clientWidth + 1;
      if (over && !el.querySelector(REACHABLE)) el.tabIndex = 0;
      else el.removeAttribute("tabindex");
    };
    update();
    const ro = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(update);
    ro?.observe(el);
    for (const c of Array.from(el.children)) ro?.observe(c);
    const mo = typeof MutationObserver === "undefined" ? null : new MutationObserver(update);
    mo?.observe(el, { childList: true, subtree: true });
    return () => {
      ro?.disconnect();
      mo?.disconnect();
    };
  }, [ref]);
}

// src/components/Popover/Popover.tsx
import { Fragment as Fragment7, jsx as jsx14, jsxs as jsxs12 } from "react/jsx-runtime";
var TitleId = createContext6(void 0);
var Titled = createContext6(void 0);
function CloseButton({ onClose, label = "Close" }) {
  return /* @__PURE__ */ jsx14("button", { type: "button", className: "ad-close", "aria-label": label, title: label, onClick: onClose });
}
function Popover({ open, onClose, anchor: given, at, within, placement = "drop", width = "card", ariaLabel, noClose, closeLabel, fromBar, keepFocus, id, children, foot, header, className }) {
  const box = useRef10(null);
  const mark = useRef10(null);
  const anchor = at ? mark : given;
  const coarse = useCoarsePointer();
  const style = usePlacement(open, anchor, box, within && coarse ? "foot" : placement, within);
  const z = useLayer(open, onClose, [box, anchor]);
  useFocusReturn(open && !keepFocus, box, "box");
  if (!open) return null;
  return /* @__PURE__ */ jsxs12(Portal, { children: [
    at && /* @__PURE__ */ jsx14("span", { ref: mark, "aria-hidden": "true", className: "ad-menu__at", style: { left: at.x, top: at.y } }),
    /* @__PURE__ */ jsx14(PopoverCard, { cardRef: box, id, onClose, width, ariaLabel, noClose, closeLabel, foot, header, className: cx("ad-popover--placed", fromBar && "ad-popover--from-bar", className), style: { ...style, zIndex: z }, children })
  ] });
}
function PopoverCard({ onClose, width = "card", ariaLabel, noClose, closeLabel, id, header, children, rail, foot, sheet, style, cardRef, cardProps, className }) {
  const titleId = useId4();
  const { className: _c, style: _s, ...hooks } = cardProps ?? {};
  const framed = header != null || rail != null || foot != null;
  const [titled, setTitled] = useState9(false);
  const own = useRef10(null);
  const setCard = useCallback2((el) => {
    own.current = el;
    if (typeof cardRef === "function") cardRef(el);
    else if (cardRef) cardRef.current = el;
  }, [cardRef]);
  useStaysInWindow(own);
  useScrollFade(own);
  const pos = {};
  if (style) {
    for (const k of ["position", "top", "left", "right", "bottom", "inset", "maxHeight", "zIndex", "visibility", "--ad-trigger-w"]) if (style[k] !== void 0) pos[k] = style[k];
  }
  return /* @__PURE__ */ jsxs12(
    "div",
    {
      ...hooks,
      ref: setCard,
      id,
      role: "dialog",
      "aria-label": ariaLabel,
      "aria-labelledby": ariaLabel ? void 0 : titleId,
      tabIndex: -1,
      style: pos,
      className: cx("ad-float", "ad-popover", `ad-popover--${width}`, framed && "ad-popover--framed", !framed && titled && "ad-popover--titled", foot != null && "ad-popover--with-foot", rail != null && "ad-popover--rail", sheet && "ad-popover--sheet", className),
      children: [
        !noClose && /* @__PURE__ */ jsx14(CloseButton, { onClose, label: closeLabel }),
        /* @__PURE__ */ jsx14(TitleId.Provider, { value: titleId, children: /* @__PURE__ */ jsx14(Titled.Provider, { value: setTitled, children: !framed ? children : /* @__PURE__ */ jsxs12(Fragment7, { children: [
          header != null && /* @__PURE__ */ jsx14("div", { className: "ad-popover__head", children: header }),
          rail != null ? /* @__PURE__ */ jsxs12("div", { className: "ad-popover__cols", children: [
            /* @__PURE__ */ jsx14(Body, { children }),
            /* @__PURE__ */ jsx14(Body, { rail: true, children: rail })
          ] }) : /* @__PURE__ */ jsx14(Body, { children })
        ] }) }) }),
        foot != null && /* @__PURE__ */ jsx14("div", { className: "ad-popover__foot", children: /* @__PURE__ */ jsx14(ButtonSizeScope, { size: "row", children: foot }) })
      ]
    }
  );
}
function Body({ rail, children }) {
  const ref = useRef10(null);
  useKeyScroll(ref);
  useScrollFade(ref);
  return /* @__PURE__ */ jsx14("div", { ref, className: cx("ad-popover__body", rail && "ad-popover__rail"), children });
}
function PopoverHeader({ eyebrow, title, chip, lead, description, onRename, renameLabel, action, read: read2, suggestions }) {
  const own = useId4();
  const [draft, setDraft] = useState9(null);
  const abandoned = useRef10(false);
  const id = useContext6(TitleId) ?? own;
  const says = useContext6(Titled);
  useLayoutEffect7(() => {
    says?.(true);
    return () => says?.(false);
  }, [says]);
  return /* @__PURE__ */ jsxs12("header", { className: "ad-popover__header", children: [
    eyebrow && /* @__PURE__ */ jsx14("div", { id: title == null ? id : void 0, className: "ad-popover__eyebrow ad-type-caption", children: eyebrow }),
    chip != null && /* @__PURE__ */ jsx14("div", { className: "ad-popover__chip", children: chip }),
    (title != null || lead != null || action != null) && /* @__PURE__ */ jsxs12("div", { className: "ad-popover__title-row", children: [
      lead,
      title != null && /* @__PURE__ */ jsx14("h2", { id, className: "ad-popover__title ad-type-title", children: onRename && read2 ? /* @__PURE__ */ jsx14(
        "span",
        {
          className: "ad-popover__title-read",
          onKeyDownCapture: (e) => {
            if (e.key !== "Escape" || draft == null || draft === String(title)) return;
            e.stopPropagation();
            abandoned.current = true;
            e.target.blur();
          },
          onBlur: () => {
            if (!abandoned.current && draft != null && draft !== String(title)) onRename(draft);
            abandoned.current = false;
            setDraft(null);
          },
          children: /* @__PURE__ */ jsx14(TokenInput, { value: draft ?? String(title), onChange: setDraft, read: read2, onSubmit: (v) => {
            if (v !== String(title)) onRename(v);
            setDraft(null);
          }, label: renameLabel ?? "Name", suggestions })
        }
      ) : onRename ? /* @__PURE__ */ jsx14(InlineEdit, { size: "title", value: String(title), onCommit: onRename, ariaLabel: renameLabel ?? "Name" }) : title }),
      action && /* @__PURE__ */ jsx14("span", { className: "ad-popover__action", children: /* @__PURE__ */ jsx14(ButtonSizeScope, { size: "row", children: action }) })
    ] }),
    description && /* @__PURE__ */ jsx14("p", { className: "ad-popover__description", children: description })
  ] });
}
function Facts({ children }) {
  return /* @__PURE__ */ jsx14("div", { className: "ad-facts", role: "list", children });
}
function Fact({ icon, label, children, full }) {
  return /* @__PURE__ */ jsxs12("div", { role: "listitem", className: cx("ad-facts__cell", full && "ad-facts__cell--full"), title: label, children: [
    icon && /* @__PURE__ */ jsx14("span", { className: "ad-facts__icon", "aria-hidden": "true", children: slotIcon(icon, { size: "sm" }) }),
    label && /* @__PURE__ */ jsxs12("span", { className: "ad-sr", children: [
      label,
      ": "
    ] }),
    /* @__PURE__ */ jsx14(ButtonSizeScope, { size: "row", children })
  ] });
}
function PopoverSection({ label, children, end, collapsible, collapsed, onToggle, mark, add, help }) {
  const [own, setOwn] = useState9(false);
  const shut = collapsed ?? own;
  const bodyId = useId4();
  const toggle = () => {
    const next = !shut;
    setOwn(next);
    onToggle?.(next);
  };
  const headed = label != null || end != null || collapsible || !!help || !!add;
  return /* @__PURE__ */ jsxs12("section", { className: "ad-popover__section", children: [
    headed && /* @__PURE__ */ jsxs12("div", { className: "ad-popover__section-head", children: [
      collapsible && /* @__PURE__ */ jsx14(ButtonSizeScope, { size: "row", children: /* @__PURE__ */ jsx14(IconButton, { className: cx("ad-popover__section-fold", mark === "add" && !add && "ad-popover__section-fold--add"), "aria-expanded": !shut, "aria-controls": bodyId, label: label != null ? String(label) : "Section", onClick: toggle, children: /* @__PURE__ */ jsx14(Icon, { job: shut ? mark === "add" && !add ? "plus" : "chevron-right" : "chevron-down", size: "sm" }) }) }),
      label != null && /* @__PURE__ */ jsx14("h3", { className: cx("ad-popover__section-label ad-type-label", collapsible && "ad-popover__section-label--fold"), onClick: collapsible ? toggle : void 0, children: label }),
      help && /* @__PURE__ */ jsx14(Help, { text: help }),
      (end != null || add) && /* @__PURE__ */ jsxs12("div", { className: cx("ad-popover__section-end", add && "ad-popover__section-end--add"), children: [
        end,
        add && /* @__PURE__ */ jsx14(ButtonSizeScope, { size: "row", children: /* @__PURE__ */ jsx14(IconButton, { label: add.label, onClick: (e) => {
          if (collapsible && shut) toggle();
          add.onAdd(e);
        }, children: /* @__PURE__ */ jsx14(Icon, { job: "plus", size: "sm" }) }) })
      ] })
    ] }),
    /* @__PURE__ */ jsx14("div", { id: bodyId, className: "ad-popover__section-body", hidden: collapsible ? shut : void 0, children })
  ] });
}
function EditorCard({ open, onClose, anchor: given, at, kind, title, lead, chip, sub, action, onRename, renameLabel, read: read2, suggestions, head, rail, foot, noClose, closeLabel, cardProps, flushRef, children }) {
  const box = useRef10(null);
  const mark = useRef10(null);
  const anchor = at ? mark : given;
  const phone = useIsPhone();
  const style = usePlacement(open && !phone, anchor, box, "side");
  const flush = () => {
    const on = box.current?.ownerDocument.activeElement;
    if (on && box.current?.contains(on)) on.blur();
  };
  const close = () => {
    flush();
    onClose();
  };
  const z = useLayer(open, close, [box, anchor]);
  useFocusReturn(open, box, "box");
  useEffect6(() => {
    if (!open) return;
    if (flushRef) flushRef.current = flush;
    const win = box.current?.ownerDocument.defaultView ?? window;
    win.addEventListener("pagehide", flush);
    win.addEventListener("beforeunload", flush);
    return () => {
      if (flushRef) flushRef.current = null;
      win.removeEventListener("pagehide", flush);
      win.removeEventListener("beforeunload", flush);
    };
  }, [open]);
  if (!open) return null;
  const words2 = onRename && typeof title === "string" ? { title, onRename, renameLabel, read: read2, suggestions } : { title };
  return /* @__PURE__ */ jsxs12(Portal, { children: [
    at && /* @__PURE__ */ jsx14("span", { ref: mark, "aria-hidden": "true", className: "ad-menu__at", style: { left: at.x, top: at.y } }),
    /* @__PURE__ */ jsxs12(
      PopoverCard,
      {
        cardRef: box,
        onClose: close,
        noClose,
        closeLabel,
        ariaLabel: title == null ? kind : void 0,
        width: rail != null ? "wide" : "card",
        sheet: phone,
        style: phone ? { position: "fixed", inset: 0, zIndex: z } : { ...style, zIndex: z },
        cardProps,
        foot,
        rail: phone ? void 0 : rail,
        header: /* @__PURE__ */ jsx14(PopoverHeader, { eyebrow: kind, chip, lead, description: sub, action, ...words2 }),
        children: [
          head,
          phone && rail,
          children
        ]
      }
    )
  ] });
}

// src/components/Menu/Menu.tsx
import { createContext as createContext7, useContext as useContext7, useEffect as useEffect7, useId as useId5, useMemo as useMemo3, useRef as useRef12, useState as useState10 } from "react";

// src/components/Text/keySigns.tsx
import { Fragment as Fragment8 } from "react";
import { jsx as jsx15 } from "react/jsx-runtime";
var SIGNS = /([⌃⌥⇧⌘⌫⌦↵⏎⇥⎋]+)/;
function keySigns(keys) {
  return keyChord(keys).split(SIGNS).map((part, i) => i % 2 ? /* @__PURE__ */ jsx15("span", { className: "ad-kbd__signs", children: part }, i) : /* @__PURE__ */ jsx15(Fragment8, { children: part }, i));
}

// src/components/Menu/menuKeys.ts
var SHARED_KEYS = { Open: "\u2318\u21B5", Duplicate: "\u2318D", Archive: "\u21E7\u2318E", Delete: "\u232B" };
var ACT = /^(Open|Duplicate|Archive|Delete)(?![\w-])/;
function withSharedKeys(rows, isRow) {
  const used = new Set(rows.filter(isRow).map((r) => r.shortcut).filter(Boolean));
  return rows.map((r) => {
    if (!isRow(r)) return r;
    const row = r;
    const act = ACT.exec(row.label)?.[1];
    if (!act || row.shortcut || row.checked != null || row.keepOpen || row.children || row.dot || row.face || row.pill) return r;
    const key = SHARED_KEYS[act];
    if (used.has(key)) return r;
    used.add(key);
    return { ...r, shortcut: key };
  });
}
function isPress(e, shortcut) {
  const m = /^([⌃⌥⇧⌘]*)(.+)$/u.exec(shortcut ?? "");
  if (!m) return false;
  const [, mods, key] = m;
  const cmd = mods.includes("\u2318") || mods.includes("\u2303");
  if (!!(e.metaKey || e.ctrlKey) !== cmd || !!e.shiftKey !== mods.includes("\u21E7") || !!e.altKey !== mods.includes("\u2325")) return false;
  if (key === "\u232B") return e.key === "Backspace" || e.key === "Delete";
  if (key === "\u21B5") return e.key === "Enter";
  return cmd && key.length === 1 && e.key.toLowerCase() === key.toLowerCase();
}

// src/components/Segmented/Segmented.tsx
import { useRef as useRef11 } from "react";
import { jsx as jsx16 } from "react/jsx-runtime";
function Segmented({ options, value, onChange, ariaLabel, disabled, icons, className }) {
  const group = useRef11(null);
  const live = options.filter((o) => !o.disabled);
  const choose = (o) => {
    onChange(o.value);
    requestAnimationFrame(() => group.current?.querySelector(`[data-value="${CSS.escape(o.value)}"]`)?.focus());
  };
  const onKeyDown2 = (e) => {
    if (disabled || !live.length) return;
    const at = live.findIndex((o) => o.value === value);
    const go = (i) => {
      e.preventDefault();
      choose(live[(i + live.length) % live.length]);
    };
    if (e.key === "ArrowRight" || e.key === "ArrowDown") go(at + 1);
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") go(at - 1);
    else if (e.key === "Home") go(0);
    else if (e.key === "End") go(live.length - 1);
  };
  return /* @__PURE__ */ jsx16("div", { ref: group, role: "radiogroup", "aria-label": ariaLabel, "aria-disabled": disabled || void 0, onKeyDown: onKeyDown2, className: cx("ad-segmented", disabled && "ad-segmented--disabled", className), children: options.map((o) => {
    const on = o.value === value;
    return /* @__PURE__ */ jsx16(
      "button",
      {
        type: "button",
        role: "radio",
        "aria-checked": on,
        "aria-label": icons ? o.ariaLabel ?? (typeof o.label === "string" ? o.label : void 0) : o.ariaLabel,
        title: typeof o.label === "string" ? o.label : void 0,
        "data-value": o.value,
        tabIndex: on ? 0 : -1,
        disabled: disabled || o.disabled,
        onClick: () => choose(o),
        className: cx("ad-segmented__option", icons && "ad-segmented__option--icon"),
        children: icons ? slotIcon(o.icon) : /* @__PURE__ */ jsx16("span", { className: "ad-clamp-line", children: o.label })
      },
      o.value
    );
  }) });
}

// src/components/Menu/Menu.tsx
import { Fragment as Fragment9, jsx as jsx17, jsxs as jsxs13 } from "react/jsx-runtime";
var SubLevel = createContext7(null);
function closingAll(entries, closeAll) {
  return entries.map((e) => {
    if (!isItem(e)) return e;
    if (e.children) return { ...e, children: closingAll(e.children, closeAll) };
    if (e.files) return e;
    const pick = e.onSelect;
    return e.keepOpen ? e : { ...e, onSelect: () => {
      closeAll();
      pick();
    } };
  });
}
var TYPE_GAP = 700;
var isItem = (i) => i.kind !== "separator" && i.kind !== "heading" && i.kind !== "title" && i.kind !== "choice";
var isStop = (i) => isItem(i) || i.kind === "choice";
var isChoice = (i) => i?.kind === "choice";
var CHOICE_KEYS = /* @__PURE__ */ new Set(["ArrowLeft", "ArrowRight", "Home", "End", "Enter", " "]);
function ordered(items) {
  const danger = items.filter((i) => isItem(i) && i.danger);
  const rest = items.filter((i) => !isItem(i) || !i.danger);
  const all = danger.length ? [...rest, { kind: "separator", id: "__danger" }, ...danger] : rest;
  return all.filter((i, n) => i.kind !== "separator" || n > 0 && n < all.length - 1 && all[n - 1].kind !== "separator" && all[n - 1].kind !== "heading" && all[n - 1].kind !== "title");
}
var isOwnMark = (icon) => typeof icon === "string" && icon.startsWith("dept-");
function MenuRow({ item, i, lit, keepCursor, focusable, checks, onEnter, onChoose, sub, onSubClose, closeAll }) {
  const { triggerProps, node } = useTooltip(item.tip);
  const row = useRef12(null);
  const at = useRef12(null);
  const parent = !!item.children && !keepCursor;
  const mark = keepCursor || isOwnMark(item.icon) ? item.icon : void 0;
  return /* @__PURE__ */ jsxs13(Fragment9, { children: [
    /* @__PURE__ */ jsxs13(
      "button",
      {
        ref: row,
        ...Object.fromEntries(Object.entries(item.hooks ?? {}).filter(([k]) => k.startsWith("data-"))),
        type: "button",
        role: item.checked != null ? "menuitemcheckbox" : "menuitem",
        "aria-checked": item.checked,
        "aria-haspopup": parent ? "menu" : void 0,
        "aria-expanded": parent ? !!sub : void 0,
        "aria-description": item.sub,
        "aria-disabled": item.disabled || void 0,
        "aria-describedby": triggerProps["aria-describedby"],
        tabIndex: !keepCursor && focusable ? 0 : -1,
        "data-index": i,
        "data-active": lit || void 0,
        onPointerEnter: (e) => {
          triggerProps.onPointerEnter(e);
          onEnter();
        },
        onPointerLeave: triggerProps.onPointerLeave,
        onFocus: triggerProps.onFocus,
        onBlur: triggerProps.onBlur,
        onMouseEnter: onEnter,
        onClick: (e) => {
          if (item.disabled && item.tip) triggerProps.onClick(e, true);
          onChoose();
        },
        className: cx("ad-menu__item", item.danger && "ad-menu__item--danger", item.sub && "ad-menu__item--two", parent && "ad-menu__item--parent"),
        children: [
          parent && /* @__PURE__ */ jsx17("span", { ref: at, className: "ad-menu__sub-at", "aria-hidden": "true" }),
          (mark || item.face || item.pill || item.dot) && /* @__PURE__ */ jsx17("span", { className: "ad-menu__icon", "aria-hidden": "true", children: item.face ? /* @__PURE__ */ jsx17(Avatar, { name: item.face.name, src: item.face.src, size: "sm", decorative: true }) : item.pill ? /* @__PURE__ */ jsx17(ProjectPill, { code: item.pill.code, color: item.pill.color }) : item.dot ? /* @__PURE__ */ jsx17(Dot, { tone: item.dot }) : slotIcon(mark) }),
          item.sub ? /* @__PURE__ */ jsxs13("span", { className: "ad-menu__words", children: [
            /* @__PURE__ */ jsx17("span", { className: "ad-menu__label ad-clamp-line", children: item.label }),
            /* @__PURE__ */ jsx17("span", { className: "ad-menu__sub", children: item.sub })
          ] }) : /* @__PURE__ */ jsx17("span", { className: "ad-menu__label ad-clamp-line", children: item.label }),
          item.shortcut && /* @__PURE__ */ jsx17("kbd", { className: "ad-menu__shortcut", children: keySigns(item.shortcut) }),
          (checks || item.checked) && /* @__PURE__ */ jsx17("span", { className: "ad-menu__check", "aria-hidden": "true", children: item.checked && /* @__PURE__ */ jsx17(Icon, { job: "check", size: "sm" }) }),
          parent && /* @__PURE__ */ jsx17("span", { className: "ad-menu__more", "aria-hidden": "true", children: /* @__PURE__ */ jsx17(Icon, { name: "caret-right", size: "sm" }) })
        ]
      }
    ),
    node,
    parent && /* @__PURE__ */ jsx17(SubLevel.Provider, { value: row, children: /* @__PURE__ */ jsx17(Menu, { open: !!sub, onClose: () => onSubClose?.(), anchor: at, placement: "side", ariaLabel: item.label, items: closingAll(item.children ?? [], () => closeAll?.()) }) })
  ] });
}
function Menu({ open, onClose, anchor: given_anchor, at: point, items: given, ariaLabel, placement = "drop", keepCursor, active, onActiveChange, columns, className }) {
  const items = keepCursor ? ordered(given) : withSharedKeys(ordered(given), isItem);
  const box = useRef12(null);
  const mark = useRef12(null);
  const pressed = useRef12(null);
  const onButton = useMemo3(() => {
    if (!point || typeof document === "undefined" || typeof document.elementFromPoint !== "function") return false;
    const at2 = (dx, dy) => document.elementFromPoint(point.x + dx, point.y + dy)?.closest('button, [role="button"]') ?? null;
    let found = null;
    for (const d of [0, 1, 2]) {
      for (const [dx, dy] of [[0, 0], [-d, -d], [d, -d], [-d, d], [d, d], [0, -d], [-d, 0], [d, 0], [0, d]]) {
        found = at2(dx, dy);
        if (found) break;
      }
      if (found) break;
    }
    if (found) {
      const r = found.getBoundingClientRect();
      const onCorner = Math.min(Math.abs(point.x - r.left), Math.abs(point.x - r.right)) <= 3 && Math.min(Math.abs(point.y - r.top), Math.abs(point.y - r.bottom)) <= 3;
      if (!onCorner) found = null;
    }
    pressed.current = found;
    return !!pressed.current;
  }, [point?.x, point?.y]);
  const anchor = point ? onButton ? pressed : mark : given_anchor;
  const headId = useId5();
  const style = usePlacement(open, anchor, box, placement);
  const z = useLayer(open, onClose, [box, anchor]);
  const live = items.filter((i) => isStop(i) && !(isItem(i) && i.disabled));
  const [at, setAt] = useState10(0);
  const [moved, setMoved] = useState10(false);
  const typed = useRef12({ word: "", at: 0 });
  const doc = useFloatingDocument() ?? document;
  const [sub, setSub] = useState10(null);
  const home = useContext7(SubLevel);
  const chooser = useRef12(null);
  const pending2 = useRef12(null);
  const fileInput = !given.some((e) => isItem(e) && e.files) ? null : /* @__PURE__ */ jsx17(
    "input",
    {
      ref: chooser,
      type: "file",
      hidden: true,
      "aria-hidden": "true",
      tabIndex: -1,
      onChange: (e) => {
        const files = [...e.target.files ?? []];
        if (files.length) pending2.current?.onFiles(files);
        e.target.value = "";
      }
    }
  );
  useEffect7(() => {
    if (!open || keepCursor) return;
    setAt(0);
    setMoved(false);
    setSub(null);
    const before = doc.activeElement;
    return () => {
      const back = home?.current ?? before;
      if (back && doc.contains(back)) back.focus({ preventScroll: true });
    };
  }, [open]);
  useEffect7(() => {
    if (!open || keepCursor) return;
    const id = requestAnimationFrame(() => box.current?.querySelector(`[data-index="${at}"]`)?.focus({ preventScroll: true }));
    return () => cancelAnimationFrame(id);
  }, [open, at]);
  if (!open) return fileInput;
  const lit = keepCursor ? active ?? 0 : moved ? at : -1;
  const choose = (i) => {
    const item = live[i];
    if (!item || isChoice(item)) return;
    if (item.children) {
      if (!keepCursor) {
        setAt(i);
        setMoved(true);
        setSub(item.id);
      }
      return;
    }
    if (item.files && chooser.current) {
      pending2.current = item.files;
      chooser.current.accept = item.files.accept ?? "";
      chooser.current.multiple = !!item.files.multiple;
      chooser.current.click();
      onClose();
      return;
    }
    if (!item.keepOpen) onClose();
    item.onSelect?.();
  };
  const onKeyDown2 = (e) => {
    if (!box.current?.contains(e.target)) return;
    if (e.target.closest?.(".ad-menu__choice") && CHOICE_KEYS.has(e.key)) return;
    const keyed = live.findIndex((i) => !isChoice(i) && isPress(e, i.shortcut));
    if (keyed >= 0) {
      e.preventDefault();
      e.stopPropagation();
      if (!e.repeat) choose(keyed);
      return;
    }
    const now_at = live[at];
    if (e.key === "ArrowRight" && !isChoice(now_at) && now_at?.children) {
      e.preventDefault();
      choose(at);
      return;
    }
    if (e.key === "ArrowLeft" && home) {
      e.preventDefault();
      onClose();
      return;
    }
    const n = nextIndex(e.key, at, live.length);
    if (n != null) {
      e.preventDefault();
      setMoved(true);
      if (moved || e.key !== "ArrowDown" && e.key !== "ArrowUp") setAt(n);
      return;
    }
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      choose(at);
      return;
    }
    if (e.key === "Tab") return;
    if (e.key.length === 1 && /\S/.test(e.key)) {
      const k = e.key.toLowerCase();
      const now2 = Date.now();
      const word = now2 - typed.current.at < TYPE_GAP ? typed.current.word + k : k;
      typed.current = { word, at: now2 };
      const same = [...word].every((c) => c === k);
      const from = word.length > 1 && !same ? 0 : 1;
      const seek = same ? k : word;
      for (let s = from; s <= live.length; s++) {
        const j = (at + s) % live.length;
        if ((live[j].label ?? "").toLowerCase().startsWith(seek)) {
          setAt(j);
          setMoved(true);
          break;
        }
      }
    }
  };
  const checks = items.some((e) => isItem(e) && e.checked);
  let index = -1;
  const row = (item) => {
    const i = item.disabled ? -1 : ++index;
    return /* @__PURE__ */ jsx17(
      MenuRow,
      {
        item,
        i,
        lit: i >= 0 && i === lit,
        keepCursor,
        focusable: i === at,
        checks,
        onEnter: () => {
          if (i < 0) return;
          if (keepCursor) onActiveChange?.(i);
          else {
            setAt(i);
            setMoved(true);
            setSub(item.children ? item.id : null);
          }
        },
        onChoose: () => {
          if (i >= 0) choose(i);
        },
        sub: sub === item.id,
        onSubClose: () => setSub(null),
        closeAll: onClose
      },
      item.id
    );
  };
  const choice = (c) => {
    const i = ++index;
    const lid = `${headId}-${c.id}`;
    return /* @__PURE__ */ jsxs13(
      "div",
      {
        role: "group",
        "aria-labelledby": c.label ? lid : void 0,
        "aria-label": c.label ? void 0 : c.ariaLabel,
        className: "ad-menu__choice",
        "data-index": i,
        tabIndex: -1,
        onFocus: (e) => {
          if (e.target === e.currentTarget) e.currentTarget.querySelector('[aria-checked="true"]')?.focus({ preventScroll: true });
        },
        onPointerEnter: () => {
          if (keepCursor) onActiveChange?.(i);
          else {
            setAt(i);
            setMoved(true);
            setSub(null);
          }
        },
        onKeyDownCapture: (e) => {
          if (keepCursor || e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
          onKeyDown2(e);
          e.stopPropagation();
        },
        children: [
          c.label && /* @__PURE__ */ jsx17("div", { id: lid, className: "ad-menu__choice-label", children: c.label }),
          /* @__PURE__ */ jsx17(Segmented, { ariaLabel: c.label ?? c.ariaLabel ?? c.id, value: c.value, onChange: c.onChange, options: c.options, className: "ad-menu__segmented" })
        ]
      },
      c.id
    );
  };
  const closable = placement !== "side" && !keepCursor;
  const body = [];
  for (let n = 0; n < items.length; n++) {
    const e = items[n];
    if (e.kind === "separator") {
      body.push(/* @__PURE__ */ jsx17("div", { role: "separator", className: "ad-menu__separator" }, e.id));
      continue;
    }
    if (e.kind === "title") {
      body.push(/* @__PURE__ */ jsx17("div", { className: "ad-menu__title ad-type-title", title: e.label, children: e.label }, e.id));
      continue;
    }
    if (e.kind === "heading") {
      const members = [];
      while (n + 1 < items.length && isStop(items[n + 1])) members.push(items[++n]);
      const hid = `${headId}-${e.id}`;
      body.push(
        /* @__PURE__ */ jsxs13("div", { role: "group", "aria-labelledby": hid, className: "ad-menu__group", children: [
          /* @__PURE__ */ jsx17("div", { id: hid, className: "ad-group-heading ad-menu__heading", children: /* @__PURE__ */ jsx17("span", { className: "ad-group-heading__title", title: e.label, children: e.label }) }),
          members.map((m) => isChoice(m) ? choice(m) : row(m))
        ] }, e.id)
      );
      continue;
    }
    body.push(e.kind === "choice" ? choice(e) : row(e));
  }
  return /* @__PURE__ */ jsxs13(Fragment9, { children: [
    fileInput,
    /* @__PURE__ */ jsxs13(Portal, { children: [
      point && /* @__PURE__ */ jsx17("span", { ref: mark, "aria-hidden": "true", className: "ad-menu__at", style: { left: point.x, top: point.y } }),
      /* @__PURE__ */ jsxs13(
        "div",
        {
          ref: box,
          role: "menu",
          "aria-label": ariaLabel,
          style: { ...style, zIndex: z },
          onKeyDown: keepCursor ? void 0 : onKeyDown2,
          onMouseDown: keepCursor ? (e) => e.preventDefault() : void 0,
          className: cx("ad-float", "ad-menu", closable && "ad-menu--closable", columns && "ad-menu--columns", className),
          children: [
            closable && /* @__PURE__ */ jsx17("button", { type: "button", tabIndex: -1, className: "ad-close", "aria-label": "Close", title: "Close", onClick: onClose }),
            body
          ]
        }
      )
    ] })
  ] });
}
function MenuButton({ face, items, label }) {
  const [open, setOpen] = useState10(false);
  const anchor = useRef12(null);
  return /* @__PURE__ */ jsxs13(Fragment9, { children: [
    face({ ref: anchor, onClick: () => setOpen((o) => !o), "aria-haspopup": "menu", "aria-expanded": open }),
    /* @__PURE__ */ jsx17(Menu, { open, onClose: () => setOpen(false), anchor, ariaLabel: label, items })
  ] });
}
var isMenuKey = (e) => e.key === "ContextMenu" || e.key === "F10" && !!e.shiftKey;
var typingIn = (t) => !!t?.closest?.('input, textarea, select, [contenteditable="true"], [contenteditable=""]');
var canPick = (items) => items.some(isItem);
function useContextMenu(ariaLabel = "Actions") {
  const [at, setAt] = useState10(null);
  const [items, setItems] = useState10(null);
  const handlers = useMemo3(() => {
    const openAt = (point, list) => {
      setItems(list ?? null);
      setAt(point);
    };
    const open = (e, list) => {
      if (typingIn(e.target)) return;
      if (list && !canPick(list)) return;
      e.preventDefault();
      e.stopPropagation();
      const keyed = isMenuKey(e) || !e.clientX && !e.clientY;
      const r = e.currentTarget?.getBoundingClientRect?.();
      const point = !keyed || !r ? { x: e.clientX ?? 0, y: e.clientY ?? 0 } : { x: Math.round(r.left + Math.min(tokenPx("--space-4", 16), r.width / 2)), y: Math.round(r.top + Math.min(r.height, tokenPx("--space-6", 24))) };
      openAt(point, list);
    };
    const onKeyDown2 = (e, list) => {
      if (isMenuKey(e)) {
        open(e, list);
        return;
      }
      if (!list || e.key == null || e.repeat || e.defaultPrevented || e.target !== e.currentTarget || typingIn(e.target)) return;
      const row = withSharedKeys(ordered(list), isItem).find((i) => isItem(i) && !i.disabled && !!i.onSelect && isPress(e, i.shortcut));
      if (row) {
        e.preventDefault();
        e.stopPropagation();
        row.onSelect?.();
      }
    };
    const close = () => {
      setAt(null);
      setItems(null);
    };
    const triggerProps = (list) => ({ onContextMenu: (e) => open(e, list), onKeyDown: (e) => onKeyDown2(e, list) });
    return { open, onKeyDown: onKeyDown2, openAt, close, triggerProps };
  }, []);
  return { ...handlers, at, menu: at && items ? /* @__PURE__ */ jsx17(Menu, { open: true, at, items, ariaLabel, onClose: handlers.close }) : null };
}

// src/components/Pickers/Pickers.tsx
import { Fragment as Fragment10, jsx as jsx18, jsxs as jsxs14 } from "react/jsx-runtime";
var CLEAR_ROW = "__ad-clear";
function PersonPicker({ people, none, open, anchor, onClose, header, ...rest }) {
  const list = /* @__PURE__ */ jsx18(PickList, { ...rest, options: [...none ? [{ id: none.id, label: none.label, lead: /* @__PURE__ */ jsx18(Icon, { job: "user", size: "sm" }) }] : [], ...people.map((p) => ({ id: p.id, label: p.name, keywords: p.email, hint: p.hint, lead: /* @__PURE__ */ jsx18(Avatar, { name: p.name, initials: p.initials, src: p.src }) }))] });
  if (!anchor) return list;
  return /* @__PURE__ */ jsxs14(Popover, { open: open ?? true, onClose: onClose ?? (() => {
  }), anchor, placement: "drop", width: "menu", className: header ? void 0 : "ad-pick-list-drop", noClose: true, ariaLabel: rest.searchLabel, children: [
    header && /* @__PURE__ */ jsx18(PopoverHeader, { title: header.title, description: header.description }),
    list
  ] });
}
function ProjectPicker({ projects, ...rest }) {
  return /* @__PURE__ */ jsx18(PickList, { ...rest, options: projects.map((p) => ({ id: p.id, label: p.name, keywords: p.code, lead: /* @__PURE__ */ jsx18(ProjectPill, { code: p.code }) })) });
}
function StatusPicker({ statuses, noSearch = true, open, anchor, onClose, header: _h, ...rest }) {
  if (anchor) return /* @__PURE__ */ jsx18(Menu, { open: open ?? true, onClose: onClose ?? (() => {
  }), anchor, ariaLabel: rest.searchLabel, items: statuses.map((s) => ({ id: s.id, label: s.label, dot: s.tone ?? "neutral", checked: s.id === rest.value, onSelect: () => rest.onPick(s.id) })) });
  return /* @__PURE__ */ jsx18(PickList, { ...rest, noSearch, options: statuses.map((s) => ({ id: s.id, label: s.label, lead: /* @__PURE__ */ jsx18(Dot, { tone: s.tone }), hint: s.hint })) });
}
function PickField(props) {
  return "options" in props && props.options !== void 0 ? /* @__PURE__ */ jsx18(PickFromList, { ...props }) : /* @__PURE__ */ jsx18(PickCard, { ...props });
}
function PickCard({ label, words: words2, placeholder, icon, title, children, width = "card", disabled, fill, compact, small, className, id, ...rest }) {
  const data = Object.fromEntries(Object.entries(rest).filter(([k]) => k.startsWith("data-")));
  const [open, setOpen] = useState11(false);
  const anchor = useRef13(null);
  const close = () => {
    setOpen(false);
    anchor.current?.focus({ preventScroll: true });
  };
  const empty = words2 == null || words2 === "" || words2 === false;
  return /* @__PURE__ */ jsxs14(Fragment10, { children: [
    /* @__PURE__ */ jsxs14(
      "button",
      {
        ...data,
        ref: anchor,
        id,
        type: "button",
        "aria-label": label,
        "aria-haspopup": "dialog",
        "aria-expanded": open,
        disabled,
        onClick: () => setOpen((o) => !o),
        className: cx("ad-field", "ad-pick-field", "ad-pick-field--card", compact && "ad-pick-field--compact", small && "ad-pick-field--small", fill && "ad-field--fill", disabled && "ad-field--disabled", className),
        children: [
          icon && /* @__PURE__ */ jsx18(Icon, { job: icon, size: "md", className: "ad-pick-field__icon" }),
          /* @__PURE__ */ jsx18("span", { className: cx("ad-pick-field__words", "ad-clamp-line", empty && "ad-pick-field__words--empty"), children: empty ? placeholder ?? label : words2 }),
          /* @__PURE__ */ jsx18(Icon, { name: "caret-down", size: "sm", className: "ad-pick-field__caret ad-glyph-quiet" }),
          /* @__PURE__ */ jsx18(Icon, { job: "plus", size: "sm", className: "ad-field__add" })
        ]
      }
    ),
    /* @__PURE__ */ jsxs14(Popover, { open, onClose: close, anchor, placement: "drop", width, noClose: true, ariaLabel: title == null ? label : void 0, children: [
      title != null && /* @__PURE__ */ jsx18(PopoverHeader, { title }),
      typeof children === "function" ? children(close) : children
    ] })
  ] });
}
function PickFromList({ options: given, value, onPick: pickGiven, label, header, icon, disabled, className, trigger, marks, footer, typed, onTyped, faceOnly, compact, small, fill, onAdd, addLabel, onClear, clearLabel, sign, readOnly, fallback, hideLead, placeholder, quiet: grey, lead, id, "aria-labelledby": labelledBy, ...rest }) {
  const data = Object.fromEntries(Object.entries(rest).filter(([k]) => k.startsWith("data-")));
  const clearing = !!onClear && !Array.isArray(value);
  const options = clearing ? [{ id: CLEAR_ROW, label: clearLabel ?? `No ${label.toLowerCase()}` }, ...given] : given;
  const listValue = clearing && value == null ? CLEAR_ROW : value;
  const onPick = (id2) => id2 === CLEAR_ROW ? onClear?.() : pickGiven(id2);
  const named = useContext8(RowLabel) != null;
  const emptyWords = placeholder ?? (named || compact ? "" : label);
  const [open, setOpen] = useState11(false);
  const [draft, setDraft] = useState11(null);
  const [editing, setEditing] = useState11(false);
  const settle = useRef13(false);
  const holding = useRef13(false);
  const pressed = useRef13(false);
  const quiet = !!(compact && typed && !editing);
  const anchor = useRef13(null);
  const box = useRef13(null);
  const style = usePlacement(open, anchor, box, "drop");
  const opener = () => (anchor.current?.matches("button, [tabindex]") ? anchor.current : anchor.current?.querySelector("button, [tabindex], input")) ?? null;
  const close = () => {
    setOpen(false);
    setDraft(null);
    opener()?.focus({ preventScroll: true });
  };
  const [keyed, setKeyed] = useState11(false);
  const z = useLayer(open, close, [box, anchor]);
  useEffect8(() => {
    if (!open || typed) return;
    const id2 = requestAnimationFrame(() => box.current?.querySelector("[data-autofocus]")?.focus({ preventScroll: true }));
    return () => cancelAnimationFrame(id2);
  }, [open, typed]);
  const many = Array.isArray(value);
  const picked = given.filter((o) => many ? value.includes(o.id) : o.id === value);
  const face = picked.length === 1 ? picked[0] : null;
  const cap2 = marks === true ? 3 : typeof marks === "number" && marks > 0 ? Math.floor(marks) : 0;
  const asMarks = cap2 > 0 && picked.length > 1;
  const words2 = picked.map((o) => o.label).join(", ");
  const foot = typeof footer === "function" ? footer(close) : footer;
  const list = open && /* @__PURE__ */ jsx18(Portal, { children: /* @__PURE__ */ jsxs14("div", { ref: box, style: { ...style, zIndex: z }, className: "ad-float ad-pick-field__list", children: [
    header && /* @__PURE__ */ jsx18("div", { className: "ad-pick-field__head", children: /* @__PURE__ */ jsx18(PopoverHeader, { title: header.title, description: header.description }) }),
    /* @__PURE__ */ jsx18(
      PickList,
      {
        options,
        value: listValue,
        searchLabel: label,
        footer: foot,
        onAdd: onAdd && ((words3) => {
          onAdd(words3);
          if (!many) close();
        }),
        addLabel,
        onPick: (id2) => {
          onPick(id2);
          if (!many) close();
        }
      }
    )
  ] }) });
  const leave = (refocus) => {
    setDraft(null);
    setOpen(false);
    setEditing(false);
    holding.current = false;
    if (refocus) {
      settle.current = true;
      requestAnimationFrame(() => anchor.current?.focus({ preventScroll: true }));
    }
  };
  if (typed && !quiet) {
    const words22 = draft ?? words2;
    const narrowed = draft ? searchOptions(options, draft) : options;
    return /* @__PURE__ */ jsxs14(Fragment10, { children: [
      /* @__PURE__ */ jsxs14(
        "span",
        {
          ref: anchor,
          onMouseDown: disabled ? void 0 : (e) => {
            const field = e.currentTarget.querySelector("input");
            if (!field || e.target === field) return;
            e.preventDefault();
            field.focus({ preventScroll: true });
            setOpen(true);
          },
          title: faceOnly && words2 ? words2 : void 0,
          className: cx("ad-field", "ad-pick-field", "ad-pick-field--typed", faceOnly && face?.lead != null && draft == null && "ad-pick-field--face", compact && "ad-pick-field--compact", small && "ad-pick-field--small", fill && "ad-field--fill", disabled && "ad-field--disabled", className),
          children: [
            icon && /* @__PURE__ */ jsx18(Icon, { job: icon, size: "md", className: "ad-pick-field__icon" }),
            faceOnly && face?.lead != null && draft == null && /* @__PURE__ */ jsx18("span", { className: "ad-pick-field__lead", "aria-hidden": "true", children: face.lead }),
            /* @__PURE__ */ jsx18(
              "input",
              {
                ...data,
                id,
                "aria-labelledby": labelledBy,
                className: cx("ad-field__input", !words22 && !(fallback ?? emptyWords) && "ad-pick-field__input--empty"),
                role: "combobox",
                "aria-label": label || void 0,
                "aria-haspopup": "listbox",
                "aria-expanded": open,
                disabled,
                placeholder: fallback ?? emptyWords,
                value: words22,
                title: words22 || void 0,
                autoFocus: compact,
                onFocus: compact ? (e) => e.currentTarget.select() : void 0,
                onBlur: compact ? (e) => {
                  if (!holding.current && !box.current?.contains(e.relatedTarget)) leave(false);
                } : void 0,
                onChange: (e) => {
                  setDraft(e.target.value);
                  setKeyed(false);
                  setOpen(true);
                },
                onClick: () => {
                  setKeyed(false);
                  setOpen(true);
                },
                onKeyDown: (e) => {
                  if (e.key === "Enter" && draft?.trim()) {
                    e.preventDefault();
                    onTyped?.(draft.trim());
                    if (compact) leave(true);
                    else {
                      setDraft(null);
                      setOpen(false);
                    }
                  }
                  if (e.key === "Escape") {
                    if (compact) {
                      e.preventDefault();
                      leave(true);
                    } else if (!open) setDraft(null);
                  }
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    setKeyed(true);
                    setOpen(true);
                    const now2 = box.current?.querySelector('[role="listbox"]');
                    if (now2) now2.focus();
                    else requestAnimationFrame(() => box.current?.querySelector('[role="listbox"]')?.focus());
                  }
                }
              }
            ),
            /* @__PURE__ */ jsx18(Icon, { name: "caret-down", size: "sm", className: "ad-pick-field__caret ad-glyph-quiet" }),
            /* @__PURE__ */ jsx18(Icon, { job: "plus", size: "sm", className: "ad-field__add" })
          ]
        }
      ),
      open && narrowed.length > 0 && /* @__PURE__ */ jsx18(Portal, { children: /* @__PURE__ */ jsx18("div", { ref: box, style: { ...style, zIndex: z }, className: "ad-float ad-pick-field__list", onPointerDownCapture: () => {
        holding.current = true;
      }, children: /* @__PURE__ */ jsx18(PickList, { startLit: keyed, options: narrowed, value: listValue, searchLabel: label, noSearch: true, footer: foot, onPick: (id2) => {
        onPick(id2);
        if (compact) leave(true);
        else {
          setDraft(null);
          close();
        }
      } }) }) })
    ] });
  }
  if (trigger && isValidElement2(trigger)) {
    const own = trigger;
    return /* @__PURE__ */ jsxs14(Fragment10, { children: [
      /* @__PURE__ */ jsx18(
        "span",
        {
          ref: anchor,
          className: "ad-pick-field__trigger",
          onClickCapture: (e) => {
            if (!disabled && e.target.closest?.(".ad-row__press")) setOpen((o) => !o);
          },
          onClick: (e) => {
            if (!disabled && !e.defaultPrevented) setOpen((o) => !o);
          },
          children: cloneElement2(own, { "aria-haspopup": "listbox", "aria-expanded": open, ...own.type === Button || own.type === IconButton ? { active: open } : {} })
        }
      ),
      list
    ] });
  }
  return /* @__PURE__ */ jsxs14(Fragment10, { children: [
    /* @__PURE__ */ jsxs14(
      "button",
      {
        ref: anchor,
        ...data,
        id,
        type: "button",
        "aria-label": label || void 0,
        "aria-labelledby": labelledBy,
        "aria-haspopup": readOnly ? void 0 : "listbox",
        "aria-expanded": readOnly ? void 0 : open,
        "aria-disabled": readOnly || void 0,
        disabled,
        onClick: readOnly ? void 0 : quiet ? () => {
          setEditing(true);
          setOpen(true);
        } : () => setOpen((o) => !o),
        onKeyDown: readOnly || quiet ? void 0 : (e) => {
          if ((e.key === "ArrowDown" || e.key === "ArrowUp") && !open) {
            e.preventDefault();
            setOpen(true);
          }
        },
        onPointerDown: quiet ? () => {
          pressed.current = true;
        } : void 0,
        onFocus: quiet ? () => {
          if (settle.current) {
            settle.current = false;
            return;
          }
          setEditing(true);
          if (pressed.current) {
            pressed.current = false;
            setOpen(true);
          }
        } : void 0,
        className: cx("ad-field", "ad-pick-field", compact && "ad-pick-field--compact", small && "ad-pick-field--small", fill && "ad-field--fill", disabled && "ad-field--disabled", readOnly && "ad-pick-field--read", className),
        title: compact && words2 ? words2 : void 0,
        children: [
          icon && /* @__PURE__ */ jsx18(Icon, { job: icon, size: "md", className: "ad-pick-field__icon" }),
          sign && /* @__PURE__ */ jsx18("span", { className: cx("ad-fact-sign", `ad-fact-sign--${sign}`, sign === "person" && picked.length > 0 && "ad-fact-sign--held"), "aria-hidden": "true", children: sign === "project" ? "#" : "+" }),
          lead,
          face?.lead != null && !hideLead && /* @__PURE__ */ jsx18("span", { className: "ad-pick-field__lead", "aria-hidden": "true", children: face.lead }),
          compact && picked.length > 0 && (asMarks || picked.every((o) => o.lead != null)) ? picked.length > 1 ? /* @__PURE__ */ jsxs14("span", { className: "ad-pick-field__marks", "aria-hidden": "true", children: [
            picked.slice(0, cap2 || 3).map((o) => /* @__PURE__ */ jsx18("span", { className: "ad-pick-field__mark", children: o.lead ?? /* @__PURE__ */ jsx18(Dot, {}) }, o.id)),
            picked.length > (cap2 || 3) && /* @__PURE__ */ jsx18("span", { className: "ad-pick-field__more", children: "\u2026" })
          ] }) : null : asMarks ? /* @__PURE__ */ jsx18("span", { className: "ad-pick-field__words ad-clamp-line", title: words2, children: /* @__PURE__ */ jsxs14("span", { className: "ad-pick-field__marks", "aria-hidden": "true", children: [
            picked.slice(0, cap2).map((o) => /* @__PURE__ */ jsx18("span", { className: "ad-pick-field__mark", children: o.lead ?? /* @__PURE__ */ jsx18(Dot, {}) }, o.id)),
            picked.length > cap2 && /* @__PURE__ */ jsx18("span", { className: "ad-pick-field__more", children: "\u2026" })
          ] }) }) : /* @__PURE__ */ jsx18("span", { className: cx("ad-pick-field__words", "ad-clamp-line", picked.length === 0 && (fallback ? "ad-pick-field__words--fallback" : "ad-pick-field__words--empty"), picked.length > 0 && grey && "ad-pick-field__words--quiet"), children: picked.length ? words2 : fallback ?? emptyWords }),
          /* @__PURE__ */ jsx18(Icon, { name: "caret-down", size: "sm", className: "ad-pick-field__caret ad-glyph-quiet" }),
          !readOnly && /* @__PURE__ */ jsx18(Icon, { job: "plus", size: "sm", className: "ad-field__add" })
        ]
      }
    ),
    list
  ] });
}
function FieldPopover(props) {
  return /* @__PURE__ */ jsx18(PickField, { ...props });
}

// src/components/Field/Field.tsx
import { Fragment as Fragment11, jsx as jsx19, jsxs as jsxs15 } from "react/jsx-runtime";
var TextField = forwardRef2(function TextField2({ icon, end, parsed, error, mono, wide, className, style, ...rest }, ref) {
  const parsedId = useId6();
  const errorId = useId6();
  const describedBy = [parsed != null ? parsedId : null, error != null ? errorId : null, rest["aria-describedby"]].filter(Boolean).join(" ") || void 0;
  const labelledBy = useRowLabel(rest);
  return /* @__PURE__ */ jsxs15("span", { className: cx("ad-field-wrap", wide && "ad-field-wrap--wide", className), style, children: [
    /* @__PURE__ */ jsxs15("span", { className: cx("ad-field", rest.disabled && "ad-field--disabled"), children: [
      icon && /* @__PURE__ */ jsx19("span", { className: "ad-field__icon", "aria-hidden": "true", children: slotIcon(icon) }),
      /* @__PURE__ */ jsx19("input", { ref, ...rest, "aria-labelledby": labelledBy, "aria-invalid": error != null || void 0, "aria-describedby": describedBy, className: cx("ad-field__input", mono && "ad-field__input--mono") }),
      end && /* @__PURE__ */ jsx19("span", { className: "ad-field__end", children: end })
    ] }),
    parsed != null && /* @__PURE__ */ jsxs15("span", { id: parsedId, className: "ad-field__parsed", "aria-live": "polite", children: [
      "[ ",
      parsed,
      " ]"
    ] }),
    error != null && /* @__PURE__ */ jsx19("span", { id: errorId, className: "ad-field__error", role: "alert", children: /* @__PURE__ */ jsx19("span", { className: "ad-field__error-words", children: error }) })
  ] });
});
function useGrowingBox(value) {
  const ref = useRef14(null);
  const grow = () => {
    const el = ref.current;
    if (el) {
      el.style.height = "auto";
      el.style.height = `${el.scrollHeight}px`;
    }
  };
  useEffect9(grow, [value]);
  return { ref, grow };
}
var TextArea = forwardRef2(function TextArea2({ className, value, onInput, ...rest }, ref) {
  const labelledBy = useRowLabel(rest);
  const box = useGrowingBox(value);
  const setRef = (el) => {
    box.ref.current = el;
    if (typeof ref === "function") ref(el);
    else if (ref) ref.current = el;
  };
  return /* @__PURE__ */ jsx19("textarea", { ref: setRef, rows: 2, ...rest, value, onInput: (e) => {
    onInput?.(e);
    box.grow();
  }, "aria-labelledby": labelledBy, className: cx("ad-note-box", className) });
});
var hooksOf = (rest) => Object.fromEntries(Object.entries(rest).filter(([k]) => k.startsWith("data-")));
function inlineFrame(box, end, error, errorId, empty = false) {
  return /* @__PURE__ */ jsxs15(Fragment11, { children: [
    end != null ? /* @__PURE__ */ jsxs15("span", { className: "ad-inline-edit__box", children: [
      box,
      /* @__PURE__ */ jsx19("span", { className: "ad-inline-edit__end", children: /* @__PURE__ */ jsx19(ButtonSizeScope, { size: "row", children: end }) })
    ] }) : box,
    empty && end == null && /* @__PURE__ */ jsx19(Icon, { job: "plus", size: "sm", className: "ad-field__add" }),
    error != null && /* @__PURE__ */ jsx19("span", { id: errorId, className: "ad-field__error ad-inline-edit__error", role: "alert", children: error })
  ] });
}
var InlineEdit = forwardRef2(function InlineEdit2(props, ref) {
  return props.figure ? /* @__PURE__ */ jsx19(InlineFigure, { ...props, ref }) : /* @__PURE__ */ jsx19(InlineWords, { ...props, ref });
});
var InlineWords = forwardRef2(function InlineWords2({ value, onCommit, ariaLabel, placeholder, size = "body", onType, onLeaveDown, disabled, wrap: wrapOnly, lines, bare, className, mono, error, end, onKeyDown: onKeyDown2, onFocus, ...rest }, ref) {
  const wrap = wrapOnly || lines;
  const errorId = useId6();
  const [draft, setDraft] = useState12(value);
  const [boxed, setBoxed] = useState12(false);
  const editing = useRef14(false);
  const cancelled = useRef14(false);
  useEffect9(() => {
    if (!editing.current) setDraft(value);
  }, [value]);
  const commit = () => {
    editing.current = false;
    setBoxed(false);
    if (cancelled.current) {
      cancelled.current = false;
      setDraft(value);
      return;
    }
    const next = draft.trim();
    if (next !== value) onCommit(next);
    setDraft(value);
  };
  const shared = {
    value: draft,
    "aria-label": ariaLabel,
    placeholder,
    disabled,
    ...hooksOf(rest),
    "aria-invalid": error != null || void 0,
    "aria-describedby": error != null ? errorId : void 0,
    onFocus: (e) => {
      editing.current = true;
      setBoxed(!draft && !bare);
      onFocus?.(e);
    },
    onChange: (e) => {
      setDraft(e.target.value);
      onType?.(e.target.value);
    },
    onBlur: commit,
    onKeyDown: (e) => {
      onKeyDown2?.(e);
      if (e.defaultPrevented) return;
      if (onLeaveDown && (e.key === "Enter" || e.key === "ArrowDown")) {
        e.preventDefault();
        onLeaveDown(e.key);
        return;
      }
      if (e.key === "Enter" && lines && e.shiftKey) return;
      if (e.key === "Enter" && lines && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        const ta = e.currentTarget;
        const start = ta.selectionStart ?? 0;
        const end2 = ta.selectionEnd ?? 0;
        const next = ta.value.slice(0, start) + "\n" + ta.value.slice(end2);
        setDraft(next);
        onType?.(next);
        requestAnimationFrame(() => {
          ta.selectionStart = start + 1;
          ta.selectionEnd = start + 1;
        });
        return;
      }
      if (e.key === "Enter") {
        if (wrap) e.preventDefault();
        e.currentTarget.blur();
      }
      if (e.key === "Escape" && draft !== value) {
        e.stopPropagation();
        cancelled.current = true;
        e.currentTarget.blur();
      }
    },
    className: cx("ad-inline-edit", `ad-inline-edit--${size}`, mono && "ad-inline-edit--mono", !draft && !placeholder && "ad-inline-edit--empty", !draft && !bare && "ad-inline-edit--blank", (!draft && !bare || boxed) && "ad-inline-edit--boxed", className, wrap && "ad-inline-edit--wrap")
  };
  return inlineFrame(wrap ? /* @__PURE__ */ jsx19("textarea", { ref, rows: 1, ...shared }) : /* @__PURE__ */ jsx19("input", { ref, ...shared }), end, error, errorId, !draft && !placeholder && !bare && !disabled);
});
var figureWords = (n, unit = "") => n == null ? "" : `${n.toLocaleString("en-US", { maximumFractionDigits: 2 })}${unit}`;
var moneyWords = (minor) => minor == null ? "" : `${minor < 0 ? "-" : ""}$${(Math.abs(minor) / 100).toLocaleString("en-US", { minimumFractionDigits: minor % 100 ? 2 : 0, maximumFractionDigits: 2 })}`;
var moneyTyped = (minor) => minor == null ? "" : (minor / 100).toFixed(minor % 100 ? 2 : 0);
function moneyRead(typed) {
  const bare = typed.replace(/[\s$,]/g, "");
  if (!/^\d+(?:\.\d{0,2})?$/.test(bare)) return void 0;
  const [whole, cents = ""] = bare.split(".");
  const minor = Number(whole) * 100 + Number(cents.padEnd(2, "0"));
  return Number.isSafeInteger(minor) ? minor : void 0;
}
function readFigure(typed) {
  const t = typed.trim();
  let plain = t;
  if (/^[-+]?\d+,\d{1,2}$/.test(t)) plain = t.replace(",", ".");
  else if (/^[-+]?\d{1,3}(,\d{3})+(\.\d+)?$/.test(t)) plain = t.replace(/,/g, "");
  else if (t.includes(",")) return void 0;
  const n = Number(plain);
  return plain !== "" && Number.isFinite(n) ? n : void 0;
}
var InlineFigure = forwardRef2(function InlineFigure2({ value, onCommit, unit, money, onRefuse, ariaLabel, placeholder, onLeaveDown, disabled, className, error, end, onKeyDown: onKeyDown2, onFocus, ...rest }, ref) {
  const errorId = useId6();
  const [draft, setDraft] = useState12(null);
  const cancelled = useRef14(false);
  const typedNow = money ? moneyTyped(value) : value == null ? "" : String(value);
  const commit = () => {
    const typed = draft;
    setDraft(null);
    if (cancelled.current || typed == null || typed === typedNow) {
      cancelled.current = false;
      return;
    }
    let next;
    if (money) next = typed.trim() === "" ? null : moneyRead(typed);
    else {
      const bare = typed.replace(unit ? new RegExp(`${unit.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`, "i") : /$^/, "").trim();
      next = bare === "" ? null : readFigure(bare);
    }
    if (next === void 0) {
      onRefuse?.(typed);
      return;
    }
    if (next !== value) onCommit(next);
  };
  return inlineFrame(
    /* @__PURE__ */ jsx19(
      "input",
      {
        ref,
        ...hooksOf(rest),
        inputMode: "decimal",
        "aria-label": ariaLabel,
        placeholder,
        disabled,
        "aria-invalid": error != null || void 0,
        "aria-describedby": error != null ? errorId : void 0,
        value: draft ?? (money ? moneyWords(value) : figureWords(value, unit)),
        onFocus: (e) => {
          setDraft(typedNow);
          onFocus?.(e);
        },
        onChange: (e) => setDraft(e.target.value),
        onBlur: commit,
        onKeyDown: (e) => {
          onKeyDown2?.(e);
          if (e.defaultPrevented) return;
          if (onLeaveDown && (e.key === "Enter" || e.key === "ArrowDown")) {
            e.preventDefault();
            onLeaveDown(e.key);
            return;
          }
          if (e.key === "Enter") e.currentTarget.blur();
          if (e.key === "Escape" && draft !== typedNow) {
            e.stopPropagation();
            cancelled.current = true;
            e.currentTarget.blur();
          }
        },
        className: cx("ad-inline-edit", "ad-inline-edit--figure", (draft ?? typedNow) === "" && !placeholder && "ad-inline-edit--empty", className)
      }
    ),
    end,
    error,
    errorId,
    (draft ?? typedNow) === "" && !placeholder && !disabled
  );
});
var asPicks = (o) => o.map((c) => ({ id: c.value, label: c.label, disabled: c.disabled }));
function optionsOf(children) {
  const out = [];
  const words2 = (n) => n == null || typeof n === "boolean" ? "" : Array.isArray(n) ? n.map(words2).join("") : isValidElement3(n) ? words2(n.props.children) : String(n);
  Children.forEach(children, (c) => {
    if (!isValidElement3(c)) return;
    if (c.type === "optgroup") {
      out.push(...optionsOf(c.props.children));
      return;
    }
    if (c.type !== "option") return;
    const label = words2(c.props.children);
    out.push({ value: String(c.props.value ?? label), label, disabled: c.props.disabled });
  });
  return out;
}
var Select = forwardRef2(function Select2({ options: given, children, placeholder, quiet, fill, lead, small, className, value, defaultValue, onChange, disabled, id, name, "aria-label": ariaLabel, "aria-labelledby": ownLabelledBy, ...rest }, ref) {
  const labelledBy = useRowLabel({ "aria-label": ariaLabel, "aria-labelledby": ownLabelledBy });
  const options = given ?? optionsOf(children);
  const [own, setOwn] = useState12(() => String(defaultValue ?? (placeholder != null ? "" : options.find((o) => !o.disabled)?.value ?? "")));
  const current = value != null ? String(value) : own;
  const shown = options.some((o) => o.value === current) ? current : placeholder != null ? null : options.find((o) => !o.disabled)?.value ?? null;
  const now2 = useRef14(shown);
  now2.current = shown;
  const made = useId6();
  const boxId = id ?? `ad-pick-${made}`;
  useImperativeHandle(ref, () => ({
    get value() {
      return now2.current ?? "";
    },
    name: name ?? "",
    id: boxId,
    focus: (o) => document.getElementById(boxId)?.focus(o),
    blur: () => document.getElementById(boxId)?.blur()
  }), [boxId, name]);
  const data = Object.fromEntries(Object.entries(rest).filter(([k]) => k.startsWith("data-")));
  const pick = (v) => {
    if (value == null) setOwn(v);
    const target = { value: v, name: name ?? "", id: boxId };
    onChange?.({
      target,
      currentTarget: target,
      type: "change",
      bubbles: true,
      defaultPrevented: false,
      nativeEvent: new Event("change"),
      preventDefault() {
      },
      isDefaultPrevented: () => false,
      stopPropagation() {
      },
      isPropagationStopped: () => false,
      persist() {
      }
    });
  };
  return /* @__PURE__ */ jsxs15(Fragment11, { children: [
    /* @__PURE__ */ jsx19(
      PickField,
      {
        ...data,
        id: boxId,
        label: ariaLabel ?? placeholder ?? "",
        "aria-labelledby": labelledBy,
        value: shown,
        onPick: pick,
        options: asPicks(options),
        placeholder,
        quiet,
        lead,
        small,
        fill,
        disabled,
        className
      }
    ),
    name != null && /* @__PURE__ */ jsx19("input", { type: "hidden", name, value: shown ?? "" })
  ] });
});
function PriorityPicker({ value, onChange, label = "Priority", words: words2 = ["P1", "P2", "P3", "P4"], none, disabled, small, className, ...rest }) {
  const data = Object.fromEntries(Object.entries(rest).filter(([k]) => k.startsWith("data-")));
  return /* @__PURE__ */ jsx19(
    PickField,
    {
      ...data,
      small,
      label,
      value: String(value),
      disabled,
      onPick: (id) => onChange(Number(id)),
      options: [...none != null ? [{ id: "0", label: none }] : [], ...words2.map((w, i) => ({ id: String(i + 1), label: w }))],
      className: cx("ad-priority-pick", `ad-priority-pick--p${value}`, className),
      lead: /* @__PURE__ */ jsx19("span", { className: "ad-fact-sign ad-fact-sign--priority", "aria-hidden": "true", children: "P" })
    }
  );
}
var InLine = createContext8(false);
function FieldLine({ children }) {
  return /* @__PURE__ */ jsx19("div", { className: "ad-field-line", children: /* @__PURE__ */ jsx19(InLine.Provider, { value: true, children }) });
}
function FieldRow({ label, children, help, hint, beside, nameFits, controlWidth, look, wrap, stack, inset, height, htmlFor, className }) {
  const inLine = useContext9(InLine);
  if (inLine) {
    look = "eyebrow";
    stack = true;
  }
  const labelId = useId6();
  const hintId = useId6();
  const box = useRef14(null);
  useEffect9(() => {
    if (hint == null) return;
    const control = box.current?.querySelector('input:not([type="hidden"]), select, textarea, button, [role="switch"], [role="checkbox"], [role="combobox"]');
    if (!control) return;
    const had = control.getAttribute("aria-describedby");
    if (had?.split(" ").includes(hintId)) return;
    control.setAttribute("aria-describedby", [had, hintId].filter(Boolean).join(" "));
    return () => {
      const now2 = control.getAttribute("aria-describedby")?.split(" ").filter((x) => x !== hintId).join(" ");
      if (now2) control.setAttribute("aria-describedby", now2);
      else control.removeAttribute("aria-describedby");
    };
  }, [hint != null, hintId]);
  const pressLabel = htmlFor ? void 0 : (e) => {
    const control = box.current?.querySelector('input:not([type="hidden"]), select, textarea, button, [role="switch"], [role="checkbox"], [role="combobox"], [tabindex]:not([tabindex="-1"])');
    if (!control || control.disabled) return;
    e.preventDefault();
    const types = control instanceof HTMLInputElement && !["checkbox", "radio", "button", "submit", "reset", "file", "color"].includes(control.type);
    const oneOfMany = control.matches('[role="radio"], [role="tab"], input[type="radio"]') || !!control.closest('[role="radiogroup"], [role="tablist"]');
    if (types || oneOfMany || control instanceof HTMLSelectElement || control instanceof HTMLTextAreaElement || control.isContentEditable) control.focus();
    else control.click();
  };
  return /* @__PURE__ */ jsxs15("div", { className: cx("ad-field-row", beside && "ad-field-row--beside", nameFits && "ad-field-row--name-fits", controlWidth === "fill" && "ad-field-row--fill", look === "eyebrow" && "ad-field-row--eyebrow", look === "setting" && "ad-setting", look === "eyebrow" && wrap && "ad-field-row--wrap", look === "eyebrow" && stack && "ad-field-row--stack", inset === "flush" && "ad-field-row--flush", height && `ad-field-row--h-${height}`, hint != null && "ad-field-row--hinted", className), children: [
    /* @__PURE__ */ jsxs15("span", { className: "ad-field-row__label", children: [
      /* @__PURE__ */ jsx19("label", { id: labelId, htmlFor, onClick: pressLabel, className: look === "eyebrow" ? "ad-eyebrow" : void 0, children: label }),
      help && /* @__PURE__ */ jsx19(Help, { text: help })
    ] }),
    /* @__PURE__ */ jsxs15("div", { ref: box, className: "ad-field-row__control", children: [
      /* @__PURE__ */ jsx19(RowLabel.Provider, { value: htmlFor ? void 0 : labelId, children }),
      hint != null && /* @__PURE__ */ jsx19("span", { id: hintId, className: "ad-hint ad-field-row__hint", children: hint })
    ] })
  ] });
}
function FormSection({ number, title, children, error, className, done, summary, onChange, changeLabel = "Change", doneLabel = "done" }) {
  const errorId = useId6();
  const num = String(number).padStart(3, "0");
  if (done) return /* @__PURE__ */ jsx19("section", { role: "group", "aria-label": `${num} ${title}, ${doneLabel}`, className: cx("ad-section ad-form-section ad-form-section--done", className), children: /* @__PURE__ */ jsxs15("div", { className: "ad-form-section__done", children: [
    /* @__PURE__ */ jsx19("span", { className: "ad-form-section__tick", "aria-hidden": "true", children: /* @__PURE__ */ jsx19(Icon, { job: "check", size: "sm" }) }),
    /* @__PURE__ */ jsx19("span", { className: "ad-form-section__name", children: title }),
    summary != null && /* @__PURE__ */ jsx19("span", { className: "ad-form-section__summary", children: summary }),
    onChange && /* @__PURE__ */ jsx19(Button, { onClick: onChange, children: changeLabel })
  ] }) });
  return /* @__PURE__ */ jsxs15("section", { role: "group", "aria-label": `${num} ${title}`, "aria-describedby": error != null ? errorId : void 0, className: cx("ad-section ad-form-section", className), children: [
    /* @__PURE__ */ jsx19(GroupHeading, { number, children: title }),
    /* @__PURE__ */ jsx19("div", { className: "ad-form-section__body", children }),
    error != null && /* @__PURE__ */ jsx19("p", { id: errorId, className: "ad-field__error ad-form-section__error", children: error })
  ] });
}
var isTools = (x) => Array.isArray(x) && x.length > 0 && x.every((t) => t != null && typeof t === "object" && !isValidElement3(t) && "onSelect" in t);
var destroyIcon = (d) => d.icon ?? (/delete|remove|forever|bin|trash/i.test(d.label) ? "trash" : "archive");
function FormActions({ main, onCancel, cancelLabel = "Cancel", destroy, extras }) {
  return /* @__PURE__ */ jsxs15("div", { className: "ad-form-actions", children: [
    isTools(extras) ? /* @__PURE__ */ jsx19("span", { className: "ad-form-actions__extras", children: extras.map((t) => /* @__PURE__ */ jsx19(IconButton, { label: t.label, onClick: t.onSelect, children: slotIcon(t.icon, { size: "md" }) }, t.label)) }) : extras != null && extras !== false && /* @__PURE__ */ jsx19("span", { className: "ad-form-actions__extras", children: extras }),
    destroy && /* @__PURE__ */ jsx19("span", { className: "ad-form-actions__destroy", children: /* @__PURE__ */ jsx19(IconButton, { label: destroy.label, onClick: destroy.onSelect, children: slotIcon(destroyIcon(destroy), { size: "md" }) }) }),
    onCancel && /* @__PURE__ */ jsx19(Button, { onClick: onCancel, children: cancelLabel }),
    main && /* @__PURE__ */ jsx19(Button, { ...main.attrs, variant: "main", type: main.onSelect ? "button" : "submit", onClick: main.onSelect, unavailable: main.unavailable, children: String(main.label) })
  ] });
}
var OverlayTextArea = forwardRef2(function OverlayTextArea2({ value, onChange, mirror, placeholder, ...rest }, ref) {
  return /* @__PURE__ */ jsxs15("span", { className: "ad-overlay-text", children: [
    /* @__PURE__ */ jsxs15("span", { "aria-hidden": "true", className: "ad-overlay-text__mirror", "data-collision-ok": "", children: [
      value ? mirror : /* @__PURE__ */ jsx19("span", { className: "ad-overlay-text__placeholder", children: placeholder }),
      "\u200B"
    ] }),
    /* @__PURE__ */ jsx19("textarea", { ref, rows: 1, ...rest, value, onChange: (e) => onChange(e.target.value, e), className: "ad-overlay-text__field" })
  ] });
});

// src/components/Checkbox/Checkbox.tsx
import { forwardRef as forwardRef3, useEffect as useEffect10, useImperativeHandle as useImperativeHandle2, useRef as useRef15 } from "react";
import { jsx as jsx20, jsxs as jsxs16 } from "react/jsx-runtime";
var Checkbox = forwardRef3(function Checkbox2({ checked, onChange, label, partly, className, style, disabled, ...rest }, ref) {
  const box = useRef15(null);
  useImperativeHandle2(ref, () => box.current);
  const mixed = !!partly && !checked;
  useEffect10(() => {
    if (box.current) box.current.indeterminate = mixed;
  }, [mixed]);
  const state = checked ? "on" : mixed ? "mixed" : "off";
  return /* @__PURE__ */ jsxs16("label", { className: cx("ad-checkbox", disabled && "ad-checkbox--disabled", className), style, children: [
    /* @__PURE__ */ jsx20(
      "input",
      {
        ...rest,
        ref: box,
        type: "checkbox",
        checked,
        disabled,
        onChange: (e) => onChange?.(e.target.checked),
        className: "ad-checkbox__input"
      }
    ),
    /* @__PURE__ */ jsxs16("span", { className: "ad-checkbox__box", "data-state": state, "aria-hidden": "true", children: [
      state === "on" && /* @__PURE__ */ jsx20(Icon, { name: "check" }),
      state === "mixed" && /* @__PURE__ */ jsx20(Icon, { name: "minus" })
    ] }),
    label != null && /* @__PURE__ */ jsx20("span", { className: "ad-checkbox__label", children: label })
  ] });
});

// src/components/Switch/Switch.tsx
import { forwardRef as forwardRef4 } from "react";
import { jsx as jsx21, jsxs as jsxs17 } from "react/jsx-runtime";
var Switch = forwardRef4(function Switch2({ checked, onChange, label, className, disabled, onClick, ...rest }, ref) {
  const labelledBy = useRowLabel(rest, label != null);
  const button = /* @__PURE__ */ jsx21(
    "button",
    {
      ref,
      type: "button",
      role: "switch",
      ...rest,
      "aria-labelledby": labelledBy,
      "aria-checked": checked,
      disabled,
      onClick: (e) => {
        onClick?.(e);
        if (!e.defaultPrevented) onChange?.(!checked);
      },
      className: cx("ad-switch", label == null && className)
    }
  );
  if (label == null) return button;
  return /* @__PURE__ */ jsxs17("label", { className: cx("ad-switch-label", disabled && "ad-switch-label--disabled", className), children: [
    button,
    /* @__PURE__ */ jsx21("span", { children: label })
  ] });
});

// src/components/Segmented/RadioList.tsx
import { useId as useId7, useRef as useRef16, useState as useState13 } from "react";
import { jsx as jsx22, jsxs as jsxs18 } from "react/jsx-runtime";
function RadioList({ options, value, onChange, ariaLabel, disabled, className }) {
  const group = useRef16(null);
  const id = useId7();
  const live = options.filter((o) => !o.disabled);
  const [cursor, setCursor] = useState13(null);
  const stop = (cursor != null && live.some((o) => o.value === cursor) ? cursor : void 0) ?? (live.some((o) => o.value === value) ? value : live[0]?.value);
  const focus = (v) => group.current?.querySelector(`[data-value="${CSS.escape(v)}"]`)?.focus();
  const onKeyDown2 = (e) => {
    if (disabled || !live.length) return;
    const at = Math.max(0, live.findIndex((o) => o.value === stop));
    let to = null;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") to = (at + 1) % live.length;
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") to = (at - 1 + live.length) % live.length;
    else if (e.key === "Home") to = 0;
    else if (e.key === "End") to = live.length - 1;
    if (to == null) return;
    e.preventDefault();
    setCursor(live[to].value);
    focus(live[to].value);
  };
  return /* @__PURE__ */ jsx22("div", { ref: group, role: "radiogroup", "aria-label": ariaLabel, "aria-disabled": disabled || void 0, onKeyDown: onKeyDown2, className: cx("ad-radio-list", disabled && "ad-radio-list--disabled", className), children: options.map((o, n) => {
    const on = o.value === value;
    const hintId = o.hint != null ? `${id}-${n}` : void 0;
    return /* @__PURE__ */ jsxs18(
      "button",
      {
        type: "button",
        role: "radio",
        "aria-checked": on,
        "aria-describedby": hintId,
        "data-value": o.value,
        tabIndex: o.value === stop ? 0 : -1,
        disabled: disabled || o.disabled,
        onFocus: () => setCursor(o.value),
        onClick: () => {
          setCursor(o.value);
          if (!on) onChange(o.value);
        },
        className: cx("ad-radio-list__option", o.hint != null && "ad-radio-list__option--two"),
        children: [
          /* @__PURE__ */ jsx22("span", { className: "ad-radio-list__mark", "data-state": on ? "on" : "off", "aria-hidden": "true" }),
          /* @__PURE__ */ jsxs18("span", { className: "ad-menu__words", children: [
            /* @__PURE__ */ jsx22("span", { className: "ad-radio-list__label", children: o.label }),
            o.hint != null && /* @__PURE__ */ jsx22("span", { id: hintId, className: "ad-menu__sub", children: o.hint })
          ] })
        ]
      },
      o.value
    );
  }) });
}

// src/components/TextScramble/TextScramble.tsx
import { useCallback as useCallback3, useEffect as useEffect11, useLayoutEffect as useLayoutEffect8, useRef as useRef17, useState as useState14 } from "react";
import { jsx as jsx23, jsxs as jsxs19 } from "react/jsx-runtime";
var useIsoLayoutEffect2 = typeof window === "undefined" ? useEffect11 : useLayoutEffect8;
var scrambled = (text, chars) => text.split("").map((ch) => ch === " " ? " " : chars[Math.floor(Math.random() * chars.length)]).join("");
function TextScramble({
  text,
  as: Tag = "span",
  className,
  style,
  delay = 0,
  speed,
  chars = "01",
  threshold = 0.1,
  rootMargin = "0px 0px -60px 0px",
  // token-guard: browser api (from the handoff)
  holdWidth = true
}) {
  const elRef = useRef17(null);
  const innerRef = useRef17(null);
  const frameRef = useRef17(void 0);
  const timeoutRef = useRef17(void 0);
  const startedRef = useRef17(false);
  const [inView, setInView] = useState14(false);
  const [display, setDisplay] = useState14(text);
  const [minWidth, setMinWidth] = useState14();
  const randomChar = useCallback3(() => chars[Math.floor(Math.random() * chars.length)], [chars]);
  useIsoLayoutEffect2(() => {
    const still = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (!startedRef.current && !still) setDisplay(scrambled(text, chars));
    const el = innerRef.current;
    if (!holdWidth || !el) return;
    const shown = el.textContent;
    el.textContent = text;
    setMinWidth(el.getBoundingClientRect().width);
    el.textContent = shown;
  }, [text, holdWidth]);
  useEffect11(() => {
    const el = elRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer2 = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true);
        observer2.disconnect();
      }
    }, { threshold, rootMargin });
    observer2.observe(el);
    return () => observer2.disconnect();
  }, [threshold, rootMargin]);
  const stop = () => {
    if (frameRef.current) cancelAnimationFrame(frameRef.current);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
  };
  const run = useCallback3(() => {
    const words2 = [];
    const wordAt = [];
    for (let i = 0; i < text.length; ) {
      if (text[i] === " ") {
        i++;
        continue;
      }
      const start = i;
      while (i < text.length && text[i] !== " ") {
        wordAt[i] = words2.length;
        i++;
      }
      words2.push({ start, end: i });
    }
    let wordIndex = 0;
    let progress = 0;
    const step = () => {
      if (wordIndex >= words2.length) {
        setDisplay(text);
        setMinWidth(void 0);
        return;
      }
      setDisplay(text.split("").map((ch, pos) => {
        if (ch === " ") return " ";
        const w = wordAt[pos];
        const resolved = w < wordIndex || w === wordIndex && pos - words2[w].start < Math.floor(progress);
        return resolved ? ch : randomChar();
      }).join(""));
      progress += 0.5;
      if (progress >= words2[wordIndex].end - words2[wordIndex].start) {
        wordIndex++;
        progress = 0;
      }
      frameRef.current = requestAnimationFrame(() => {
        timeoutRef.current = setTimeout(step, speed ?? tokenMs("--tick-scramble", 30));
      });
    };
    step();
  }, [text, speed, randomChar]);
  useEffect11(() => {
    setDisplay((d) => startedRef.current ? scrambled(text, chars) : d);
    startedRef.current = false;
    return stop;
  }, [text]);
  useEffect11(() => {
    if (!inView || startedRef.current) return;
    startedRef.current = true;
    const reduce = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setDisplay(text);
      setMinWidth(void 0);
      return;
    }
    const t = setTimeout(run, delay);
    return () => {
      clearTimeout(t);
      stop();
      startedRef.current = false;
      setDisplay(text);
    };
  }, [inView, run, delay, text]);
  useEffect11(() => {
    const t = setTimeout(() => {
      if (!startedRef.current) {
        setDisplay(text);
        setMinWidth(void 0);
      }
    }, delay + tokenMs("--tick-scramble", 30) * 40);
    return () => clearTimeout(t);
  }, [text, delay]);
  return /* @__PURE__ */ jsxs19(Tag, { ref: elRef, className, style, children: [
    /* @__PURE__ */ jsx23("span", { className: "ad-sr", children: text }),
    /* @__PURE__ */ jsx23("span", { ref: innerRef, "aria-hidden": "true", style: minWidth != null ? { display: "inline-block", minWidth } : void 0, children: display })
  ] });
}

// src/components/Department/definitions.ts
var departmentDefinitions = [
  {
    "id": "lighting",
    "name": "Lighting",
    "iconJob": "dept-lighting",
    "aliases": [
      "LX"
    ],
    "colorToken": "dept-lighting"
  },
  {
    "id": "video",
    "name": "Video",
    "iconJob": "dept-video",
    "aliases": [
      "VX"
    ],
    "colorToken": "dept-video"
  },
  {
    "id": "eng",
    "name": "Engineering",
    "iconJob": "dept-eng",
    "aliases": [
      "Eng"
    ],
    "colorToken": "dept-eng"
  },
  {
    "id": "sfx",
    "name": "SFX",
    "iconJob": "dept-sfx",
    "aliases": [
      "Special FX",
      "Pyro"
    ],
    "colorToken": "dept-sfx"
  },
  {
    "id": "content",
    "name": "Content",
    "iconJob": "dept-content",
    "aliases": [],
    "colorToken": "dept-content"
  },
  {
    "id": "scenic",
    "name": "Scenic",
    "iconJob": "dept-scenic",
    "aliases": [],
    "colorToken": "dept-scenic"
  },
  {
    "id": "direction",
    "name": "Direction",
    "iconJob": "dept-direction",
    "aliases": [
      "Show direction",
      "Moment"
    ],
    "colorToken": "dept-direction"
  },
  {
    "id": "admin",
    "name": "Admin",
    "iconJob": "dept-admin",
    "aliases": [],
    "colorToken": "dept-admin"
  },
  {
    "id": "pm",
    "name": "Production management",
    "iconJob": "dept-pm",
    "aliases": [
      "PM"
    ],
    "colorToken": "dept-pm"
  },
  {
    "id": "lasers",
    "name": "Lasers",
    "iconJob": "dept-lasers",
    "aliases": [
      "Laser"
    ],
    "colorToken": "dept-lasers"
  },
  {
    "id": "choreo",
    "name": "Choreography",
    "iconJob": "dept-choreo",
    "aliases": [
      "Choreo"
    ],
    "colorToken": "dept-choreo"
  },
  {
    "id": "costume",
    "name": "Wardrobe",
    "iconJob": "dept-costume",
    "aliases": [
      "Costume/Wardrobe",
      "Costume"
    ],
    "colorToken": "dept-costume"
  },
  {
    "id": "audio",
    "name": "Audio",
    "iconJob": "dept-audio",
    "aliases": [],
    "colorToken": "dept-audio"
  },
  {
    "id": "automation",
    "name": "Automation",
    "iconJob": "dept-automation",
    "aliases": [],
    "colorToken": "dept-automation"
  },
  {
    "id": "camera",
    "name": "Cameras",
    "iconJob": "dept-camera",
    "aliases": [
      "Camera",
      "Cams",
      "Camera(s)"
    ],
    "colorToken": "dept-camera",
    "parent": "video"
  },
  {
    "id": "notch",
    "name": "Notch/IMAG",
    "aliases": [
      "Notch",
      "IMAG",
      "notch_imag"
    ],
    "parent": "video",
    "iconJob": "dept-video",
    "colorToken": "dept-video"
  },
  {
    "id": "props",
    "name": "Props",
    "iconJob": "dept-props",
    "aliases": [
      "Prop"
    ],
    "colorToken": "dept-props",
    "parent": "scenic"
  }
];
var studioDepartments = [
  {
    "department": "direction",
    "roles": [
      "Show Director",
      "Associate Show Director",
      "Assistant Show Director",
      "Creative Director"
    ]
  },
  {
    "department": "scenic",
    "roles": [
      "Scenic Designer",
      "Associate Scenic Designer",
      "Assistant Scenic Designer",
      "Production Designer",
      "Associate Production Designer",
      "Assistant Production Designer"
    ]
  },
  {
    "department": "lighting",
    "roles": [
      "Lighting Designer",
      "Associate Lighting Designer",
      "Assistant Lighting Designer",
      "Lighting Programmer",
      "Lighting Operator"
    ]
  },
  {
    "department": "video",
    "roles": [
      "Video Designer",
      "Associate Video Designer",
      "Assistant Video Designer",
      "Video Programmer",
      "Notch Artist",
      "Screens Producer",
      "Video Engineer",
      "Camera Director",
      "Video Operator"
    ]
  },
  {
    "department": "content",
    "roles": [
      "Art Director",
      "Associate Art Director",
      "Assistant Art Director",
      "Content Manager",
      "Animator"
    ]
  },
  {
    "department": "sfx",
    "roles": [
      "SFX Designer",
      "Associate SFX Designer",
      "SFX Programmer",
      "SFX Operator"
    ]
  },
  {
    "department": "admin",
    "roles": [
      "Project Lead",
      "Operations Manager",
      "Creative Producer"
    ]
  },
  {
    "department": "eng",
    "roles": [
      "Engineer",
      "Technical Director"
    ]
  },
  {
    "department": "choreo",
    "roles": [
      "Choreographer",
      "Associate Choreographer"
    ]
  },
  {
    "department": "costume",
    "roles": [
      "Wardrobe Designer",
      "Associate Wardrobe Designer"
    ]
  },
  {
    "department": "audio",
    "roles": [
      "Sound Designer",
      "Musical Director",
      "Tracks Programmer",
      "FOH Engineer"
    ]
  },
  {
    "department": "automation",
    "roles": [
      "Automation Programmer",
      "Automation Operator"
    ]
  }
];

// src/components/Department/Department.tsx
import { jsx as jsx24, jsxs as jsxs20 } from "react/jsx-runtime";
function departmentDefinition(name) {
  const key = (s) => s.toLowerCase().replace(/^dept-/, "").replace(/[\s/_-]+/g, "");
  const wanted = key(name);
  return departmentDefinitions.find((d) => [d.id, d.name, ...d.aliases].some((n) => key(n) === wanted));
}
function DeptGlyph({ hue }) {
  const colour = useHue(hue);
  if (!hue?.startsWith("dept-") || !colour) return null;
  return /* @__PURE__ */ jsx24("span", { className: "ad-dept ad-dept--coloured", "aria-hidden": "true", style: { ["--ad-dept"]: colour }, children: /* @__PURE__ */ jsx24(Icon, { job: hue, size: "sm" }) });
}
var tipWhenCut = (e) => {
  const words2 = e.currentTarget.querySelector(".ad-dept__name");
  if (!words2) return;
  if (words2.scrollWidth > words2.clientWidth) words2.title = words2.textContent ?? "";
  else words2.removeAttribute("title");
};
function Department({ dept: given, name, glyphOnly, onPress, pressLabel }) {
  const definition = departmentDefinition(given);
  const tint = useHue(definition?.colorToken);
  const Tag = onPress ? "button" : "span";
  return /* @__PURE__ */ jsxs20(Tag, { type: onPress ? "button" : void 0, "aria-label": onPress ? pressLabel ?? String(name) : void 0, onClick: onPress ? (e) => {
    e.stopPropagation();
    onPress();
  } : void 0, onPointerEnter: glyphOnly ? void 0 : tipWhenCut, className: cx("ad-dept", tint && "ad-dept--coloured", onPress && "ad-dept--press"), style: tint ? { ["--ad-dept"]: tint } : void 0, children: [
    /* @__PURE__ */ jsx24(Icon, { job: definition?.iconJob ?? "tag", size: "sm" }),
    glyphOnly ? /* @__PURE__ */ jsx24("span", { className: "ad-sr", children: String(name) }) : /* @__PURE__ */ jsx24("span", { className: "ad-dept__name ad-clamp-line", children: String(name) })
  ] });
}

// src/components/List/List.tsx
import React, { createContext as createContext12, useContext as useContext13, useEffect as useEffect14, useId as useId10, useLayoutEffect as useLayoutEffect11, useRef as useRef22, useState as useState19 } from "react";

// src/components/Toolbar/Sort.tsx
import { useRef as useRef18, useState as useState15 } from "react";
import { jsx as jsx25, jsxs as jsxs21 } from "react/jsx-runtime";
function SortGlyph({ direction = "ascending", size = "md" }) {
  return /* @__PURE__ */ jsx25("span", { className: cx("ad-sort-glyph", direction === "descending" && "ad-sort-glyph--descending"), "aria-hidden": "true", children: /* @__PURE__ */ jsx25(Icon, { job: "sort", size }) });
}
function SortButton({ keys, value, onKey, direction, onDirection, label = "Sort", labels }) {
  const L = { ascending: "Ascending", descending: "Descending", ...labels };
  const [open, setOpen] = useState15(false);
  const at = useRef18(null);
  const current = keys.find((k) => k.id === value);
  const items = [
    ...keys.map((k) => ({ id: `key:${k.id}`, label: k.label, checked: k.id === value, onSelect: () => onKey(k.id) })),
    ...current?.noDirection ? [] : [
      { kind: "separator", id: "sep" },
      { id: "dir:ascending", label: L.ascending, checked: direction === "ascending", onSelect: () => onDirection("ascending") },
      { id: "dir:descending", label: L.descending, checked: direction === "descending", onSelect: () => onDirection("descending") }
    ]
  ];
  const tip = current ? `${label}: ${current.label}${current.noDirection ? "" : `, ${direction === "ascending" ? L.ascending : L.descending}`}` : label;
  return /* @__PURE__ */ jsxs21(ButtonSizeScope, { size: "row", children: [
    /* @__PURE__ */ jsx25(IconButton, { ref: at, label: tip, active: open, "aria-haspopup": "menu", "aria-expanded": open, onClick: () => setOpen((o) => !o), children: /* @__PURE__ */ jsx25(SortGlyph, { direction: current?.noDirection ? "ascending" : direction }) }),
    /* @__PURE__ */ jsx25(Menu, { open, onClose: () => setOpen(false), anchor: at, ariaLabel: label, items })
  ] });
}

// src/components/Row/Row.tsx
import { forwardRef as forwardRef8, useContext as useContext12, useEffect as useEffect13, useRef as useRef21, useState as useState18 } from "react";

// src/components/Card/Card.tsx
import { createContext as createContext11, forwardRef as forwardRef7, useContext as useContext11, useEffect as useEffect12, useId as useId9, useLayoutEffect as useLayoutEffect10, useRef as useRef20, useState as useState17 } from "react";

// src/components/Text/Eyebrow.tsx
import { jsx as jsx26 } from "react/jsx-runtime";
function Eyebrow({ children, id, className }) {
  return /* @__PURE__ */ jsx26("span", { id, className: cx("ad-eyebrow", className), children });
}

// src/components/Card/loopVideo.ts
var MAX_LOADED = 40;
var srcOf = /* @__PURE__ */ new WeakMap();
var loaded = /* @__PURE__ */ new Set();
var visible = /* @__PURE__ */ new Set();
var observer = null;
function release(el) {
  if (!loaded.delete(el)) return;
  el.pause?.();
  el.removeAttribute("src");
  el.load?.();
}
function trim() {
  for (const el of loaded) {
    if (loaded.size <= MAX_LOADED) return;
    if (!visible.has(el)) release(el);
  }
}
function play(el) {
  const src = srcOf.get(el);
  if (!src) return;
  el.muted = true;
  if (el.getAttribute("src") !== src) el.setAttribute("src", src);
  loaded.delete(el);
  loaded.add(el);
  el.play?.()?.catch?.(() => {
  });
  trim();
}
function seen(entries) {
  for (const { target, isIntersecting } of entries) {
    const el = target;
    if (isIntersecting) {
      visible.add(el);
      play(el);
    } else {
      visible.delete(el);
      el.pause?.();
    }
  }
}
function watchLoop(el, src) {
  if (!el || !src) return void 0;
  srcOf.set(el, src);
  if (typeof IntersectionObserver === "undefined") play(el);
  else {
    observer || (observer = new IntersectionObserver(seen, { rootMargin: "200px" }));
    observer.observe(el);
  }
  return () => {
    observer?.unobserve(el);
    visible.delete(el);
    release(el);
    srcOf.delete(el);
  };
}

// src/components/Section/Section.tsx
import { createContext as createContext10, forwardRef as forwardRef5, useCallback as useCallback4, useContext as useContext10, useId as useId8, useLayoutEffect as useLayoutEffect9, useMemo as useMemo4, useRef as useRef19, useState as useState16 } from "react";

// src/components/Section/sectionEnd.ts
import { createContext as createContext9 } from "react";
var SectionEndCtx = createContext9(null);

// src/components/Section/Section.tsx
import { Fragment as Fragment12, jsx as jsx27, jsxs as jsxs22 } from "react/jsx-runtime";
var Ctx = createContext10(null);
function useSectionFrame() {
  const f = useContext10(Ctx);
  return f ? { level: f.level, numbering: f.numbering } : null;
}
function SectionFrame({ children, level, numbering, className, ...rest }) {
  const parent = useContext10(Ctx);
  const frameId = useId8();
  const value = {
    level: level ?? (parent ? Math.min(6, parent.level + 1) : 3),
    numbering: numbering ?? (parent ? "letters" : "numbers"),
    frameId
  };
  return /* @__PURE__ */ jsx27(Ctx.Provider, { value, children: /* @__PURE__ */ jsx27("div", { ...rest, "data-section-frame": frameId, className: cx("ad-section-frame", className), children }) });
}
var Section = forwardRef5(function Section2({ widget, ...props }, ref) {
  if (widget) {
    const { title, lead, children, density, ...rest } = props;
    return /* @__PURE__ */ jsx27(CardFace, { ref, ...rest, size: "widget", title, lead, density, children });
  }
  return /* @__PURE__ */ jsx27(FrameSection, { ref, ...props });
});
var FrameSection = forwardRef5(function FrameSection2({ title, day, beside, children, className, bodyId, rule, needsYou, lead, end, help, collapsible, collapsed, onToggle, onMore, moreLabel = "More", fill, density: ownDensity, showIndex: _i, headerLayout: _h, dragging: _d, selected: _s, onOpen: _o, stripe: _st, moreItems: _m, ...rest }, ref) {
  const frame = useContext10(Ctx);
  if (!frame) throw new Error("Section: a section sits inside a SectionFrame; a heading on its own is a GroupHeading used as a label.");
  const own = useRef19(null);
  const [index, setIndex] = useState16(0);
  const madeId = useId8();
  const body = bodyId ?? madeId;
  const [shutOwn, setShutOwn] = useState16(!!collapsible && !needsYou);
  const shut = collapsed ?? shutOwn;
  const toggle = () => {
    setShutOwn(!shut);
    onToggle?.();
  };
  useLayoutEffect9(() => {
    const el = own.current;
    if (!el) return;
    const wrap = el.closest("[data-section-frame]");
    if (!wrap || wrap.getAttribute("data-section-frame") !== frame.frameId) return;
    const all = Array.from(wrap.querySelectorAll("[data-section]")).filter((s) => s.closest("[data-section-frame]") === wrap && s.getAttribute("data-section") === "");
    const next = all.indexOf(el);
    if (next !== index) setIndex(next);
  });
  const [lentTo, setLentTo] = useState16(null);
  const [slot, setSlot] = useState16(null);
  const holder = useRef19(null);
  const isDay = !!day;
  const claim = useCallback4((el) => {
    if (isDay || el.closest(".ad-section")?.querySelector(":scope > .ad-section__body")?.id !== body || holder.current && holder.current !== el) return false;
    holder.current = el;
    setLentTo(el);
    return true;
  }, [isDay, body]);
  const release2 = useCallback4((el) => {
    if (holder.current === el) {
      holder.current = null;
      setLentTo(null);
    }
  }, []);
  const lent = useMemo4(() => ({ slot, claim, release: release2 }), [slot, claim, release2]);
  const bare = !day && title == null && lead == null && end == null && !onMore && !collapsible;
  const ends = lentTo ? /* @__PURE__ */ jsxs22(Fragment12, { children: [
    end,
    /* @__PURE__ */ jsx27("span", { ref: setSlot, className: "ad-section__lent", hidden: collapsible ? shut : void 0 })
  ] }) : end;
  const number = day ? void 0 : frame.numbering === "numbers" ? index + 1 : frame.numbering === "letters" ? String.fromCharCode(65 + index) : void 0;
  return /* @__PURE__ */ jsxs22(
    "section",
    {
      ...rest,
      ref: (el) => {
        own.current = el;
        if (typeof ref === "function") ref(el);
        else if (ref) ref.current = el;
      },
      "data-section": day ? "day" : bare ? "bare" : "",
      "data-collapsed": collapsible ? String(shut) : void 0,
      className: cx("ad-section", ownDensity === "compact" && "ad-section--compact", fill && "ad-section--fill", fill === "column" && "ad-section--fill-column", className),
      children: [
        day ? /* @__PURE__ */ jsxs22("div", { className: "ad-section__day", children: [
          /* @__PURE__ */ jsx27(DayHeading, { day: day.day, today: day.today, level: frame.level === 2 ? 2 : frame.level === 3 ? 3 : 4 }),
          beside,
          end != null && /* @__PURE__ */ jsx27("span", { className: "ad-section__day-end", children: end })
        ] }) : bare ? lentTo ? /* @__PURE__ */ jsx27("div", { className: "ad-section__line", children: ends }) : null : /* @__PURE__ */ jsx27(GroupHeading, { number, level: frame.level, controls: collapsible ? body : void 0, rule, needsYou, lead, end: onMore ? /* @__PURE__ */ jsxs22(Fragment12, { children: [
          ends,
          /* @__PURE__ */ jsx27("button", { type: "button", className: "ad-card__more", onClick: onMore, children: moreLabel })
        ] }) : ends, help, collapsible, collapsed: shut, onToggle: toggle, children: title }),
        /* @__PURE__ */ jsx27("div", { id: body, className: "ad-section__body", hidden: collapsible ? shut : void 0, children: /* @__PURE__ */ jsx27(SectionEndCtx.Provider, { value: lent, children }) })
      ]
    }
  );
});

// src/components/Card/PictureTile.tsx
import { forwardRef as forwardRef6 } from "react";
import { jsx as jsx28, jsxs as jsxs23 } from "react/jsx-runtime";
var PICTURE_TILE_MAX_ACTIONS = 4;
var PictureTile = forwardRef6(function PictureTile2({ src, video, alt, fit, focus, ratio: given, draggable, loading, actions, marks, hero, selected, onOpen, onMenu, width, openRef, className, onContextMenu, onKeyDown: onKeyDown2, ...rest }, ref) {
  const ratio = given ?? (width === "hero" ? 16 / 9 : void 0);
  const shown = (actions ?? []).slice(0, PICTURE_TILE_MAX_ACTIONS);
  const name = typeof alt === "string" ? alt.trim() : "";
  const ownStop = !onOpen && !!onMenu;
  return /* @__PURE__ */ jsxs23(
    "div",
    {
      ...rest,
      ref,
      role: ownStop ? "group" : rest.role,
      "aria-label": ownStop ? name : rest["aria-label"],
      tabIndex: ownStop ? 0 : rest.tabIndex,
      "data-selected": selected || void 0,
      className: cx("ad-picture-tile", ratio != null && ratio > 0 && "ad-picture-tile--ratio", width === "hero" && "ad-picture-tile--hero", onOpen && "ad-picture-tile--opens", className),
      onContextMenu: (e) => {
        onContextMenu?.(e);
        if (!onMenu || e.defaultPrevented) return;
        e.preventDefault();
        onMenu({ x: e.clientX, y: e.clientY });
      },
      onKeyDown: (e) => {
        onKeyDown2?.(e);
        if (!onMenu || e.defaultPrevented) return;
        if (e.key === "ContextMenu" || e.key === "F10" && e.shiftKey) {
          e.preventDefault();
          const r = e.target.getBoundingClientRect();
          onMenu({ x: r.left, y: r.bottom });
        }
      },
      children: [
        /* @__PURE__ */ jsx28(PictureFrame, { src, video, alt, fit, focus, ratio, draggable, loading, onOpen, openRef }),
        marks && marks.length > 0 && /* @__PURE__ */ jsx28("span", { className: "ad-picture-tile__marks", children: marks.map((m) => /* @__PURE__ */ jsx28(Tooltip, { text: m.label, children: /* @__PURE__ */ jsx28("span", { role: "img", "aria-label": m.label, className: "ad-picture-tile__mark", children: slotIcon(m.icon, { size: "sm" }) }) }, m.id)) }),
        hero && /* @__PURE__ */ jsx28(Tooltip, { text: "Hero image", children: /* @__PURE__ */ jsx28("span", { role: "img", "aria-label": "Hero image", className: "ad-picture-tile__hero", children: slotIcon("star", { size: "sm", fill: true }) }) }),
        shown.length > 0 && /* @__PURE__ */ jsx28("span", { role: "group", "aria-label": name ? `Actions for ${name}` : "Actions", className: "ad-picture-tile__actions", children: /* @__PURE__ */ jsx28(ButtonSizeScope, { size: "row", children: shown.map((a) => /* @__PURE__ */ jsx28(
          IconButton,
          {
            label: a.label,
            active: a.active,
            "aria-pressed": a.active == null ? void 0 : a.active,
            danger: a.danger,
            onClick: (e) => {
              e.stopPropagation();
              a.onSelect();
            },
            children: slotIcon(a.icon, { size: "sm", fill: !!a.active })
          },
          a.id
        )) }) })
      ]
    }
  );
});

// src/components/Card/Card.tsx
import { jsx as jsx29, jsxs as jsxs24 } from "react/jsx-runtime";
var OpenCard = createContext11(void 0);
var Card = forwardRef7(function Card2({ size, ...props }, ref) {
  if (size === "widget") return /* @__PURE__ */ jsx29(Section, { widget: true, ref, ...props });
  return /* @__PURE__ */ jsx29(CardFace, { ref, size, ...props });
});
var CardFace = forwardRef7(function CardFace2({ title, headerLayout = "row", density, end, onMore, moreLabel = "More", children, onOpen, selected, dragging, picking, size = "tile", showIndex = true, stripe, lead, moreItems, look, stretch, minHeight, height, cover, stripeWidth, className, onClick, onContextMenu, onKeyDown: onKeyDown2, ...rest }, ref) {
  const { drawn: stripeColour, free: stripeFree } = useFreeColour(stripe);
  const [moreOpen, setMoreOpen] = useState17(false);
  const moreAnchor = useRef20(null);
  const hasMoreItems = Array.isArray(moreItems) && moreItems.length > 0;
  const ctx = useContextMenu(moreLabel);
  return /* @__PURE__ */ jsxs24(
    "div",
    {
      ref,
      ...rest,
      onContextMenu: (e) => {
        onContextMenu?.(e);
        if (hasMoreItems && !e.defaultPrevented) ctx.open(e, moreItems);
      },
      onKeyDown: (e) => {
        onKeyDown2?.(e);
        if (hasMoreItems && !e.defaultPrevented) ctx.onKeyDown(e, moreItems);
      },
      "data-selected": selected || void 0,
      "data-dragging": dragging || void 0,
      "data-picked": picking?.picked || void 0,
      onClick: (e) => {
        onClick?.(e);
        if (onOpen && !e.defaultPrevented && !fromControl(e)) onOpen();
      },
      className: cx("ad-card", density === "compact" && "ad-card--compact", headerLayout === "inline" && "ad-card--inline-head", `ad-card--${size}`, size === "widget" && !showIndex && "ad-card--unindexed", onOpen && "ad-card--opens", stripe != null && "ad-card--striped", look && `ad-card--${look}`, look && stretch && "ad-card--stretch", look === "department" && height && `ad-card--fixed ad-card--min-${height}`, look === "department" && minHeight && `ad-card--min-${minHeight}`, stripeWidth === "bar" && "ad-card--stripe-bar", className),
      children: [
        stripe != null && /* @__PURE__ */ jsx29("span", { "aria-hidden": "true", className: "ad-card__stripe", "data-coloured": stripeColour ? true : void 0, "data-free": stripeFree || void 0, style: stripeColour ? { ["--ad-stripe"]: stripeColour } : void 0 }),
        look === "picture" && Array.isArray(cover) && cover.length > 0 && /* @__PURE__ */ jsx29("div", { className: "ad-card__cover", style: { ["--ad-cover-n"]: cover.length }, children: cover.map((c, i) => /* @__PURE__ */ jsx29("span", { className: "ad-card__cover-part", children: c }, i)) }),
        (title != null || end != null || onMore != null || lead != null || hasMoreItems) && /* @__PURE__ */ jsxs24("div", { className: cx("ad-card__head", look === "picture" && title == null && lead == null && end == null && onMore == null && "ad-card__head--beside"), children: [
          lead != null && /* @__PURE__ */ jsx29("span", { className: "ad-card__glyph", "aria-hidden": "true", children: slotIcon(lead, { size: "sm" }) }),
          title != null && /* @__PURE__ */ jsx29("h3", { className: cx("ad-card__title", size === "widget" ? "ad-section-label" : "ad-type-heading", headerLayout === "inline" && "ad-sr"), children: onOpen ? /* @__PURE__ */ jsx29("button", { type: "button", className: "ad-card__title-open", onClick: (e) => {
            e.stopPropagation();
            onOpen();
          }, children: title }) : title }),
          end != null && /* @__PURE__ */ jsx29("span", { className: "ad-card__end", children: end }),
          onMore != null && /* @__PURE__ */ jsx29("button", { type: "button", className: "ad-card__more ad-card__more--line", title: moreLabel, onClick: (e) => {
            e.stopPropagation();
            onMore();
          }, children: /* @__PURE__ */ jsx29("span", { className: "ad-sr", children: moreLabel }) }),
          hasMoreItems && /* @__PURE__ */ jsxs24("span", { className: "ad-card__dots", onClick: (e) => e.stopPropagation(), children: [
            /* @__PURE__ */ jsx29(ButtonSizeScope, { size: look === "department" ? "md" : "row", children: /* @__PURE__ */ jsx29(
              IconButton,
              {
                ref: moreAnchor,
                label: moreLabel,
                "aria-haspopup": "menu",
                "aria-expanded": moreOpen,
                active: moreOpen,
                onClick: (e) => {
                  e.stopPropagation();
                  setMoreOpen((o) => !o);
                },
                children: /* @__PURE__ */ jsx29(Icon, { job: "more" })
              }
            ) }),
            /* @__PURE__ */ jsx29(Menu, { open: moreOpen, onClose: () => setMoreOpen(false), anchor: moreAnchor, ariaLabel: moreLabel, items: moreItems })
          ] })
        ] }),
        picking && /* @__PURE__ */ jsx29("span", { className: "ad-card__pick", children: /* @__PURE__ */ jsx29(Checkbox, { "aria-label": picking.label, checked: picking.picked, onChange: picking.onChange }) }),
        ctx.menu,
        look === "department" && height ? /* @__PURE__ */ jsx29("div", { className: "ad-card__body", children: /* @__PURE__ */ jsx29(OpenCard.Provider, { value: onOpen, children }) }) : /* @__PURE__ */ jsx29(OpenCard.Provider, { value: onOpen, children })
      ]
    }
  );
});
function InternalBlock({ label = "Internal", children, pin, inline, lines = 1, narrow, className, ...rest }) {
  const id = useId9();
  const tip = useQuietTip(inline && narrow ? label : void 0);
  if (inline) {
    return /* @__PURE__ */ jsxs24("span", { role: "group", "aria-labelledby": id, ...rest, className: cx("ad-internal", "ad-internal--inline", narrow && "ad-internal--narrow", className), children: [
      narrow ? /* @__PURE__ */ jsxs24("span", { className: "ad-internal__chip", ...tip.hover, children: [
        /* @__PURE__ */ jsx29(Icon, { job: "lock", size: "sm" }),
        /* @__PURE__ */ jsx29("span", { id, className: "ad-sr", children: label })
      ] }) : /* @__PURE__ */ jsxs24("span", { className: "ad-internal__chip", children: [
        /* @__PURE__ */ jsx29(Icon, { job: "lock", size: "sm" }),
        /* @__PURE__ */ jsx29(Eyebrow, { id, className: "ad-internal__label", children: label })
      ] }),
      tip.node,
      /* @__PURE__ */ jsx29("span", { className: cx("ad-internal__body", lines === 2 ? "ad-internal__body--two" : "ad-clamp-line"), children })
    ] });
  }
  return /* @__PURE__ */ jsxs24("div", { role: "group", "aria-labelledby": id, ...rest, className: cx("ad-internal", pin && "ad-internal--pin", className), children: [
    /* @__PURE__ */ jsxs24("div", { className: "ad-internal__head", children: [
      /* @__PURE__ */ jsx29(Icon, { job: "lock", size: "sm" }),
      /* @__PURE__ */ jsx29(Eyebrow, { id, className: "ad-internal__label", children: label })
    ] }),
    /* @__PURE__ */ jsx29("div", { className: "ad-internal__body", children })
  ] });
}
function CardName({ children, lead, leadAlign = "start", mark, onRename, renameLabel, weight, lines }) {
  const open = useContext11(OpenCard);
  const capped = lines ? { "data-lines": "", style: { ["--ad-card-name-lines"]: lines }, title: typeof children === "string" ? children : void 0 } : {};
  const name = onRename ? /* @__PURE__ */ jsx29(CardRename, { value: String(children), onRename, label: renameLabel ?? "Name" }) : open ? /* @__PURE__ */ jsx29("button", { type: "button", ...capped, className: cx("ad-card__name ad-open", weight === "strong" && "ad-card__name--strong"), onClick: (e) => {
    e.stopPropagation();
    open();
  }, children }) : /* @__PURE__ */ jsx29("div", { ...capped, className: cx("ad-card__name", weight === "strong" && "ad-card__name--strong"), children });
  const marked = mark ? /* @__PURE__ */ jsxs24("span", { className: "ad-card__name-line", children: [
    /* @__PURE__ */ jsx29(NameMark, { icon: mark.icon, label: mark.label }),
    name
  ] }) : name;
  return lead != null ? /* @__PURE__ */ jsxs24("div", { className: "ad-card__name-row", children: [
    /* @__PURE__ */ jsx29("span", { className: cx("ad-card__lead", leadAlign === "center" && "ad-card__lead--center"), children: lead }),
    marked
  ] }) : marked;
}
function CardRename({ value, onRename, label }) {
  const [editing, setEditing] = useState17(false);
  const box = useRef20(null);
  const down = useRef20(null);
  useLayoutEffect10(() => {
    const el = box.current;
    if (editing && el) {
      el.focus({ preventScroll: true });
      el.setSelectionRange(el.value.length, el.value.length);
    }
  }, [editing]);
  if (editing) return /* @__PURE__ */ jsx29("span", { className: "ad-card__name-edit", onBlur: () => setEditing(false), children: /* @__PURE__ */ jsx29(InlineEdit, { ref: box, value, onCommit: onRename, ariaLabel: label, className: "ad-card__name" }) });
  const still = (e) => !down.current || Math.hypot(e.clientX - down.current.x, e.clientY - down.current.y) < 4;
  return /* @__PURE__ */ jsx29(
    "span",
    {
      role: "button",
      tabIndex: 0,
      "aria-label": label,
      className: "ad-inline-edit ad-inline-edit--body ad-card__name ad-card__name--read",
      onPointerDown: (e) => {
        down.current = { x: e.clientX, y: e.clientY };
      },
      onClick: (e) => {
        if (!still(e)) return;
        e.stopPropagation();
        setEditing(true);
      },
      onFocus: (e) => {
        if (e.currentTarget.matches(":focus-visible")) setEditing(true);
      },
      onKeyDown: (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setEditing(true);
        }
      },
      children: value
    }
  );
}
function CardGrid({ children, columns = 3, align, compact, rows, className, style, ...rest }) {
  return /* @__PURE__ */ jsx29("div", { ...rest, style: { ...style, "--ad-cols": columns }, className: cx("ad-card-grid", align === "start" && "ad-card-grid--start", compact && "ad-card-grid--compact", rows === "equal" && "ad-card-grid--equal-rows", className), children });
}
function PictureVideo({ video, poster, label, controls, draggable }) {
  const ref = useRef20(null);
  useEffect12(() => controls ? void 0 : watchLoop(ref.current, video), [video, controls]);
  return controls ? /* @__PURE__ */ jsx29("video", { className: "ad-picture__img", src: video, poster: poster || void 0, "aria-label": label, controls: true, autoPlay: true, loop: true, playsInline: true, draggable: draggable ? false : void 0 }) : /* @__PURE__ */ jsx29("video", { ref, className: "ad-picture__img", poster: poster || void 0, "aria-label": label, muted: true, loop: true, playsInline: true, preload: "none", disablePictureInPicture: true, draggable: draggable ? false : void 0 });
}
function Picture({ onOpen, openRef, controls, ...props }) {
  if (onOpen) {
    const { src, alt, fit, focus, ratio, width, draggable, video, loading, ...rest } = props;
    return /* @__PURE__ */ jsx29(PictureTile, { ...rest, src, alt, fit, focus, ratio, width, draggable, video, loading, onOpen, openRef });
  }
  return /* @__PURE__ */ jsx29(PictureFrame, { ...props, controls });
}
function PictureFrame({ src, alt, fit, focus, ratio: given, width, onOpen, openRef, draggable, video, controls, loading = "lazy", ...rest }) {
  const ratio = given ?? (width === "hero" ? 16 / 9 : void 0);
  const [failed, setFailed] = useState17(null);
  const said = typeof alt === "string" ? alt.trim() : "";
  const shown = !!said && (video ? true : !!src && failed !== src);
  const className = cx("ad-picture", fit === "contain" && "ad-picture--contain", focus && `ad-picture--${focus}`, ratio != null && ratio > 0 && "ad-picture--ratio", width === "hero" && "ad-picture--hero", onOpen && "ad-picture--opens");
  const style = ratio != null && ratio > 0 ? { aspectRatio: String(ratio) } : void 0;
  const img = shown && video ? /* @__PURE__ */ jsx29(PictureVideo, { video, poster: src, label: said, controls, draggable }, video) : shown && /* @__PURE__ */ jsx29("img", { className: "ad-picture__img", src, alt: said, loading, decoding: "async", draggable: draggable ? false : void 0, onError: () => setFailed(src) });
  if (onOpen) {
    return /* @__PURE__ */ jsx29(
      "button",
      {
        ...rest,
        ref: openRef,
        type: "button",
        className,
        style,
        draggable: draggable || void 0,
        "aria-label": said ? shown ? void 0 : said : "Open picture",
        onClick: (e) => {
          rest.onClick?.(e);
          if (!e.defaultPrevented) onOpen();
        },
        children: img
      }
    );
  }
  return /* @__PURE__ */ jsx29("span", { ...rest, className, style, draggable: draggable || void 0, children: img });
}

// src/components/Row/Row.tsx
import { Fragment as Fragment13, jsx as jsx30, jsxs as jsxs25 } from "react/jsx-runtime";
function RichName({ name, view, onRename, label, wrap }) {
  const [editing, setEditing] = useState18(false);
  const box = useRef21(null);
  useEffect13(() => {
    if (editing) {
      const b = box.current;
      b?.focus();
      b?.setSelectionRange?.(b.value.length, b.value.length);
    }
  }, [editing]);
  if (editing) {
    return /* @__PURE__ */ jsx30("span", { className: "ad-row__name-edit", onBlur: () => setEditing(false), onKeyDown: (e) => {
      if (e.key === "Escape") setEditing(false);
    }, children: /* @__PURE__ */ jsx30(InlineEdit, { ref: box, value: name, onCommit: onRename, ariaLabel: label, className: "ad-row__name", lines: wrap }) });
  }
  return /* @__PURE__ */ jsx30(
    "span",
    {
      className: "ad-row__name ad-row__name--rich",
      tabIndex: 0,
      "aria-label": label,
      onClick: (e) => {
        if (e.target.closest("a, button")) return;
        e.stopPropagation();
        setEditing(true);
      },
      onKeyDown: (e) => {
        if (e.target === e.currentTarget && e.key === "Enter") {
          e.preventDefault();
          setEditing(true);
        }
      },
      children: view
    }
  );
}
function Grip() {
  return /* @__PURE__ */ jsx30("span", { className: "ad-grip", "aria-hidden": "true", children: /* @__PURE__ */ jsx30(Icon, { job: "drag", size: "sm" }) });
}
var Row = forwardRef8(function Row2({ name, meta, grip, lead, status, dates, tags, people, trail, selected, picked, dragging, flash, heading, onOpen, onRename, renameLabel, nameMark, wrap, nameView, cells, className, onClick, ...rest }, ref) {
  const shown = useContext12(ListShown);
  const [arrive, setArrive] = useState18(() => !!shown?.current);
  useEffect13(() => {
    if (shown) shown.seen = true;
  }, [shown]);
  const was = useRef21(dragging);
  const [settling, setSettling] = useState18(false);
  useEffect13(() => {
    if (was.current && !dragging) setSettling(true);
    if (dragging) setSettling(false);
    was.current = dragging;
  }, [dragging]);
  const inList = useInList();
  const { compactRows } = useShow();
  const columns = useContext12(ListColumns);
  return /* @__PURE__ */ jsxs25(
    "div",
    {
      ref,
      role: inList ? "listitem" : void 0,
      ...rest,
      "data-selected": selected || void 0,
      "data-picked": picked || void 0,
      "data-dragging": dragging || void 0,
      "data-settling": settling || void 0,
      "data-flash": flash || void 0,
      "data-arrive": arrive || void 0,
      onAnimationEnd: (e) => {
        if (e.target === e.currentTarget && e.animationName === "ad-row-settle") setSettling(false);
        if (e.target === e.currentTarget && e.animationName === "ad-row-arrive") setArrive(false);
        rest.onAnimationEnd?.(e);
      },
      onClick: (e) => {
        onClick?.(e);
        if (onOpen && !e.defaultPrevented && !fromControl(e)) onOpen();
      },
      className: cx("ad-row", meta != null && "ad-row--two", compactRows && "ad-row--compact", heading && "ad-row--heading", onOpen && "ad-row--opens", wrap && "ad-row--wrap", className),
      children: [
        grip === "space" ? /* @__PURE__ */ jsx30("span", { className: "ad-grip ad-grip--space", "aria-hidden": "true" }) : grip && /* @__PURE__ */ jsx30(Grip, {}),
        lead != null && /* @__PURE__ */ jsx30("span", { className: "ad-row__lead", children: /* @__PURE__ */ jsx30(ButtonSizeScope, { size: "row", children: lead }) }),
        /* @__PURE__ */ jsxs25("span", { className: "ad-row__body", children: [
          (() => {
            const named = onRename && nameView != null ? /* @__PURE__ */ jsx30(RichName, { name: String(name), view: nameView, onRename, label: renameLabel ?? "Name", wrap }) : nameView != null ? /* @__PURE__ */ jsx30("span", { className: "ad-row__name", children: nameView }) : onRename ? /* @__PURE__ */ jsx30(InlineEdit, { value: String(name), onCommit: onRename, ariaLabel: renameLabel ?? "Name", className: "ad-row__name", lines: wrap }) : onOpen ? /* @__PURE__ */ jsx30("button", { type: "button", className: "ad-row__name ad-open", "aria-current": selected || void 0, onClick: (e) => {
              e.stopPropagation();
              onOpen();
            }, children: name }) : /* @__PURE__ */ jsx30("span", { className: "ad-row__name", children: name });
            return nameMark ? /* @__PURE__ */ jsxs25("span", { className: "ad-row__name-line", children: [
              nameMark === "internal" ? /* @__PURE__ */ jsx30(InternalBlock, { inline: true, children: null }) : /* @__PURE__ */ jsx30(NameMark, { icon: nameMark.icon, label: nameMark.label }),
              named
            ] }) : named;
          })(),
          meta != null && /* @__PURE__ */ jsx30("span", { className: "ad-row__meta", children: meta })
        ] }),
        status != null && typeof status === "object" && "label" in status && /* @__PURE__ */ jsx30("span", { className: "ad-row__status", children: /* @__PURE__ */ jsx30(Status, { tone: status.tone, label: String(status.label) }) }),
        dates != null && /* @__PURE__ */ jsx30("span", { className: "ad-row__dates", children: dates }),
        tags != null && /* @__PURE__ */ jsx30("span", { className: "ad-row__tags", children: tags }),
        people != null && /* @__PURE__ */ jsx30("span", { className: "ad-row__people", children: people }),
        trail != null && /* @__PURE__ */ jsx30("span", { className: "ad-row__trail", children: /* @__PURE__ */ jsx30(ButtonSizeScope, { size: "row", children: trail }) }),
        columns && /* @__PURE__ */ jsx30("span", { className: "ad-row__cells", children: columns.map((c) => /* @__PURE__ */ jsx30("span", { className: "ad-row__cell", style: { ["--ad-col"]: `${c.width}px` }, children: cells?.[c.id] }, c.id)) })
      ]
    }
  );
});
function RowPress({ label, onPress, children }) {
  return /* @__PURE__ */ jsx30("button", { type: "button", "aria-label": label, onClick: (e) => {
    e.stopPropagation();
    onPress(e.currentTarget);
  }, className: "ad-row__press", children });
}
function ItemDates({ review, deadline, today, done, repeat, labels, layout = "inline" }) {
  if (!review && !deadline && layout !== "columns") return null;
  const empty = /* @__PURE__ */ jsx30("span", { className: "ad-row-date", "aria-hidden": "true" });
  return /* @__PURE__ */ jsxs25("span", { className: cx("ad-item-dates", layout === "columns" && "ad-item-dates--columns"), children: [
    review ? /* @__PURE__ */ jsx30(RowDate, { due: review, today, done, icon: "review date", what: labels?.review ?? "Review date", repeat }) : layout === "columns" ? empty : null,
    deadline ? /* @__PURE__ */ jsx30(RowDate, { due: deadline, today, done, icon: "deadline", what: labels?.deadline ?? "Deadline", repeat: review ? void 0 : repeat }) : layout === "columns" ? empty : null
  ] });
}
function RowDate({ due, today, until, done, milestone, what, icon, countdown: countdown2, repeat }) {
  if (countdown2) {
    const c = countdown(due, today, { done });
    if (!c.label) return null;
    return /* @__PURE__ */ jsxs25("span", { className: cx("ad-row-date", "ad-row-date--countdown", `ad-row-date--countdown-${countdown2}`, c.late && !milestone && "ad-row-date--late"), title: c.title, children: [
      icon && /* @__PURE__ */ jsx30("span", { "aria-hidden": "true", className: "ad-row-date__icon", children: slotIcon(icon, { size: "sm" }) }),
      what && /* @__PURE__ */ jsxs25("span", { className: "ad-sr", children: [
        what,
        ": "
      ] }),
      c.label
    ] });
  }
  const first = dueLabel(due, today);
  if (!first.label) return null;
  const last = until ? dueLabel(until, today) : null;
  const when = milestone ? null : dateWhen(due, today, { until, done, repeats: !!repeat });
  const words2 = last ? `${first.label} \u2013 ${last.label}` : first.label;
  const title = last ? `${first.title} \u2013 ${last.title}` : first.title;
  return /* @__PURE__ */ jsxs25("span", { className: cx("ad-row-date", when && `ad-row-date--${when}`), title: repeat ? `${title} \xB7 ${repeat}` : title, children: [
    icon && /* @__PURE__ */ jsx30("span", { "aria-hidden": "true", className: "ad-row-date__icon", children: slotIcon(icon, { size: "sm" }) }),
    what && /* @__PURE__ */ jsxs25("span", { className: "ad-sr", children: [
      what,
      ": "
    ] }),
    words2,
    repeat && /* @__PURE__ */ jsx30("span", { className: "ad-row-date__icon ad-row-date__repeat", role: "img", "aria-label": repeat, children: slotIcon("repeat", { size: "sm" }) })
  ] });
}
var bareNumber = (text) => {
  const words2 = text.trim().split(/\s+/).filter(Boolean);
  return words2.some((w) => /\d/.test(w)) && words2.every((w) => /\d/.test(w) || /^[A-Z]{2,4}$/.test(w));
};
function RowFigure({ children, icon, estimate }) {
  const text = String(children);
  return /* @__PURE__ */ jsxs25("span", { className: cx("ad-row-date", bareNumber(text) && "ad-row-figure--number", estimate && "ad-figure-estimate"), children: [
    icon && /* @__PURE__ */ jsx30("span", { "aria-hidden": "true", className: "ad-row-date__icon", children: slotIcon(icon, { size: "sm" }) }),
    text
  ] });
}
function TodoCheck({ hooks, checked, onChange, priority = 4, ariaLabel, disabled, unacknowledged, onAcknowledge, acknowledgeLabel, tip }) {
  const data = hooks ? Object.fromEntries(Object.entries(hooks).filter(([n]) => n.startsWith("data-"))) : {};
  const [pop, setPop] = useState18(false);
  const quiet = useQuietTip(tip);
  if (unacknowledged && !checked) {
    return /* @__PURE__ */ jsxs25(Fragment13, { children: [
      /* @__PURE__ */ jsx30("button", { type: "button", ...data, ...quiet.hover, "aria-label": acknowledgeLabel ?? ariaLabel, disabled, onClick: () => onAcknowledge?.(), className: cx("ad-todo-check", `ad-todo-check--p${priority}`, "ad-todo-check--asked") }),
      quiet.node
    ] });
  }
  return /* @__PURE__ */ jsxs25(Fragment13, { children: [
    /* @__PURE__ */ jsx30(
      "button",
      {
        type: "button",
        ...data,
        ...quiet.hover,
        role: "checkbox",
        "aria-checked": checked,
        "aria-label": ariaLabel,
        disabled,
        onClick: () => {
          setPop(!checked);
          onChange(!checked);
        },
        onAnimationEnd: () => setPop(false),
        "data-pop": pop && checked || void 0,
        className: cx("ad-todo-check", `ad-todo-check--p${priority}`),
        children: /* @__PURE__ */ jsx30(Icon, { name: "check" })
      }
    ),
    quiet.node
  ] });
}
function UnseenDeliverable({ onAcknowledge, acknowledgeLabel }) {
  return /* @__PURE__ */ jsx30(ButtonSizeScope, { size: "row", children: /* @__PURE__ */ jsx30(IconButton, { label: acknowledgeLabel, onClick: onAcknowledge, className: "ad-unseen-mark", children: /* @__PURE__ */ jsx30(Icon, { job: "kind-deliverable", size: "sm", fill: true }) }) });
}
function TodoRow({ mark, ringProps, factProps, dragging, flash, name, priority, done, onTick, due, review, deadline, dateLayout = "inline", today, dept, who, whoLead, selected, onOpen, completeLabel = "Complete", unacknowledged, onAcknowledge, acknowledgeLabel = "Acknowledge", repeat, pastDeadline, pastDeadlineLabel = "Deadline passed", dateLabels, role, deliverable, project, picking, onPressDate, onPressWho, onPressDeliverable, pressLabels, onRename, onPressProject, onPressDept, rowProps, cells, ring = true, wrap, nameView, whoMax, rowRef, more, moreLabel = "More", facts }) {
  const d = (k) => factProps?.[k] ? Object.fromEntries(Object.entries(factProps[k]).filter(([n]) => n.startsWith("data-"))) : {};
  const roleWords = Array.isArray(role) ? role.join(" \xB7 ") : role;
  const dated = !!(review || deadline);
  const plain = dated || dateLayout === "columns" ? /* @__PURE__ */ jsx30("span", { ...d("date"), className: "ad-row__fact-hook", children: /* @__PURE__ */ jsx30(ItemDates, { review: dateLayout === "columns" ? review ?? due : review, deadline, today, done, repeat, layout: dateLayout, labels: dateLabels }) }) : due ? /* @__PURE__ */ jsx30("span", { ...d("date"), className: "ad-row__fact-hook", children: /* @__PURE__ */ jsx30(RowDate, { due, today, done, icon: "calendar", repeat }) }) : null;
  const date = plain && onPressDate ? /* @__PURE__ */ jsx30(RowPress, { label: pressLabels?.date ?? "Change the date", onPress: onPressDate, children: plain }) : plain;
  const loneRepeat = repeat && !due && !dated ? /* @__PURE__ */ jsx30("span", { ...d("repeat"), className: "ad-row__fact", role: "img", "aria-label": String(repeat), title: String(repeat), children: /* @__PURE__ */ jsx30(Icon, { job: "repeat", size: "sm" }) }) : null;
  const extras = loneRepeat || pastDeadline || roleWords || deliverable || facts && facts.length > 0;
  const hasMore = Array.isArray(more) && more.length > 0;
  const ctx = useContextMenu(moreLabel);
  const [moreOpen, setMoreOpen] = useState18(false);
  const moreAnchor = useRef21(null);
  const hooks = (() => {
    const { className: _c, style: _s, ...h } = rowProps ?? {};
    return h;
  })();
  const inlineDate = dateLayout === "columns" ? null : date;
  const meta = inlineDate || dept || extras ? /* @__PURE__ */ jsxs25(Fragment13, { children: [
    inlineDate,
    dept && /* @__PURE__ */ jsx30(Department, { dept: dept.dept, name: dept.name, onPress: onPressDept, pressLabel: pressLabels?.dept }),
    loneRepeat,
    pastDeadline && /* @__PURE__ */ jsx30("span", { ...d("pastDeadline"), className: "ad-row__fact ad-row__fact--late", role: "img", "aria-label": pastDeadlineLabel, children: /* @__PURE__ */ jsx30(Icon, { job: "flag", size: "sm" }) }),
    roleWords && /* @__PURE__ */ jsx30("span", { className: "ad-row__fact ad-row__fact--cut", title: roleWords, children: /* @__PURE__ */ jsx30("span", { className: "ad-row__fact-word", children: roleWords }) }),
    deliverable && (onPressDeliverable ? /* @__PURE__ */ jsx30(RowPress, { label: pressLabels?.deliverable ?? `Open ${deliverable}`, onPress: onPressDeliverable, children: /* @__PURE__ */ jsxs25("span", { className: "ad-row__fact ad-row__fact--cut", title: String(deliverable), children: [
      /* @__PURE__ */ jsx30(Icon, { job: "kind-deliverable", size: "sm" }),
      /* @__PURE__ */ jsx30("span", { className: "ad-row__fact-word", children: String(deliverable) })
    ] }) }) : /* @__PURE__ */ jsxs25("span", { ...d("deliverable"), className: "ad-row__fact ad-row__fact--cut", title: String(deliverable), children: [
      /* @__PURE__ */ jsx30(Icon, { job: "kind-deliverable", size: "sm" }),
      /* @__PURE__ */ jsx30("span", { className: "ad-row__fact-word", children: String(deliverable) })
    ] })),
    facts?.map((f) => /* @__PURE__ */ jsxs25("span", { className: "ad-row__fact ad-row__fact--cut", title: f.tip ?? f.words, children: [
      f.face && /* @__PURE__ */ jsx30(Avatar, { name: f.face.name, src: f.face.src, size: "sm" }),
      /* @__PURE__ */ jsx30("span", { className: "ad-row__fact-word", children: f.words })
    ] }, f.id))
  ] }) : void 0;
  return /* @__PURE__ */ jsx30(
    Row,
    {
      ref: rowRef,
      ...hooks,
      onContextMenu: (e) => {
        hooks.onContextMenu?.(e);
        if (hasMore && !e.defaultPrevented) ctx.open(e, more);
      },
      onKeyDown: (e) => {
        hooks.onKeyDown?.(e);
        if (hasMore && !e.defaultPrevented) ctx.onKeyDown(e, more);
      },
      picked: picking?.picked,
      cells,
      onRename,
      renameLabel: onRename ? String(name) : void 0,
      dragging,
      flash,
      wrap,
      nameView,
      lead: !picking && !ring ? void 0 : /* @__PURE__ */ jsxs25(Fragment13, { children: [
        picking && /* @__PURE__ */ jsx30(Checkbox, { "aria-label": picking.label ?? `Pick: ${name}`, checked: picking.picked, onChange: picking.onChange }),
        ring && /* @__PURE__ */ jsx30(TodoCheck, { hooks: ringProps, checked: done, onChange: onTick, priority, ariaLabel: `${completeLabel}: ${name}`, unacknowledged, onAcknowledge, acknowledgeLabel: `${acknowledgeLabel}: ${name}` })
      ] }),
      name: String(name),
      nameMark: mark,
      meta,
      trail: dateLayout === "columns" || hasMore ? /* @__PURE__ */ jsxs25(Fragment13, { children: [
        dateLayout === "columns" ? date : null,
        hasMore && /* @__PURE__ */ jsxs25(Fragment13, { children: [
          /* @__PURE__ */ jsx30(
            IconButton,
            {
              ref: moreAnchor,
              label: `${moreLabel}: ${name}`,
              "aria-haspopup": "menu",
              "aria-expanded": moreOpen,
              active: moreOpen,
              onClick: (e) => {
                e.stopPropagation();
                setMoreOpen((o) => !o);
              },
              children: /* @__PURE__ */ jsx30(Icon, { job: "more" })
            }
          ),
          /* @__PURE__ */ jsx30(Menu, { open: moreOpen, onClose: () => setMoreOpen(false), anchor: moreAnchor, ariaLabel: moreLabel, items: more }),
          ctx.menu
        ] })
      ] }) : void 0,
      people: who || project ? /* @__PURE__ */ jsxs25("span", { className: "ad-row__who", children: [
        who && (() => {
          const list = Array.isArray(who) ? who : [who];
          const faces = list.length > 1 ? /* @__PURE__ */ jsx30(AvatarStack, { people: list, max: whoMax }) : list[0] ? /* @__PURE__ */ jsx30(Avatar, { name: list[0].name, src: list[0].src }) : null;
          const hooked = /* @__PURE__ */ jsxs25("span", { ...d("who"), className: whoLead ? "ad-row__fact-hook ad-row__who-lead" : "ad-row__fact-hook", children: [
            whoLead && faces && /* @__PURE__ */ jsx30("span", { className: "ad-row__fact", children: whoLead }),
            faces
          ] });
          return onPressWho && faces ? /* @__PURE__ */ jsx30(RowPress, { label: pressLabels?.who ?? "Change who", onPress: onPressWho, children: hooked }) : hooked;
        })(),
        project && /* @__PURE__ */ jsx30("span", { ...d("project"), className: "ad-row__fact-hook", children: /* @__PURE__ */ jsx30(ProjectPill, { code: project.code, color: project.color, onPress: onPressProject, pressLabel: pressLabels?.project }) })
      ] }) : void 0,
      selected,
      onOpen
    }
  );
}

// src/components/Charts/Charts.tsx
import { Fragment as Fragment14, jsx as jsx31, jsxs as jsxs26 } from "react/jsx-runtime";
var partStyle = (hue) => {
  const c = projectPillHue(hue);
  return c ? { "--ad-part": c } : void 0;
};
function AmountBars({ items, max, target, ariaLabel, className }) {
  const top = max ?? Math.max(1, ...items.map((i) => i.value), target?.value ?? 0);
  return /* @__PURE__ */ jsx31("div", { className: cx("ad-amounts", className), role: "list", "aria-label": ariaLabel, children: items.map((i, n) => /* @__PURE__ */ jsxs26("div", { className: "ad-amounts__row", role: "listitem", children: [
    /* @__PURE__ */ jsx31("span", { className: "ad-amounts__label", children: i.label }),
    /* @__PURE__ */ jsxs26("span", { className: "ad-amounts__track", children: [
      /* @__PURE__ */ jsx31("span", { className: cx("ad-amounts__bar", projectPillHue(i.hue) && "ad-chart-part"), style: { width: `${Math.max(0, i.value / top) * 100}%`, ...partStyle(i.hue) }, children: target && i.value > target.value && /* @__PURE__ */ jsx31("span", { className: "ad-amounts__past", style: { left: `${target.value / i.value * 100}%` } }) }),
      target && /* @__PURE__ */ jsx31("span", { className: "ad-amounts__target", ...n === 0 ? { role: "img", "aria-label": target.label } : { "aria-hidden": true }, style: { left: `${target.value / top * 100}%` } }),
      /* @__PURE__ */ jsx31("span", { className: "ad-amounts__value", children: i.display })
    ] })
  ] }, i.id)) });
}
function BudgetBar({ fraction, figure, note = "worked", remainder, end, ariaLabel, planned, marks = [], hue, segments: segments2, className }) {
  return /* @__PURE__ */ jsxs26("div", { className: cx("ad-budget", className), children: [
    /* @__PURE__ */ jsx31("div", { className: "ad-budget__figure", children: figure }),
    /* @__PURE__ */ jsx31(ProgressBar, { meter: true, fraction, ariaLabel: ariaLabel ?? String(figure), planned, marks: marks.length ? marks : void 0, hue, segments: segments2 }),
    /* @__PURE__ */ jsxs26("div", { className: "ad-budget__foot", children: [
      /* @__PURE__ */ jsx31("span", { children: note }),
      /* @__PURE__ */ jsxs26("span", { className: cx(fraction > 1 && "ad-budget__over"), children: [
        remainder,
        end && /* @__PURE__ */ jsxs26(Fragment14, { children: [
          " \xB7 ",
          end
        ] })
      ] })
    ] })
  ] });
}
function BudgetLines({ lines, ariaLabel, className }) {
  return /* @__PURE__ */ jsx31("div", { className: cx("ad-budget-lines", className), role: "list", "aria-label": ariaLabel, children: lines.map((l) => /* @__PURE__ */ jsxs26("div", { className: "ad-budget-lines__line", role: "listitem", ...l.hooks, children: [
    /* @__PURE__ */ jsx31("span", { className: "ad-budget-lines__label", children: l.label }),
    /* @__PURE__ */ jsx31(FigureTip, { tip: l.tip, children: /* @__PURE__ */ jsx31("span", { className: "ad-budget-lines__figure", tabIndex: l.tip ? 0 : void 0, children: l.figure }) }),
    /* @__PURE__ */ jsx31("span", { className: "ad-budget-lines__of", children: l.of }),
    l.of != null && l.fraction != null && /* @__PURE__ */ jsx31("span", { className: "ad-budget-lines__bar", children: /* @__PURE__ */ jsx31(ProgressBar, { thin: true, fraction: l.fraction, planned: l.planned, ariaLabel: l.ariaLabel ?? String(l.label) }) })
  ] }, l.id)) });
}
function FigureTip({ tip, children }) {
  return tip ? /* @__PURE__ */ jsx31(Tooltip, { text: tip, children }) : children;
}
function ProgressBar({ fraction, ariaLabel, thin, planned, marks = [], meter: asMeter, hue, segments: segments2 }) {
  const meter = !!asMeter || planned != null || marks.length > 0;
  const f = Math.max(0, Number.isFinite(fraction) ? fraction : 0);
  const over = meter && f > 1;
  const scale = over ? 1 / f : 1;
  const pct = (n) => `${Math.max(0, Math.min(1, n)) * scale * 100}%`;
  const parts = segments2 ?? (projectPillHue(hue) ? [{ hue, value: f }] : void 0);
  let at = 0;
  return /* @__PURE__ */ jsxs26("div", { className: cx("ad-progress", thin && "ad-progress--thin"), role: meter ? "meter" : "progressbar", "aria-label": ariaLabel, "aria-valuemin": 0, "aria-valuemax": meter ? Math.max(100, Math.round(fraction * 100)) : 100, "aria-valuenow": Math.round(fraction * 100), children: [
    planned != null && /* @__PURE__ */ jsx31("span", { className: "ad-progress__planned", style: { width: pct(planned) } }),
    parts ? parts.map((p, i) => {
      const from = Math.min(1, at);
      at += Math.max(0, p.value);
      const to = Math.min(1, at);
      return to > from ? /* @__PURE__ */ jsx31("span", { className: cx("ad-progress__done", "ad-progress__part", projectPillHue(p.hue) && "ad-chart-part"), style: { left: pct(from), width: pct(to - from), ...partStyle(p.hue) } }, i) : null;
    }) : /* @__PURE__ */ jsx31("span", { className: "ad-progress__done", style: { width: pct(f) } }),
    over && /* @__PURE__ */ jsx31("span", { className: "ad-progress__over", style: { left: pct(1) } }),
    marks.map((m) => /* @__PURE__ */ jsx31("span", { className: "ad-progress__mark", role: "img", "aria-label": m.label, title: m.label, style: { left: pct(m.at) } }, m.label))
  ] });
}
function lineSeries(periods) {
  const hues = [...new Set(periods.flatMap((p) => (p.parts ?? []).map((q) => q.hue ?? "")))];
  if (!hues.length) return [{ values: periods.map((p) => p.value) }];
  return hues.map((h) => ({ hue: h || void 0, values: periods.map((p) => (p.parts ?? []).filter((q) => (q.hue ?? "") === h).reduce((a, q) => a + Math.max(0, q.value), 0)) }));
}
function OverTime({ periods, currentId, grid: lines = [], size, kind = "columns", target, ariaLabel, className }) {
  const compact = size === "compact";
  const grid = compact ? [] : lines;
  const line = kind === "line";
  const top = Math.max(1, ...periods.map((p) => p.value), ...periods.map((p) => p.compare ?? 0), ...grid.map((g) => g.value), target?.value ?? 0);
  const at = (i) => (periods.length > 1 ? (i + 0.5) / periods.length : 0.5) * 100;
  const y = (v) => 100 - Math.max(0, v) / top * 100;
  const pts = (values) => values.map((v, i) => `${at(i)},${y(v)}`).join(" ");
  return /* @__PURE__ */ jsxs26("figure", { className: cx("ad-overtime", compact && "ad-overtime--compact", className), "aria-label": ariaLabel, children: [
    /* @__PURE__ */ jsxs26("div", { className: "ad-overtime__plot", children: [
      grid.map((g) => /* @__PURE__ */ jsx31("div", { className: "ad-overtime__grid", style: { bottom: `${g.value / top * 100}%` }, children: /* @__PURE__ */ jsx31("span", { children: g.display }) }, g.value)),
      /* @__PURE__ */ jsx31("div", { className: "ad-overtime__columns", role: "list", children: periods.map((p) => {
        const cur = p.id === currentId;
        const past = !line && target && p.value > target.value;
        return /* @__PURE__ */ jsxs26("div", { className: "ad-overtime__slot", role: "listitem", "aria-label": `${p.label}: ${p.display}`, children: [
          !line && p.compare != null && /* @__PURE__ */ jsx31("div", { className: "ad-overtime__compare", style: { height: `${Math.max(0, p.compare) / top * 100}%` } }),
          !line && /* @__PURE__ */ jsxs26("div", { className: cx("ad-overtime__column", cur && "ad-overtime__column--current", p.parts && "ad-overtime__column--parts"), style: { height: `${p.value / top * 100}%` }, children: [
            cur && !compact && /* @__PURE__ */ jsx31("span", { className: "ad-overtime__cap", children: p.display }),
            past && /* @__PURE__ */ jsx31("span", { className: "ad-overtime__past", style: { bottom: `${target.value / p.value * 100}%` } }),
            p.parts?.map((q, i) => /* @__PURE__ */ jsx31("span", { className: cx("ad-overtime__part", projectPillHue(q.hue) && "ad-chart-part"), style: { height: `${p.value > 0 ? Math.max(0, q.value) / p.value * 100 : 0}%`, ...partStyle(q.hue) } }, i))
          ] })
        ] }, p.id);
      }) }),
      line && /* @__PURE__ */ jsxs26("svg", { className: "ad-overtime__lines", viewBox: "0 0 100 100", preserveAspectRatio: "none", "aria-hidden": "true", children: [
        periods.some((p) => p.compare != null) && /* @__PURE__ */ jsx31("polyline", { className: "ad-overtime__line ad-overtime__line--compare", points: pts(periods.map((p) => p.compare ?? 0)) }),
        lineSeries(periods).map((sr, i) => /* @__PURE__ */ jsx31("polyline", { className: cx("ad-overtime__line", projectPillHue(sr.hue) && "ad-overtime__line--hued"), style: partStyle(sr.hue), points: pts(sr.values) }, i))
      ] }),
      line && lineSeries(periods).map((sr, i) => /* @__PURE__ */ jsx31("span", { "aria-hidden": "true", className: cx("ad-overtime__end", projectPillHue(sr.hue) && "ad-overtime__end--hued"), style: { left: `${at(periods.length - 1)}%`, top: `${y(sr.values[sr.values.length - 1] ?? 0)}%`, ...partStyle(sr.hue) } }, i)),
      target && !compact && /* @__PURE__ */ jsx31("div", { className: "ad-overtime__target", role: "img", "aria-label": target.label, style: { bottom: `${target.value / top * 100}%` } })
    ] }),
    !compact && /* @__PURE__ */ jsxs26("div", { className: "ad-overtime__labels", "aria-hidden": "true", children: [
      /* @__PURE__ */ jsx31("span", { children: periods[0]?.label }),
      periods.length > 1 && /* @__PURE__ */ jsx31("span", { children: periods[periods.length - 1].label })
    ] })
  ] });
}
function OneFigure({ label, value, unit, note, over, className }) {
  return /* @__PURE__ */ jsxs26("figure", { className: cx("ad-one-figure", className), children: [
    /* @__PURE__ */ jsx31("figcaption", { className: "ad-one-figure__label ad-type-label", children: label }),
    /* @__PURE__ */ jsxs26("span", { className: cx("ad-one-figure__value ad-type-title ad-type-title--text-44", over && "ad-one-figure__value--over"), children: [
      value,
      unit && /* @__PURE__ */ jsx31("span", { className: "ad-one-figure__unit ad-type-detail", children: unit })
    ] }),
    note != null && /* @__PURE__ */ jsx31("span", { className: "ad-one-figure__note ad-type-detail", children: note })
  ] });
}
var clamp01 = (n) => Math.max(0, Math.min(1, Number.isFinite(n) ? n : 0));
function Dial({ fraction, label, size, value, valueText, half, target, targetLabel, needle, band, bandLabel, scale, className }) {
  const r = 26;
  const span = half ? Math.PI : 2 * Math.PI;
  const c = span * r;
  const f = clamp01(fraction);
  const gauge = !!half;
  const pointer = gauge && !!needle;
  const display = value != null && (size != null || pointer) ? value : `${Math.round(f * 100)}%`;
  const at = (s, rr) => {
    const a = (gauge ? Math.PI : -Math.PI / 2) + span * s;
    return [35 + rr * Math.cos(a), 35 + rr * Math.sin(a)];
  };
  const arc = (a, b2, rr = r) => {
    const [x1, y1] = at(a, rr);
    const [x2, y2] = at(b2, rr);
    return `M${x1} ${y1} A${rr} ${rr} 0 ${(b2 - a) * span > Math.PI ? 1 : 0} 1 ${x2} ${y2}`;
  };
  const line = (s, from, to) => {
    const [x1, y1] = at(s, from);
    const [x2, y2] = at(s, to);
    return { x1, y1, x2, y2 };
  };
  const t = target == null ? null : clamp01(target);
  const b = band == null ? null : [clamp01(Math.min(band[0], band[1])), clamp01(Math.max(band[0], band[1]))];
  const said = [
    size != null || pointer ? valueText ?? null : null,
    b != null ? bandLabel ?? `Fair ${Math.round(b[0] * 100)} to ${Math.round(b[1] * 100)}%` : null,
    t != null ? targetLabel ?? `Target ${Math.round(t * 100)}%` : null
  ].filter(Boolean).join(", ");
  const track = gauge ? arc(0, 1) : null;
  const full = size != null && !gauge && Number.isFinite(fraction) && fraction >= 1;
  const past = full ? Math.min(1, fraction - 1) : 0;
  return /* @__PURE__ */ jsxs26("figure", { className: cx("ad-dial", size != null && "ad-dial--compact", gauge && "ad-dial--half", pointer && "ad-dial--needle", gauge && scale && "ad-dial--scaled", className), children: [
    /* @__PURE__ */ jsxs26("div", { className: "ad-dial__face", role: "meter", "aria-valuemin": 0, "aria-valuemax": 100, "aria-valuenow": Math.round(f * 100), "aria-label": String(label), "aria-valuetext": said || void 0, children: [
      /* @__PURE__ */ jsxs26("svg", { viewBox: gauge ? "0 0 70 40" : "0 0 70 70", "aria-hidden": "true", children: [
        gauge ? /* @__PURE__ */ jsx31("path", { className: "ad-dial__track", d: track }) : /* @__PURE__ */ jsx31("circle", { className: "ad-dial__track", cx: "35", cy: "35", r }),
        b != null && b[1] > b[0] && /* @__PURE__ */ jsx31("path", { className: "ad-dial__band", d: arc(b[0], b[1], r - 5.5) }),
        !pointer && (gauge ? /* @__PURE__ */ jsx31("path", { className: "ad-dial__arc", d: track, strokeDasharray: `${c * f} ${c}` }) : /* @__PURE__ */ jsx31("circle", { className: cx("ad-dial__arc", full && "ad-dial__arc--full"), cx: "35", cy: "35", r, strokeDasharray: `${c * f} ${c}`, transform: "rotate(-90 35 35)" })),
        past > 0 && /* @__PURE__ */ jsx31("circle", { className: "ad-dial__past", cx: "35", cy: "35", r, strokeDasharray: `${c * past} ${c}`, transform: "rotate(-90 35 35)" }),
        gauge && scale && Array.from({ length: 11 }, (_, i) => /* @__PURE__ */ jsx31("line", { className: "ad-dial__tick", ...line(i / 10, r + 4.5, i % 5 === 0 ? r + 8 : r + 6.5) }, i)),
        t != null && /* @__PURE__ */ jsx31("line", { className: "ad-dial__target", ...line(t, r - 5, r + 5) }),
        pointer && /* @__PURE__ */ jsxs26(Fragment14, { children: [
          /* @__PURE__ */ jsx31("line", { className: "ad-dial__needle", ...line(f, 0, r - 1) }),
          /* @__PURE__ */ jsx31("circle", { className: "ad-dial__hub", cx: "35", cy: "35", r: "2.5" })
        ] })
      ] }),
      !pointer && /* @__PURE__ */ jsx31("span", { className: "ad-dial__value", children: display })
    ] }),
    gauge && (scale || pointer) && /* @__PURE__ */ jsxs26("span", { className: "ad-dial__under", children: [
      /* @__PURE__ */ jsx31("span", { className: "ad-dial__end", "aria-hidden": "true", children: scale?.from }),
      pointer && /* @__PURE__ */ jsx31("span", { className: "ad-dial__reading", children: display }),
      /* @__PURE__ */ jsx31("span", { className: "ad-dial__end", "aria-hidden": "true", children: scale?.to })
    ] }),
    /* @__PURE__ */ jsx31("figcaption", { className: cx("ad-dial__label", size != null && "ad-sr"), children: label })
  ] });
}
function Verdict({ word, sentence }) {
  return /* @__PURE__ */ jsxs26("div", { className: word ? "ad-verdict" : "ad-verdict ad-verdict--headline", children: [
    word ? /* @__PURE__ */ jsx31("p", { className: "ad-verdict__word", children: String(word) }) : null,
    /* @__PURE__ */ jsx31("p", { className: "ad-verdict__sentence", children: String(sentence) })
  ] });
}

// src/components/CloudArt/cloudField.ts
var HEX = /^#[0-9a-f]{6}$/i;
function readPalette(root) {
  const ink = root.getPropertyValue("--text-primary").trim();
  const coral = root.getPropertyValue("--cloud-coral").trim();
  return HEX.test(ink) && HEX.test(coral) ? { ink, coral } : null;
}
function cubeLattice(n) {
  const out = new Float32Array(n * n * n * 3);
  const step = n > 1 ? 2 / (n - 1) : 0;
  let i = 0;
  for (let x = 0; x < n; x++) for (let y = 0; y < n; y++) for (let z = 0; z < n; z++) {
    out[i++] = n > 1 ? -1 + x * step : 0;
    out[i++] = n > 1 ? -1 + y * step : 0;
    out[i++] = n > 1 ? -1 + z * step : 0;
  }
  return out;
}
var CUBE_FIELD = {
  radius: 0.4,
  // how wide the cursor's tunnel is, in lattice units (marks sit 0.18 apart on the big cube)
  push: 7,
  // outward shove at the ray's centre
  swirl: 11,
  // sideways shove round the ray, so marks orbit rather than just part
  spring: 38,
  // pull back to the lattice spot
  damp: 4.2,
  // how quickly the wobble dies (low enough to overshoot once or twice)
  drift: 0.022,
  // the idle wander, in lattice units
  knocked: 0.35,
  // how hard a shove (0–1, strongest at the ray's centre) counts as fully hot
  cool: 0.7,
  // heat lost per second
  still: 0.05,
  // speed below which a mark does not tumble (the idle wander is slower)
  settle: 2.5
  // how quickly a tumbled mark turns back upright
};
var bit = (i, row, tick) => {
  const h = Math.imul((i + 1) * 2654435761 + (row + 1) * 40503 + tick * 97, 2246822519) >>> 0;
  return h >>> 13 & 1 ? 1 : 0;
};
var QUARTER = Math.PI / 2;
var fract = (x) => x - Math.floor(x);
var hash = (i) => fract(Math.sin(i * 12.9898 + 78.233) * 43758.5453);
function makeSwarm(home) {
  const n = home.length / 3, seed = new Float32Array(n);
  for (let i = 0; i < n; i++) seed[i] = hash(i);
  return { home, pos: home.slice(), vel: new Float32Array(home.length), heat: new Float32Array(n), spin: new Float32Array(n), seed };
}
function stepSwarm(s, probe, dt, t, { field = CUBE_FIELD } = {}) {
  const { home, pos, vel, heat, spin, seed } = s, F = field, R2 = F.radius * F.radius, fade = Math.exp(-F.damp * dt);
  for (let i = 0, j = 0; i < seed.length; i++, j += 3) {
    const q = seed[i] * Math.PI * 2;
    const hx = home[j], hy = home[j + 1], hz = home[j + 2];
    let fx = (hx + F.drift * Math.sin(t * 0.7 + q) - pos[j]) * F.spring;
    let fy = (hy + F.drift * Math.sin(t * 0.53 + q * 1.7) - pos[j + 1]) * F.spring;
    let fz = (hz + F.drift * Math.sin(t * 0.61 + q * 2.3) - pos[j + 2]) * F.spring;
    let touched = 0;
    if (probe) {
      const { o, d } = probe;
      const vx = pos[j] - o[0], vy = pos[j + 1] - o[1], vz = pos[j + 2] - o[2];
      const a = vx * d[0] + vy * d[1] + vz * d[2];
      const px3 = vx - d[0] * a, py2 = vy - d[1] * a, pz = vz - d[2] * a;
      const r2 = px3 * px3 + py2 * py2 + pz * pz;
      if (r2 < R2) {
        const r = Math.sqrt(r2) || 1e-4, f = 1 - r / F.radius;
        touched = f;
        const ux = px3 / r, uy = py2 / r, uz = pz / r;
        fx += (ux * F.push + (d[1] * uz - d[2] * uy) * F.swirl) * f;
        fy += (uy * F.push + (d[2] * ux - d[0] * uz) * F.swirl) * f;
        fz += (uz * F.push + (d[0] * uy - d[1] * ux) * F.swirl) * f;
      }
    }
    vel[j] = (vel[j] + fx * dt) * fade;
    vel[j + 1] = (vel[j + 1] + fy * dt) * fade;
    vel[j + 2] = (vel[j + 2] + fz * dt) * fade;
    pos[j] += vel[j] * dt;
    pos[j + 1] += vel[j + 1] * dt;
    pos[j + 2] += vel[j + 2] * dt;
    heat[i] = Math.max(Math.min(1, touched / F.knocked), heat[i] - F.cool * dt);
    const speed = Math.sqrt(vel[j] * vel[j] + vel[j + 1] * vel[j + 1] + vel[j + 2] * vel[j + 2]);
    spin[i] += Math.max(0, speed - F.still) * dt * (seed[i] > 0.5 ? 9 : -9);
    const upright = Math.round(spin[i] / QUARTER) * QUARTER;
    spin[i] += (upright - spin[i]) * (1 - Math.exp(-F.settle * dt));
  }
}

// src/components/List/List.tsx
import { Fragment as Fragment15, jsx as jsx32, jsxs as jsxs27 } from "react/jsx-runtime";
var InList2 = createContext12(false);
var ListShown = createContext12(null);
function useShownMark() {
  const shown = useRef22({ current: false, seen: false }).current;
  useEffect14(() => {
    if (shown.seen) shown.current = true;
  });
  return shown;
}
function leaveMs() {
  if (typeof window === "undefined" || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return 0;
  const v = getComputedStyle(document.documentElement).getPropertyValue("--dur").trim();
  const n = parseFloat(v);
  return Number.isFinite(n) ? v.endsWith("ms") ? n : n * 1e3 : 0;
}
function useLeaving(children) {
  const now2 = React.Children.toArray(children);
  const prev = useRef22(now2);
  const [gone, setGone] = useState19([]);
  const timers = useRef22([]);
  useEffect14(() => () => timers.current.forEach(clearTimeout), []);
  useEffect14(() => {
    const keys = new Set(now2.map((c) => React.isValidElement(c) ? String(c.key) : ""));
    const ms = leaveMs();
    const out = ms ? prev.current.flatMap((c, at) => React.isValidElement(c) && String(c.key).includes("$") && !keys.has(String(c.key)) ? [{ key: String(c.key), at, el: c }] : []) : [];
    prev.current = now2;
    if (out.length === 0) return;
    setGone((g) => [...g.filter((x) => !keys.has(x.key)), ...out]);
    timers.current.push(setTimeout(() => setGone((g) => g.filter((x) => !out.some((o) => o.key === x.key))), ms));
  });
  if (gone.length === 0) return children;
  const merged = [...now2];
  for (const g of [...gone].sort((a, b) => a.at - b.at)) {
    if (merged.some((c) => React.isValidElement(c) && String(c.key) === g.key)) continue;
    merged.splice(Math.min(g.at, merged.length), 0, /* @__PURE__ */ jsx32("div", { className: "ad-row-leaving", "aria-hidden": "true", ref: (el) => el?.setAttribute("inert", ""), children: g.el }, `leaving-${g.key}`));
  }
  return merged;
}
var ListColumns = createContext12(null);
function List({ children, ariaLabel, columns, density, className }) {
  const shown = useShownMark();
  const items = useLeaving(children);
  const body = /* @__PURE__ */ jsx32("div", { className: cx("ad-list", density === "compact" && "ad-list--compact", className), role: "list", "aria-label": ariaLabel, children: /* @__PURE__ */ jsx32(ListShown.Provider, { value: shown, children: /* @__PURE__ */ jsx32(InList2.Provider, { value: true, children: items }) }) });
  if (!columns || columns.columns.length === 0) return body;
  return /* @__PURE__ */ jsxs27("div", { className: "ad-list-columns", children: [
    /* @__PURE__ */ jsx32(ColumnHeadings, { ...columns }),
    /* @__PURE__ */ jsx32(ListColumns.Provider, { value: columns.columns, children: body })
  ] });
}
function ColumnHeadings({ columns, sort, onSort, onResize }) {
  const drag = (id, start, from) => (e) => {
    const el = e.currentTarget;
    el.setPointerCapture(e.pointerId);
    const move = (m) => onResize?.(id, Math.max(tokenPxList("--h-btn", 32) * 2, Math.round(start + m.clientX - from)));
    const up = () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
  };
  return /* @__PURE__ */ jsxs27("div", { className: "ad-list-columns__head", role: "presentation", children: [
    /* @__PURE__ */ jsx32("span", { className: "ad-list-columns__spacer" }),
    columns.map((c) => {
      const sorted = sort?.id === c.id ? sort.direction : void 0;
      return /* @__PURE__ */ jsxs27("span", { className: "ad-list-columns__heading", style: { ["--ad-col"]: `${c.width}px` }, "aria-sort": sorted, children: [
        c.sortable && onSort ? /* @__PURE__ */ jsxs27("button", { type: "button", className: "ad-list-columns__sort ad-sort-button", onClick: () => onSort(c.id), children: [
          c.label,
          sorted && /* @__PURE__ */ jsx32(SortGlyph, { direction: sorted, size: "sm" })
        ] }) : /* @__PURE__ */ jsx32("span", { children: c.label }),
        onResize && /* @__PURE__ */ jsx32("span", { role: "separator", "aria-orientation": "vertical", "aria-label": `Resize ${c.label}`, className: "ad-list-columns__edge", onPointerDown: (e) => drag(c.id, c.width, e.clientX)(e) })
      ] }, c.id);
    })
  ] });
}
var tokenPxList = (name, fallback) => {
  if (typeof document === "undefined") return fallback;
  const v = parseFloat(getComputedStyle(document.documentElement).getPropertyValue(name));
  return Number.isFinite(v) ? v : fallback;
};
function useInList() {
  return useContext13(InList2);
}
function ListBranches({ className, children, ...rest }) {
  return /* @__PURE__ */ jsx32("div", { role: "list", ...rest, className: cx("ad-list-branches", className), children: /* @__PURE__ */ jsx32(InList2.Provider, { value: true, children }) });
}
function ListBranch({ className, children, ...rest }) {
  const inList = useInList();
  return /* @__PURE__ */ jsx32("div", { role: inList ? "listitem" : void 0, ...rest, className: cx("ad-list-branch", className), children: /* @__PURE__ */ jsx32(InList2.Provider, { value: false, children }) });
}
function ListSection({ title, children, collapsible, collapsed, onCollapsedChange, day, bar, dropTarget, emptySentence, tree, className, ...heading }) {
  const none = React.Children.count(children) === 0;
  const [own, setOwn] = useState19(!!collapsible && !heading.needsYou);
  useEffect14(() => {
    if (heading.needsYou) setOwn(false);
  }, [heading.needsYou]);
  const shut = collapsed ?? own;
  const bodyId = useId10();
  const toggle = () => {
    const next = !shut;
    setOwn(next);
    onCollapsedChange?.(next);
  };
  const inList = useInList();
  const bare = !day && !bar && (title == null || title === "");
  const shown = useShownMark();
  const kept = useLeaving(children);
  const rows = bar && !tree ? React.Children.map(kept, (c) => React.isValidElement(c) && c.type === ListBranch ? c : c == null || c === false ? c : /* @__PURE__ */ jsx32(ListBranch, { children: c })) : kept;
  return /* @__PURE__ */ jsxs27("section", { role: inList ? "listitem" : void 0, className: cx("ad-section ad-list-section", bar && !shut && !none && "ad-list-section--tree", dropTarget?.over && "ad-list-section--over", className), children: [
    day ? /* @__PURE__ */ jsx32(DayHeading, { day: day.day, today: day.today }) : bar ? /* @__PURE__ */ jsxs27("div", { className: "ad-list-section__bar", children: [
      collapsible && /* @__PURE__ */ jsx32(ButtonSizeScope, { size: "row", children: /* @__PURE__ */ jsx32(IconButton, { className: "ad-list-section__fold", "aria-expanded": !shut, "aria-controls": bodyId, label: bar.foldLabel ?? String(title), onClick: toggle, children: /* @__PURE__ */ jsx32(Icon, { job: shut ? "chevron-right" : "chevron-down", size: "sm" }) }) }),
      /* @__PURE__ */ jsx32(InList2.Provider, { value: false, children: /* @__PURE__ */ jsx32(Row, { heading: true, name: title, lead: bar.lead, meta: bar.meta, status: bar.status, dates: bar.dates, onOpen: bar.onOpen, trail: bar.end }) })
    ] }) : !bare && /* @__PURE__ */ jsx32(GroupHeading, { ...heading, collapsible, collapsed: shut, onToggle: toggle, controls: bodyId, children: title }),
    /* @__PURE__ */ jsxs27("div", { id: bodyId, role: none ? void 0 : "list", hidden: collapsible && !bare ? shut : void 0, className: cx("ad-list-section__body", bar && "ad-list-branches", (dropTarget?.empty || none) && "ad-list-section__body--empty"), children: [
      /* @__PURE__ */ jsx32(ListShown.Provider, { value: shown, children: /* @__PURE__ */ jsx32(InList2.Provider, { value: true, children: rows }) }),
      none && emptySentence && /* @__PURE__ */ jsx32("p", { className: "ad-empty__sentence ad-list-section__empty", children: emptySentence })
    ] })
  ] });
}
function DayHeading({ level = 3, caption, ...given }) {
  const H = `h${level}`;
  const { name, short, date } = given.words ?? dayHeading(given.day, given.today);
  return /* @__PURE__ */ jsxs27(Fragment15, { children: [
    /* @__PURE__ */ jsxs27(H, { className: "ad-day-heading", children: [
      /* @__PURE__ */ jsx32("span", { className: "ad-day-heading__name ad-type-heading ad-clamp-line", children: short != null ? /* @__PURE__ */ jsxs27(Fragment15, { children: [
        /* @__PURE__ */ jsx32("span", { className: "ad-day-heading__long", children: name }),
        /* @__PURE__ */ jsx32("span", { className: "ad-day-heading__short", children: short })
      ] }) : name }),
      date != null && date !== "" && /* @__PURE__ */ jsx32("span", { className: "ad-day-heading__date", children: date })
    ] }),
    caption != null && /* @__PURE__ */ jsx32("p", { className: "ad-day-heading__caption", children: caption })
  ] });
}
function AddFields({ onAdd, close, children }) {
  const at = useRef22(null);
  const first = () => at.current?.querySelector("input")?.focus();
  useEffect14(first, []);
  return /* @__PURE__ */ jsx32("span", { ref: at, className: "ad-add-row__fields", onKeyDown: (e) => {
    if (e.defaultPrevented || e.nativeEvent.isComposing || !(e.target instanceof HTMLInputElement) || !at.current?.contains(e.target)) return;
    if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      close(true);
    }
    if (e.key === "Enter") {
      e.preventDefault();
      if (onAdd() !== false) first();
    }
  }, children });
}
function AddRow({ label, onAdd, icon, files, onName, refuse, placeholder, typing: typing2 }) {
  const inList = useInList();
  const chooser = useRef22(null);
  const [open, setOpen] = useState19(false);
  const [name, setName] = useState19("");
  const [why, setWhy] = useState19();
  const whyId = useId10();
  const press = useRef22(null);
  const back = useRef22(false);
  useEffect14(() => {
    if (!open && back.current) {
      back.current = false;
      press.current?.focus();
    }
  }, [open]);
  const close = (focus) => {
    back.current = !!focus;
    setName("");
    setWhy(void 0);
    setOpen(false);
  };
  const mark = /* @__PURE__ */ jsx32("span", { "aria-hidden": "true", className: "ad-add-row__icon", children: slotIcon(icon ?? "plus") });
  const box = typing2 ? /* @__PURE__ */ jsxs27("div", { className: "ad-add-row ad-add-row--typing", children: [
    mark,
    /* @__PURE__ */ jsx32("span", { className: "ad-add-row__line", children: typing2(close) })
  ] }) : /* @__PURE__ */ jsxs27("div", { className: "ad-add-row ad-add-row--typing", children: [
    mark,
    /* @__PURE__ */ jsx32(
      "input",
      {
        className: "ad-add-row__box",
        type: "text",
        autoFocus: true,
        autoComplete: "off",
        "aria-label": label,
        placeholder: placeholder ?? label,
        value: name,
        "aria-invalid": why != null || void 0,
        "aria-describedby": why != null ? whyId : void 0,
        onChange: (e) => {
          setName(e.target.value);
          setWhy(void 0);
        },
        onBlur: () => {
          if (!name.trim()) close();
        },
        onKeyDown: (e) => {
          if (e.nativeEvent.isComposing) return;
          if (e.key === "Escape") {
            e.preventDefault();
            e.stopPropagation();
            close(true);
            return;
          }
          if (e.key !== "Enter") return;
          e.preventDefault();
          const said = name.trim();
          if (!said) {
            close(true);
            return;
          }
          const no = refuse?.(said);
          setWhy(no || void 0);
          if (no) return;
          setName("");
          onName?.(said);
        }
      }
    ),
    why != null && /* @__PURE__ */ jsx32("span", { id: whyId, className: "ad-field__error ad-add-row__why", role: "alert", children: why })
  ] });
  const button = open && (onName || typing2) ? box : /* @__PURE__ */ jsxs27(Fragment15, { children: [
    /* @__PURE__ */ jsxs27("button", { ref: press, type: "button", className: cx("ad-add-row", (onName || typing2) && "ad-add-row--types"), onClick: (e) => {
      onAdd?.(e);
      if (files) chooser.current?.click();
      if (onName || typing2) setOpen(true);
    }, children: [
      /* @__PURE__ */ jsx32("span", { "aria-hidden": "true", className: "ad-add-row__icon", children: slotIcon(icon ?? "plus") }),
      label
    ] }),
    files && /* @__PURE__ */ jsx32(
      "input",
      {
        ref: chooser,
        type: "file",
        accept: files.accept,
        multiple: files.multiple,
        hidden: true,
        "aria-hidden": "true",
        tabIndex: -1,
        onChange: (e) => {
          const chosen = [...e.target.files ?? []];
          if (chosen.length) files.onFiles(chosen);
          e.target.value = "";
        }
      }
    )
  ] });
  return inList ? /* @__PURE__ */ jsx32("div", { role: "listitem", className: "ad-add-item", children: button }) : button;
}
var NAME_NOISE = [22, 17, 26];
var META_NOISE = [14, 10, 12];
var noise = (n, row, tick) => Array.from({ length: n }, (_, i) => i % 6 === 5 ? " " : bit(i, row, tick)).join("");
function LoadingRows({ label, rows = 3, oneLine, delay }) {
  const [shown, setShown] = useState19(delay === 0);
  const [tick, setTick] = useState19(0);
  useEffect14(() => {
    if (shown) return;
    const t = setTimeout(() => setShown(true), delay ?? tokenMs("--delay-loading", 1e3));
    return () => clearTimeout(t);
  }, [shown, delay]);
  useEffect14(() => {
    if (!shown || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setTick((n) => n + 1), tokenMs("--tick-scramble", 30) * 3);
    return () => clearInterval(t);
  }, [shown]);
  const inList = useInList();
  const box = /* @__PURE__ */ jsxs27("div", { className: "ad-loading", role: "status", "aria-busy": "true", "aria-label": label, children: [
    shown && /* @__PURE__ */ jsx32("span", { className: "ad-sr", children: label }),
    /* @__PURE__ */ jsx32(InList2.Provider, { value: false, children: shown && Array.from({ length: rows }, (_, i) => /* @__PURE__ */ jsx32(Row, { "aria-hidden": "true", className: "ad-loading-row", name: noise(NAME_NOISE[i % 3], i, tick), meta: oneLine ? void 0 : noise(META_NOISE[i % 3], i + rows, tick) }, i)) })
  ] });
  return inList ? /* @__PURE__ */ jsx32("div", { role: "listitem", children: box }) : box;
}
function LoadError({ sentence, onRetry, retryLabel = "Try again" }) {
  const inList = useInList();
  const box = /* @__PURE__ */ jsxs27("div", { className: "ad-empty ad-load-error", role: "alert", children: [
    /* @__PURE__ */ jsx32("p", { className: "ad-empty__sentence", children: sentence }),
    /* @__PURE__ */ jsx32(Button, { onClick: onRetry, children: retryLabel })
  ] });
  return inList ? /* @__PURE__ */ jsx32("div", { role: "listitem", children: box }) : box;
}
function useFileOver(disabled, onDrop) {
  const [over, setOver] = useState19(false);
  const depth = useRef22(0);
  const hasFile = (e) => !disabled && Array.from(e.dataTransfer?.types ?? []).includes("Files");
  return {
    over,
    props: {
      onDragEnter: (e) => {
        if (hasFile(e)) {
          depth.current += 1;
          setOver(true);
        }
      },
      onDragOver: (e) => {
        if (hasFile(e)) e.preventDefault();
      },
      onDragLeave: (e) => {
        if (hasFile(e)) {
          depth.current -= 1;
          if (depth.current <= 0) {
            depth.current = 0;
            setOver(false);
          }
        }
      },
      onDrop: (e) => {
        depth.current = 0;
        setOver(false);
        if (hasFile(e)) {
          e.preventDefault();
          onDrop(e);
        }
      }
    }
  };
}
function FileDrop({ onDrop, disabled, children }) {
  const { over, props } = useFileOver(disabled, onDrop);
  return /* @__PURE__ */ jsx32("div", { className: cx("ad-file-drop", over && "ad-file-drop--over"), ...props, children });
}
var sizeWords = (n) => {
  const units = ["B", "KB", "MB", "GB"];
  let i = 0;
  let v = n;
  while (v >= 1e3 && i < units.length - 1) {
    v /= 1e3;
    i += 1;
  }
  return `${i === 0 ? v : v < 10 ? v.toFixed(1) : Math.round(v)} ${units[i]}`;
};
function UploadRow({ item }) {
  const nameRef = useRef22(null);
  const [cut, setCut] = useState19(false);
  useLayoutEffect11(() => {
    const n = nameRef.current;
    if (n) setCut(n.scrollWidth > n.clientWidth + 1);
  }, [item.name]);
  const tip = useQuietTip(cut ? item.name : void 0);
  const done = !item.error && item.fraction != null && item.fraction >= 1;
  return /* @__PURE__ */ jsxs27("li", { className: cx("ad-upload-drop__item", item.error && "ad-upload-drop__item--error"), children: [
    /* @__PURE__ */ jsx32("span", { ref: nameRef, className: "ad-upload-drop__name", tabIndex: cut ? 0 : void 0, ...tip.hover, children: item.name }),
    tip.node,
    item.size != null && /* @__PURE__ */ jsx32("span", { className: "ad-upload-drop__size", children: sizeWords(item.size) }),
    /* @__PURE__ */ jsx32("span", { className: "ad-upload-drop__state", children: done ? /* @__PURE__ */ jsx32(Icon, { job: "check", size: "sm", label: "Uploaded" }) : item.error ? /* @__PURE__ */ jsx32(Icon, { job: "alert", size: "sm", label: "Failed" }) : null }),
    item.error ? /* @__PURE__ */ jsx32("span", { className: "ad-upload-drop__error", role: "alert", children: item.error }) : /* @__PURE__ */ jsx32("span", { className: "ad-upload-drop__bar", children: /* @__PURE__ */ jsx32(ProgressBar, { thin: true, fraction: item.fraction ?? 0, ariaLabel: `Uploading ${item.name}` }) })
  ] });
}
function UploadDrop({ accept, multiple, hint, onFiles, items, browseLabel = "Browse\u2026", disabled }) {
  const { over, props } = useFileOver(disabled, (e) => {
    const files = [...e.dataTransfer?.files ?? []];
    if (files.length) onFiles(multiple ? files : files.slice(0, 1));
  });
  const list = items && items.length > 0;
  return /* @__PURE__ */ jsxs27("div", { className: "ad-upload-drop", children: [
    /* @__PURE__ */ jsx32("div", { className: cx("ad-upload-drop__box", over && "ad-upload-drop__box--over", list && "ad-upload-drop__box--list"), ...props, children: list ? /* @__PURE__ */ jsx32("ul", { className: "ad-upload-drop__list", "aria-label": "Files", children: items.map((it, i) => /* @__PURE__ */ jsx32(UploadRow, { item: it }, `${it.name}-${i}`)) }) : /* @__PURE__ */ jsxs27(Fragment15, { children: [
      /* @__PURE__ */ jsx32(Icon, { job: "upload" }),
      /* @__PURE__ */ jsx32("p", { className: "ad-upload-drop__hint", children: hint })
    ] }) }),
    /* @__PURE__ */ jsx32("div", { className: "ad-upload-drop__browse", children: /* @__PURE__ */ jsx32(FileButton, { accept, multiple, onFiles, disabled, children: browseLabel }) })
  ] });
}

// src/components/EmptyState/EmptyState.tsx
import { Fragment as Fragment16, jsx as jsx33, jsxs as jsxs28 } from "react/jsx-runtime";
function EmptyState({ sentence, add, clear, also, className }) {
  const children = /* @__PURE__ */ jsxs28(Fragment16, { children: [
    add && /* @__PURE__ */ jsx33(AddRow, { ...add }),
    (clear || also) && /* @__PURE__ */ jsxs28("div", { className: "ad-empty__actions", children: [
      clear && /* @__PURE__ */ jsx33(Button, { onClick: clear.onClear, children: clear.label ?? "Clear" }),
      also && /* @__PURE__ */ jsx33(Button, { onClick: also.onPress, children: also.label })
    ] })
  ] });
  const inList = useInList();
  const box = /* @__PURE__ */ jsxs28("div", { className: cx("ad-empty", className), role: "status", children: [
    /* @__PURE__ */ jsx33("p", { className: "ad-empty__sentence", children: String(sentence) }),
    /* @__PURE__ */ jsx33(InList2.Provider, { value: false, children })
  ] });
  return inList ? /* @__PURE__ */ jsx33("div", { role: "listitem", children: box }) : box;
}

// src/components/Dialog/Dialog.tsx
import { useId as useId11, useRef as useRef23 } from "react";
import { Fragment as Fragment17, jsx as jsx34, jsxs as jsxs29 } from "react/jsx-runtime";
var hooksOf2 = (a) => Object.fromEntries(Object.entries(a).filter(([k]) => k.startsWith("data-")));
function Dialog({ open, onClose, title, children, body, actions, role = "dialog", width = "dialog", closeLabel, blur, modal = true, className }) {
  const rich = useRef23(null);
  useScrollFade(rich);
  useKeyScroll(rich);
  const box = useRef23(null);
  const titleId = useId11();
  const bodyId = useId11();
  const z = useLayer(open, onClose, [box], "dialog", !modal);
  usePageInert(open && modal, [box]);
  useFocusReturn(open, box, "box");
  if (!open) return null;
  return /* @__PURE__ */ jsxs29(Portal, { children: [
    modal && /* @__PURE__ */ jsx34("div", { className: cx("ad-scrim", blur && "ad-scrim--blur"), "aria-hidden": "true", style: { zIndex: z - 1 } }),
    /* @__PURE__ */ jsxs29(
      "div",
      {
        ref: box,
        role,
        "aria-modal": modal ? "true" : void 0,
        "aria-labelledby": titleId,
        "aria-describedby": children ? bodyId : void 0,
        tabIndex: -1,
        style: { zIndex: z },
        onKeyDown: modal ? (e) => trapTab(e, box.current) : void 0,
        className: cx("ad-float", "ad-dialog", `ad-dialog--${width}`, body != null && "ad-dialog--rich", className),
        children: [
          /* @__PURE__ */ jsx34(CloseButton, { onClose, label: closeLabel }),
          /* @__PURE__ */ jsx34("h2", { id: titleId, className: "ad-dialog__title", children: String(title) }),
          children && /* @__PURE__ */ jsx34("div", { id: bodyId, className: "ad-dialog__body", children: String(children) }),
          body != null && /* @__PURE__ */ jsx34("div", { ref: rich, className: "ad-dialog__rich", children: body }),
          Array.isArray(actions) && actions.length > 0 && (() => {
            const shown = [...actions.filter((a) => !a.main), ...actions.filter((a) => a.main).slice(0, 1)];
            const reasons = shown.filter((a) => a.disabled && a.disabledReason).map((a) => a.disabledReason);
            return /* @__PURE__ */ jsxs29(Fragment17, { children: [
              /* @__PURE__ */ jsx34("div", { className: "ad-dialog__actions", children: shown.map((a) => {
                const b = /* @__PURE__ */ jsx34(Button, { ...hooksOf2(a), block: body == null, variant: a.main ? "main" : "quiet", danger: a.tone === "danger", disabled: a.disabled, onClick: a.onSelect, children: a.label }, a.label);
                return a.tip ? /* @__PURE__ */ jsx34(Tooltip, { text: a.tip, children: b }, a.label) : b;
              }) }),
              reasons.length > 0 && /* @__PURE__ */ jsx34("p", { className: "ad-dialog__reason", children: reasons.join(" ") })
            ] });
          })()
        ]
      }
    )
  ] });
}
function ConfirmDialog({ open, act, thing, detail, onConfirm, onKeep, labels: l = {}, confirmDisabled, disabledReason, confirmHooks, keepHooks }) {
  return /* @__PURE__ */ jsx34(
    Dialog,
    {
      open,
      onClose: onKeep,
      role: "alertdialog",
      title: `${act} ${thing}?`,
      actions: [{ ...keepHooks, label: `${l.keep ?? "Keep"} ${thing}`, onSelect: onKeep }, { ...confirmHooks, label: `${act} ${thing}`, onSelect: onConfirm, main: true, disabled: confirmDisabled, disabledReason }],
      children: `${detail} ${l.cannotUndo ?? "This can\u2019t be undone."}`
    }
  );
}

// src/components/Dialog/Lightbox.tsx
import { useEffect as useEffect15, useId as useId12, useRef as useRef24, useState as useState20 } from "react";
import { Fragment as Fragment18, jsx as jsx35, jsxs as jsxs30 } from "react/jsx-runtime";
function Lightbox({ open, items, index, onIndex, onClose, actions, caption, side, sideLabel, strip: strip4 = true, stripLabel = "All pictures", label = "Pictures", closeLabel = "Close", previousLabel = "Previous picture", nextLabel = "Next picture" }) {
  const box = useRef24(null);
  const placeId = useId12();
  const z = useLayer(open, onClose, [box], "dialog");
  usePageInert(open, [box]);
  useFocusReturn(open, box, "box");
  const count = items.length;
  const at = count ? Math.min(Math.max(0, index), count - 1) : 0;
  const item = count ? items[at] : void 0;
  useEffect15(() => {
    if (open && box.current && !box.current.contains(document.activeElement)) box.current.focus({ preventScroll: true });
  }, [open, at]);
  const film = useRef24(null);
  useEffect15(() => {
    if (open) film.current?.querySelector("[data-current]")?.scrollIntoView?.({ block: "nearest", inline: "nearest" });
  }, [open, at]);
  if (!open) return null;
  const go = (n) => {
    if (n >= 0 && n < count && n !== at) onIndex(n);
  };
  const keys = (e) => {
    trapTab(e, box.current);
    if (e.defaultPrevented) return;
    const to = e.key === "ArrowLeft" ? at - 1 : e.key === "ArrowRight" ? at + 1 : e.key === "Home" ? 0 : e.key === "End" ? count - 1 : null;
    if (to == null) return;
    e.preventDefault();
    go(to);
  };
  const two = (n) => String(n).padStart(2, "0");
  const line = caption ?? item?.caption;
  const showStrip = strip4 && count > 1;
  return /* @__PURE__ */ jsxs30(Portal, { children: [
    /* @__PURE__ */ jsx35("div", { className: "ad-scrim ad-lightbox__scrim", "aria-hidden": "true", style: { zIndex: z - 1 } }),
    /* @__PURE__ */ jsxs30(
      "div",
      {
        ref: box,
        role: "dialog",
        "aria-modal": "true",
        "aria-label": label,
        "aria-describedby": placeId,
        tabIndex: -1,
        style: { zIndex: z },
        onKeyDown: keys,
        className: cx("ad-float", "ad-lightbox", side != null && "ad-lightbox--side", showStrip && "ad-lightbox--strip"),
        children: [
          /* @__PURE__ */ jsxs30("div", { className: "ad-lightbox__head", children: [
            /* @__PURE__ */ jsxs30("span", { id: placeId, className: "ad-lightbox__place", "aria-live": "polite", children: [
              /* @__PURE__ */ jsxs30("span", { "aria-hidden": "true", children: [
                two(at + 1),
                " / ",
                two(count)
              ] }),
              /* @__PURE__ */ jsx35("span", { className: "ad-sr", children: item ? `${item.alt}, ${at + 1} of ${count}` : "" })
            ] }),
            actions && actions.length > 0 && /* @__PURE__ */ jsx35("span", { className: "ad-lightbox__actions", children: actions.map((a) => /* @__PURE__ */ jsx35(IconButton, { label: a.label, active: a.active, "aria-pressed": a.active == null ? void 0 : a.active, danger: a.danger, onClick: a.onSelect, children: slotIcon(a.icon, { fill: !!a.active }) }, a.id)) })
          ] }),
          /* @__PURE__ */ jsxs30("div", { className: "ad-lightbox__stage", children: [
            item && (item.previewSrc && !item.video && item.previewSrc !== item.src ? /* @__PURE__ */ jsx35(PreviewPicture, { src: item.src, previewSrc: item.previewSrc, alt: item.alt }, item.id) : /* @__PURE__ */ jsx35(Picture, { src: item.src, video: item.video, controls: !!item.video, alt: item.alt, fit: "contain", focus: "centre", loading: "eager" }, item.id)),
            count > 1 && /* @__PURE__ */ jsxs30(Fragment18, { children: [
              /* @__PURE__ */ jsx35("span", { className: "ad-lightbox__arrow ad-lightbox__arrow--previous", children: /* @__PURE__ */ jsx35(IconButton, { label: previousLabel, "aria-disabled": at === 0 || void 0, className: cx(at === 0 && "ad-lightbox__off"), onClick: () => go(at - 1), children: /* @__PURE__ */ jsx35(Icon, { job: "chevron-left" }) }) }),
              /* @__PURE__ */ jsx35("span", { className: "ad-lightbox__arrow ad-lightbox__arrow--next", children: /* @__PURE__ */ jsx35(IconButton, { label: nextLabel, "aria-disabled": at === count - 1 || void 0, className: cx(at === count - 1 && "ad-lightbox__off"), onClick: () => go(at + 1), children: /* @__PURE__ */ jsx35(Icon, { job: "chevron-right" }) }) })
            ] })
          ] }),
          line != null && /* @__PURE__ */ jsx35("div", { className: "ad-lightbox__caption", children: line }),
          showStrip && /* @__PURE__ */ jsx35("div", { ref: film, role: "group", "aria-label": stripLabel, className: "ad-lightbox__strip", children: items.map((it, i) => /* @__PURE__ */ jsx35("span", { className: "ad-lightbox__frame", "data-current": i === at || void 0, children: /* @__PURE__ */ jsx35(PictureTile, { src: it.previewSrc ?? it.src, alt: it.alt, selected: i === at, "aria-current": i === at || void 0, onOpen: () => go(i) }) }, it.id)) }),
          side != null && /* @__PURE__ */ jsx35("aside", { className: "ad-lightbox__side", "aria-label": sideLabel, children: side }),
          /* @__PURE__ */ jsx35(CloseButton, { onClose, label: closeLabel })
        ]
      }
    )
  ] });
}
function PreviewPicture({ src, previewSrc, alt }) {
  const full = useRef24(null);
  const [loaded2, setLoaded] = useState20(false);
  useEffect15(() => {
    if (full.current?.complete && full.current.naturalWidth > 0) setLoaded(true);
  }, []);
  return /* @__PURE__ */ jsxs30("span", { className: "ad-picture ad-picture--contain ad-picture--centre ad-lightbox__preview", "data-loaded": loaded2 || void 0, children: [
    /* @__PURE__ */ jsx35("img", { className: "ad-picture__img ad-lightbox__small", src: previewSrc, alt: "", "aria-hidden": "true" }),
    /* @__PURE__ */ jsx35("img", { ref: full, className: "ad-picture__img ad-lightbox__full", src, alt: alt.trim(), onLoad: () => setLoaded(true) })
  ] });
}

// src/components/Tooltip/HoverCard.tsx
import { cloneElement as cloneElement3, isValidElement as isValidElement4, useEffect as useEffect16, useId as useId13, useRef as useRef25, useState as useState21 } from "react";
import { Fragment as Fragment19, jsx as jsx36, jsxs as jsxs31 } from "react/jsx-runtime";
function HoverCard({ content, children, className }) {
  const doc = useFloatingDocument();
  const id = useId13();
  const [open, setOpen] = useState21(false);
  const anchor = useRef25(null);
  const box = useRef25(null);
  const timer = useRef25(void 0);
  const style = usePlacement(open, anchor, box, "drop");
  const hide = () => {
    clearTimeout(timer.current);
    setOpen(false);
  };
  const show = (el, now2) => {
    if (content == null || content === false || el.getAttribute("aria-expanded") === "true") return;
    anchor.current = el;
    clearTimeout(timer.current);
    if (now2) setOpen(true);
    else timer.current = setTimeout(() => setOpen(true), tokenMs("--delay-tip", 500));
  };
  useEffect16(() => {
    if (!open) return;
    const d = doc ?? document;
    const win = d.defaultView ?? window;
    const onKey = (e) => {
      if (e.key === "Escape") hide();
    };
    const check = () => {
      const el = anchor.current;
      if (!el || !el.isConnected || el.getAttribute("aria-expanded") === "true") hide();
    };
    const seen2 = typeof MutationObserver === "undefined" ? null : new MutationObserver(check);
    seen2?.observe(d.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ["aria-expanded"] });
    d.addEventListener("keydown", onKey);
    d.addEventListener("pointerdown", hide, true);
    win.addEventListener("scroll", hide, true);
    return () => {
      seen2?.disconnect();
      d.removeEventListener("keydown", onKey);
      d.removeEventListener("pointerdown", hide, true);
      win.removeEventListener("scroll", hide, true);
    };
  }, [open]);
  useEffect16(() => () => clearTimeout(timer.current), []);
  if (!isValidElement4(children)) return children;
  const own = children.props;
  const call = (name, e) => {
    const f = own[name];
    if (typeof f === "function") f(e);
  };
  return /* @__PURE__ */ jsxs31(Fragment19, { children: [
    cloneElement3(children, {
      "aria-describedby": [own["aria-describedby"], open ? id : void 0].filter(Boolean).join(" ") || void 0,
      onPointerEnter: (e) => {
        call("onPointerEnter", e);
        show(e.currentTarget, false);
      },
      onPointerLeave: (e) => {
        call("onPointerLeave", e);
        hide();
      },
      onFocus: (e) => {
        call("onFocus", e);
        if (e.currentTarget.matches(":focus-visible")) show(e.currentTarget, true);
      },
      onBlur: (e) => {
        call("onBlur", e);
        hide();
      }
    }),
    open && /* @__PURE__ */ jsx36(Portal, { children: /* @__PURE__ */ jsx36("div", { ref: box, id, role: "tooltip", className: cx("ad-float", "ad-hover-card", className), style, children: content }) })
  ] });
}

// src/components/Pickers/ColourPicker.tsx
import { useEffect as useEffect17, useId as useId14, useRef as useRef27, useState as useState22 } from "react";

// src/components/Slider/Slider.tsx
import { useRef as useRef26 } from "react";
import { jsx as jsx37, jsxs as jsxs32 } from "react/jsx-runtime";
function Slider({ value, onChange, min = 0, max = 100, step = 1, ariaLabel, display, disabled, figure = "end", size = "md", className }) {
  const track = useRef26(null);
  const range = Array.isArray(value);
  const vals = range ? [...value] : [value];
  const span = Math.max(1e-9, max - min);
  const at = (v) => (Math.max(min, Math.min(max, v)) - min) / span * 100;
  const snap = (v) => Math.max(min, Math.min(max, Math.round((v - min) / step) * step + min));
  const put = (i, v) => {
    const next = [...vals];
    next[i] = snap(v);
    if (range) {
      if (i === 0) next[0] = Math.min(next[0], next[1]);
      else next[1] = Math.max(next[0], next[1]);
      onChange([next[0], next[1]]);
    } else onChange(next[0]);
  };
  const fromPointer = (x) => {
    const r = track.current?.getBoundingClientRect();
    return r ? min + (x - r.left) / Math.max(1, r.width) * span : min;
  };
  const press = (e) => {
    if (disabled || e.button !== 0) return;
    const v = fromPointer(e.clientX);
    const i = range && Math.abs(v - vals[1]) < Math.abs(v - vals[0]) ? 1 : 0;
    put(i, v);
    const knob = track.current?.querySelectorAll('[role="slider"]')[i];
    knob?.focus();
    const move = (m) => put(i, fromPointer(m.clientX));
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    e.preventDefault();
  };
  const key = (i) => (e) => {
    const by = { ArrowRight: step, ArrowUp: step, ArrowLeft: -step, ArrowDown: -step, PageUp: step * 10, PageDown: -step * 10 };
    if (e.key in by) put(i, vals[i] + by[e.key]);
    else if (e.key === "Home") put(i, range && i === 1 ? vals[0] : min);
    else if (e.key === "End") put(i, range && i === 0 ? vals[1] : max);
    else return;
    e.preventDefault();
  };
  const words2 = (v) => display ? display(v) : String(v);
  const lo = range ? at(vals[0]) : 0;
  const hi = at(range ? vals[1] : vals[0]);
  const shown = figure === "none" ? null : /* @__PURE__ */ jsx37("span", { className: "ad-slider__value", "aria-hidden": "true", children: range ? `${words2(vals[0])} \u2013 ${words2(vals[1])}` : words2(vals[0]) });
  return /* @__PURE__ */ jsxs32("div", { className: cx("ad-slider", disabled && "ad-slider--disabled", figure === "start" && "ad-slider--figure-start", size === "sm" && "ad-slider--sm", className), children: [
    figure === "start" && shown,
    /* @__PURE__ */ jsxs32("div", { ref: track, className: "ad-slider__track", onPointerDown: press, children: [
      /* @__PURE__ */ jsx37("span", { className: "ad-slider__set", style: { left: `${lo}%`, width: `${hi - lo}%` } }),
      vals.map((v, i) => /* @__PURE__ */ jsx37(
        "span",
        {
          role: "slider",
          tabIndex: disabled ? -1 : 0,
          className: "ad-slider__knob",
          style: { left: `${at(v)}%` },
          "aria-label": range ? `${ariaLabel}, ${i === 0 ? "from" : "to"}` : ariaLabel,
          "aria-valuemin": min,
          "aria-valuemax": max,
          "aria-valuenow": v,
          "aria-valuetext": words2(v),
          "aria-disabled": disabled || void 0,
          onKeyDown: disabled ? void 0 : key(i)
        },
        i
      ))
    ] }),
    figure === "end" && shown
  ] });
}

// src/components/Pickers/ColourPicker.tsx
import { jsx as jsx38, jsxs as jsxs33 } from "react/jsx-runtime";
var HEX2 = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i;
function readHex(words2) {
  const m = HEX2.exec(words2.trim());
  if (!m) return null;
  const h = m[1].length === 3 ? m[1].split("").map((c) => c + c).join("") : m[1];
  return `#${h.toUpperCase()}`;
}
function hexToHsl(hex) {
  const h6 = readHex(hex) ?? readHex("000");
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(h6.slice(i, i + 2), 16) / 255);
  const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2;
  if (max === min) return [0, 0, Math.round(l * 100)];
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  const h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [Math.round(h * 60) % 360, Math.round(s * 100), Math.round(l * 100)];
}
function hslToHex(h, s, l) {
  const S = s / 100, L = l / 100;
  const k = (n) => (n + h / 30) % 12;
  const a = S * Math.min(L, 1 - L);
  const f = (n) => L - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return `#${[0, 8, 4].map((n) => Math.round(f(n) * 255).toString(16).padStart(2, "0")).join("").toUpperCase()}`;
}
var cap = (w) => w.charAt(0).toUpperCase() + w.slice(1);
var SEED = [210, 60, 50];
function pickHex(name, el) {
  if (!el || typeof getComputedStyle === "undefined") return null;
  const probe = el.ownerDocument.createElement("span");
  probe.style.color = `var(--pick-${name})`;
  el.appendChild(probe);
  const rgb = getComputedStyle(probe).color.match(/\d+(\.\d+)?/g);
  probe.remove();
  if (!rgb || rgb.length < 3) return null;
  return `#${rgb.slice(0, 3).map((v) => Math.round(Number(v)).toString(16).padStart(2, "0")).join("").toUpperCase()}`;
}
function ColourPicker({ value, onChange, label, colours = pickColours, noFree, defaultOpen, labels: l = {} }) {
  const L = { more: "More colours", free: "Free colour", hue: "Hue", lightness: "Lightness", hex: "Hex", badHex: "Type a colour as # and six hex digits, like #3A7BD5.", ...l };
  const free = value != null && value.startsWith("#") ? readHex(value) : null;
  const [open, setOpen] = useState22(!!defaultOpen && !noFree);
  const [hsl, setHsl] = useState22(() => free ? hexToHsl(free) : SEED);
  const [draft, setDraft] = useState22(free ?? "");
  const [bad, setBad] = useState22(false);
  const root = useRef27(null);
  const panelId = useId14();
  useEffect17(() => {
    if (!free) return;
    const [h2, s2, li2] = hexToHsl(free);
    setHsl((cur) => hslToHex(...cur) === free ? cur : [h2, s2, li2]);
    setDraft(free);
    setBad(false);
  }, [free]);
  const swatches = [
    ...colours.map((c) => ({ id: c, name: l.names?.[c] ?? cap(c) })),
    ...free ? [{ id: free, name: `${L.free} ${free}` }] : []
  ];
  const checked = swatches.findIndex((s2) => s2.id === (free ?? value));
  const focusAt = (i) => root.current?.querySelectorAll('[role="radio"]')[i]?.focus();
  const onKey = (i) => (e) => {
    const n = swatches.length;
    const to = e.key === "ArrowRight" || e.key === "ArrowDown" ? (i + 1) % n : e.key === "ArrowLeft" || e.key === "ArrowUp" ? (i - 1 + n) % n : e.key === "Home" ? 0 : e.key === "End" ? n - 1 : null;
    if (to == null) return;
    e.preventDefault();
    onChange(swatches[to].id);
    focusAt(to);
  };
  const toggle = () => {
    if (!open && !free && value) {
      const h2 = pickHex(value, root.current);
      if (h2) {
        setHsl(hexToHsl(h2));
        setDraft(h2);
      }
    }
    setOpen((o) => !o);
  };
  const slide = (next) => {
    setHsl(next);
    const hex = hslToHex(...next);
    setDraft(hex);
    setBad(false);
    onChange(hex);
  };
  const commit = () => {
    if (!draft.trim()) {
      setBad(false);
      return;
    }
    const hex = readHex(draft);
    if (!hex) {
      setBad(true);
      return;
    }
    setBad(false);
    setDraft(hex);
    setHsl(hexToHsl(hex));
    onChange(hex);
  };
  const [h, s, li] = hsl;
  const hueTrack = `linear-gradient(to right, ${[0, 60, 120, 180, 240, 300, 360].map((d) => `hsl(${d} ${s}% ${li}%)`).join(", ")})`;
  const lightTrack = `linear-gradient(to right, hsl(${h} ${s}% 0%), hsl(${h} ${s}% 50%), hsl(${h} ${s}% 100%))`;
  return /* @__PURE__ */ jsxs33("div", { ref: root, className: "ad-colour-picker", children: [
    /* @__PURE__ */ jsxs33("div", { className: "ad-colour-picker__row", children: [
      /* @__PURE__ */ jsx38("div", { role: "radiogroup", "aria-label": label, className: "ad-colour-picker__swatches", children: swatches.map((sw, i) => {
        const on = i === checked;
        return /* @__PURE__ */ jsx38(
          "button",
          {
            type: "button",
            role: "radio",
            "aria-checked": on,
            "aria-label": sw.name,
            title: sw.name,
            tabIndex: on || checked < 0 && i === 0 ? 0 : -1,
            className: "ad-colour-picker__swatch",
            onClick: () => onChange(sw.id),
            onKeyDown: onKey(i),
            children: /* @__PURE__ */ jsx38(Swatch, { colour: sw.id })
          },
          sw.id
        );
      }) }),
      !noFree && /* @__PURE__ */ jsx38(ButtonSizeScope, { size: "row", children: /* @__PURE__ */ jsx38(IconButton, { label: L.more, "aria-expanded": open, "aria-controls": open ? panelId : void 0, active: open, onClick: toggle, children: /* @__PURE__ */ jsx38(Icon, { job: "plus" }) }) })
    ] }),
    open && !noFree && /* @__PURE__ */ jsxs33("div", { id: panelId, role: "group", "aria-label": L.free, className: "ad-colour-picker__free", children: [
      /* @__PURE__ */ jsx38("span", { className: "ad-colour-picker__name", "aria-hidden": "true", children: L.hue }),
      /* @__PURE__ */ jsx38("span", { className: "ad-colour-picker__track", style: { ["--ad-colour-track"]: hueTrack }, children: /* @__PURE__ */ jsx38(Slider, { ariaLabel: L.hue, value: h, min: 0, max: 359, onChange: (v) => slide([v, s, li]), display: (v) => `${v}\xB0` }) }),
      /* @__PURE__ */ jsx38("span", { className: "ad-colour-picker__name", "aria-hidden": "true", children: L.lightness }),
      /* @__PURE__ */ jsx38("span", { className: "ad-colour-picker__track", style: { ["--ad-colour-track"]: lightTrack }, children: /* @__PURE__ */ jsx38(Slider, { ariaLabel: L.lightness, value: li, min: 0, max: 100, onChange: (v) => slide([h, s, v]), display: (v) => `${v}%` }) }),
      /* @__PURE__ */ jsx38("span", { className: "ad-colour-picker__name", "aria-hidden": "true", children: L.hex }),
      /* @__PURE__ */ jsx38(
        TextField,
        {
          mono: true,
          "aria-label": L.hex,
          placeholder: "#RRGGBB",
          value: draft,
          maxLength: 7,
          spellCheck: false,
          autoComplete: "off",
          error: bad ? L.badHex : void 0,
          onChange: (e) => {
            setDraft(e.target.value);
            if (bad) setBad(false);
          },
          onKeyDown: (e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              commit();
            }
          },
          onBlur: commit
        }
      )
    ] })
  ] });
}

// src/components/Pickers/DatePicker.tsx
import { useContext as useContext14, useEffect as useEffect18, useId as useId15, useMemo as useMemo5, useRef as useRef28, useState as useState23 } from "react";
import { Fragment as Fragment20, jsx as jsx39, jsxs as jsxs34 } from "react/jsx-runtime";
var EN = { today: "Today", tomorrow: "Tomorrow", nextWeek: "Next week", inTwoWeeks: "In two weeks", previousMonth: "Previous month", nextMonth: "Next month", previousYear: "Previous year", nextYear: "Next year", noDate: "No date", repeat: "Repeat" };
function DroppedDatePicker({ open, anchor, onClose, repeatEditor, backLabel, ...picker }) {
  const [repeating, setRepeating] = useState23(false);
  const stay = repeating && repeatEditor != null;
  return /* @__PURE__ */ jsx39(
    Popover,
    {
      open: open ?? true,
      onClose: onClose ?? (() => {
      }),
      anchor,
      placement: "drop",
      width: "fit",
      noClose: true,
      className: "ad-datepicker__drop",
      ariaLabel: stay ? picker.labels?.repeat ?? EN.repeat : backLabel ?? "Date",
      foot: stay ? /* @__PURE__ */ jsx39(Button, { onClick: () => setRepeating(false), children: backLabel ?? "Back" }) : void 0,
      children: stay ? repeatEditor : /* @__PURE__ */ jsx39(DatePickerBody, { ...picker, repeat: picker.repeat && (repeatEditor != null ? { ...picker.repeat, onPress: () => setRepeating(true) } : picker.repeat) })
    }
  );
}
function DatePicker(props) {
  return props.anchor ? /* @__PURE__ */ jsx39(DroppedDatePicker, { ...props }) : /* @__PURE__ */ jsx39(DatePickerBody, { ...props });
}
function DatePickerBody({ value, onChange, today: todayIn, weekStart = 1, locale = "en-US", labels: l, quickPicks, yearly, shadeWeekends = true, onClear, repeat, openOn, dayMarks, marksKey, span, className }) {
  const labels = { ...EN, ...l };
  const today = dayOf(todayIn);
  const [focus, setFocus] = useState23(dayOf(value ?? openOn ?? today));
  const grid = useRef28(null);
  const moved = useRef28(false);
  const [drag, setDrag] = useState23(null);
  const lo = (x, y) => x <= y ? x : y;
  const hi = (x, y) => x <= y ? y : x;
  const shownSpan = drag ? { from: lo(drag.a, drag.b), to: hi(drag.a, drag.b) } : span?.from && span.to ? { from: dayOf(span.from), to: dayOf(span.to) } : null;
  const inSpan = (d) => !!shownSpan && d >= shownSpan.from && d <= shownSpan.to;
  const dragRef = useRef28(null);
  const spanRef = useRef28(span);
  spanRef.current = span;
  const startDrag = (d) => {
    dragRef.current = { a: d, b: d };
    setDrag(dragRef.current);
    const move = (e) => {
      const k = document.elementFromPoint(e.clientX, e.clientY)?.closest(".ad-datepicker__day")?.dataset.key;
      if (!k || !dragRef.current) return;
      const [y, m, dd] = k.split("-").map(Number);
      const at = new Date(y, m - 1, dd);
      if (!sameDay(at, dragRef.current.b)) {
        dragRef.current = { a: dragRef.current.a, b: at };
        setDrag(dragRef.current);
      }
    };
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      const g = dragRef.current;
      dragRef.current = null;
      setDrag(null);
      if (g) spanRef.current?.onSpan(lo(g.a, g.b), hi(g.a, g.b));
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  };
  const said = (words2, fallback) => readDate(words2, today, { weekStart })?.date ?? fallback;
  const nextWeekStart = said("next week", addDays(today, 7));
  const picks = yearly ? [] : quickPicks ?? [
    { id: "today", label: labels.today, date: today },
    { id: "tomorrow", label: labels.tomorrow, date: addDays(today, 1) },
    { id: "next-week", label: labels.nextWeek, date: nextWeekStart },
    { id: "two-weeks", label: labels.inTwoWeeks, date: said("in 2 weeks", addDays(today, 14)) }
  ];
  const pickDate = (d) => {
    const wd = d.toLocaleDateString(locale, { weekday: "short" });
    return sameDay(d, today) ? wd : `${wd} ${d.getDate()}`;
  };
  const first = new Date(focus.getFullYear(), focus.getMonth(), 1);
  const lead = (first.getDay() - weekStart + 7) % 7;
  const start = addDays(first, -lead);
  const weeks = 6;
  const days = useMemo5(() => Array.from({ length: weeks * 7 }, (_, i) => addDays(start, i)), [formatISO(start), weeks]);
  const weekdays = days.slice(0, 7).map((d) => ({ short: d.toLocaleDateString(locale, { weekday: "narrow" }), long: d.toLocaleDateString(locale, { weekday: "long" }) }));
  const monthName = first.toLocaleDateString(locale, { month: "long", year: "numeric" });
  const monthShown = yearly ? first.toLocaleDateString(locale, { month: "short", year: "numeric" }) : monthName;
  useEffect18(() => {
    if (!moved.current) return;
    grid.current?.querySelector(`[data-key="${formatISO(focus)}"]`)?.focus({ preventScroll: true });
  }, [focus]);
  const go = (d) => {
    moved.current = true;
    setFocus(dayOf(d));
  };
  const onGridKey = (e) => {
    const map = {
      ArrowLeft: () => addDays(focus, -1),
      ArrowRight: () => addDays(focus, 1),
      ArrowUp: () => addDays(focus, -7),
      ArrowDown: () => addDays(focus, 7),
      PageUp: () => addMonthsClamped(focus, -1),
      PageDown: () => addMonthsClamped(focus, 1),
      Home: () => addDays(focus, -((focus.getDay() - weekStart + 7) % 7)),
      End: () => addDays(focus, 6 - (focus.getDay() - weekStart + 7) % 7)
    };
    if (map[e.key]) {
      e.preventDefault();
      go(map[e.key]());
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onChange(focus);
    }
  };
  return /* @__PURE__ */ jsxs34("div", { className: cx("ad-datepicker", className), children: [
    (picks.length > 0 || onClear) && /* @__PURE__ */ jsxs34("div", { className: "ad-datepicker__quick", children: [
      picks.map((p) => /* @__PURE__ */ jsxs34("button", { type: "button", className: "ad-datepicker__pick", "aria-pressed": sameDay(value, p.date), onClick: () => onChange(dayOf(p.date)), children: [
        /* @__PURE__ */ jsx39("span", { children: p.label }),
        /* @__PURE__ */ jsx39("span", { className: "ad-datepicker__pick-date", children: pickDate(p.date) }),
        /* @__PURE__ */ jsx39("span", { className: "ad-picklist__check", "aria-hidden": "true", children: sameDay(value, p.date) && /* @__PURE__ */ jsx39(Icon, { name: "check", size: "sm" }) })
      ] }, p.id)),
      onClear && /* @__PURE__ */ jsxs34("button", { type: "button", className: "ad-datepicker__pick", "aria-pressed": value == null, onClick: onClear, children: [
        /* @__PURE__ */ jsx39("span", { children: labels.noDate }),
        /* @__PURE__ */ jsx39("span", { className: "ad-picklist__check", "aria-hidden": "true", children: value == null && /* @__PURE__ */ jsx39(Icon, { name: "check", size: "sm" }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxs34("div", { className: "ad-datepicker__month", children: [
      /* @__PURE__ */ jsx39("span", { className: "ad-datepicker__month-name", "aria-live": "polite", children: monthShown }),
      /* @__PURE__ */ jsx39("span", { className: "ad-datepicker__navs", children: /* @__PURE__ */ jsxs34(ButtonSizeScope, { size: "row", children: [
        yearly && /* @__PURE__ */ jsx39(IconButton, { className: "ad-datepicker__nav", label: labels.previousYear, onClick: () => go(addMonthsClamped(focus, -12)), children: /* @__PURE__ */ jsx39(Icon, { job: "year-back" }) }),
        /* @__PURE__ */ jsx39(IconButton, { className: "ad-datepicker__nav", label: labels.previousMonth, onClick: () => go(addMonthsClamped(focus, -1)), children: /* @__PURE__ */ jsx39(Icon, { name: "caret-left" }) }),
        /* @__PURE__ */ jsx39(IconButton, { className: "ad-datepicker__nav", label: labels.nextMonth, onClick: () => go(addMonthsClamped(focus, 1)), children: /* @__PURE__ */ jsx39(Icon, { name: "caret-right" }) }),
        yearly && /* @__PURE__ */ jsx39(IconButton, { className: "ad-datepicker__nav", label: labels.nextYear, onClick: () => go(addMonthsClamped(focus, 12)), children: /* @__PURE__ */ jsx39(Icon, { job: "year-forward" }) })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxs34("div", { ref: grid, role: "grid", "aria-label": monthName, className: "ad-datepicker__grid", onKeyDown: onGridKey, children: [
      /* @__PURE__ */ jsx39("div", { role: "row", className: "ad-datepicker__week", children: weekdays.map((w, i) => /* @__PURE__ */ jsx39("span", { role: "columnheader", "aria-label": w.long, className: "ad-datepicker__dow", children: w.short }, i)) }),
      Array.from({ length: weeks }, (_, r) => r).map((r) => /* @__PURE__ */ jsx39("div", { role: "row", className: "ad-datepicker__week", children: days.slice(r * 7, r * 7 + 7).map((d) => {
        const wk = d.getDay() === 0 || d.getDay() === 6;
        return /* @__PURE__ */ jsx39("span", { role: "gridcell", "aria-selected": span ? inSpan(d) : sameDay(d, value), children: /* @__PURE__ */ jsxs34(
          "button",
          {
            type: "button",
            "data-key": formatISO(d),
            tabIndex: sameDay(d, focus) ? 0 : -1,
            "aria-label": d.toLocaleDateString(locale, { weekday: "long", month: "long", day: "numeric", year: "numeric" }),
            "aria-current": sameDay(d, today) ? "date" : void 0,
            "data-outside": d.getMonth() !== focus.getMonth() || void 0,
            "data-weekend": shadeWeekends && wk || void 0,
            "data-picked": (span ? inSpan(d) : sameDay(d, value)) || void 0,
            onPointerDown: span ? (e) => {
              if (e.button !== 0) return;
              e.preventDefault();
              startDrag(d);
            } : void 0,
            onClick: span ? void 0 : () => {
              setFocus(d);
              onChange(d);
            },
            className: "ad-datepicker__day",
            children: [
              d.getDate(),
              dayMarks && (() => {
                const m = dayMarks(d);
                return m != null ? /* @__PURE__ */ jsx39("span", { className: "ad-datepicker__mark", "aria-hidden": "true", children: m }) : null;
              })()
            ]
          }
        ) }, formatISO(d));
      }) }, r))
    ] }),
    marksKey != null && /* @__PURE__ */ jsx39("div", { className: "ad-datepicker__key", children: marksKey }),
    repeat && /* @__PURE__ */ jsxs34("button", { type: "button", className: "ad-datepicker__repeat", onClick: (e) => repeat.onPress(e.currentTarget), children: [
      /* @__PURE__ */ jsx39(Icon, { job: "repeat", size: "sm" }),
      /* @__PURE__ */ jsx39("span", { children: labels.repeat }),
      /* @__PURE__ */ jsx39("span", { className: "ad-datepicker__pick-date", children: repeat.words })
    ] })
  ] });
}
function DateField({ onParsed, label, error, text: given, onText, format, icon, disabled, due, done, compact, small, className, value, onChange, ...picker }) {
  const fmt = format ?? ((d) => dueLabel(d, picker.today).label);
  const read2 = (t) => {
    const r = readDateBox(t, picker.today, value, { weekStart: picker.weekStart });
    return r && { date: r.date, readback: r.readback, extra: r.recurrence };
  };
  const [own, setOwn] = useState23(value ? fmt(value) : "");
  const text = given ?? own;
  const setText = (t) => {
    if (given === void 0) setOwn(t);
    onText?.(t);
  };
  const [open, setOpen] = useState23(false);
  const dropId = useId15();
  const anchor = useRef28(null);
  const drop = useRef28(null);
  const input = useRef28(null);
  const say = (d) => {
    setText(d ? fmt(d) : "");
    onChange(d);
  };
  useEffect18(() => {
    if (given === void 0) setOwn(value ? fmt(value) : "");
  }, [value?.getTime()]);
  const result = text && (!value || text !== fmt(value)) ? read2(text) : null;
  const leave = (to) => {
    if (given !== void 0 || text === (value ? fmt(value) : "")) return;
    if (drop.current?.contains(to) || open && !to) return;
    if (result?.date) {
      onParsed?.(result);
      say(result.date);
    } else setText(value ? fmt(value) : "");
  };
  const wasIn = useRef28(false);
  const named = useContext14(RowLabel) != null;
  const when = due && value && text === fmt(value) ? dateWhen(value, picker.today, { done, repeats: !!picker.repeat?.on }) : null;
  const signed = !icon && !compact;
  return /* @__PURE__ */ jsxs34(
    "span",
    {
      ref: anchor,
      className: cx("ad-datefield", compact && "ad-datefield--compact", small && !compact && "ad-datefield--small", signed && "ad-datefield--signed", className),
      onClick: (e) => {
        const t = e.target;
        if (disabled || open || t === input.current || drop.current?.contains(t) || !e.target.closest?.(".ad-field")) return;
        setOpen(true);
        input.current?.focus({ preventScroll: true });
      },
      children: [
        /* @__PURE__ */ jsx39(
          TextField,
          {
            ref: input,
            className: when ? `ad-datefield__field--${when}` : void 0,
            icon: icon ?? (signed ? "calendar" : void 0),
            "aria-label": label,
            placeholder: compact ? void 0 : named ? "\u2014" : label,
            value: text,
            role: "combobox",
            "aria-haspopup": "dialog",
            "aria-expanded": open,
            "aria-controls": open ? dropId : void 0,
            parsed: result ? result.readback : void 0,
            end: compact ? void 0 : /* @__PURE__ */ jsxs34(Fragment20, { children: [
              picker.repeat?.on && /* @__PURE__ */ jsx39(Icon, { job: "repeat", size: "sm", label: picker.repeat.words, className: "ad-datefield__repeat" }),
              /* @__PURE__ */ jsx39(Icon, { job: "plus", size: "sm", className: "ad-field__add" })
            ] }),
            disabled,
            error,
            onChange: (e) => setText(e.target.value),
            onMouseDown: (e) => {
              wasIn.current = e.currentTarget.ownerDocument.activeElement === e.currentTarget;
            },
            onClick: (e) => {
              if (disabled) return;
              if (!wasIn.current) e.currentTarget.select();
              setOpen(true);
            },
            onBlur: (e) => leave(e.relatedTarget),
            onFocus: compact ? () => {
              if (!disabled) setOpen(true);
            } : void 0,
            onKeyDown: (e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setOpen(true);
                requestAnimationFrame(() => requestAnimationFrame(() => drop.current?.querySelector(".ad-datepicker__pick")?.focus()));
              }
              if (e.key === "Escape" && given === void 0) setOwn(value ? fmt(value) : "");
              if (e.key === "Enter" && result) {
                e.preventDefault();
                onParsed?.(result);
                if (result.date) say(result.date);
                setOpen(false);
              }
            }
          }
        ),
        /* @__PURE__ */ jsx39(Popover, { open: open && !disabled, onClose: () => {
          const d = input.current?.ownerDocument ?? document;
          const a = d.activeElement;
          if (!a || a === d.body || drop.current?.contains(a)) input.current?.focus({ preventScroll: true });
          setOpen(false);
        }, anchor, noClose: true, keepFocus: true, ariaLabel: label, id: dropId, className: "ad-datefield__drop", children: /* @__PURE__ */ jsx39("div", { ref: drop, children: /* @__PURE__ */ jsx39(DatePicker, { ...picker, repeat: picker.repeat && { ...picker.repeat, onPress: () => {
          setOpen(false);
          picker.repeat.onPress(input.current);
        } }, value, onChange: (d) => {
          say(d);
          setOpen(false);
          input.current?.focus({ preventScroll: true });
        } }) }) })
      ]
    }
  );
}
var exactWords = (d) => `${d.toLocaleDateString("en-US", { month: "short" })} ${d.getDate()} ${d.getFullYear()}`;
function DateRange({ from, to, onChange, today, weekStart, fromLabel = "From", toLabel = "To", disabled, exact }) {
  const format = exact ? exactWords : void 0;
  const after = (a, b) => daysBetween(b, a) > 0;
  return /* @__PURE__ */ jsxs34("span", { className: "ad-daterange", children: [
    /* @__PURE__ */ jsx39(DateField, { label: fromLabel, value: from, today, weekStart, disabled, format, onChange: (d) => onChange({ from: d, to: d && to && after(d, to) ? d : to }) }),
    /* @__PURE__ */ jsx39("span", { className: "ad-daterange__to", "aria-hidden": "true", children: /* @__PURE__ */ jsx39(Icon, { job: "chevron-right", size: "sm" }) }),
    /* @__PURE__ */ jsx39(DateField, { label: toLabel, value: to, today, weekStart, disabled, format, onChange: (d) => onChange({ from: d && from && after(from, d) ? d : from, to: d }) })
  ] });
}

// src/components/Pickers/TimeField.tsx
import { useEffect as useEffect19, useRef as useRef29, useState as useState24 } from "react";
import { jsx as jsx40, jsxs as jsxs35 } from "react/jsx-runtime";
function TimeField({ value, onChange, label, step = 30, bareHoursArePm, min, className }) {
  const shown = value == null ? "" : formatTimeOfDay(value);
  const [text, setText] = useState24(shown);
  const [open, setOpen] = useState24(false);
  const anchor = useRef29(null);
  useEffect19(() => setText(shown), [shown]);
  const read2 = text.trim() && text !== shown ? parseTimeOfDay(text, void 0, { bareHoursArePm }) : null;
  const early = read2 != null && min != null && read2 < min;
  const commit = () => {
    if (read2 != null && !early) onChange(read2);
    else if (!text.trim()) onChange(null);
    else setText(shown);
  };
  const grid = Array.from({ length: Math.floor(24 * 60 / step) }, (_, i) => i * step);
  const times = min == null ? grid : [...min % step ? [min] : [], ...grid.filter((m) => m >= min)];
  return /* @__PURE__ */ jsxs35("span", { ref: anchor, className: cx("ad-timefield", className), children: [
    /* @__PURE__ */ jsx40(
      TextField,
      {
        icon: "clock",
        "aria-label": label,
        placeholder: label,
        value: text,
        role: "combobox",
        "aria-haspopup": "listbox",
        "aria-expanded": open,
        parsed: read2 != null && !early ? formatTimeOfDay(read2).toLowerCase() : void 0,
        onChange: (e) => setText(e.target.value),
        onFocus: () => setOpen(true),
        onClick: () => setOpen(true),
        onBlur: commit,
        onKeyDown: (e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            commit();
            setOpen(false);
          }
        }
      }
    ),
    /* @__PURE__ */ jsx40(Popover, { open, onClose: () => setOpen(false), anchor, width: "menu", noClose: true, keepFocus: true, ariaLabel: label, className: "ad-timefield__drop", children: /* @__PURE__ */ jsx40(
      PickList,
      {
        noSearch: true,
        className: "ad-picklist--figures",
        searchLabel: label,
        value: value == null ? null : String(value),
        options: times.map((m) => ({ id: String(m), label: formatTimeOfDay(m) })),
        onPick: (id) => {
          onChange(Number(id));
          setOpen(false);
        }
      }
    ) })
  ] });
}
function TimeRange({ start, end, onChange, startLabel = "Starts", endLabel = "Ends", step, bareHoursArePm }) {
  return /* @__PURE__ */ jsxs35("span", { className: "ad-daterange ad-timerange", children: [
    /* @__PURE__ */ jsx40(TimeField, { label: startLabel, value: start, step, bareHoursArePm, onChange: (m) => onChange({ start: m, end: m != null && end != null && m > end ? m : end }) }),
    /* @__PURE__ */ jsx40("span", { className: "ad-daterange__to", "aria-hidden": "true", children: /* @__PURE__ */ jsx40(Icon, { job: "chevron-right", size: "sm" }) }),
    /* @__PURE__ */ jsx40(TimeField, { label: endLabel, value: end, step, bareHoursArePm, onChange: (m) => onChange({ start: m != null && start != null && m < start ? m : start, end: m }) })
  ] });
}

// src/components/ShowStrip/ShowStrip.tsx
import { useEffect as useEffect20, useRef as useRef31 } from "react";

// src/components/Text/Text.tsx
import { useCallback as useCallback5, useLayoutEffect as useLayoutEffect12, useRef as useRef30 } from "react";
import { Fragment as Fragment21, jsx as jsx41, jsxs as jsxs36 } from "react/jsx-runtime";
function DataText({ children, dim, small, size, estimate, className }) {
  return /* @__PURE__ */ jsx41("span", { className: cx("ad-type-data", "ad-data-text", small && "ad-data-text--small", size === "large" && !small && "ad-data-text--large", size === "medium" && !small && "ad-data-text--medium", dim && "ad-data-text--dim", estimate && "ad-figure-estimate", className), children });
}
function Value({ children, muted, title, className }) {
  return /* @__PURE__ */ jsx41("span", { className: cx("ad-value", "ad-clamp-line", muted && "ad-value--muted", className), title: title ?? (typeof children === "string" ? children : void 0), children });
}
function Hint({ children, className }) {
  return /* @__PURE__ */ jsx41("span", { className: cx("ad-hint", className), children });
}
var isAmount = (v) => typeof v === "number" || typeof v === "string" && /^[\s$€£¥+\-−~≈]*[\d][\d.,:%\s/–-]*[a-z%]{0,3}$/i.test(v.trim());
function Figures({ items, ariaLabel, layout = "strip", density, face = "data", columns, valueLines, joins, align, onIntrinsicWidth, className }) {
  const shown = face === "display" && layout === "rail";
  const valueBody = (f) => /* @__PURE__ */ jsxs36(Fragment21, { children: [
    layout === "readings" ? /* @__PURE__ */ jsx41(ButtonSizeScope, { size: "row", children: f.value }) : f.onOpen ? /* @__PURE__ */ jsx41("button", { type: "button", className: "ad-figures__open", "aria-expanded": f.expanded == null ? void 0 : f.expanded, onClick: f.onOpen, children: f.value }) : f.value,
    f.unit && /* @__PURE__ */ jsxs36(Fragment21, { children: [
      /* @__PURE__ */ jsx41("wbr", {}),
      /* @__PURE__ */ jsx41("span", { className: "ad-figures__unit", children: f.unit })
    ] }),
    f.change && /* @__PURE__ */ jsxs36("span", { className: "ad-figures__change", role: "img", "aria-label": f.change.label, children: [
      f.change.direction !== "flat" && /* @__PURE__ */ jsx41(Icon, { name: f.change.direction === "up" ? "arrow-up" : "arrow-down", size: "sm" }),
      f.change.display
    ] })
  ] });
  const track = useRef30(null);
  const clocks = layout === "clocks";
  const intrinsic = (clocks || layout === "rail") && onIntrinsicWidth != null;
  const told = useRef30(null);
  const measure = useCallback5(() => {
    const el = track.current;
    if (!el) return;
    let width;
    if (clocks) {
      el.removeAttribute("data-cells");
      el.style.width = "max-content";
      width = Math.ceil(el.getBoundingClientRect().width);
      const cell = Math.max(0, ...Array.from(el.children, (c) => c.getBoundingClientRect().width));
      el.style.width = "";
      el.style.setProperty("--ad-clock-cell", `${cell}px`);
      el.style.setProperty("--ad-clock-row", `${width}px`);
      el.setAttribute("data-cells", "");
    } else width = Math.ceil(el.getBoundingClientRect().width);
    if (!onIntrinsicWidth || told.current?.to === onIntrinsicWidth && told.current.width === width) return;
    told.current = { to: onIntrinsicWidth, width };
    onIntrinsicWidth(width);
  }, [clocks, onIntrinsicWidth]);
  useLayoutEffect12(() => {
    const el = track.current;
    if (!(clocks || intrinsic) || !el) return;
    measure();
    if (typeof document !== "undefined" && document.fonts) void document.fonts.ready.then(measure);
    if (typeof ResizeObserver === "undefined") return;
    const observer2 = new ResizeObserver(measure);
    observer2.observe(el);
    return () => observer2.disconnect();
  }, [clocks, intrinsic, measure]);
  useLayoutEffect12(() => {
    if (clocks) measure();
  });
  return /* @__PURE__ */ jsx41("dl", { ref: track, className: cx("ad-figures", density === "compact" && "ad-figures--dense", layout !== "strip" && "ad-figures--grid", layout === "compact" && "ad-figures--compact", layout === "rail" && "ad-figures--rail", layout === "readings" && "ad-figures--readings", layout === "clocks" && "ad-figures--clocks", face === "display" && "ad-figures--display", intrinsic && "ad-figures--intrinsic", clocks && !!columns && "ad-figures--set-columns", joins && "ad-figures--joins", align === "center" && "ad-figures--align-center", className), "aria-label": ariaLabel, style: clocks && !!columns ? { ["--ad-figures-columns"]: columns } : void 0, children: (layout !== "strip" ? items : items.slice(0, 4)).map((f) => /* @__PURE__ */ jsxs36("div", { className: "ad-figures__item", title: !shown && (layout === "rail" || layout === "readings") && typeof f.note === "string" ? f.note : void 0, children: [
    /* @__PURE__ */ jsx41("dt", { className: cx("ad-figures__label ad-type-label", layout === "clocks" && "ad-sr"), children: f.label }),
    /* @__PURE__ */ jsx41("dd", { className: cx("ad-figures__value", valueLines === 1 && !isAmount(f.value) && "ad-figures__value--one-line", valueLines === 2 && "ad-figures__value--two-lines", !shown && (layout === "rail" || layout === "clocks") && f.graphic != null && "ad-sr"), children: valueLines === 2 ? /* @__PURE__ */ jsx41("span", { className: cx("ad-figures__value-in", !isAmount(f.value) && "ad-figures__value-in--words"), children: valueBody(f) }) : valueBody(f) }),
    f.graphic != null && /* @__PURE__ */ jsx41("dd", { className: "ad-figures__graphic", children: f.graphic }),
    f.note != null && /* @__PURE__ */ jsx41("dd", { className: cx("ad-figures__note", !shown && (layout === "rail" || layout === "readings" || layout === "clocks") && "ad-sr"), children: f.note })
  ] }, f.label)) });
}
function Kbd({ children, className }) {
  return /* @__PURE__ */ jsx41("kbd", { className: cx("ad-kbd", className), children: keySigns(children) });
}

// src/components/ShowStrip/ShowStrip.tsx
import { jsx as jsx42, jsxs as jsxs37 } from "react/jsx-runtime";
function ShowStrip({ items, ariaLabel, onOpen, onMenu, className }) {
  const press = useRef31(null);
  const open = (id) => {
    const at = press.current?.id === id ? press.current.at : void 0;
    press.current = null;
    onOpen(id, at);
  };
  const box = useRef31(null);
  const currentId = items.find((s) => s.current)?.id;
  useEffect20(() => {
    const strip4 = box.current;
    const el = strip4?.querySelector(".ad-show-strip__card[data-current]");
    if (!strip4 || !el || strip4.scrollWidth <= strip4.clientWidth) return;
    const s = strip4.getBoundingClientRect(), c = el.getBoundingClientRect();
    const centred = strip4.scrollLeft + (c.left + c.width / 2) - (s.left + s.width / 2);
    const pad2 = parseFloat(getComputedStyle(strip4).paddingLeft) || 0;
    const lefts = [...strip4.querySelectorAll(".ad-show-strip__item")].map((i) => i.getBoundingClientRect().left - s.left + strip4.scrollLeft);
    const max = strip4.scrollWidth - strip4.clientWidth;
    const near = lefts.reduce((best, x) => Math.abs(x - pad2 - centred) < Math.abs(best - pad2 - centred) ? x : best, lefts[0] ?? centred + pad2);
    strip4.scrollLeft = Math.min(max, Math.max(0, near - pad2));
  }, [currentId]);
  useEffect20(() => {
    const el = box.current;
    if (!el) return void 0;
    const wheel = (e) => {
      if (el.scrollWidth <= el.clientWidth || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      e.preventDefault();
      el.scrollLeft += e.deltaY;
    };
    el.addEventListener("wheel", wheel, { passive: false });
    return () => el.removeEventListener("wheel", wheel);
  }, []);
  return /* @__PURE__ */ jsx42("div", { ref: box, className: cx("ad-show-strip", className), role: "list", "aria-label": ariaLabel, children: items.map((s) => /* @__PURE__ */ jsx42("div", { role: "listitem", className: "ad-show-strip__item", children: /* @__PURE__ */ jsxs37(
    "div",
    {
      className: "ad-show-strip__card",
      "data-current": s.current || void 0,
      style: s.colour ? { "--ad-strip-colour": s.colour } : void 0,
      onPointerDown: (e) => {
        if (e.button !== 0) return;
        const r = e.currentTarget.getBoundingClientRect();
        press.current = r.width > 0 ? { id: s.id, at: Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)) } : null;
      },
      onKeyDown: (e) => {
        if (e.key === "Enter" || e.key === " ") press.current = null;
      },
      onClick: (e) => {
        if (press.current?.id === s.id && !e.target.closest(".ad-picture")) open(s.id);
      },
      onContextMenu: onMenu ? (e) => {
        e.preventDefault();
        e.stopPropagation();
        onMenu(s.id, { x: e.clientX, y: e.clientY });
      } : void 0,
      children: [
        /* @__PURE__ */ jsx42("span", { className: "ad-show-strip__pic", children: /* @__PURE__ */ jsx42(PictureTile, { src: s.src ?? "", alt: s.name, focus: "centre", "aria-current": s.current ? "true" : void 0, onOpen: () => open(s.id) }) }),
        s.playhead,
        /* @__PURE__ */ jsxs37("span", { className: "ad-show-strip__name", children: [
          /* @__PURE__ */ jsx42(DataText, { small: true, children: s.name }),
          s.mark
        ] })
      ]
    }
  ) }, s.id)) });
}
function ShowStripPlayhead({ at }) {
  return /* @__PURE__ */ jsx42("span", { className: "ad-show-strip__playhead", style: { left: `${Math.min(1, Math.max(0, at)) * 100}%` }, "aria-hidden": "true", "data-collision-ok": "line" });
}

// src/components/WhatsNew/WhatsNew.tsx
import { useRef as useRef32 } from "react";

// src/components/WhatsNew/NoticeDock.tsx
import { useLayoutEffect as useLayoutEffect13, useEffect as useEffect21, useState as useState25 } from "react";
import { createPortal as createPortal2 } from "react-dom";
import { jsx as jsx43 } from "react/jsx-runtime";
var useIsoLayoutEffect3 = typeof window !== "undefined" ? useLayoutEffect13 : useEffect21;
function floorOf(doc) {
  const high = doc.defaultView?.innerHeight ?? 0;
  const tops = (els) => els.flatMap((el) => {
    const r = el?.getBoundingClientRect();
    return r && r.height > 0 && r.top < high ? [r.top] : [];
  });
  const settings = tops(Array.from(doc.querySelectorAll(".ad-menu__foot")).filter((f) => !f.closest('[role="dialog"]')).map((f) => Array.from(f.querySelectorAll("button")).pop()));
  if (settings.length) return Math.max(...settings);
  const footer = tops(Array.from(doc.querySelectorAll(".ad-footer")));
  return footer.length ? Math.max(...footer) : high;
}
function NoticeDock({ last, children }) {
  const doc = useFloatingDocument();
  const [dock, setDock] = useState25(null);
  useIsoLayoutEffect3(() => {
    if (!doc) return;
    let el = doc.querySelector("body > .ad-news-dock");
    if (!el) {
      el = doc.createElement("div");
      el.className = "ad-news-dock";
      doc.body.append(el);
    }
    const at = el;
    at.dataset.held = String(Number(at.dataset.held ?? 0) + 1);
    const win = doc.defaultView ?? window;
    const place = () => {
      at.style.bottom = `${Math.max(0, win.innerHeight - floorOf(doc)) + tokenPx("--space-2", 8, doc)}px`;
    };
    place();
    win.addEventListener("resize", place);
    const off = onMenuFootsChange(place);
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(place) : null;
    ro?.observe(doc.body);
    setDock(at);
    return () => {
      win.removeEventListener("resize", place);
      off();
      ro?.disconnect();
      const left = Number(at.dataset.held ?? 1) - 1;
      at.dataset.held = String(left);
      if (left <= 0) at.remove();
    };
  }, [doc]);
  return dock ? createPortal2(/* @__PURE__ */ jsx43("div", { className: "ad-news-dock__one", "data-last": last ? "" : void 0, children }), dock) : null;
}

// src/components/WhatsNew/WhatsNew.tsx
import { jsx as jsx44, jsxs as jsxs38 } from "react/jsx-runtime";
var changeKindWords = { new: "New", fixed: "Fixed", changed: "Changed" };
function ChangeList({ lines, kindWords }) {
  const words2 = { ...changeKindWords, ...kindWords };
  const widest = [words2.changed, words2.fixed, words2.new].reduce((a, b) => b.length > a.length ? b : a);
  return /* @__PURE__ */ jsx44("ul", { className: "ad-change-list", children: lines.map((l) => /* @__PURE__ */ jsxs38("li", { className: "ad-change-list__line", "data-change-kind": l.kind, ...l.lineProps, children: [
    /* @__PURE__ */ jsxs38("span", { className: "ad-change-list__kind", children: [
      /* @__PURE__ */ jsx44("span", { "aria-hidden": "true", children: /* @__PURE__ */ jsx44(LabelBlock, { children: widest }) }),
      l.kind && /* @__PURE__ */ jsx44(LabelBlock, { children: words2[l.kind] })
    ] }),
    /* @__PURE__ */ jsxs38("span", { className: "ad-type-body ad-change-list__text", children: [
      l.area && /* @__PURE__ */ jsxs38("span", { className: "ad-change-list__area", children: [
        l.area,
        ": "
      ] }),
      l.text
    ] }),
    l.by ? /* @__PURE__ */ jsx44(Avatar, { name: l.by.name, initials: l.by.initials, src: l.by.src }) : /* @__PURE__ */ jsx44("span", { "aria-hidden": "true" })
  ] }, l.key)) });
}
function NoticeCard({ title, onClose, closeLabel, children, foot, cardRef, cardProps }) {
  const lines = useRef32(null);
  useScrollFade(lines);
  useKeyScroll(lines);
  return /* @__PURE__ */ jsxs38(PopoverCard, { cardRef, className: "ad-news", onClose, width: "card", ariaLabel: title, closeLabel, cardProps, children: [
    /* @__PURE__ */ jsx44(PopoverHeader, { title }),
    children && /* @__PURE__ */ jsx44("div", { ref: lines, className: "ad-news__lines", children }),
    foot && /* @__PURE__ */ jsx44("div", { className: "ad-news__foot", children: foot })
  ] });
}
var NEW_TITLE = "New since you were here";
var UPDATE_TITLE = "Update available";
function WhatsNewCard({ open, onClose, days, onShowAll, kindWords }) {
  const box = useRef32(null);
  const shown = open && days.length > 0;
  useLayer(shown, onClose, [box], "popover", true);
  if (!shown) return null;
  return /* @__PURE__ */ jsx44(NoticeDock, { children: /* @__PURE__ */ jsx44(NoticeCard, { cardRef: box, title: NEW_TITLE, onClose, closeLabel: `Close ${NEW_TITLE}`, foot: onShowAll && /* @__PURE__ */ jsx44(Button, { onClick: onShowAll, children: "Show all notes" }), children: days.map((d) => /* @__PURE__ */ jsx44(PopoverSection, { label: d.label, children: /* @__PURE__ */ jsx44(ChangeList, { lines: d.lines, kindWords }) }, d.key)) }) });
}
function UpdateNotice({ version, lines = [], onReload, collapsed, onCollapse, kindWords }) {
  return /* @__PURE__ */ jsx44(NoticeDock, { last: true, children: collapsed ? /* @__PURE__ */ jsx44("span", { className: "ad-news__fold", children: /* @__PURE__ */ jsx44(Button, { dot: "waiting", onClick: onReload, children: UPDATE_TITLE }) }) : /* @__PURE__ */ jsx44(NoticeCard, { title: UPDATE_TITLE, onClose: onCollapse, closeLabel: "Minimize", cardProps: { "aria-live": "polite" }, foot: /* @__PURE__ */ jsx44(Button, { variant: "main", onClick: onReload, children: "Reload to update" }), children: lines.length > 0 && /* @__PURE__ */ jsx44(PopoverSection, { label: version, children: /* @__PURE__ */ jsx44(ChangeList, { lines, kindWords }) }) }) });
}

// src/components/PageHeader/PageHeader.tsx
import { useEffect as useEffect24, useId as useId18, useLayoutEffect as useLayoutEffect15, useRef as useRef37, useState as useState31 } from "react";

// src/components/ShowOptions/Appearance.tsx
import { useCallback as useCallback6, useState as useState26 } from "react";
import { jsx as jsx45 } from "react/jsx-runtime";
function AppearanceRow({ value, onChange, labels: l = {} }) {
  const name = l.appearance ?? "Appearance";
  return /* @__PURE__ */ jsx45(FieldRow, { look: "setting", label: name, children: /* @__PURE__ */ jsx45(
    Segmented,
    {
      ariaLabel: name,
      value,
      onChange,
      options: [{ value: "light", label: l.light ?? "Light" }, { value: "dark", label: l.dark ?? "Dark" }, { value: "system", label: l.system ?? "System" }]
    }
  ) });
}
var systemTheme = () => typeof window !== "undefined" && window.matchMedia?.("(prefers-color-scheme: light)")?.matches ? "light" : "dark";
function readAppearance(storageKey) {
  if (typeof document === "undefined" || !document.documentElement?.dataset) return "dark";
  const now2 = document.documentElement.dataset.theme === "light" ? "light" : "dark";
  let said = null;
  try {
    said = storageKey ? localStorage.getItem(storageKey) : null;
  } catch {
  }
  return said === "system" && now2 === systemTheme() ? "system" : now2;
}
function applyAppearance(value, storageKey) {
  const theme = value === "system" ? systemTheme() : value;
  if (typeof document !== "undefined" && document.documentElement?.dataset) document.documentElement.dataset.theme = theme;
  try {
    window.basecamp?.setTheme?.(theme);
  } catch {
  }
  try {
    if (storageKey) localStorage.setItem(storageKey, value);
  } catch {
  }
}
function useAppearance({ storageKey } = {}) {
  const [value, setValue] = useState26(() => readAppearance(storageKey));
  const set = useCallback6((next) => {
    setValue(next);
    applyAppearance(next, storageKey);
  }, [storageKey]);
  return [value, set];
}

// src/components/ShowOptions/ShowOptions.tsx
import { useRef as useRef33, useState as useState27 } from "react";
import { Fragment as Fragment22, jsx as jsx46, jsxs as jsxs39 } from "react/jsx-runtime";
var showOrder = ["compactRows", "projectColours", "itemColours", "departmentColours", "lightMode", "weekendShading", "people", "archive"];
var WORDS = {
  compactRows: "Compact rows",
  projectColours: "Project colours",
  itemColours: "Item colours",
  departmentColours: "Department colours",
  lightMode: "Light mode",
  weekendShading: "Weekend shading",
  people: "People",
  archive: "Show archive"
};
function ShowOptionsGear({ value, onChange, options = [...showOrder], labels: l = {}, extra, sections = [], look }) {
  const [open, setOpen] = useState27(false);
  const gear = useRef33(null);
  const now2 = { ...SHOW_DEFAULTS, ...value };
  const shown = showOrder.filter((o) => options.includes(o) && o !== "lightMode");
  const gearLabel = l.gear ?? "Show options";
  return /* @__PURE__ */ jsxs39(Fragment22, { children: [
    /* @__PURE__ */ jsx46(IconButton, { ref: gear, label: gearLabel, active: open, "aria-expanded": open, "aria-haspopup": "dialog", onClick: () => setOpen(!open), children: /* @__PURE__ */ jsx46(Icon, { job: "view" }) }),
    /* @__PURE__ */ jsxs39(Popover, { open, onClose: () => setOpen(false), anchor: gear, width: "menu", ariaLabel: gearLabel, noClose: look === "boards", fromBar: look === "boards", children: [
      /* @__PURE__ */ jsxs39(PopoverSection, { label: gearLabel, children: [
        shown.map((o) => /* @__PURE__ */ jsx46(FieldRow, { look: "setting", label: l[o] ?? WORDS[o], children: /* @__PURE__ */ jsx46(Switch, { checked: now2[o], "aria-label": l[o] ?? WORDS[o], onChange: (on) => onChange({ ...now2, [o]: on }) }) }, o)),
        extra
      ] }),
      sections.map((g) => /* @__PURE__ */ jsx46(PopoverSection, { label: g.label, children: g.children }, g.label))
    ] })
  ] });
}

// src/components/Toolbar/Toolbar.tsx
import { Children as Children2, createContext as createContext13, forwardRef as forwardRef10, useCallback as useCallback8, useContext as useContext15, useEffect as useEffect23, useId as useId17, useLayoutEffect as useLayoutEffect14, useMemo as useMemo6, useRef as useRef36, useState as useState30 } from "react";

// src/components/Writing/Writing.tsx
import { Fragment as Fragment23, forwardRef as forwardRef9, useCallback as useCallback7, useId as useId16, useRef as useRef34, useState as useState28 } from "react";
import { jsx as jsx47, jsxs as jsxs40 } from "react/jsx-runtime";
function NoteBox({ heading = "Notes", className, value, ...rest }) {
  const { ref } = useGrowingBox(value);
  return /* @__PURE__ */ jsxs40("div", { className: cx("ad-note", className), children: [
    /* @__PURE__ */ jsx47("h3", { className: "ad-note-label", children: heading }),
    /* @__PURE__ */ jsx47("textarea", { ref, rows: 2, ...rest, value, "aria-label": typeof heading === "string" ? heading : rest["aria-label"], className: "ad-note-box" })
  ] });
}
function Composer({ label, placeholder, value, onChange, onSubmit, submitLabel, hint, main, people, onMention, assignee, onAssign, internal, onInternal, footer, labels: l = {}, inputRef }) {
  const L = { assignee: "Assignee", unassigned: "Unassigned", internal: "Internal", people: "People", noMatch: "No one by that name", ...l };
  const { ref } = useGrowingBox(value);
  const boxRef = useCallback7((el) => {
    ref.current = el;
    if (typeof inputRef === "function") inputRef(el);
    else if (inputRef) inputRef.current = el;
  }, [ref, inputRef]);
  const text = value.trim();
  const [mention, setMention] = useState28(null);
  const [at, setAt] = useState28(0);
  const mentioned = useRef34(/* @__PURE__ */ new Map());
  const listId = useId16();
  const list = useRef34(null);
  const found = mention && people ? searchOptions(people.map(personOption), mention.query) : [];
  const open = !!mention && found.length > 0;
  const style = usePlacement(open, ref, list, "drop");
  const z = useLayer(open, () => setMention(null), [list, ref]);
  const cur = found[Math.min(at, found.length - 1)];
  const send = () => {
    if (!text) return;
    if (people) onSubmit(text, [...mentioned.current.values()].filter((p) => text.includes(`@${p.name}`)));
    else onSubmit(text);
    mentioned.current.clear();
    setMention(null);
    onChange("");
    ref.current?.focus();
  };
  const follow = (words2, caret, typed) => {
    if (!people) return;
    const sign = typed && caret > 0 && words2[caret - 1] === "@" && (caret === 1 || /\s/.test(words2[caret - 2])) ? caret - 1 : mention?.at;
    if (sign == null || caret <= sign || words2[sign] !== "@") {
      if (mention) setMention(null);
      return;
    }
    const query = words2.slice(sign + 1, caret);
    if (/\n/.test(query)) {
      setMention(null);
      return;
    }
    if (!mention || mention.at !== sign || mention.query !== query) {
      setMention({ at: sign, query });
      setAt(0);
    }
  };
  const pick = (id) => {
    const person = people?.find((p) => p.id === id);
    const box = ref.current;
    if (!person || !mention || !box) return;
    const caret = box.selectionStart ?? value.length;
    const words2 = `@${person.name} `;
    const after = value.slice(caret).replace(/^ /, "");
    onChange(value.slice(0, mention.at) + words2 + after);
    mentioned.current.set(person.id, person);
    setMention(null);
    onMention?.(person);
    const to = mention.at + words2.length;
    requestAnimationFrame(() => {
      box.focus();
      box.setSelectionRange(to, to);
    });
  };
  const extras = onAssign != null || onInternal != null || footer != null;
  return /* @__PURE__ */ jsxs40("div", { className: "ad-composer", children: [
    /* @__PURE__ */ jsx47(
      "textarea",
      {
        ref: boxRef,
        rows: 3,
        "aria-label": label,
        placeholder,
        value,
        className: "ad-note-box ad-composer__box",
        "aria-autocomplete": people ? "list" : void 0,
        "aria-controls": open ? listId : void 0,
        "aria-activedescendant": open && cur ? `${listId}-${cur.id}` : void 0,
        onChange: (e) => {
          onChange(e.target.value);
          follow(e.target.value, e.target.selectionStart ?? e.target.value.length, e.target.value.length > value.length);
        },
        onSelect: people ? (e) => follow(e.currentTarget.value, e.currentTarget.selectionStart ?? 0, false) : void 0,
        onKeyDown: (e) => {
          if (e.nativeEvent.isComposing) return;
          if (open) {
            const n = e.key === "ArrowDown" || e.key === "ArrowUp" ? nextIndex(e.key, Math.min(at, found.length - 1), found.length) : null;
            if (n != null) {
              e.preventDefault();
              setAt(n);
              return;
            }
            if ((e.key === "Enter" || e.key === "Tab") && !e.shiftKey && cur) {
              e.preventDefault();
              pick(cur.id);
              return;
            }
          }
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            send();
          }
        }
      }
    ),
    open && /* @__PURE__ */ jsx47(Portal, { children: /* @__PURE__ */ jsx47("div", { ref: list, style: { ...style, zIndex: z }, className: "ad-float ad-pick-field__list ad-composer__people", children: /* @__PURE__ */ jsx47("div", { className: "ad-picklist", "data-keyed": true, children: /* @__PURE__ */ jsx47("div", { className: "ad-picklist__list", children: /* @__PURE__ */ jsx47("div", { id: listId, role: "listbox", "aria-label": L.people, className: "ad-picklist__box", children: found.map((o) => /* @__PURE__ */ jsxs40(
      "div",
      {
        id: `${listId}-${o.id}`,
        role: "option",
        "aria-selected": o === cur,
        "data-active": o === cur || void 0,
        className: "ad-picklist__option",
        onPointerDown: (e) => e.preventDefault(),
        onPointerMove: () => setAt(found.indexOf(o)),
        onClick: () => pick(o.id),
        children: [
          /* @__PURE__ */ jsx47("span", { className: "ad-picklist__lead", children: o.lead }),
          /* @__PURE__ */ jsx47("span", { className: "ad-picklist__label ad-clamp-line", children: o.label }),
          o.hint != null && /* @__PURE__ */ jsx47("span", { className: "ad-picklist__hint", children: o.hint })
        ]
      },
      o.id
    )) }) }) }) }) }),
    /* @__PURE__ */ jsxs40("div", { className: "ad-composer__foot", children: [
      extras && /* @__PURE__ */ jsxs40("span", { className: "ad-composer__tools", children: [
        onAssign != null && /* @__PURE__ */ jsx47(
          PickField,
          {
            label: L.assignee,
            value: assignee ?? null,
            onPick: (id) => onAssign(id),
            onClear: () => onAssign(null),
            clearLabel: L.unassigned,
            options: (people ?? []).map(personOption)
          }
        ),
        onInternal != null && /* @__PURE__ */ jsx47(Switch, { checked: !!internal, onChange: onInternal, label: L.internal }),
        footer
      ] }),
      hint != null && /* @__PURE__ */ jsx47("span", { className: "ad-composer__hint", children: hint }),
      /* @__PURE__ */ jsx47(Button, { variant: main ? "main" : "quiet", disabled: !text, onClick: send, children: submitLabel })
    ] })
  ] });
}
function personOption(p) {
  return { id: p.id, label: p.name, keywords: p.email, hint: p.hint, lead: /* @__PURE__ */ jsx47(Avatar, { name: p.name, initials: p.initials, src: p.src }) };
}
function ActivityThread({ events, ariaLabel = "Activity" }) {
  return /* @__PURE__ */ jsx47("ol", { className: "ad-thread", "aria-label": ariaLabel, children: events.map((e) => /* @__PURE__ */ jsxs40("li", { className: "ad-thread__event", children: [
    /* @__PURE__ */ jsx47("span", { className: "ad-thread__date", children: e.date }),
    e.onOpen ? /* @__PURE__ */ jsx47("button", { type: "button", className: "ad-thread__sentence ad-thread__sentence--open", onClick: e.onOpen, children: e.sentence }) : /* @__PURE__ */ jsx47("span", { className: "ad-thread__sentence", children: e.sentence }),
    /* @__PURE__ */ jsx47("span", { className: "ad-thread__time ad-note-data", children: e.time })
  ] }, e.id)) });
}
function RuleBuilder({ match, onMatch, rules, onChange, fields, operators, renderValue, newRule, addRowEnd, note, matchEnd, labels: l = {} }) {
  const L = { match: "Match", matchAll: "all", matchAny: "any", ofTheseRules: "of these rules", addRule: "Add rule", removeRule: "Remove rule", field: "Field", operator: "Condition", ...l };
  const set = (id, patch) => onChange(rules.map((r) => r.id === id ? { ...r, ...patch } : r));
  return /* @__PURE__ */ jsxs40("div", { className: "ad-rules", children: [
    /* @__PURE__ */ jsxs40("div", { className: "ad-rules__match", children: [
      L.match,
      /* @__PURE__ */ jsx47(PickField, { label: L.match, value: match, onPick: (id) => onMatch(id), options: [{ id: "all", label: L.matchAll }, { id: "any", label: L.matchAny }] }),
      L.ofTheseRules,
      matchEnd != null && /* @__PURE__ */ jsx47("span", { className: "ad-rules__match-end", children: /* @__PURE__ */ jsx47(ButtonSizeScope, { size: "row", children: matchEnd }) })
    ] }),
    note != null && /* @__PURE__ */ jsx47("p", { className: "ad-rules__note", children: note }),
    rules.map((r) => /* @__PURE__ */ jsxs40("div", { className: "ad-rules__row", children: [
      /* @__PURE__ */ jsx47(PickField, { label: L.field, value: r.field, onPick: (id) => set(r.id, { field: id }), options: asPicks(fields) }),
      /* @__PURE__ */ jsx47(PickField, { label: L.operator, value: r.operator, onPick: (id) => set(r.id, { operator: id }), options: asPicks(operators(r.field)) }),
      /* @__PURE__ */ jsx47("span", { className: "ad-rules__value", children: renderValue(r, (value) => set(r.id, { value })) }),
      /* @__PURE__ */ jsx47(ButtonSizeScope, { size: "row", children: /* @__PURE__ */ jsx47(IconButton, { label: L.removeRule, className: "ad-rules__remove", onClick: () => onChange(rules.filter((x) => x.id !== r.id)), children: /* @__PURE__ */ jsx47(Icon, { job: "x" }) }) })
    ] }, r.id)),
    /* @__PURE__ */ jsxs40("div", { className: cx("ad-rules__add", rules.length === 0 && "ad-rules__add--alone"), children: [
      /* @__PURE__ */ jsx47(AddRow, { label: L.addRule, onAdd: () => onChange([...rules, newRule()]) }),
      /* @__PURE__ */ jsx47(ButtonSizeScope, { size: "bar", children: addRowEnd != null && /* @__PURE__ */ jsx47("span", { className: "ad-rules__add-end", children: addRowEnd }) })
    ] })
  ] });
}
function RuleGroups({ groups, onChange, join, onJoin, newGroup, addRowEnd, fields, operators, renderValue, newRule, labels: l = {} }) {
  const L = { group: "Group", addGroup: "Add group", deleteGroup: "Delete group", join: "Groups join with", and: "and", or: "or", ...l };
  const set = (id, patch) => onChange(groups.map((g) => g.id === id ? { ...g, ...patch } : g));
  return /* @__PURE__ */ jsxs40("div", { className: "ad-rule-groups", children: [
    groups.map((g, i) => /* @__PURE__ */ jsxs40(Fragment23, { children: [
      i > 0 && /* @__PURE__ */ jsx47("div", { className: "ad-rule-groups__join", children: /* @__PURE__ */ jsx47(PickField, { label: L.join, value: join, onPick: (id) => onJoin(id), options: [{ id: "and", label: L.and }, { id: "or", label: L.or }] }) }),
      /* @__PURE__ */ jsx47("div", { className: "ad-rule-groups__group", role: "group", "aria-label": `${L.group} ${i + 1}`, children: /* @__PURE__ */ jsx47(
        RuleBuilder,
        {
          match: g.match,
          onMatch: (match) => set(g.id, { match }),
          rules: g.rules,
          onChange: (rules) => set(g.id, { rules }),
          fields,
          operators,
          renderValue,
          newRule,
          labels: l,
          matchEnd: groups.length > 1 ? /* @__PURE__ */ jsx47(IconButton, { label: L.deleteGroup, onClick: () => onChange(groups.filter((x) => x.id !== g.id)), children: /* @__PURE__ */ jsx47(Icon, { job: "trash" }) }) : void 0
        }
      ) })
    ] }, g.id)),
    /* @__PURE__ */ jsxs40("div", { className: "ad-rules__add", children: [
      /* @__PURE__ */ jsx47(AddRow, { label: L.addGroup, onAdd: () => onChange([...groups, newGroup()]) }),
      /* @__PURE__ */ jsx47(ButtonSizeScope, { size: "bar", children: addRowEnd != null && /* @__PURE__ */ jsx47("span", { className: "ad-rules__add-end", children: addRowEnd }) })
    ] })
  ] });
}
var RuleValue = forwardRef9(function RuleValue2({ icon, end, mono, className, type = "button", children, ...rest }, ref) {
  return /* @__PURE__ */ jsxs40("button", { ref, type, ...rest, className: cx("ad-rule-value", mono && "ad-rule-value--mono", className), children: [
    icon != null && /* @__PURE__ */ jsx47("span", { className: "ad-rule-value__icon", "aria-hidden": "true", children: slotIcon(icon, { size: "sm" }) }),
    /* @__PURE__ */ jsx47("span", { className: "ad-rule-value__words", children }),
    /* @__PURE__ */ jsx47("span", { className: "ad-rule-value__end", "aria-hidden": "true", children: end ?? /* @__PURE__ */ jsx47(Icon, { name: "caret-down", size: "sm" }) })
  ] });
});

// src/components/PageHeader/HeaderPick.tsx
import { useRef as useRef35, useState as useState29 } from "react";
import { jsx as jsx48, jsxs as jsxs41 } from "react/jsx-runtime";
function HeaderPick({ label, items, marked, ariaLabel, columns }) {
  const [open, setOpen] = useState29(false);
  const at = useRef35(null);
  return /* @__PURE__ */ jsxs41("span", { className: "ad-page-header__menu", children: [
    /* @__PURE__ */ jsxs41("button", { ref: at, type: "button", className: cx("ad-page-header__pick", open && "ad-page-header__pick--open"), "aria-label": ariaLabel ? `${ariaLabel}: ${label}` : void 0, "aria-haspopup": "menu", "aria-expanded": open, onClick: () => setOpen((o) => !o), children: [
      /* @__PURE__ */ jsx48("span", { className: "ad-page-header__pick-words", children: label }),
      /* @__PURE__ */ jsx48(Icon, { name: "caret-down", size: "sm", className: "ad-glyph-quiet" })
    ] }),
    marked && /* @__PURE__ */ jsx48("span", { className: "ad-page-header__mark", "aria-hidden": "true" }),
    /* @__PURE__ */ jsx48(Menu, { open, onClose: () => setOpen(false), anchor: at, ariaLabel: ariaLabel ?? label, items, columns })
  ] });
}
var CONNECTION_WORDS = { offline: "Working offline. Your changes are kept here and sync when you are back online.", refused: "Some changes could not be saved. They need a look." };
function ConnectionMark({ state, labels }) {
  const words2 = labels?.[state] ?? CONNECTION_WORDS[state];
  return /* @__PURE__ */ jsx48(Tooltip, { text: words2, children: /* @__PURE__ */ jsx48("span", { className: cx("ad-connection", `ad-connection--${state}`), role: "img", "aria-label": words2, tabIndex: 0, children: /* @__PURE__ */ jsx48(Icon, { job: state === "offline" ? "offline" : "save-refused", size: "md" }) }) });
}

// src/components/Toolbar/Toolbar.tsx
import { Fragment as Fragment24, jsx as jsx49, jsxs as jsxs42 } from "react/jsx-runtime";
function Toolbar({ children, end, pick, overflow = "wrap", moreLabel = "More tools", ariaLabel, className }) {
  const endGroup = (end || pick) && /* @__PURE__ */ jsxs42("div", { className: "ad-toolbar__end", children: [
    pick,
    end
  ] });
  if (overflow === "menu") return /* @__PURE__ */ jsx49(FoldingToolbar, { end: endGroup, moreLabel, ariaLabel, className, children });
  return /* @__PURE__ */ jsx49("div", { className: cx("ad-toolbar", className), role: "group", "aria-label": ariaLabel, children: /* @__PURE__ */ jsxs42(ButtonSizeScope, { size: "bar", children: [
    children,
    endGroup
  ] }) });
}
var FoldContext = createContext13(null);
function ToolbarItem({ children, priority = 0, entries }) {
  const fold = useContext15(FoldContext);
  const id = useId17();
  const put = fold?.put;
  useLayoutEffect14(() => {
    put?.(id, { priority, entries: entries ?? [] });
  }, [put, id, priority, entries]);
  useLayoutEffect14(() => () => put?.(id, null), [put, id]);
  if (!fold) return /* @__PURE__ */ jsx49(Fragment24, { children });
  return /* @__PURE__ */ jsx49("span", { className: cx("ad-toolbar__item", fold.folded.has(id) && "ad-toolbar__item--folded"), "data-fold-id": id, children });
}
function FoldingToolbar({ children, end, moreLabel, ariaLabel, className }) {
  const start = useRef36(null);
  const more = useRef36(null);
  const items = useRef36(/* @__PURE__ */ new Map());
  const widths = useRef36(/* @__PURE__ */ new Map());
  const [folded, setFolded] = useState30(() => /* @__PURE__ */ new Set());
  const [open, setOpen] = useState30(false);
  const [tick, setTick] = useState30(0);
  const put = useCallback8((id, e) => {
    const had = items.current.get(id);
    if (e) items.current.set(id, e);
    else items.current.delete(id);
    if (!had || !e || had.priority !== e.priority) setTick((n) => n + 1);
  }, []);
  const measure = useCallback8(() => {
    const box = start.current;
    if (!box) return;
    const gap = parseFloat(getComputedStyle(box).columnGap) || 0;
    const kids = Array.from(box.children).filter((k) => k !== more.current?.parentElement);
    const shown = (k) => !k.classList.contains("ad-toolbar__item--folded");
    let need = 0;
    let n = 0;
    const order = [];
    kids.forEach((k, at) => {
      const id = k.dataset.foldId;
      const key = id ?? k;
      if (shown(k)) widths.current.set(key, k.offsetWidth);
      const w = widths.current.get(key) ?? 0;
      if (!w && !id) return;
      need += w;
      n += 1;
      if (id) order.push({ id, w, priority: items.current.get(id)?.priority ?? 0, at });
    });
    need += gap * Math.max(0, n - 1);
    const room = box.clientWidth;
    const out = /* @__PURE__ */ new Set();
    if (need > room) {
      const moreW = (more.current?.offsetWidth || box.offsetHeight) + gap;
      const byLeast = [...order].sort((a, b) => a.priority - b.priority || b.at - a.at);
      for (const o of byLeast) {
        if (need + moreW <= room) break;
        out.add(o.id);
        need -= o.w + gap;
      }
    }
    setFolded((was) => was.size === out.size && [...out].every((x) => was.has(x)) ? was : out);
  }, []);
  useLayoutEffect14(() => {
    measure();
  });
  useLayoutEffect14(() => {
    const box = start.current;
    if (!box || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => measure());
    ro.observe(box);
    Array.from(box.children).forEach((k) => ro.observe(k));
    return () => ro.disconnect();
  }, [measure, tick, children]);
  const ids = start.current ? Array.from(start.current.querySelectorAll("[data-fold-id]")).map((k) => k.dataset.foldId) : [];
  const menu = [];
  ids.filter((id) => folded.has(id)).forEach((id, i) => {
    const e = items.current.get(id)?.entries ?? [];
    if (!e.length) return;
    if (i > 0 && menu.length) menu.push({ kind: "separator", id: `__fold-${id}` });
    menu.push(...e);
  });
  const fold = useMemo6(() => ({ folded, put }), [folded, put]);
  return /* @__PURE__ */ jsx49("div", { className: cx("ad-toolbar", "ad-toolbar--fold", className), role: "group", "aria-label": ariaLabel, children: /* @__PURE__ */ jsxs42(ButtonSizeScope, { size: "bar", children: [
    /* @__PURE__ */ jsx49(FoldContext.Provider, { value: fold, children: /* @__PURE__ */ jsxs42("div", { ref: start, className: "ad-toolbar__start", children: [
      children,
      /* @__PURE__ */ jsx49("span", { className: cx("ad-toolbar__more", menu.length === 0 && "ad-toolbar__more--none"), children: /* @__PURE__ */ jsx49(IconButton, { ref: more, label: moreLabel, "aria-haspopup": "menu", "aria-expanded": open, active: open, onClick: () => setOpen((o) => !o), children: /* @__PURE__ */ jsx49(Icon, { job: "more" }) }) })
    ] }) }),
    end,
    /* @__PURE__ */ jsx49(Menu, { open: open && menu.length > 0, onClose: () => setOpen(false), anchor: more, ariaLabel: moreLabel, items: menu })
  ] }) });
}
function ToolbarSlot({ children }) {
  return /* @__PURE__ */ jsx49(ButtonSizeScope, { size: "bar", children });
}
var hooksOnly = (h) => {
  if (!h) return {};
  const { className: _c, style: _s, ...rest } = h;
  return rest;
};
function ToolbarTray({ children, ariaLabel, floating, size, pickerMenu, connection, connectionLabels, groupProps, className }) {
  if (floating) return /* @__PURE__ */ jsx49(FloatingTray, { at: floating, small: size === "small", ariaLabel, className, children });
  if (size === "header") {
    return /* @__PURE__ */ jsxs42(Fragment24, { children: [
      connection && /* @__PURE__ */ jsx49(ConnectionMark, { state: connection, labels: connectionLabels }),
      /* @__PURE__ */ jsx49("div", { role: "group", "aria-label": ariaLabel, ...hooksOnly(groupProps), className: "ad-header-actions", children: /* @__PURE__ */ jsxs42(ButtonSizeScope, { size: "bar", children: [
        pickerMenu && /* @__PURE__ */ jsx49(HeaderPick, { ...pickerMenu }),
        children
      ] }) })
    ] });
  }
  return /* @__PURE__ */ jsx49("div", { className: cx("ad-toolbar__end", "ad-toolbar__end--alone", size === "small" && "ad-toolbar__end--small", className), role: "group", "aria-label": ariaLabel, children: /* @__PURE__ */ jsx49(ButtonSizeScope, { size: size === "small" ? "row" : "bar", children: Children2.toArray(children).map((tool, i) => /* @__PURE__ */ jsx49("span", { className: "ad-toolbar__group", children: tool }, i)) }) });
}
function FloatingTray({ at, small, ariaLabel, className, children }) {
  const box = useRef36(null);
  const buttons = () => Array.from(box.current?.querySelectorAll("button:not(:disabled)") ?? []);
  useLayoutEffect14(() => {
    const all = buttons();
    const stop = all.find((b) => b === document.activeElement) ?? all.find((b) => b.getAttribute("aria-pressed") === "true") ?? all[0];
    all.forEach((b) => {
      b.tabIndex = b === stop ? 0 : -1;
    });
  });
  const vertical = at !== "bottom";
  const onKeyDown2 = (e) => {
    const all = buttons();
    const from = all.indexOf(document.activeElement);
    if (from < 0) return;
    const back = e.key === "ArrowLeft" || e.key === "ArrowUp";
    const ahead = e.key === "ArrowRight" || e.key === "ArrowDown";
    const to = back ? (from - 1 + all.length) % all.length : ahead ? (from + 1) % all.length : e.key === "Home" ? 0 : e.key === "End" ? all.length - 1 : -1;
    if (to < 0) return;
    e.preventDefault();
    all.forEach((b, i) => {
      b.tabIndex = i === to ? 0 : -1;
    });
    all[to].focus();
  };
  return /* @__PURE__ */ jsx49(
    "div",
    {
      ref: box,
      className: cx("ad-float", "ad-tool-tray", `ad-tool-tray--${at}`, small && "ad-tool-tray--small", className),
      role: "toolbar",
      "aria-label": ariaLabel,
      "aria-orientation": vertical ? "vertical" : "horizontal",
      onKeyDown: onKeyDown2,
      children: /* @__PURE__ */ jsx49(ButtonSizeScope, { size: small ? "row" : "md", children })
    }
  );
}
var ToolButton = forwardRef10(function ToolButton2({ label, icon, selected, kbd, className, type = "button", onPointerEnter, onPointerLeave, onFocus, onBlur, ...rest }, ref) {
  const size = useButtonSize();
  const { triggerProps: tip, node } = useTooltip(kbd ? `${label} (${keyChord(kbd)})` : label, { describes: false });
  return /* @__PURE__ */ jsxs42(Fragment24, { children: [
    /* @__PURE__ */ jsx49(
      "button",
      {
        ref,
        type,
        ...rest,
        "aria-label": label,
        "aria-pressed": !!selected,
        "aria-keyshortcuts": kbd,
        className: cx("ad-icon-button", `ad-icon-button--${size}`, "ad-tool-button", selected && "ad-icon-button--active", className),
        onPointerEnter: (e) => {
          onPointerEnter?.(e);
          tip.onPointerEnter(e);
        },
        onPointerLeave: (e) => {
          onPointerLeave?.(e);
          tip.onPointerLeave(e);
        },
        onFocus: (e) => {
          onFocus?.(e);
          tip.onFocus(e);
        },
        onBlur: (e) => {
          onBlur?.(e);
          tip.onBlur();
        },
        children: slotIcon(icon)
      }
    ),
    node
  ] });
});
var ViewButton = forwardRef10(function ViewButton2({ label = "No view", open, opens, narrowed, onClick }, ref) {
  return /* @__PURE__ */ jsxs42(
    Button,
    {
      ref,
      className: narrowed ? "ad-button--view ad-button--view-narrowed" : "ad-button--view",
      icon: "view",
      "data-narrowed": narrowed ? true : void 0,
      active: open,
      "aria-expanded": onClick ? !!open : void 0,
      "aria-haspopup": onClick ? opens ?? "dialog" : void 0,
      onClick,
      children: [
        label,
        /* @__PURE__ */ jsx49(Icon, { name: "caret-down", size: "sm" })
      ]
    }
  );
});
function ToolbarSeparator() {
  return /* @__PURE__ */ jsx49("span", { className: "ad-toolbar__separator", role: "separator", "aria-orientation": "vertical" });
}
function ViewPopover({ open, onClose, anchor, builtInViews = [], savedViews, currentView, onPickView, onStarView, viewActions, builtInViewActions, onSaveView, saveScopes, renaming, onRenameView, onCancelRename, onReorderViews, saveOff, query, rules, groupBy, sortBy, show: all, labels: l = {} }) {
  const L = { noSaved: "No saved views yet", noMatch: "No view by that name", or: "or", default: "Default", rename: "Rename", show: "Show", view: "View", builtInViews: "Views", savedViews: "Saved views", saveView: "Save this view\u2026", viewName: "View name", save: "Save", cancel: "Cancel", star: "Star", unstar: "Unstar", more: "More", filter: "Filter", groupBy: "Group by", sortBy: "Sort by", ascending: "Ascending", descending: "Descending", ...l };
  const SAVE = "__save";
  const filters = (all ?? []).filter((s) => s.kind === "choice" && !!s.filter);
  const show = (all ?? []).filter((s) => !(s.kind === "choice" && s.filter));
  const [naming, setNaming] = useState30(false);
  const [name, setName] = useState30("");
  const [scope, setScope] = useState30(saveScopes?.[0]?.value);
  const [menuFor, setMenuFor] = useState30(null);
  const menuAnchor = useRef36(null);
  const [drag, setDrag] = useState30(null);
  const [over, setOver] = useState30(null);
  const savedIds = (savedViews ?? []).map((v) => v.id);
  const movable = (id) => onReorderViews ? {
    draggable: true,
    ...dropLineProps(over === id && drag != null && drag !== id ? "before" : null),
    onDragStart: (e) => {
      e.dataTransfer.effectAllowed = "move";
      setDrag(id);
    },
    onDragOver: (e) => {
      if (drag) {
        e.preventDefault();
        setOver(id);
      }
    },
    onDragEnd: () => {
      setDrag(null);
      setOver(null);
    },
    onDrop: (e) => {
      e.preventDefault();
      if (drag && drag !== id) {
        const n = savedIds.filter((x) => x !== drag);
        n.splice(n.indexOf(id), 0, drag);
        onReorderViews(n);
      }
      setDrag(null);
      setOver(null);
    }
  } : {};
  const [newName, setNewName] = useState30("");
  const viewsShown = builtInViews.length > 0 || savedViews != null;
  const views = [
    ...(savedViews ?? []).map((v) => ({
      id: v.id,
      label: String(v.label),
      group: builtInViews.length ? L.savedViews : void 0,
      hint: v.hint ?? (v.isDefault ? L.default : void 0),
      rowProps: movable(v.id),
      ...onStarView ? { leadControl: /* @__PURE__ */ jsx49(IconButton, { label: v.starred === false ? L.star : L.unstar, "aria-pressed": v.starred !== false, onClick: (e) => {
        e.stopPropagation();
        onStarView(v.id, v.starred === false);
      }, children: /* @__PURE__ */ jsx49(Icon, { job: "star", fill: v.starred !== false }) }) } : { lead: /* @__PURE__ */ jsx49("span", { className: "ad-view-lead", "aria-hidden": "true" }) },
      hintControl: viewActions && !v.noMenu ? /* @__PURE__ */ jsx49(IconButton, { label: `${L.more}: ${v.label}`, onClick: (e) => {
        e.stopPropagation();
        menuAnchor.current = e.currentTarget;
        setMenuFor(v);
      }, children: /* @__PURE__ */ jsx49(Icon, { job: "more" }) }) : void 0
    })),
    ...builtInViews.map((v) => ({
      id: v.id,
      label: String(v.label),
      group: savedViews ? L.builtInViews : void 0,
      hint: v.hint ?? (v.isDefault ? L.default : void 0),
      lead: /* @__PURE__ */ jsx49(Icon, { job: "lock", size: "sm", className: "ad-view-lock" }),
      hintControl: builtInViewActions && !v.noMenu ? /* @__PURE__ */ jsx49(IconButton, { label: `${L.more}: ${v.label}`, onClick: (e) => {
        e.stopPropagation();
        menuAnchor.current = e.currentTarget;
        setMenuFor(v);
      }, children: /* @__PURE__ */ jsx49(Icon, { job: "more" }) }) : void 0
    }))
  ];
  const finishSave = () => {
    if (!name.trim() || !onSaveView) return;
    onSaveView(name.trim(), scope);
    setNaming(false);
    setName("");
  };
  const saveFoot = savedViews && onSaveView ? !naming ? /* @__PURE__ */ jsx49(Button, { icon: "plus", unavailable: saveOff, onClick: () => setNaming(true), children: L.saveView }) : /* @__PURE__ */ jsxs42("div", { className: "ad-view-save", children: [
    /* @__PURE__ */ jsx49(TextField, { autoFocus: true, "aria-label": L.viewName, placeholder: L.viewName, value: name, onChange: (e) => setName(e.target.value), onKeyDown: (e) => {
      if (e.key === "Enter") finishSave();
      if (e.key === "Escape") {
        e.stopPropagation();
        setNaming(false);
      }
    } }),
    saveScopes && /* @__PURE__ */ jsx49(PickField, { label: L.view, value: scope ?? null, onPick: (id) => setScope(id), options: asPicks(saveScopes) }),
    /* @__PURE__ */ jsx49(Button, { onClick: () => setNaming(false), children: L.cancel }),
    /* @__PURE__ */ jsx49(Button, { variant: "main", disabled: !name.trim(), onClick: finishSave, children: L.save })
  ] }) : void 0;
  return /* @__PURE__ */ jsxs42(Popover, { open, onClose, anchor, ariaLabel: L.view, foot: saveFoot, className: "ad-view-popover", children: [
    viewsShown && /* @__PURE__ */ jsxs42(PopoverSection, { label: savedViews ? L.savedViews : L.builtInViews, children: [
      savedViews && savedViews.length === 0 && /* @__PURE__ */ jsx49("p", { className: "ad-view-none", children: L.noSaved }),
      views.length > 0 && /* @__PURE__ */ jsx49(
        PickList,
        {
          noSearch: true,
          noMatch: L.noMatch,
          searchLabel: L.savedViews,
          value: currentView ?? null,
          options: views,
          className: cx("ad-view-list", savedViews && savedViews.length > 0 && "ad-view-list--named"),
          onPick: (id) => onPickView?.(id)
        }
      ),
      renaming && onRenameView && (() => {
        const v = (savedViews ?? []).find((x) => x.id === renaming);
        if (!v) return null;
        const done = () => {
          if (newName.trim()) onRenameView(v.id, newName.trim());
          setNewName("");
        };
        return /* @__PURE__ */ jsxs42("div", { className: "ad-view-save", children: [
          /* @__PURE__ */ jsx49(TextField, { autoFocus: true, "aria-label": L.rename, placeholder: String(v.label), value: newName, onChange: (e) => setNewName(e.target.value), onKeyDown: (e) => {
            if (e.key === "Enter") done();
            if (e.key === "Escape") {
              e.stopPropagation();
              setNewName("");
              onCancelRename?.();
            }
          } }),
          /* @__PURE__ */ jsxs42(ButtonSizeScope, { size: "row", children: [
            /* @__PURE__ */ jsx49(Button, { onClick: () => {
              setNewName("");
              onCancelRename?.();
            }, children: L.cancel }),
            /* @__PURE__ */ jsx49(Button, { variant: "main", disabled: !newName.trim(), onClick: done, children: L.rename })
          ] })
        ] });
      })(),
      menuFor && (() => {
        const fn = builtInViews.some((b) => b.id === menuFor.id) ? builtInViewActions : viewActions;
        return fn ? /* @__PURE__ */ jsx49(Menu, { open: true, onClose: () => setMenuFor(null), anchor: menuAnchor, ariaLabel: String(menuFor.label), items: fn(menuFor) }) : null;
      })()
    ] }),
    (query || filters.length > 0) && /* @__PURE__ */ jsxs42(PopoverSection, { label: L.filter, children: [
      query && (query.vocabulary ? /* @__PURE__ */ jsx49(TokenInput, { read: { kind: "query", vocabulary: query.vocabulary }, label: L.filter, value: query.value, onChange: query.onChange, showResolved: false, suggestions: query.suggestions }) : /* @__PURE__ */ jsx49(TextField, { "aria-label": L.filter, placeholder: L.filter, value: query.value, onChange: (e) => query.onChange(e.target.value) })),
      filters.map((s) => /* @__PURE__ */ jsx49(ViewChoice, { setting: s }, s.id)),
      query && rules && /* @__PURE__ */ jsx49("div", { className: "ad-view-or", "aria-hidden": "true", children: /* @__PURE__ */ jsx49("span", { children: L.or }) }),
      rules && /* @__PURE__ */ jsx49(RuleBuilder, { ...rules })
    ] }),
    (groupBy || sortBy) && /* @__PURE__ */ jsxs42("div", { className: "ad-view-halves", children: [
      groupBy && /* @__PURE__ */ jsx49(PopoverSection, { label: L.groupBy, children: /* @__PURE__ */ jsx49(PickField, { label: L.groupBy, value: groupBy.value, onPick: (id) => groupBy.onChange(id), options: asPicks(groupBy.options) }) }),
      sortBy && /* @__PURE__ */ jsx49(PopoverSection, { label: L.sortBy, children: /* @__PURE__ */ jsxs42("div", { className: "ad-view-sort", children: [
        /* @__PURE__ */ jsx49(PickField, { label: L.sortBy, value: sortBy.value, onPick: (id) => sortBy.onChange(id), options: asPicks(sortBy.options) }),
        sortBy.direction && /* @__PURE__ */ jsx49(ButtonSizeScope, { size: "row", children: /* @__PURE__ */ jsx49(
          IconButton,
          {
            label: sortBy.direction.off ? `${sortBy.direction.value === "ascending" ? L.ascending : L.descending} \u2014 ${sortBy.direction.off}` : sortBy.direction.value === "ascending" ? L.ascending : L.descending,
            disabled: !!sortBy.direction.off,
            onClick: () => sortBy.direction.onChange(sortBy.direction.value === "ascending" ? "descending" : "ascending"),
            children: /* @__PURE__ */ jsx49(SortGlyph, { direction: sortBy.direction.value })
          }
        ) })
      ] }) })
    ] }),
    show.length > 0 && /* @__PURE__ */ jsx49(PopoverSection, { label: L.show, children: show.map((s) => s.kind === "order" ? /* @__PURE__ */ jsx49(OrderList, { label: s.label, items: s.items, onReorder: s.onReorder }, s.id) : s.kind === "columns" ? /* @__PURE__ */ jsx49(ColumnSwitches, { setting: s, labels: { search: l.searchColumns ?? "Search columns", none: l.noColumn ?? "No column by that name" } }, s.id) : s.kind === "switch" ? /* @__PURE__ */ jsx49(ShowSwitch, { setting: s }, s.id) : /* @__PURE__ */ jsx49(ViewChoice, { setting: s }, s.id)) })
  ] });
}
function ViewChoice({ setting: s }) {
  return /* @__PURE__ */ jsx49(FieldRow, { label: s.label, controlWidth: "fill", className: "ad-view-choice", children: /* @__PURE__ */ jsx49(PickField, { label: s.label, value: s.value, onPick: (id) => s.onChange(id), options: asPicks(s.options) }) });
}
function useOrderDrag(ids, onReorder) {
  const [drag, setDrag] = useState30(null);
  const [over, setOver] = useState30(null);
  const atOf = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    return e.clientY > r.top + r.height / 2 ? "after" : "before";
  };
  const end = () => {
    setDrag(null);
    setOver(null);
  };
  return (id) => onReorder ? {
    draggable: true,
    "data-dragging": drag === id ? "" : void 0,
    ...dropLineProps(over?.id === id && drag != null && drag !== id ? over.at : null),
    onDragStart: (e) => {
      e.dataTransfer.effectAllowed = "move";
      e.dataTransfer.setData?.("text/plain", id);
      setDrag(id);
    },
    onDragOver: (e) => {
      if (drag) {
        e.preventDefault();
        e.dataTransfer.dropEffect = "move";
        const at = atOf(e);
        if (over?.id !== id || over.at !== at) setOver({ id, at });
      }
    },
    onDragEnd: end,
    onDrop: (e) => {
      e.preventDefault();
      if (drag && drag !== id) {
        const n = ids.filter((x) => x !== drag);
        n.splice(n.indexOf(id) + (atOf(e) === "after" ? 1 : 0), 0, drag);
        if (n.join() !== ids.join()) onReorder(n);
      }
      end();
    }
  } : {};
}
function OrderList({ label, items, onReorder }) {
  const movable = useOrderDrag(items.map((i) => i.id), onReorder);
  return /* @__PURE__ */ jsxs42("div", { className: "ad-view-order", role: "group", "aria-label": label, children: [
    /* @__PURE__ */ jsx49("div", { className: "ad-view-order__label", children: label }),
    /* @__PURE__ */ jsx49("ul", { className: "ad-view-order__list", children: items.map((it) => /* @__PURE__ */ jsxs42("li", { className: "ad-view-order__row", ...movable(it.id), children: [
      /* @__PURE__ */ jsx49(Grip, {}),
      /* @__PURE__ */ jsx49("span", { className: "ad-view-order__words", children: it.label })
    ] }, it.id)) })
  ] });
}
function ColumnSwitches({ setting: s, labels }) {
  const [q, setQ] = useState30("");
  const want = q.trim().toLowerCase();
  const listed = want ? s.columns.filter((c) => c.label.toLowerCase().includes(want)) : s.columns;
  const ordering = !!s.onReorder && !want;
  const movable = useOrderDrag(s.columns.map((c) => c.id), ordering ? s.onReorder : void 0);
  const iconRoom = s.columns.some((c) => c.icon);
  return /* @__PURE__ */ jsxs42("div", { className: cx("ad-view-columns", ordering && "ad-view-columns--ordered", iconRoom && "ad-view-columns--icons"), role: "group", "aria-label": s.label, children: [
    /* @__PURE__ */ jsx49("div", { className: "ad-view-order__label", children: s.label }),
    /* @__PURE__ */ jsx49(TextField, { "aria-label": labels.search, placeholder: labels.search, value: q, onChange: (e) => setQ(e.target.value) }),
    listed.length === 0 ? /* @__PURE__ */ jsx49("p", { className: "ad-view-none", children: labels.none }) : listed.map((c) => {
      const sw = /* @__PURE__ */ jsx49(ShowSwitch, { grip: ordering, icon: c.icon, iconRoom, setting: { kind: "switch", id: c.id, label: c.label, on: c.on, reason: c.reason, onChange: (on) => s.onChange(c.id, on) } }, c.id);
      return ordering ? /* @__PURE__ */ jsx49("div", { className: "ad-view-columns__row", ...movable(c.id), children: sw }, c.id) : sw;
    }),
    s.onAdd && s.addLabel && /* @__PURE__ */ jsx49(AddRow, { label: s.addLabel, onAdd: () => s.onAdd() })
  ] });
}
function ShowSwitch({ setting: s, grip, icon, iconRoom }) {
  const [said, setSaid] = useState30(false);
  const locked = s.on && !!s.reason;
  useEffect23(() => {
    if (!locked) setSaid(false);
  }, [locked]);
  return /* @__PURE__ */ jsxs42(Fragment24, { children: [
    /* @__PURE__ */ jsx49(FieldRow, { look: "setting", label: grip || icon || iconRoom ? /* @__PURE__ */ jsxs42("span", { className: "ad-view-columns__name", children: [
      grip && /* @__PURE__ */ jsx49(Grip, {}),
      icon ? /* @__PURE__ */ jsx49("span", { "aria-hidden": "true", className: "ad-view-columns__icon", children: slotIcon(icon, { size: "sm" }) }) : iconRoom && /* @__PURE__ */ jsx49("span", { "aria-hidden": "true", className: "ad-view-columns__icon ad-view-columns__icon--space" }),
      s.label
    ] }) : s.label, children: /* @__PURE__ */ jsx49(Switch, { checked: s.on, "aria-label": s.label, onChange: (on) => {
      if (locked && !on) {
        setSaid(true);
        return;
      }
      s.onChange(on);
    } }) }),
    locked && said && /* @__PURE__ */ jsx49("p", { className: "ad-hint ad-view__reason", role: "status", children: s.reason })
  ] });
}

// src/components/PageHeader/PageHeader.tsx
import { Fragment as Fragment26, jsx as jsx50, jsxs as jsxs43 } from "react/jsx-runtime";
var STATES = /* @__PURE__ */ new Set(["Deal", "Active", "Close out", "Cancelled", "Archived"]);
function countdownWords(c) {
  const n = daysBetween(c.today, c.to);
  if (!(n >= 0)) return null;
  const days = n === 0 ? "Today" : `${n} ${n === 1 ? "day" : "days"} to`;
  return `${days} ${c.what}`;
}
var useIsoLayoutEffect4 = typeof window === "undefined" ? useEffect24 : useLayoutEffect15;
var NAME_SIZES = ["17", "14"];
var TOOL = "button, a[href]";
var toolsIn = (el) => Array.from(el?.querySelectorAll(`.ad-page-header__tools :is(${TOOL})`) ?? []);
function useNameFits(row) {
  const [folded, setFolded] = useState31(false);
  const fit = () => {
    const el = row.current;
    if (!el) return;
    const name = el.querySelector(".ad-page-header__titled");
    const lead = el.querySelector(".ad-page-header__lead");
    const tight = () => el.scrollWidth > el.clientWidth + 1 || !!name && !!lead && name.getBoundingClientRect().right > lead.getBoundingClientRect().right + 1;
    el.removeAttribute("data-ad-name-wraps");
    el.removeAttribute("data-ad-name-size");
    el.removeAttribute("data-ad-tools-folded");
    let fold = false;
    if (tight()) {
      fold = toolsIn(el).filter((b) => b.getClientRects().length > 0).length > 1;
      if (fold) el.setAttribute("data-ad-tools-folded", "");
      for (const size of NAME_SIZES) {
        if (!tight()) break;
        el.setAttribute("data-ad-name-size", size);
      }
      if (tight()) el.setAttribute("data-ad-name-wraps", "");
    }
    el.querySelector(".ad-page-header__tools")?.toggleAttribute("inert", fold);
    setFolded(fold);
  };
  useIsoLayoutEffect4(fit);
  useEffect24(() => {
    const el = row.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    let frame = 0;
    const later = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(fit);
    };
    const observer2 = new ResizeObserver(later);
    observer2.observe(el);
    const words2 = el.querySelector(".ad-page-header__words");
    if (words2) observer2.observe(words2);
    const came = new MutationObserver(later);
    el.querySelectorAll(".ad-page-header__tools, .ad-page-header__after").forEach((part) => came.observe(part, { childList: true, subtree: true, characterData: true }));
    document.fonts?.ready.then(later);
    return () => {
      observer2.disconnect();
      came.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);
  return folded;
}
function glyphOf(button) {
  const d = button.querySelector("svg path")?.getAttribute("d");
  if (!d) return void 0;
  return Object.keys(REGULAR).find((g) => REGULAR[g][0] === d || FILL[g]?.[0] === d);
}
function FoldedTools({ label }) {
  const [items, setItems] = useState31(null);
  const at = useRef37(null);
  const read2 = () => toolsIn(at.current?.closest(".ad-header-actions")).filter((b) => b.getClientRects().length > 0).map((b, i) => {
    const pressed = b.getAttribute("aria-pressed");
    return {
      id: `tool-${i}`,
      label: b.getAttribute("aria-label") || b.textContent?.trim() || "",
      icon: glyphOf(b),
      ...pressed != null ? { checked: pressed === "true" } : {},
      disabled: b.disabled || b.getAttribute("aria-disabled") === "true",
      tip: b.getAttribute("aria-description") ?? void 0,
      onSelect: () => b.click()
    };
  });
  return /* @__PURE__ */ jsxs43(Fragment26, { children: [
    /* @__PURE__ */ jsx50(IconButton, { ref: at, className: "ad-page-header__more", label, active: !!items, "aria-haspopup": "menu", "aria-expanded": !!items, onClick: () => setItems(items ? null : read2()), children: /* @__PURE__ */ jsx50(Icon, { job: "more", size: "md" }) }),
    /* @__PURE__ */ jsx50(Menu, { open: !!items, onClose: () => setItems(null), anchor: at, ariaLabel: label, items: items ?? [] })
  ] });
}
function PageHeader({ title, onRename, renameLabel, star, icon, stamp, back, trail, description, countdown: given, alerts, gear, onSearch, onPopOut, onHelp, headerLabels, pickerMenu, connection, connectionLabels, actions, after, scramble = true, className }) {
  const anyEnd = gear || onSearch || onPopOut || onHelp || pickerMenu || connection || actions != null;
  const shownStamp = typeof stamp === "string" && STATES.has(stamp);
  const countdown2 = given && typeof given === "object" && given.to instanceof Date ? countdownWords(given) : null;
  const rowRef = useRef37(null);
  const folded = useNameFits(rowRef);
  return /* @__PURE__ */ jsx50("header", { className: cx("ad-page-header", className), children: /* @__PURE__ */ jsxs43("div", { ref: rowRef, className: "ad-page-header__row", children: [
    /* @__PURE__ */ jsxs43("div", { className: "ad-page-header__lead", children: [
      /* @__PURE__ */ jsxs43("div", { className: "ad-page-header__titled", children: [
        back && /* @__PURE__ */ jsx50("button", { type: "button", className: "ad-page-header__back", "aria-label": back.label, title: back.label, onClick: back.onBack, children: /* @__PURE__ */ jsx50(Icon, { job: "chevron-left", size: "lg" }) }),
        /* @__PURE__ */ jsxs43("h1", { className: cx("ad-page-header__title", !!trail?.length && "ad-page-header__title--trail"), children: [
          trail?.map((step, i) => /* @__PURE__ */ jsxs43("span", { className: "ad-page-header__crumb", style: { order: trail.length - i }, children: [
            step.menu ? /* @__PURE__ */ jsx50(TrailMenu, { label: step.label, items: step.menu, ariaLabel: step.menuLabel }) : /* @__PURE__ */ jsx50("span", { role: "button", tabIndex: 0, className: "ad-page-header__step", title: step.label, onClick: step.onPress, onKeyDown: (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                step.onPress();
              }
            }, children: step.label }),
            /* @__PURE__ */ jsx50("span", { className: "ad-page-header__slash", "aria-hidden": "true", children: "/" })
          ] }, i)),
          /* @__PURE__ */ jsx50("span", { className: "ad-page-header__words", "aria-current": trail?.length ? "page" : void 0, children: onRename ? /* @__PURE__ */ jsx50(HeaderName, { title, label: renameLabel ?? "Rename", onRename }) : scramble ? /* @__PURE__ */ jsx50(TextScramble, { text: title }) : title })
        ] }),
        star && /* @__PURE__ */ jsx50(ButtonSizeScope, { size: "row", children: /* @__PURE__ */ jsx50(IconButton, { className: "ad-page-header__star", label: star.label, "aria-pressed": star.on, onClick: star.onToggle, children: /* @__PURE__ */ jsx50(Icon, { job: "star", size: "md", fill: star.on }) }) })
      ] }),
      (description || countdown2) && /* @__PURE__ */ jsxs43("div", { className: "ad-page-header__aside", children: [
        description && /* @__PURE__ */ jsx50("p", { className: "ad-page-header__description", children: String(description) }),
        countdown2 && /* @__PURE__ */ jsx50("p", { className: "ad-page-header__countdown", children: countdown2 })
      ] })
    ] }),
    alerts && /* @__PURE__ */ jsx50("div", { className: "ad-page-header__alerts", children: alerts }),
    shownStamp && /* @__PURE__ */ jsx50("div", { className: "ad-page-header__stamp", children: stamp }),
    anyEnd && /* @__PURE__ */ jsxs43(ToolbarTray, { size: "header", ariaLabel: headerLabels?.group ?? "Screen actions", pickerMenu, connection, connectionLabels, children: [
      /* @__PURE__ */ jsxs43("span", { className: "ad-page-header__tools", children: [
        gear && /* @__PURE__ */ jsx50(ShowOptionsGear, { ...gear }),
        actions,
        onSearch && /* @__PURE__ */ jsx50(IconButton, { label: headerLabels?.search ?? "Search", onClick: onSearch, children: /* @__PURE__ */ jsx50(Icon, { job: "search", size: "md" }) }),
        onPopOut && /* @__PURE__ */ jsx50(IconButton, { label: headerLabels?.popOut ?? "Pop out", onClick: onPopOut, children: /* @__PURE__ */ jsx50(Icon, { job: "external", size: "md" }) }),
        onHelp && /* @__PURE__ */ jsx50(IconButton, { label: headerLabels?.help ?? "Help", onClick: onHelp, children: /* @__PURE__ */ jsx50(Icon, { job: "help", size: "md" }) })
      ] }),
      folded && /* @__PURE__ */ jsx50(FoldedTools, { label: headerLabels?.more ?? "More" })
    ] }),
    after != null && /* @__PURE__ */ jsx50("div", { className: "ad-page-header__after", children: after })
  ] }) });
}
function HeaderName({ title, label, onRename }) {
  const [typing2, setTyping] = useState31(false);
  const words2 = useRef37(null);
  const box = useRef37(null);
  const back = useRef37(false);
  useEffect24(() => {
    const el = box.current;
    if (typing2 && el) {
      el.focus({ preventScroll: true });
      el.setSelectionRange(el.value.length, el.value.length);
    } else if (back.current) {
      back.current = false;
      words2.current?.focus();
    }
  }, [typing2]);
  if (typing2) {
    return /* @__PURE__ */ jsx50("span", { className: "ad-page-header__rename", onBlur: () => setTyping(false), children: /* @__PURE__ */ jsx50(
      InlineEdit,
      {
        ref: box,
        value: title,
        ariaLabel: label,
        className: "ad-page-header__name-box",
        onCommit: (next) => {
          if (next) onRename(next);
        },
        onKeyDown: (e) => {
          if (e.key !== "Enter" && e.key !== "Escape") return;
          back.current = true;
          if (e.key === "Escape" && e.currentTarget.value === title) {
            e.preventDefault();
            e.stopPropagation();
            e.currentTarget.blur();
          }
        }
      }
    ) });
  }
  return /* @__PURE__ */ jsx50(
    "span",
    {
      ref: words2,
      role: "button",
      tabIndex: 0,
      className: "ad-page-header__rename",
      title: label,
      onClick: () => setTyping(true),
      onKeyDown: (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setTyping(true);
        }
      },
      children: title
    }
  );
}
function TrailMenu({ label, items, ariaLabel }) {
  const [open, setOpen] = useState31(false);
  const at = useRef37(null);
  const toggle = () => setOpen((o) => !o);
  return /* @__PURE__ */ jsxs43(Fragment26, { children: [
    /* @__PURE__ */ jsxs43(
      "span",
      {
        ref: at,
        role: "button",
        tabIndex: 0,
        className: cx("ad-page-header__step", "ad-page-header__step--menu", open && "ad-page-header__step--open"),
        title: label,
        "aria-label": ariaLabel ? `${ariaLabel}: ${label}` : void 0,
        "aria-haspopup": "menu",
        "aria-expanded": open,
        onClick: toggle,
        onKeyDown: (e) => {
          if (e.key === "Enter" || e.key === " " || e.key === "ArrowDown") {
            e.preventDefault();
            setOpen(true);
          }
        },
        children: [
          /* @__PURE__ */ jsx50("span", { className: "ad-page-header__step-words", children: label }),
          /* @__PURE__ */ jsx50(Icon, { name: "caret-down", size: "sm" })
        ]
      }
    ),
    /* @__PURE__ */ jsx50(Menu, { open, onClose: () => setOpen(false), anchor: at, ariaLabel: ariaLabel ?? label, items })
  ] });
}
function HeaderActions({ groupProps, ...rest }) {
  return /* @__PURE__ */ jsx50(ToolbarTray, { size: "header", ariaLabel: groupProps?.["aria-label"], groupProps, ...rest });
}
function HeaderHost({ ariaLabel, bug, apps, channel, me }) {
  const [open, setOpen] = useState31(false);
  const face = useRef37(null);
  const meLabel = me?.label ?? "Your account";
  const [look, setLook] = useAppearance({ storageKey: me?.appearanceKey ?? "ads.appearance" });
  const al = me?.appearanceLabels ?? {};
  const own = (me?.items ?? []).filter((e) => e.id !== "appearance");
  const heads = own.findIndex((e) => e.kind !== "heading" && e.kind !== "title");
  const at = heads < 0 ? own.length : heads;
  const rest = own.slice(at);
  const meItems = [
    ...own.slice(0, at),
    {
      kind: "choice",
      id: "appearance",
      ariaLabel: al.appearance ?? "Appearance",
      value: look,
      onChange: (v) => setLook(v),
      options: [{ value: "light", label: al.light ?? "Light" }, { value: "dark", label: al.dark ?? "Dark" }, { value: "system", label: al.system ?? "System" }]
    },
    ...rest.length && rest[0].kind !== "separator" ? [{ kind: "separator", id: "__ads-appearance-sep" }] : [],
    ...rest
  ];
  return /* @__PURE__ */ jsxs43("div", { role: "group", "aria-label": ariaLabel, className: "ad-header-host", children: [
    bug && /* @__PURE__ */ jsx50(ButtonSizeScope, { size: "bar", children: /* @__PURE__ */ jsx50(IconButton, { label: bug.label, onClick: bug.onPress, children: bug.icon == null ? /* @__PURE__ */ jsx50(Icon, { job: "bug", size: "md" }) : typeof bug.icon === "string" ? slotIcon(bug.icon, { size: "md" }) : bug.icon }) }),
    apps && /* @__PURE__ */ jsx50("div", { className: "ad-header-actions", children: /* @__PURE__ */ jsx50(HeaderPick, { ...apps }) }),
    channel && /* @__PURE__ */ jsx50("div", { className: "ad-header-actions", children: /* @__PURE__ */ jsx50(HeaderPick, { ...channel }) }),
    me && /* @__PURE__ */ jsxs43(Fragment26, { children: [
      /* @__PURE__ */ jsx50(Tooltip, { text: meLabel, children: /* @__PURE__ */ jsx50("button", { ref: face, type: "button", className: "ad-header-host__me", "aria-label": meLabel, "aria-haspopup": "menu", "aria-expanded": open, onClick: () => setOpen((o) => !o), children: /* @__PURE__ */ jsx50(Avatar, { name: me.name, src: me.src, size: "sm", decorative: true }) }) }),
      /* @__PURE__ */ jsx50(Menu, { open, onClose: () => setOpen(false), anchor: face, ariaLabel: meLabel, items: meItems })
    ] })
  ] });
}
function Tabs({ tabs, value, onChange, ariaLabel, numbered = true, panelId, className }) {
  const list = useRef37(null);
  const base = useId18();
  const at = tabs.findIndex((t) => t.id === value);
  const onKeyDown2 = (e) => {
    let n = null;
    if (e.key === "ArrowRight") n = (at + 1) % tabs.length;
    else if (e.key === "ArrowLeft") n = (at - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") n = 0;
    else if (e.key === "End") n = tabs.length - 1;
    if (n == null) return;
    e.preventDefault();
    onChange(tabs[n].id);
    requestAnimationFrame(() => list.current?.querySelectorAll('[role="tab"]')[n]?.focus());
  };
  return /* @__PURE__ */ jsx50("div", { ref: list, role: "tablist", "aria-label": ariaLabel, onKeyDown: onKeyDown2, className: cx("ad-tabs", className), children: tabs.map((t, i) => /* @__PURE__ */ jsxs43("button", { type: "button", role: "tab", id: `${base}-${t.id}`, "aria-selected": t.id === value, "aria-controls": panelId?.(t.id), tabIndex: t.id === value ? 0 : -1, onClick: () => onChange(t.id), className: "ad-tab", children: [
    numbered && /* @__PURE__ */ jsx50("span", { className: "ad-tab__numeral", children: String(i + 1).padStart(2, "0") }),
    t.label
  ] }, t.id)) });
}

// src/components/Settings/Settings.tsx
import { Children as Children3, forwardRef as forwardRef11, isValidElement as isValidElement5, useState as useState32 } from "react";
import { jsx as jsx51, jsxs as jsxs44 } from "react/jsx-runtime";
function SettingsLayout({ nav, title, children, className }) {
  return /* @__PURE__ */ jsxs44("div", { className: cx("ad-settings", className), children: [
    nav,
    /* @__PURE__ */ jsxs44("div", { className: "ad-settings__pane", children: [
      title != null && /* @__PURE__ */ jsx51("h2", { className: "ad-settings__title ad-type-title", children: title }),
      children
    ] })
  ] });
}
function SettingsNav({ children, ariaLabel }) {
  const out = [];
  let run = [];
  const flush = () => {
    if (run.length) {
      out.push(/* @__PURE__ */ jsx51("ul", { className: "ad-side__list", children: run.map((c, i) => /* @__PURE__ */ jsx51("li", { children: c }, i)) }, `l${out.length}`));
      run = [];
    }
  };
  Children3.forEach(children, (c) => {
    if (isValidElement5(c) && c.type === SettingsNavItem) run.push(c);
    else if (c != null && c !== false) {
      flush();
      out.push(c);
    }
  });
  flush();
  return /* @__PURE__ */ jsx51("nav", { className: "ad-side ad-page-list ad-page-list--inline", "aria-label": ariaLabel, children: out });
}
function SettingsNavItem({ icon, face, label, current, onSelect }) {
  return /* @__PURE__ */ jsxs44("button", { type: "button", className: "ad-side__item", "aria-current": current ? "page" : void 0, onClick: onSelect, children: [
    (face || icon) && /* @__PURE__ */ jsx51("span", { className: "ad-side__icon", "aria-hidden": "true", children: face ? /* @__PURE__ */ jsx51(Avatar, { name: face.name, src: face.src, decorative: true }) : slotIcon(icon) }),
    /* @__PURE__ */ jsx51("span", { className: "ad-menu__label ad-clamp-line", children: label })
  ] });
}
function SettingRow(props) {
  return /* @__PURE__ */ jsx51(FieldRow, { ...props, look: "setting" });
}
function SettingParams({ children, className, ...rest }) {
  return /* @__PURE__ */ jsx51("div", { ...rest, className: cx("ad-setting-params", className), children });
}
function AccessRow({ face, name, className, ...rest }) {
  return /* @__PURE__ */ jsx51(FieldRow, { ...rest, label: /* @__PURE__ */ jsxs44("span", { className: "ad-setting__name", children: [
    face,
    name
  ] }), look: "setting", className });
}
var SettingsList = forwardRef11(function SettingsList2({ title, help, end, ariaLabel, children, empty, adds, addsRef, collapsed, onToggle, className, ...rest }, ref) {
  const [shutOwn, setShutOwn] = useState32(false);
  const shut = collapsed ?? shutOwn;
  const rows = Children3.toArray(children).length > 0;
  const name = ariaLabel ?? (typeof title === "string" ? title : "List");
  return /* @__PURE__ */ jsx51(
    Section,
    {
      ...rest,
      ref,
      className: cx("ad-settings-list", className),
      density: "compact",
      title,
      help,
      end,
      collapsible: true,
      collapsed: shut,
      onToggle: () => {
        setShutOwn(!shut);
        onToggle?.();
      },
      children: /* @__PURE__ */ jsxs44("div", { className: "ad-settings-list__body", children: [
        rows ? /* @__PURE__ */ jsx51(List, { ariaLabel: name, children }) : empty ? /* @__PURE__ */ jsx51(EmptyState, { sentence: empty }) : null,
        adds != null && /* @__PURE__ */ jsx51("div", { ref: addsRef, className: "ad-settings-list__adds", children: adds })
      ] })
    }
  );
});

// src/components/Warnings/Warnings.tsx
import { forwardRef as forwardRef12, useId as useId20, useLayoutEffect as useLayoutEffect16, useRef as useRef38, useState as useState33 } from "react";
import { Fragment as Fragment27, jsx as jsx52, jsxs as jsxs45 } from "react/jsx-runtime";
function AlertsFloat({ open, onClose, anchor, ariaLabel = "Alerts", id, children }) {
  return /* @__PURE__ */ jsx52(Popover, { open, onClose, anchor, placement: "drop", width: "wide", ariaLabel, noClose: true, id, className: "ad-alerts-float", children: /* @__PURE__ */ jsx52("div", { role: "list", "aria-label": ariaLabel, className: "ad-alert-list", children }) });
}
function AlertsLine({ alerts, label = "Alerts", snoozeLabel = "Snooze", pillLabel = (p, n) => `${n} priority ${p}`, priorityLabel = (p) => `Priority ${p}`, defaultOpen = false, open, onOpenChange, className }) {
  const [own, setOwn] = useState33(defaultOpen);
  const isOpen = open ?? own;
  const box = useRef38(null);
  const listId = useId20();
  if (!alerts.length) return null;
  const counts = [1, 2, 3, 4].map((p) => [p, alerts.filter((a) => a.priority === p).length]);
  const set = (next) => {
    setOwn(next);
    onOpenChange?.(next);
  };
  return /* @__PURE__ */ jsxs45("div", { ref: box, className: cx("ad-alerts-line", className), children: [
    /* @__PURE__ */ jsx52(AlertBarHead, { open: isOpen, onToggle: () => set(!isOpen), label, counts, pillLabel, controls: listId }),
    /* @__PURE__ */ jsx52(AlertsFloat, { open: isOpen, onClose: () => set(false), anchor: box, ariaLabel: label, id: listId, children: alerts.map((a) => /* @__PURE__ */ jsx52(
      AlertRow,
      {
        priority: a.priority,
        priorityLabel: priorityLabel(a.priority),
        sentence: a.sentence,
        number: a.number,
        actions: a.action && /* @__PURE__ */ jsx52(Button, { onClick: a.action.onSelect, children: a.action.label }),
        onSnooze: a.onSnooze,
        snoozeLabel
      },
      a.id
    )) })
  ] });
}
var strip2 = (h) => {
  if (!h) return {};
  const { className: _c, style: _s, ...rest } = h;
  return rest;
};
function AlertBarHead({ open, onToggle, label = "Alerts", counts, pillLabel = (p, n) => `${n} priority ${p}`, controls, headProps }) {
  const shown = [...counts].filter(([, n]) => n > 0).sort(([a], [b]) => a - b);
  return /* @__PURE__ */ jsxs45("button", { ...strip2(headProps), type: "button", className: "ad-alert-bar__head", "aria-expanded": open, "aria-controls": controls, onClick: onToggle, children: [
    /* @__PURE__ */ jsx52(Icon, { name: open ? "caret-down" : "caret-right", size: "sm", className: "ad-alert-bar__caret" }),
    /* @__PURE__ */ jsx52("span", { className: "ad-alert-bar__word", children: label }),
    shown.map(([p, n]) => /* @__PURE__ */ jsx52(CountPill, { priority: p, count: n, label: pillLabel(p, n) }, p))
  ] });
}
function AlertList({ children, id, hidden, ariaLabel, listProps }) {
  return /* @__PURE__ */ jsx52("div", { ...strip2(listProps), id, hidden, role: "list", "aria-label": ariaLabel, className: "ad-alert-list", children });
}
function AlertRow({ priority, priorityLabel = `Priority ${priority}`, sentence, detail, number, actions, go, onSnooze, snoozeLabel = "Snooze", onDismiss, dismissLabel = "Dismiss", end, details, children, rowProps, muted, grip }) {
  const line = /* @__PURE__ */ jsxs45(Fragment27, { children: [
    /* @__PURE__ */ jsx52("span", { className: "ad-alert__grip", children: grip && /* @__PURE__ */ jsx52(Grip, {}) }),
    /* @__PURE__ */ jsx52(CountPill, { priority, label: priorityLabel }),
    /* @__PURE__ */ jsxs45("span", { className: "ad-alert__sentence", children: [
      sentence,
      detail != null && /* @__PURE__ */ jsx52("span", { className: "ad-alert__detail", children: detail })
    ] }),
    /* @__PURE__ */ jsxs45("span", { className: "ad-alert__info", children: [
      number != null && number !== "" && /* @__PURE__ */ jsx52("span", { className: "ad-alert__number ad-note-data", children: number }),
      details && /* @__PURE__ */ jsx52(ButtonSizeScope, { size: "row", children: /* @__PURE__ */ jsx52(IconButton, { ...strip2(details.hooks), label: details.open ? details.hideLabel ?? "Hide details" : details.showLabel ?? "Show details", "aria-expanded": details.open, "aria-controls": details.controls, onClick: details.onToggle, children: /* @__PURE__ */ jsx52(Icon, { job: "info", fill: details.open }) }) })
    ] }),
    /* @__PURE__ */ jsx52("span", { className: "ad-alert__actions", children: /* @__PURE__ */ jsxs45(ButtonSizeScope, { size: "row", children: [
      actions,
      go && /* @__PURE__ */ jsx52(Button, { ...strip2(go.hooks), title: go.tip, onClick: go.onSelect, children: go.label })
    ] }) }),
    /* @__PURE__ */ jsx52("span", { className: "ad-alert__snooze", children: onSnooze && /* @__PURE__ */ jsx52(ButtonSizeScope, { size: "row", children: /* @__PURE__ */ jsx52(IconButton, { label: snoozeLabel, onClick: onSnooze, children: /* @__PURE__ */ jsx52(Icon, { job: "snooze" }) }) }) }),
    /* @__PURE__ */ jsx52("span", { className: "ad-alert__dismiss", children: onDismiss && /* @__PURE__ */ jsx52(ButtonSizeScope, { size: "row", children: /* @__PURE__ */ jsx52(IconButton, { label: dismissLabel, onClick: onDismiss, children: /* @__PURE__ */ jsx52(Icon, { job: "x" }) }) }) }),
    /* @__PURE__ */ jsx52("span", { className: "ad-alert__end", children: end != null && /* @__PURE__ */ jsx52(ButtonSizeScope, { size: "row", children: end }) }),
    /* @__PURE__ */ jsx52("span", { className: "ad-alert__go", children: go && !go.fixes && /* @__PURE__ */ jsx52("span", { "aria-hidden": "true", className: "ad-alert__go-mark", onClick: go.onSelect, children: /* @__PURE__ */ jsx52(Icon, { job: "chevron-right", size: "sm" }) }) })
  ] });
  const box = useRef38(null);
  const [narrow, setNarrow] = useState33(false);
  useLayoutEffect16(() => {
    const el = box.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const check = () => setNarrow(el.getBoundingClientRect().width < tokenPx("--w-card", 420));
    check();
    const ro = new ResizeObserver(check);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const look = cx("ad-alert", muted && "ad-alert--muted");
  if (children == null || children === false) return /* @__PURE__ */ jsx52("div", { ...strip2(rowProps), ref: box, role: "listitem", "data-narrow": narrow || void 0, className: look, children: line });
  return /* @__PURE__ */ jsxs45("div", { ...strip2(rowProps), role: "listitem", className: "ad-alert-item", children: [
    /* @__PURE__ */ jsx52("div", { ref: box, "data-narrow": narrow || void 0, className: look, children: line }),
    /* @__PURE__ */ jsx52("div", { className: "ad-alert__under", children })
  ] });
}
function CountPill({ priority, count, label }) {
  return /* @__PURE__ */ jsxs45("span", { className: cx("ad-count-pill", `ad-count-pill--p${priority}`), children: [
    /* @__PURE__ */ jsxs45("span", { "aria-hidden": label ? true : void 0, children: [
      "P",
      priority,
      count != null && ` ${count}`
    ] }),
    label && /* @__PURE__ */ jsx52("span", { className: "ad-sr", children: label })
  ] });
}
var Bell = forwardRef12(function Bell2({ unread, label = "Notifications", unreadLabel = "unread", className, onPointerEnter, onPointerLeave, onFocus, onBlur, ...rest }, ref) {
  const { hover: tip, node } = useQuietTip(label);
  return /* @__PURE__ */ jsxs45(Fragment27, { children: [
    /* @__PURE__ */ jsxs45(
      "button",
      {
        ref,
        type: "button",
        ...rest,
        "aria-label": unread ? `${label}, ${unreadLabel}` : label,
        className: cx("ad-icon-button", "ad-icon-button--md", "ad-bell", className),
        "data-unread": unread || void 0,
        onPointerEnter: (e) => {
          onPointerEnter?.(e);
          tip.onPointerEnter(e);
        },
        onPointerLeave: (e) => {
          onPointerLeave?.(e);
          tip.onPointerLeave(e);
        },
        onFocus: (e) => {
          onFocus?.(e);
          tip.onFocus(e);
        },
        onBlur: (e) => {
          onBlur?.(e);
          tip.onBlur();
        },
        children: [
          /* @__PURE__ */ jsx52(Icon, { name: "bell" }),
          unread && /* @__PURE__ */ jsx52(UnreadDot, { className: "ad-bell__unread", label: unreadLabel })
        ]
      }
    ),
    node
  ] });
});
function NotificationList({ days, unreadLabel = "Unread" }) {
  return /* @__PURE__ */ jsx52("div", { className: "ad-notifications", children: days.map((d) => /* @__PURE__ */ jsxs45("section", { className: "ad-notifications__day", children: [
    /* @__PURE__ */ jsx52(DayHeading, { words: { name: d.name, date: d.date } }),
    d.items.map((n) => {
      const body = /* @__PURE__ */ jsxs45(Fragment27, { children: [
        n.unread ? /* @__PURE__ */ jsx52(UnreadDot, { className: "ad-notification__unread", label: unreadLabel }) : /* @__PURE__ */ jsx52("span", { className: "ad-notification__read" }),
        n.face && /* @__PURE__ */ jsx52("span", { className: "ad-notification__face", children: n.face }),
        /* @__PURE__ */ jsx52("span", { className: "ad-notification__sentence", children: n.sentence }),
        /* @__PURE__ */ jsx52("span", { className: "ad-notification__time ad-note-data", children: n.time })
      ] });
      return n.onOpen ? /* @__PURE__ */ jsx52("button", { type: "button", className: "ad-notification", onClick: n.onOpen, children: body }, n.id) : /* @__PURE__ */ jsx52("div", { className: "ad-notification", children: body }, n.id);
    })
  ] }, d.id)) });
}

// src/components/Warnings/Notice.tsx
import { jsx as jsx53, jsxs as jsxs46 } from "react/jsx-runtime";
function Notice({ tone = "neutral", text, action, onDismiss, dismissLabel = "Dismiss", className, ...rest }) {
  return /* @__PURE__ */ jsxs46("div", { ...rest, className: cx("ad-notice", className), role: tone === "problem" ? "alert" : "status", "data-tone": tone, children: [
    /* @__PURE__ */ jsx53(Dot, { tone }),
    /* @__PURE__ */ jsx53("span", { className: "ad-notice__text", children: text }),
    /* @__PURE__ */ jsxs46(ButtonSizeScope, { size: "bar", children: [
      action && /* @__PURE__ */ jsx53(Button, { className: "ad-notice__action", onClick: action.onClick, children: action.label }),
      onDismiss && /* @__PURE__ */ jsx53(IconButton, { label: dismissLabel, className: "ad-notice__dismiss", onClick: onDismiss, children: /* @__PURE__ */ jsx53(Icon, { job: "x" }) })
    ] })
  ] });
}

// src/components/Board/Board.tsx
import { useRef as useRef39 } from "react";
import { jsx as jsx54, jsxs as jsxs47 } from "react/jsx-runtime";
function Board({ children, ariaLabel, className }) {
  const ref = useRef39(null);
  useScrollFade(ref);
  return /* @__PURE__ */ jsx54("div", { ref, className: cx("ad-board", className), role: "region", "aria-label": ariaLabel, children });
}
function BoardLane({ title, mark, onTitle, titleLabel, children, className }) {
  return /* @__PURE__ */ jsxs47("section", { className: cx("ad-board-lane", className), children: [
    /* @__PURE__ */ jsxs47("h3", { className: "ad-board-lane__heading", children: [
      mark,
      onTitle ? /* @__PURE__ */ jsx54("button", { type: "button", className: "ad-board-lane__name ad-board-lane__name--press", "aria-label": titleLabel, onClick: onTitle, children: title }) : /* @__PURE__ */ jsx54("span", { className: "ad-board-lane__name", children: title })
    ] }),
    /* @__PURE__ */ jsx54("div", { className: "ad-board-lane__cards", children })
  ] });
}
function BoardCardMeta({ date, icon, face, code: code2, marks, role, deliverable }) {
  return /* @__PURE__ */ jsxs47("div", { className: "ad-board-lane__card-meta", children: [
    date,
    icon && /* @__PURE__ */ jsx54("span", { "aria-hidden": "true", className: "ad-board-lane__card-icon", children: slotIcon(icon, { size: "sm" }) }),
    marks && /* @__PURE__ */ jsx54("span", { className: "ad-board-lane__card-marks", children: marks }),
    role && /* @__PURE__ */ jsx54("span", { className: "ad-row__fact ad-board-lane__card-fact", title: String(role), children: /* @__PURE__ */ jsx54("span", { className: "ad-board-lane__card-fact-word", children: String(role) }) }),
    deliverable && /* @__PURE__ */ jsxs47("span", { className: "ad-row__fact ad-board-lane__card-fact ad-board-lane__card-fact--cut", title: String(deliverable), children: [
      /* @__PURE__ */ jsx54(Icon, { job: "kind-deliverable", size: "sm" }),
      /* @__PURE__ */ jsx54("span", { className: "ad-board-lane__card-fact-word", children: String(deliverable) })
    ] }),
    code2 && /* @__PURE__ */ jsx54("span", { className: "ad-board-lane__card-code", children: code2 }),
    face && /* @__PURE__ */ jsx54("span", { className: "ad-board-lane__card-face", children: face })
  ] });
}
function DropLine() {
  return /* @__PURE__ */ jsx54("div", { className: "ad-drop-line", "aria-hidden": "true" });
}

// src/components/Splitter/Splitter.tsx
import { useRef as useRef40 } from "react";
import { Fragment as Fragment28, jsx as jsx55, jsxs as jsxs48 } from "react/jsx-runtime";
function Splitter({ main, side, size, onResize, min = 0, max = Number.POSITIVE_INFINITY, at = "end", scrollPanes = true, label, divider, onReset, className }) {
  const box = useRef40(null);
  const clamp = (n) => Math.max(min, Math.min(max, Math.round(n)));
  const onPointerDown2 = (e) => {
    const el = e.currentTarget;
    el.setPointerCapture(e.pointerId);
    const startX = e.clientX;
    const startSize = size;
    const move = (ev) => onResize(clamp(startSize + (at === "end" ? startX - ev.clientX : ev.clientX - startX)));
    const up = () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
  };
  const onKeyDown2 = (e) => {
    const step = e.shiftKey ? 40 : 8;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      onResize(clamp(size + (at === "end" ? step : -step)));
    }
    if (e.key === "ArrowRight") {
      e.preventDefault();
      onResize(clamp(size + (at === "end" ? -step : step)));
    }
    if (e.key === "Home") {
      e.preventDefault();
      onResize(clamp(min));
    }
    if (e.key === "End" && Number.isFinite(max)) {
      e.preventDefault();
      onResize(clamp(max));
    }
    if (e.key === "Enter" && onReset) {
      e.preventDefault();
      onReset();
    }
  };
  const handle = /* @__PURE__ */ jsx55(
    "div",
    {
      role: "separator",
      tabIndex: 0,
      "aria-label": label,
      "aria-orientation": "vertical",
      "aria-valuenow": size,
      "aria-valuemin": min,
      "aria-valuemax": Number.isFinite(max) ? max : void 0,
      className: "ad-splitter__divider",
      onPointerDown: onPointerDown2,
      onKeyDown: onKeyDown2,
      onDoubleClick: onReset ? (e) => {
        e.preventDefault();
        onReset();
      } : void 0
    }
  );
  return /* @__PURE__ */ jsxs48("div", { ref: box, className: cx("ad-splitter", `ad-splitter--${at}`, !scrollPanes && "ad-splitter--page-scroll", divider === "gap" && "ad-splitter--gap", className), style: { ["--ad-split"]: `${size}px` }, children: [
    at === "start" && /* @__PURE__ */ jsxs48(Fragment28, { children: [
      /* @__PURE__ */ jsx55("div", { className: "ad-splitter__side", children: side }),
      handle
    ] }),
    /* @__PURE__ */ jsx55("div", { className: "ad-splitter__main", children: main }),
    at === "end" && /* @__PURE__ */ jsxs48(Fragment28, { children: [
      handle,
      /* @__PURE__ */ jsx55("div", { className: "ad-splitter__side", children: side })
    ] })
  ] });
}

// src/components/Splitter/SidePanel.tsx
import { useId as useId21, useLayoutEffect as useLayoutEffect17, useRef as useRef41 } from "react";
import { jsx as jsx56, jsxs as jsxs49 } from "react/jsx-runtime";
function SidePanel({ title, help, onMore, moreOpen, onClose, toolbar, children, labels: l = {}, className, ...rest }) {
  const L = { more: `More: ${title}`, close: `Close ${title}`, ...l };
  const titleId = useId21();
  const own = useRef41(null);
  const opener = useRef41(null);
  useLayoutEffect17(() => {
    const was = document.activeElement;
    if (was && was !== document.body && !own.current?.contains(was)) opener.current = was;
  }, []);
  const close = () => {
    const back = opener.current;
    onClose?.();
    requestAnimationFrame(() => {
      if (back?.isConnected) back.focus();
    });
  };
  return /* @__PURE__ */ jsxs49("section", { ...rest, ref: own, className: cx("ad-side-panel", className), "aria-labelledby": titleId, children: [
    /* @__PURE__ */ jsxs49("div", { className: "ad-side-panel__head", children: [
      /* @__PURE__ */ jsx56("h2", { id: titleId, className: "ad-side-panel__title", children: title }),
      help && /* @__PURE__ */ jsx56(Help, { text: help }),
      (onMore || onClose) && /* @__PURE__ */ jsx56("span", { className: "ad-side-panel__end", children: /* @__PURE__ */ jsxs49(ButtonSizeScope, { size: "bar", children: [
        onMore && /* @__PURE__ */ jsx56(IconButton, { label: L.more, "aria-haspopup": "menu", "aria-expanded": !!moreOpen, active: moreOpen, onClick: (e) => onMore(e.currentTarget), children: /* @__PURE__ */ jsx56(Icon, { job: "more" }) }),
        onClose && /* @__PURE__ */ jsx56(IconButton, { label: L.close, onClick: close, children: /* @__PURE__ */ jsx56(Icon, { job: "x" }) })
      ] }) })
    ] }),
    toolbar != null && /* @__PURE__ */ jsx56("div", { className: "ad-side-panel__tools", children: toolbar }),
    /* @__PURE__ */ jsx56("div", { className: "ad-side-panel__body", tabIndex: 0, role: "region", "aria-labelledby": titleId, children })
  ] });
}

// src/components/Columns/Columns.tsx
import { jsx as jsx57, jsxs as jsxs50 } from "react/jsx-runtime";
function Columns({ main, side, sideWidth = "card", className }) {
  return /* @__PURE__ */ jsxs50("div", { className: cx("ad-columns", `ad-columns--${sideWidth}`, className), children: [
    /* @__PURE__ */ jsx57("div", { className: "ad-columns__main", children: main }),
    /* @__PURE__ */ jsx57("div", { className: "ad-columns__side", children: side })
  ] });
}

// src/components/Table/sortRows.ts
import { isValidElement as isValidElement6 } from "react";
function cellText(node) {
  if (node == null || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(cellText).join("");
  if (isValidElement6(node)) {
    const props = node.props;
    const inside = cellText(props.children);
    if (inside.trim()) return inside;
    for (const k of ["name", "value", "label", "title"]) {
      const v = props[k];
      if (typeof v === "string" || typeof v === "number") return String(v);
    }
  }
  return "";
}
function figureOf(words2) {
  const digits = words2.replace(/[−–]/g, "-").replace(/[^0-9.\-]/g, "");
  if (!/[0-9]/.test(digits)) return null;
  const n = Number(digits);
  return Number.isFinite(n) ? n : null;
}
var words = new Intl.Collator(void 0, { numeric: true, sensitivity: "base" });
var keyOf = (v) => {
  if (v == null) return null;
  if (v instanceof Date) return Number.isNaN(v.getTime()) ? null : v.getTime();
  if (typeof v === "number") return Number.isNaN(v) ? null : v;
  return v.trim() === "" ? null : v.trim();
};
var compare = (a, b) => {
  if (typeof a === "number" && typeof b === "number") return a - b;
  if (typeof a === "number") return -1;
  if (typeof b === "number") return 1;
  return words.compare(a, b);
};
function sortRows(rows, value, direction, depth, group) {
  const sign = direction === "ascending" ? 1 : -1;
  const order = (a, b) => {
    if (a.key == null || b.key == null) return a.key == null && b.key == null ? a.at - b.at : a.key == null ? 1 : -1;
    return sign * compare(a.key, b.key) || a.at - b.at;
  };
  const keyed = rows.map((row, at) => ({ row, at, key: keyOf(value(row)) }));
  const under = (run) => {
    if (!depth) return [...run].sort(order).map((k) => k.row);
    const roots = [];
    const open = [];
    for (const k of run) {
      const d = depth(k.row);
      while (open.length && open[open.length - 1].d >= d) open.pop();
      const n = { k, kids: [] };
      (open.length ? open[open.length - 1].n.kids : roots).push(n);
      open.push({ d, n });
    }
    const flat = (nodes) => [...nodes].sort((a, b) => order(a.k, b.k)).flatMap((n) => [n.k.row, ...flat(n.kids)]);
    return flat(roots);
  };
  const out = [];
  for (let i = 0; i < keyed.length; ) {
    const g = group?.(keyed[i].row);
    let j = i + 1;
    while (j < keyed.length && group?.(keyed[j].row) === g) j++;
    out.push(...under(keyed.slice(i, j)));
    i = j;
  }
  return out;
}

// src/components/Table/Table.tsx
import { useLayoutEffect as useLayoutEffect19, useRef as useRef44, useState as useState36 } from "react";

// src/components/Timeline/Timeline.tsx
import { useEffect as useEffect25, useLayoutEffect as useLayoutEffect18, useRef as useRef42, useState as useState34 } from "react";
import { Fragment as Fragment29, jsx as jsx58, jsxs as jsxs51 } from "react/jsx-runtime";
var strip3 = (h) => {
  if (!h) return {};
  const { className: _c, style: _s, ...rest } = h;
  return rest;
};
function Envelope({ side }) {
  const curve = "M0 100 C 80 100, 20 0, 100 0";
  return /* @__PURE__ */ jsxs51("svg", { className: `ad-bar__envelope ad-bar__envelope--${side}`, "data-travel-ramp": side, viewBox: "0 0 100 100", preserveAspectRatio: "none", "aria-hidden": "true", children: [
    /* @__PURE__ */ jsx58("path", { className: "ad-bar__envelope-shade", d: `${curve} L0 0 Z` }),
    /* @__PURE__ */ jsx58("path", { d: curve, vectorEffect: "non-scaling-stroke" })
  ] });
}
function Bar({ code: code2, travel, dim, day: dayGiven, billing, label, unconfirmed, deal, backup, color, stripe, selected, ghost, startLabel, endLabel, lead, children, thin, labelOutside, onOpen: onOpenGiven, ends, barProps, labelInset, labelHidden, late, dense, fade, fadeStart, fadeEnd, onCramped, detail, suffix, className, style }) {
  const onOpen = ghost ? void 0 : onOpenGiven;
  const asButton = !!onOpen && !ends;
  const Tag = asButton ? "button" : "div";
  const hue = useHue(color);
  const hooks = strip3(barProps);
  const kind = useNamedColour(stripe);
  const paint = { ...barColour(color, hue), ...kind ? { "--ad-stripe": kind } : {} };
  const plain = !thin && !code2;
  const day = code2 ? dayGiven ?? (travel ? "travel" : dim ? "dark" : void 0) : void 0;
  const root = useRef42(null);
  const [cramped, setCramped] = useState34(false);
  const [suffixFits, setSuffixFits] = useState34(true);
  const [suffixText, setSuffixText] = useState34("");
  const [nameGone, setNameGone] = useState34(false);
  const [leadGone, setLeadGone] = useState34(false);
  const tell2 = useRef42(onCramped);
  tell2.current = onCramped;
  useLayoutEffect18(() => {
    const el = root.current;
    if (!el) return;
    const measure = () => {
      const n = el.querySelector(".ad-bar__label > .ad-bar__name");
      if (n) {
        const c = n.scrollWidth > n.clientWidth + 1;
        setCramped(c);
        tell2.current?.(c);
      }
      const words2 = el.querySelector(".ad-bar__words");
      const wn = words2?.querySelector(".ad-bar__name");
      if (words2 && wn) {
        const stub = parseFloat(getComputedStyle(el).getPropertyValue("--space-6")) || 24;
        setNameGone(wn.scrollWidth > words2.clientWidth + 1 && words2.clientWidth < stub);
      }
      const lab2 = el.querySelector(".ad-bar__label");
      if (lab2) {
        const room = lab2.clientWidth, need = [...lab2.children].filter((c) => !c.classList.contains("ad-bar__words") && !c.classList.contains("ad-bar__name") && !c.classList.contains("ad-bar__suffix")).reduce((w, c) => w + c.getBoundingClientRect().width, 0);
        setLeadGone(need > room + 1);
      }
      const tail2 = lab2?.querySelector(".ad-bar__suffix");
      if (lab2 && tail2) {
        setSuffixText(tail2.textContent?.trim() ?? "");
        const fixed = Array.from(lab2.children).filter((child) => !child.classList.contains("ad-bar__words") && !child.classList.contains("ad-bar__name") && child !== tail2);
        const gap = parseFloat(getComputedStyle(lab2).columnGap) || 0;
        const reserved = fixed.reduce((width, child) => width + child.getBoundingClientRect().width, 0) + gap * (fixed.length + 1);
        setSuffixFits(tail2.scrollWidth + reserved <= lab2.clientWidth + 1);
      }
    };
    measure();
    document.fonts?.ready.then(measure).catch(() => {
    });
    const ro = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(measure);
    ro?.observe(el);
    const lab = el.querySelector(".ad-bar__label");
    if (lab) ro?.observe(lab);
    const tail = el.querySelector(".ad-bar__suffix");
    if (tail) ro?.observe(tail);
    return () => ro?.disconnect();
  }, [label, suffix]);
  const clip = labelOutside === "clip";
  const keepIn = !!code2 || labelOutside === "never" || clip;
  const outside = !keepIn && (labelOutside === true || labelOutside === "before" || labelOutside === "after" || cramped);
  const tip = clip && typeof label === "string" && !hooks.title ? [label, detail, suffixText].filter((x) => typeof x === "string" && x).join(" \xB7 ") : keepIn && cramped && typeof label === "string" && !hooks.title ? label : void 0;
  const name = /* @__PURE__ */ jsx58("span", { className: "ad-bar__name", children: label });
  const grip = (side, h) => h && /* @__PURE__ */ jsx58("span", { "aria-hidden": h["aria-label"] ? void 0 : true, ...strip3(h), className: `ad-bar__grip ad-bar__grip--${side}` });
  return /* @__PURE__ */ jsxs51(
    Tag,
    {
      ref: root,
      ...hooks,
      type: asButton ? "button" : void 0,
      role: onOpen && !asButton ? "button" : hooks.role,
      tabIndex: onOpen && !asButton ? 0 : hooks.tabIndex,
      onClick: (e) => {
        hooks.onClick?.(e);
        if (e.target.closest(".ad-bar__grip")) return;
        onOpen?.();
      },
      onKeyDown: (e) => {
        hooks.onKeyDown?.(e);
        if (onOpen && !asButton && e.target === e.currentTarget && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          onOpen();
        }
      },
      "aria-current": selected || void 0,
      "aria-hidden": ghost || void 0,
      title: tip ?? hooks.title,
      className: cx("ad-bar", "ad-striped", code2 && "ad-bar--code", code2 && travel && "ad-bar--travel", code2 && dim && !dayGiven && !billing && "ad-bar--dim", day && `ad-bar--day-${day}`, code2 && billing && billing !== "plain" && `ad-bar--bill-${billing}`, labelOutside === "never" && "ad-bar--keep-in", clip && "ad-bar--clip", clip && nameGone && "ad-bar--clip-name-gone", labelOutside === "never" && cramped && "ad-bar--name-gone", labelOutside === "before" && "ad-bar--label-before", plain && !!paint["--ad-bar"] && "ad-bar--hued", plain && !unconfirmed && !deal && !backup && "ad-bar--confirmed", unconfirmed && "ad-bar--unconfirmed", deal && "ad-bar--deal", backup && "ad-bar--backup", thin && "ad-bar--thin", outside && "ad-bar--label-outside", selected && "ad-bar--selected", ghost && "ad-bar--ghost", late && "ad-bar--late", dense && "ad-bar--dense", fade && `ad-bar--fade-${fade}`, labelHidden && "ad-bar--label-hidden", leadGone && keepIn && "ad-bar--lead-gone", className),
      style: { ...style, ...paint, ...typeof labelInset === "string" ? { ["--ad-label-in"]: `max(0px, ${labelInset})` } : labelInset ? { ["--ad-label-in"]: `${Math.max(0, labelInset)}px` } : {}, ...fade && fadeStart != null ? { ["--ad-fade-start"]: `${Math.max(0, fadeStart)}px` } : {}, ...fade && fadeEnd != null ? { ["--ad-fade-end"]: `${Math.max(0, fadeEnd)}px` } : {} },
      children: [
        fade && /* @__PURE__ */ jsx58("span", { className: "ad-bar__ground", "aria-hidden": "true" }),
        (fade === "start" || fade === "both") && /* @__PURE__ */ jsx58(Envelope, { side: "start" }),
        (fade === "end" || fade === "both") && /* @__PURE__ */ jsx58(Envelope, { side: "end" }),
        grip("start", ends?.start),
        startLabel && /* @__PURE__ */ jsx58("span", { className: "ad-bar__end ad-bar__end--start", children: startLabel }),
        /* @__PURE__ */ jsxs51("span", { className: "ad-bar__label", children: [
          /* @__PURE__ */ jsx58(DeptGlyph, { hue: color }),
          lead,
          clip ? /* @__PURE__ */ jsxs51("span", { className: "ad-bar__words", children: [
            name,
            detail != null && /* @__PURE__ */ jsx58("span", { className: "ad-bar__detail", children: detail })
          ] }) : name,
          suffix != null && /* @__PURE__ */ jsx58("span", { className: "ad-bar__suffix", "aria-hidden": suffixFits ? void 0 : true, children: suffix })
        ] }),
        children,
        outside && /* @__PURE__ */ jsx58("span", { className: "ad-bar__outside", children: name }),
        endLabel && /* @__PURE__ */ jsx58("span", { className: "ad-bar__end ad-bar__end--end", children: endLabel }),
        grip("end", ends?.end)
      ]
    }
  );
}
var measureCtx = null;
function longestWord(m) {
  const text = m.textContent ?? "";
  if (!text || typeof document === "undefined") return 0;
  measureCtx ?? (measureCtx = document.createElement("canvas").getContext("2d"));
  if (!measureCtx) return 0;
  measureCtx.font = getComputedStyle(m).font;
  return text.split(/[\s\/\-]+/).reduce((w, word) => Math.max(w, measureCtx.measureText(word).width), 0);
}
var BESIDE_LINES_WIDE = 8;
var BESIDE_LINES_MIN = 3;
var measuring;
function measurer() {
  if (measuring === void 0) measuring = typeof document !== "undefined" ? document.createElement("canvas").getContext?.("2d") ?? null : null;
  return measuring;
}
function cueNumber(words2) {
  const m = /^([A-Za-z]?\d+(?:[.-]\d+)*[A-Za-z]?)(?=\s|\||$)[\s|·:–-]*\S?/.exec(words2);
  return m && { number: m[1], more: m[0], word: m[0] + (/^\S*/.exec(words2.slice(m[0].length))?.[0] ?? "") };
}
function CueBlock({ name, meta, time, picture, pictures, media: mediaGiven, mediaLabel = "Has pictures or videos", stripe, selected, split, ghost, dim, ends, blockProps, style }) {
  const hooks = strip3(blockProps);
  const { drawn, free } = useFreeColour(stripe);
  const media = !!mediaGiven && !!pictures;
  const root = useRef42(null);
  const [lines, setLines] = useState34(null);
  const [beside, setBeside] = useState34(false);
  const [only, setOnly] = useState34(null);
  useLayoutEffect18(() => {
    const el = root.current;
    if (!el) return;
    const read2 = () => {
      const m = el.querySelector(".ad-cue-block__meta");
      const nm = el.querySelector(".ad-cue-block__name");
      const top = el.querySelector(":scope > .ad-cue-block__top");
      const lhName = nm ? parseFloat(getComputedStyle(nm).lineHeight) || 0 : 0;
      const nameWants = () => {
        if (!nm || !lhName) return 1;
        nm.style.setProperty("--ad-cue-name-lines", "none");
        const n2 = Math.max(1, Math.round(nm.offsetHeight / lhName));
        nm.style.setProperty("--ad-cue-name-lines", "1");
        return n2;
      };
      let roomFull = 0, wideFull = false, over = 0;
      let picTake = 0, sideRoom = 0;
      if (pictures === "show" && nm && top) {
        const cs = getComputedStyle(el), ts = getComputedStyle(top);
        const MIN_PIC = 16;
        const hair = parseFloat(cs.getPropertyValue("--space-hair")) || 2;
        const lhMeta = m ? parseFloat(getComputedStyle(m).lineHeight) || 0 : 0;
        const empty = picture == null || picture === false;
        const inner = el.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
        const need = parseFloat(cs.paddingTop) + parseFloat(ts.paddingTop) + (lhName || nm.offsetHeight) + parseFloat(ts.paddingBottom) + hair + parseFloat(cs.paddingBottom);
        const full = Math.floor(el.clientHeight - need);
        const tall = !empty && full >= MIN_PIC && inner >= MIN_PIC;
        el.style.setProperty("--ad-cue-pic-fill", `${Math.max(0, full)}px`);
        el.toggleAttribute("data-pic-on", tall);
        const picW = tall && m && lhMeta > 0 ? el.querySelector(":scope > .ad-cue-block__picture")?.offsetWidth ?? 0 : 0;
        const room2 = picW > 0 ? inner - picW - (parseFloat(cs.getPropertyValue("--space-2")) || 8) : 0;
        if (m && room2 >= Math.max(lhMeta * BESIDE_LINES_MIN, longestWord(m))) sideRoom = room2;
        el.toggleAttribute("data-pic-side", sideRoom > 0);
        if (sideRoom > 0) el.style.setProperty("--ad-cue-pic-w", `${picW}px`);
        if (tall) picTake = full;
      } else {
        el.removeAttribute("data-pic-on");
        el.removeAttribute("data-pic-side");
      }
      const words2 = (nm?.textContent ?? "").trim();
      const num = cueNumber(words2);
      let gone = false, clip = false;
      const judge = () => {
        gone = false;
        clip = false;
        const ctx2 = nm && words2 ? measurer() : null;
        if (!nm || !ctx2) return;
        ctx2.font = getComputedStyle(nm).font;
        const w = nm.clientWidth + 0.5, whole = ctx2.measureText(words2).width;
        if (w >= whole) return;
        if (num) {
          gone = w < ctx2.measureText(`${num.more}\u2026`).width;
          return;
        }
        gone = w < ctx2.measureText(words2.split(/\s+/)[0]).width;
        clip = !gone && w < ctx2.measureText(`${[...words2].slice(0, 2).join("").trimEnd()}\u2026`).width;
      };
      if (nm && nm.parentElement === top && top?.querySelector(":scope > .ad-cue-block__time")) {
        el.removeAttribute("data-time-gone");
        judge();
        el.toggleAttribute("data-time-gone", gone || clip);
      } else el.removeAttribute("data-time-gone");
      if (nm) {
        const ctx2 = measurer();
        el.removeAttribute("data-name-tight");
        el.removeAttribute("data-name-clip");
        nm.style.setProperty("--ad-cue-name-lines", "none");
        let tight = nm.scrollWidth > nm.clientWidth + 1;
        nm.style.setProperty("--ad-cue-name-lines", "1");
        if (ctx2 && !tight) {
          ctx2.font = getComputedStyle(nm).font;
          tight = (nm.textContent ?? "").split(/\s+/).some((w) => w && ctx2.measureText(w).width > nm.clientWidth + 0.5);
        }
        el.toggleAttribute("data-name-tight", tight);
      }
      if (nm && top && !pictures) {
        const cs = getComputedStyle(el), ts = getComputedStyle(top);
        const picMaxFull = el.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom) - parseFloat(ts.paddingTop) - parseFloat(ts.paddingBottom) - (lhName || nm.offsetHeight) - (parseFloat(cs.getPropertyValue("--space-hair")) || 2);
        const picEl = top.querySelector(":scope > .ad-cue-block__picture");
        let picMax = picMaxFull;
        if (picMaxFull > 0 && picEl) {
          const lhMeta = m ? parseFloat(getComputedStyle(m).lineHeight) || 0 : 0;
          picEl.style.setProperty("--ad-cue-pic-h", `${Math.max(0, Math.floor(picMaxFull))}px`);
          const timeElNow = top.querySelector(":scope > .ad-cue-block__time");
          const gapNow = parseFloat(getComputedStyle(top).columnGap) || 0;
          roomFull = top.clientWidth - picEl.offsetWidth - (timeElNow?.offsetWidth ?? 0) - gapNow * 2;
          over = Math.max(0, picEl.offsetHeight - Math.floor(picMaxFull));
          wideFull = !!m && lhMeta > 0 && roomFull >= lhMeta * BESIDE_LINES_WIDE;
          if (!wideFull) {
            const MIN_PIC_H = Math.max((lhMeta || lhName) * 2.5, 40);
            const MIN_PIC_NAME = Math.max(lhName * 1.25, 20);
            const nameExtra = lhName > 0 ? Math.max(0, Math.min(nameWants() - 1, Math.floor((picMaxFull - MIN_PIC_NAME) / lhName))) : 0;
            const budget = Math.max(0, picMaxFull - nameExtra * lhName - MIN_PIC_H);
            let descLines = 0;
            if (m && lhMeta > 0) {
              const lw = longestWord(m);
              if (lw > 0 && lw <= top.clientWidth) descLines = Math.min(2, Math.floor(budget / lhMeta));
            }
            picMax = picMaxFull - nameExtra * lhName - descLines * lhMeta;
          }
        }
        picEl?.style.setProperty("--ad-cue-pic-h", `${Math.max(0, Math.floor(picMax - over))}px`);
      }
      let nameLines = 1;
      if (nm && lhName > 0) {
        const wants = nameWants();
        const hair = parseFloat(getComputedStyle(el).getPropertyValue("--space-hair")) || 2;
        const besideNow = !!nm.parentElement?.classList.contains("ad-cue-block__beside");
        const pic3 = top?.querySelector(":scope > .ad-cue-block__picture");
        const room2 = besideNow ? pic3?.offsetHeight ?? 0 : el.clientHeight - nm.offsetTop - (parseFloat(getComputedStyle(el).paddingBottom) || 0) - hair - (pictures && top ? parseFloat(getComputedStyle(top).paddingBottom) || 0 : 0) - picTake;
        nameLines = el.hasAttribute("data-name-tight") ? 1 : Math.max(1, Math.min(wants, Math.floor((room2 + 0.5) / lhName)));
        const words3 = nm.textContent ?? "", num2 = nameLines === 1 ? cueNumber(words3) : null, ctx2 = num2 ? measurer() : null;
        if (num2 && ctx2) {
          ctx2.font = getComputedStyle(nm).font;
          if (ctx2.measureText(num2.word === words3 ? words3 : `${num2.word}\u2026`).width > nm.clientWidth + 0.5) el.setAttribute("data-name-tight", "");
        }
        nm.style.setProperty("--ad-cue-name-lines", String(nameLines));
      }
      judge();
      el.toggleAttribute("data-name-gone", gone);
      el.toggleAttribute("data-name-clip", clip);
      let alone = null;
      const ctx = gone && num && nm ? measurer() : null;
      const marked = media && !el.hasAttribute("data-pic-on");
      if (ctx && num && nm) {
        const cs = getComputedStyle(el), token = (n2, or) => parseFloat(cs.getPropertyValue(n2)) || or;
        const font = getComputedStyle(nm).font, past = el.clientWidth - (parseFloat(getComputedStyle(el, "::before").width) || 4);
        ctx.font = font;
        if (ctx.measureText(num.number).width <= past - token("--space-1", 4)) alone = { number: num.number, small: false, top: nm.offsetTop, mark: null };
        else {
          ctx.font = font.replace(/[\d.]+px/, `${token("--text-xs", 12)}px`);
          if (ctx.measureText(num.number).width <= past - token("--space-hair", 2)) alone = { number: num.number, small: true, top: nm.offsetTop, mark: null };
        }
        if (marked && alone) {
          const icon = token("--icon-sm", 14), edge = alone.small ? token("--space-hair", 2) : token("--space-1", 4);
          const wide2 = ctx.measureText(num.number).width;
          const tall = alone.top + (lhName || nm.offsetHeight) + icon + token("--space-hair", 2);
          alone.mark = icon + token("--space-1", 4) + wide2 <= past - edge ? "before" : icon <= past - token("--space-hair", 2) && tall <= el.clientHeight ? "under" : null;
        }
      }
      setOnly((p) => p?.number === alone?.number && p?.small === alone?.small && p?.top === alone?.top && p?.mark === alone?.mark ? p : alone);
      if (!m || !nm || !top) {
        setLines(null);
        setBeside(false);
        return;
      }
      const lh = parseFloat(getComputedStyle(m).lineHeight) || 0;
      const pic2 = top.querySelector(":scope > .ad-cue-block__picture");
      const room = roomFull;
      const wide = !!pic2 && wideFull;
      setBeside((p) => p === wide ? p : wide);
      let n = 0;
      if (sideRoom > 0) n = lh > 0 ? Math.max(0, Math.floor((picTake + 0.5) / lh)) : 0;
      else if (wide) {
        n = pic2 && lh > 0 ? Math.max(0, Math.floor((pic2.offsetHeight - nm.offsetHeight + 0.5) / lh)) : 0;
      } else {
        const paddingBottom = parseFloat(getComputedStyle(el).paddingBottom) || 0;
        const spaceHair = parseFloat(getComputedStyle(el).getPropertyValue("--space-hair")) || 2;
        const above = pictures ? top.offsetTop + top.offsetHeight : nm.offsetTop + nm.offsetHeight;
        const available = el.clientHeight - above - paddingBottom - spaceHair - picTake;
        n = lh > 0 ? Math.max(0, Math.floor(available / lh)) : 0;
      }
      const across = sideRoom > 0 ? sideRoom : wide ? room : top.clientWidth;
      if (n > 0 && longestWord(m) > across) n = 0;
      setLines((p) => p === n ? p : n);
    };
    read2();
    document.fonts?.ready.then(read2).catch(() => {
    });
    const ro = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(read2);
    ro?.observe(el);
    const pic = el.querySelector(".ad-cue-block__picture");
    if (pic) ro?.observe(pic);
    return () => ro?.disconnect();
  }, [meta, picture, pictures, media, time, name, beside]);
  const grip = (side, h) => h && /* @__PURE__ */ jsx58("span", { role: h["aria-label"] ? "button" : void 0, "aria-hidden": h["aria-label"] ? void 0 : true, ...strip3(h), className: `ad-bar__grip ad-bar__grip--${side}` });
  const title = /* @__PURE__ */ jsx58("span", { className: "ad-cue-block__name", children: name });
  const mark = (read2) => /* @__PURE__ */ jsx58("span", { className: "ad-cue-block__media", role: read2 ? "img" : void 0, "aria-label": read2 ? mediaLabel : void 0, children: /* @__PURE__ */ jsx58(Icon, { job: "picture", size: "sm" }) });
  const desc = meta != null && meta !== "" && /* @__PURE__ */ jsx58("span", { className: cx("ad-cue-block__meta", beside && "ad-cue-block__meta--beside"), "data-gone": lines === 0 ? "" : void 0, "data-one-line": (lines ?? 1) === 1 ? "" : void 0, style: lines ? { ["--ad-cue-lines"]: lines } : void 0, children: meta });
  return /* @__PURE__ */ jsx58(
    "div",
    {
      ref: root,
      ...hooks,
      "aria-current": selected || void 0,
      "aria-hidden": ghost || void 0,
      "data-coloured": drawn ? "" : void 0,
      "data-free": free || void 0,
      "data-pictures": pictures,
      "data-split": split ? "" : void 0,
      className: cx("ad-cue-block", selected && "ad-cue-block--selected", ghost && "ad-cue-block--ghost", dim && "ad-cue-block--dim"),
      style: { ...style, ...drawn ? { ["--ad-stripe"]: drawn } : {} },
      children: !ghost && /* @__PURE__ */ jsxs51(Fragment29, { children: [
        /* @__PURE__ */ jsxs51("span", { className: "ad-cue-block__top", children: [
          media && mark(true),
          pictures ? title : picture != null && picture !== false ? /* @__PURE__ */ jsx58("span", { className: "ad-cue-block__picture", children: picture }) : /* @__PURE__ */ jsx58("span", {}),
          beside && /* @__PURE__ */ jsxs51("span", { className: "ad-cue-block__beside", children: [
            title,
            desc
          ] }),
          time != null && time !== "" && /* @__PURE__ */ jsx58("span", { className: "ad-cue-block__time", children: /* @__PURE__ */ jsx58(DataText, { small: true, dim: true, children: time }) })
        ] }),
        !beside && !pictures && title,
        !beside && desc,
        pictures === "show" && picture != null && picture !== false && /* @__PURE__ */ jsx58("span", { className: "ad-cue-block__picture", children: picture }),
        only && /* @__PURE__ */ jsxs51("span", { className: cx("ad-cue-block__number", only.small && "ad-cue-block__number--small", only.mark && `ad-cue-block__number--mark-${only.mark}`), "aria-hidden": "true", style: { top: only.top }, children: [
          only.mark === "before" && mark(false),
          only.number,
          only.mark === "under" && mark(false)
        ] }),
        grip("start", ends?.start),
        grip("end", ends?.end)
      ] })
    }
  );
}
function BarMarker({ kind, at, due, today, done, labels: l = {} }) {
  const late = kind === "review" && !done && due instanceof Date && today instanceof Date && daysBetween(today, due) < 0;
  const word = kind === "review" ? l.review ?? "Review date" : l.deadline ?? "Deadline";
  const label = late ? `${word} ${l.passed ?? "passed"}` : word;
  return /* @__PURE__ */ jsx58("span", { className: cx("ad-bar-marker", late && "ad-bar-marker--late"), style: { left: `clamp(calc(var(--icon-md) / 2), ${Math.max(0, Math.min(1, at)) * 100}%, calc(100% - var(--icon-md) / 2))` }, role: "img", "aria-label": label, title: label, children: /* @__PURE__ */ jsx58(Icon, { name: kind === "review" ? "eye" : "paper-plane-tilt", fill: true }) });
}
function DeliverableBar({ parts, ...props }) {
  if (!parts) return /* @__PURE__ */ jsx58(DeliverableRow, { ...props });
  const { expanded, label } = props;
  const clamp = (n) => Math.max(0, Math.min(1, Number.isFinite(n) ? n : 0));
  return /* @__PURE__ */ jsxs51("div", { className: "ad-deliverable-group", children: [
    /* @__PURE__ */ jsx58(DeliverableRow, { ...props, expandable: true }),
    expanded && /* @__PURE__ */ jsx58("div", { className: "ad-deliverable__parts", role: "list", "aria-label": typeof label === "string" ? label : void 0, children: parts.map((p) => {
      const from = clamp(p.start);
      const to = Math.max(from, clamp(p.end));
      return /* @__PURE__ */ jsx58("div", { role: "listitem", className: "ad-deliverable__part", children: /* @__PURE__ */ jsx58("div", { className: "ad-deliverable__part-span", style: { marginLeft: `${from * 100}%`, width: `${(to - from) * 100}%` }, children: /* @__PURE__ */ jsx58(Bar, { thin: true, label: String(p.label), children: p.markers.map((m, i) => /* @__PURE__ */ jsx58(BarMarker, { ...m }, i)) }) }) }, p.id);
    }) })
  ] });
}
function DeliverableRow({ lead, status, showStatus, statusLabel, markers: given, expandable, expanded, onToggle, toggleLabel = "Show parts", className, ...bar }) {
  const done = status === "good";
  const row = useRef42(null);
  const [marksOff, setMarksOff] = useState34(null);
  const onCramped = (c) => {
    const width = row.current?.clientWidth ?? 0;
    if (c && marksOff === null && given.length) setMarksOff(width);
  };
  useLayoutEffect18(() => {
    const el = row.current;
    if (!el || marksOff === null || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => {
      if (el.clientWidth > marksOff + 1) setMarksOff(null);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [marksOff]);
  const markers = marksOff === null ? given : [];
  const ats = markers.map((m) => Math.max(0, Math.min(1, m.at))).sort((a, b) => a - b);
  const leading = ats.filter((a) => a < LEAD_AT).length;
  const cap2 = ats.find((a) => a >= LEAD_AT);
  const style = {
    ...bar.style,
    ...leading ? { ["--ad-label-in"]: `calc(var(--icon-md) * ${leading} + var(--space-2))` } : {},
    ...cap2 !== void 0 ? { ["--ad-label-max"]: `calc(${(cap2 * 100).toFixed(2)}% - var(--icon-md) - var(--space-2) - var(--space-2) * 2)` } : {}
  };
  return /* @__PURE__ */ jsxs51("div", { ref: row, className: cx("ad-deliverable", expandable && "ad-deliverable--expandable", marksOff !== null && "ad-deliverable--no-marks", className), style, children: [
    expandable && /* @__PURE__ */ jsx58(ButtonSizeScope, { size: "row", children: /* @__PURE__ */ jsx58(IconButton, { className: "ad-deliverable__caret", "aria-expanded": !!expanded, label: toggleLabel, onClick: onToggle, children: /* @__PURE__ */ jsx58(Icon, { name: "caret-right", size: "sm", className: cx("ad-deliverable__chevron", expanded && "ad-is-open") }) }) }),
    /* @__PURE__ */ jsx58(Bar, { ...bar, style: void 0, onCramped, lead: /* @__PURE__ */ jsxs51(Fragment29, { children: [
      showStatus ? /* @__PURE__ */ jsx58("span", { role: "img", "aria-label": statusLabel, className: "ad-deliverable__status", children: /* @__PURE__ */ jsx58(Dot, { tone: status }) }) : /* @__PURE__ */ jsx58("span", { className: "ad-sr", children: statusLabel }),
      lead
    ] }), children: markers.map((m, i) => /* @__PURE__ */ jsx58(BarMarker, { done, ...m }, i)) })
  ] });
}
var LEAD_AT = 0.12;
function Lanes({ children, marks, ariaLabel, nameWidth, lines, fill, fillWithin, className }) {
  const box = useRef42(null);
  const room = useRef42(null);
  useFill(fill ? room : null, fillWithin);
  const [fit, setFit] = useState34(null);
  useLayoutEffect18(() => {
    const el = box.current;
    if (!el || nameWidth !== "fit") return;
    const measure = () => {
      let w = 0;
      el.querySelectorAll(".ad-lane__name").forEach((n) => {
        const pad2 = parseFloat(getComputedStyle(n).paddingRight) || 0;
        const kid = n.firstElementChild;
        w = Math.max(w, (kid ? kid.scrollWidth : n.scrollWidth - pad2) + pad2);
      });
      setFit((was) => was === Math.ceil(w) ? was : Math.ceil(w));
    };
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  });
  const lanes = /* @__PURE__ */ jsxs51("div", { ref: box, className: cx("ad-lanes", lines && "ad-lanes--lines", className), role: ariaLabel ? "group" : void 0, "aria-label": ariaLabel, style: fit != null ? { ["--ad-lane-name"]: `${fit}px` } : void 0, children: [
    children,
    marks && /* @__PURE__ */ jsx58("div", { className: "ad-lanes__marks", "aria-hidden": "true", children: marks })
  ] });
  return fill ? /* @__PURE__ */ jsx58("div", { ref: room, className: "ad-lanes-fill", tabIndex: 0, children: lanes }) : lanes;
}
function scrollParentOf(el) {
  for (let p = el.parentElement; p; p = p.parentElement) {
    const oy = getComputedStyle(p).overflowY;
    if ((oy === "auto" || oy === "scroll") && p.clientHeight > 0) return p;
  }
  return document.scrollingElement || document.documentElement;
}
function useFill(ref, within) {
  useLayoutEffect18(() => {
    const el = ref?.current;
    if (!el) return;
    const sp = scrollParentOf(el);
    const root = sp === document.scrollingElement || sp === document.documentElement;
    let raf = 0;
    const after = (stop) => {
      let sum = 0;
      for (let n = el; n && n !== stop && n !== sp; n = n.parentElement) {
        const foot = n.getBoundingClientRect().bottom - 1;
        for (let sib = n.nextElementSibling; sib; sib = sib.nextElementSibling) {
          const cs = getComputedStyle(sib);
          if (cs.position === "absolute" || cs.position === "fixed" || sib.getBoundingClientRect().top < foot) continue;
          sum += sib.offsetHeight + (parseFloat(cs.marginTop) || 0) + (parseFloat(cs.marginBottom) || 0);
        }
        const pp = n.parentElement;
        if (pp) {
          const ps = getComputedStyle(pp);
          sum += (parseFloat(ps.paddingBottom) || 0) + (parseFloat(ps.borderBottomWidth) || 0);
        }
      }
      return sum;
    };
    const fit = () => {
      raf = 0;
      const floor = 4 * (parseFloat(getComputedStyle(el).getPropertyValue("--h-row")) || 0);
      const top = el.getBoundingClientRect().top - (root ? 0 : sp.getBoundingClientRect().top) + sp.scrollTop;
      const view = root ? window.innerHeight : sp.clientHeight;
      let h = Math.floor(view - top - after(sp));
      const page = within?.current;
      if (h < floor && page && page.contains(el)) h = Math.floor(view - (el.getBoundingClientRect().top - page.getBoundingClientRect().top) - after(page));
      h = Math.max(floor, h);
      if (Math.abs((parseFloat(el.style.maxHeight) || 0) - h) > 1) el.style.maxHeight = `${h}px`;
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(fit);
    };
    fit();
    window.addEventListener("resize", schedule);
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(schedule) : null;
    ro?.observe(root ? document.body : sp);
    if (!root && sp.firstElementChild) ro?.observe(sp.firstElementChild);
    return () => {
      window.removeEventListener("resize", schedule);
      ro?.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, [ref, within]);
}
function Lane({ name, children, tall, wash, nameFill, dragging, heading, compact, laneProps }) {
  const { className: _c, style: _s, ...hooks } = laneProps ?? {};
  const { drawn } = useFreeColour(wash);
  const was = useRef42(dragging);
  const [settling, setSettling] = useState34(false);
  useEffect25(() => {
    if (was.current && !dragging) setSettling(true);
    if (dragging) setSettling(false);
    was.current = dragging;
  }, [dragging]);
  return /* @__PURE__ */ jsxs51(
    "div",
    {
      ...hooks,
      className: cx("ad-lane", tall && "ad-lane--tall", tall === "share" && "ad-lane--share", drawn && "ad-lane--washed", nameFill && "ad-lane--name-fill", heading && "ad-lane--heading", compact && "ad-lane--compact"),
      style: drawn ? { ["--ad-wash"]: drawn } : void 0,
      "data-dragging": dragging || void 0,
      "data-settling": settling || void 0,
      onAnimationEnd: settling ? () => setSettling(false) : void 0,
      children: [
        /* @__PURE__ */ jsx58("div", { className: "ad-lane__name", children: heading ? /* @__PURE__ */ jsx58(ButtonSizeScope, { size: "row", children: name }) : name }),
        /* @__PURE__ */ jsx58("div", { className: "ad-lane__chart", children })
      ]
    }
  );
}
function Milestone({ label, past, unconfirmed, opening, ariaLabel, onOpen, selected, color }) {
  const Tag = onOpen ? "button" : "span";
  const hue = useHue(color);
  return /* @__PURE__ */ jsxs51(Tag, { type: onOpen ? "button" : void 0, onClick: onOpen, "aria-label": ariaLabel, "aria-current": selected || void 0, className: cx("ad-milestone", past && "ad-milestone--past", unconfirmed && "ad-milestone--unconfirmed", selected && "ad-milestone--selected"), children: [
    opening ? /* @__PURE__ */ jsx58("span", { className: "ad-milestone__burst", "aria-hidden": "true", children: "\u2733" }) : /* @__PURE__ */ jsx58("span", { className: "ad-milestone__diamond ad-diamond", "aria-hidden": "true", style: hue ? { ["--ad-diamond"]: hue } : void 0 }),
    label != null && label !== "" && /* @__PURE__ */ jsx58("span", { className: "ad-milestone__label", children: label })
  ] });
}
function TodayLine({ cap: cap2 = true, word, style, label = "Today", look }) {
  const wordRef = useRef42(null);
  useEffect25(() => {
    const w = wordRef.current;
    if (!w) return;
    let host = w.parentElement;
    while (host && !host.querySelector(".ad-ruler")) host = host.parentElement;
    if (!host) return;
    const read2 = () => {
      const b = w.getBoundingClientRect();
      for (const d of host.querySelectorAll(".ad-ruler__day")) {
        d.removeAttribute("data-under-today");
        const r = d.getBoundingClientRect();
        if (r.right > b.left && r.left < b.right && r.bottom > b.top && r.top < b.bottom) d.setAttribute("data-under-today", "");
      }
    };
    read2();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(read2) : null;
    ro?.observe(host);
    window.addEventListener("resize", read2);
    return () => {
      ro?.disconnect();
      window.removeEventListener("resize", read2);
    };
  }, [word, style?.left]);
  return /* @__PURE__ */ jsxs51("div", { className: cx("ad-today", look === "playhead" && "ad-today--playhead"), style, role: "img", "aria-label": label, "data-collision-ok": "line", children: [
    word && /* @__PURE__ */ jsx58("span", { ref: wordRef, className: "ad-today__word", "aria-hidden": "true", children: word }),
    cap2 && look !== "playhead" && /* @__PURE__ */ jsx58(RegMark, {})
  ] });
}
function RegMark() {
  return /* @__PURE__ */ jsxs51("svg", { className: "ad-regmark", viewBox: "0 0 16 16", "aria-hidden": "true", "data-collision-ok": "", children: [
    /* @__PURE__ */ jsx58("circle", { cx: "8", cy: "8", r: "5", fill: "none", stroke: "currentColor", strokeWidth: "1" }),
    /* @__PURE__ */ jsx58("path", { d: "M8 0v16M0 8h16", stroke: "currentColor", strokeWidth: "1" })
  ] });
}
function PastHatch({ style, away }) {
  return /* @__PURE__ */ jsx58("div", { className: away ? "ad-past ad-past--away" : "ad-past", style, "aria-hidden": "true" });
}
function Clash({ children, className }) {
  return /* @__PURE__ */ jsx58("div", { className: cx("ad-clash", className), children });
}
function OverMark({ left, width, amount, label, "aria-label": ariaLabel, markProps }) {
  const hooks = strip3(markProps);
  const read2 = ariaLabel ?? (typeof label === "string" ? label : void 0);
  const shade = Number.isFinite(amount) ? Math.min(1, Math.max(0, amount)) : void 0;
  return /* @__PURE__ */ jsx58(
    "span",
    {
      role: read2 ? "img" : void 0,
      "aria-hidden": read2 ? void 0 : true,
      title: typeof label === "string" && label ? label : read2,
      ...hooks,
      "aria-label": read2,
      className: "ad-over-mark",
      style: { left: `${Number.isFinite(left) ? left : 0}px`, width: `${Math.max(1, Number.isFinite(width) ? width : 1)}px`, ...shade != null ? { ["--ad-over"]: shade } : {} }
    }
  );
}
var px = (n, min = 0) => `${Math.max(min, Number.isFinite(n) ? n : min)}px`;
function DragBand({ left, width, inLane }) {
  return /* @__PURE__ */ jsx58("span", { "aria-hidden": "true", className: cx("ad-drag-band", inLane && "ad-drag-band--lane"), style: { left: px(left), width: px(width, 1) } });
}
function SelectBox({ left, top, width, height }) {
  return /* @__PURE__ */ jsx58("span", { "aria-hidden": "true", className: "ad-select-box", style: { left: px(left), top: px(top), width: px(width), height: px(height) } });
}
function GroupBand({ children, bandProps }) {
  return /* @__PURE__ */ jsx58("div", { ...strip3(bandProps), className: "ad-group-band", children });
}
function GroupBandName({ children, sub }) {
  return /* @__PURE__ */ jsxs51("span", { className: "ad-group-band__name", children: [
    /* @__PURE__ */ jsx58("span", { className: "ad-group-band__title", children }),
    sub != null && /* @__PURE__ */ jsx58("span", { className: "ad-group-band__sub", children: sub })
  ] });
}
function LaneWash({ left, width, colour, edge, label, unconfirmed }) {
  const { drawn } = useFreeColour(colour);
  return /* @__PURE__ */ jsx58(
    "span",
    {
      "aria-hidden": "true",
      "data-coloured": drawn ? true : void 0,
      className: cx("ad-lane-wash", drawn && String(colour).startsWith("project-") && "ad-lane-wash--project", edge && "ad-lane-wash--edge", edge && unconfirmed && "ad-lane-wash--unconfirmed"),
      style: { left: px(left), width: px(width, 1), ...drawn ? { ["--ad-wash"]: drawn } : {} },
      children: edge && label && /* @__PURE__ */ jsx58("span", { className: "ad-lane-wash__label", children: label })
    }
  );
}
function PresenceSwatch({ colour, away }) {
  const c = useNamedColour(colour);
  return /* @__PURE__ */ jsx58("span", { "aria-hidden": "true", className: cx("ad-chart-key__presence", away && "ad-chart-key__presence--away"), style: c ? { ["--ad-where"]: c } : void 0 });
}
function OffscreenStart({ date, side = "start" }) {
  return side === "end" ? /* @__PURE__ */ jsxs51("span", { className: "ad-offscreen ad-note-data ad-offscreen--end", children: [
    date,
    " ",
    /* @__PURE__ */ jsx58("span", { "aria-hidden": "true", children: ">" })
  ] }) : /* @__PURE__ */ jsxs51("span", { className: "ad-offscreen ad-note-data", children: [
    /* @__PURE__ */ jsx58("span", { "aria-hidden": "true", children: "<" }),
    " ",
    date
  ] });
}
var KEY_MARKS = /* @__PURE__ */ new Set(["confirmed", "hatched", "deal", "backup", "clash", "moment", "target"]);
function ChartKey({ items, ariaLabel = "Key", columns }) {
  const cols = columns && columns > 0 ? Math.floor(columns) : void 0;
  return /* @__PURE__ */ jsx58("div", { className: cx("ad-chart-key", cols !== void 0 && "ad-chart-key--columns"), style: cols ? { "--ad-key-columns": cols } : void 0, role: "group", "aria-label": ariaLabel, children: items.map((it, i) => {
    const swatch = typeof it.mark === "string" && KEY_MARKS.has(it.mark) ? /* @__PURE__ */ jsx58("span", { "aria-hidden": "true", className: `ad-chart-key__swatch ad-chart-key__swatch--${it.mark}` }) : it.mark && typeof it.mark === "object" && "code" in it.mark ? (() => {
      const m = it.mark;
      return /* @__PURE__ */ jsx58("span", { "aria-hidden": "true", className: cx("ad-bar", "ad-bar--code", "ad-chart-key__code", m.day && `ad-bar--day-${m.day}`, m.day === "travel" && "ad-bar--travel", m.billing && m.billing !== "plain" && `ad-bar--bill-${m.billing}`), children: m.code });
    })() : it.mark && typeof it.mark === "object" && "part" in it.mark ? (() => {
      const c = projectPillHue(it.mark.part);
      return /* @__PURE__ */ jsx58("span", { "aria-hidden": "true", className: "ad-chart-key__part ad-chart-part", style: c ? { "--ad-part": c } : void 0 });
    })() : it.mark && typeof it.mark === "object" && "presence" in it.mark ? /* @__PURE__ */ jsx58(PresenceSwatch, { colour: it.mark.presence, away: it.mark.away }) : /* @__PURE__ */ jsx58("span", { "aria-hidden": "true", className: "ad-chart-key__mark", children: it.mark });
    const { className: _c, style: _s, ...hooks } = it.itemProps ?? {};
    return it.onPress ? /* @__PURE__ */ jsxs51("button", { type: "button", ...hooks, className: "ad-chart-key__item ad-chart-key__item--press", onClick: (e) => {
      hooks.onClick?.(e);
      it.onPress();
    }, children: [
      swatch,
      it.label
    ] }, i) : /* @__PURE__ */ jsxs51("span", { ...hooks, className: "ad-chart-key__item", children: [
      swatch,
      it.label
    ] }, i);
  }) });
}
function PartStrip({ parts, duration, at, onSeek, ariaLabel, valueText, labelInset }) {
  const pct = (s) => `${Math.min(Math.max(s, 0), duration) / duration * 100}%`;
  const seekAt = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    onSeek?.(Math.round(Math.min(Math.max((e.clientX - r.left) / r.width, 0), 1) * duration * 10) / 10);
  };
  const onKey = (e) => {
    if (!onSeek) return;
    const now2 = at ?? 0;
    const next = e.key === "ArrowLeft" ? now2 - 5 : e.key === "ArrowRight" ? now2 + 5 : e.key === "Home" ? 0 : e.key === "End" ? duration : null;
    if (next == null) return;
    e.preventDefault();
    onSeek(Math.min(Math.max(next, 0), duration));
  };
  const strip4 = useRef42(null);
  useLayoutEffect18(() => {
    const el = strip4.current;
    if (!el) return;
    const ctx = measurer();
    const check = () => {
      el.setAttribute("data-measuring", "");
      el.querySelectorAll(".ad-part-strip__part").forEach((part) => {
        const block = part.firstElementChild;
        if (!block) return;
        part.removeAttribute("data-cramped");
        part.removeAttribute("data-bare");
        const cs = getComputedStyle(block);
        const pads = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight);
        if (block.scrollWidth > block.clientWidth) part.setAttribute("data-cramped", "");
        const shown = [...block.children].map((c) => c.getBoundingClientRect()).filter((r) => r.width > 0);
        const span = shown.length ? Math.max(...shown.map((r) => r.right)) - Math.min(...shown.map((r) => r.left)) : 0;
        part.style.setProperty("--ad-part-words", `${Math.ceil(Math.max(0, Math.min(span, block.clientWidth - pads)))}px`);
        const words2 = (block.querySelector(".ad-part-strip__name")?.textContent ?? "").trim();
        if (!ctx || !words2 || block.scrollWidth <= block.clientWidth) return;
        ctx.font = cs.font;
        const least = Math.min(ctx.measureText(words2).width, ctx.measureText(`${[...words2].slice(0, 2).join("").trimEnd()}\u2026`).width);
        const room = block.clientWidth - pads;
        if (least > room + 0.5) part.setAttribute("data-bare", "");
      });
      el.removeAttribute("data-measuring");
    };
    check();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(check);
    ro.observe(el);
    return () => ro.disconnect();
  });
  const slider = onSeek ? { role: "slider", tabIndex: 0, "aria-valuemin": 0, "aria-valuemax": duration, "aria-valuenow": at ?? 0, "aria-valuetext": valueText, onPointerDown: seekAt, onKeyDown: onKey } : { role: "img" };
  return /* @__PURE__ */ jsxs51("div", { ref: strip4, ...slider, "aria-label": ariaLabel, className: cx("ad-part-strip", onSeek && "ad-part-strip--seeks", labelInset && "ad-part-strip--inset"), style: labelInset ? { ["--ad-strip-in"]: labelInset } : void 0, children: [
    parts.map((p, i) => (
      // Its start in widths of itself (a % on the block inside is of the part), so the window's edge is found without measuring.
      /* @__PURE__ */ jsx58("span", { className: "ad-part-strip__part", title: p.tip, style: { left: pct(p.start), width: `max(0px, calc(${pct(p.end - p.start)} - var(--space-hair)))`, ...labelInset ? { ["--ad-part-at"]: String(p.end > p.start ? Math.max(p.start, 0) / (p.end - p.start) : 0) } : {} }, children: /* @__PURE__ */ jsxs51(LabelBlock, { colour: p.colour, children: [
        /* @__PURE__ */ jsx58("span", { className: "ad-part-strip__name", children: p.name }),
        p.meta && /* @__PURE__ */ jsx58("span", { className: "ad-part-strip__meta", children: p.meta })
      ] }) }, i)
    )),
    at != null && /* @__PURE__ */ jsx58("span", { className: "ad-part-strip__head", "aria-hidden": "true", "data-collision-ok": "line", style: { left: pct(at) } })
  ] });
}

// src/components/Table/sheet.tsx
import { useEffect as useEffect26, useRef as useRef43, useState as useState35 } from "react";
import { jsx as jsx59 } from "react/jsx-runtime";
var typing = (t) => t instanceof HTMLElement && !!t.closest('input, textarea, select, [contenteditable="true"]');
var ARROWS = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] };
function useSheet(sheet, rowIds, colIds, table) {
  const [fillTo, setFillTo] = useState35(null);
  const anchor = useRef43(null);
  const sel = sheet?.selection ?? null;
  const ri = (id) => rowIds.indexOf(id);
  const ci = (id) => colIds.indexOf(id);
  const boxOf = (r) => {
    if (!r) return null;
    const a = ri(r.from.row), b = ri(r.to.row), c = ci(r.from.col), d = ci(r.to.col);
    if (a < 0 || b < 0 || c < 0 || d < 0) return null;
    return { r0: Math.min(a, b), r1: Math.max(a, b), c0: Math.min(c, d), c1: Math.max(c, d) };
  };
  const box = boxOf(sel);
  const grown = (() => {
    if (!box || !fillTo) return null;
    const r = ri(fillTo.row), c = ci(fillTo.col);
    if (r < 0 || c < 0) return null;
    const dr = r < box.r0 ? box.r0 - r : r > box.r1 ? r - box.r1 : 0;
    const dc = c < box.c0 ? box.c0 - c : c > box.c1 ? c - box.c1 : 0;
    if (!dr && !dc) return null;
    return dr >= dc ? { ...box, r0: Math.min(box.r0, r), r1: Math.max(box.r1, r) } : { ...box, c0: Math.min(box.c0, c), c1: Math.max(box.c1, c) };
  })();
  const cellAt = (r, c) => ({ row: rowIds[r], col: colIds[c] });
  const rangeOf = (b) => ({ from: cellAt(b.r0, b.c0), to: cellAt(b.r1, b.c1) });
  useEffect26(() => {
    if (!sel || !table.current) return;
    const at = document.activeElement;
    if (!(at instanceof HTMLElement) || !table.current.contains(at) || !at.closest("[data-col-id]") || typing(at)) return;
    const next = table.current.querySelector(`[data-row-id="${CSS.escape(sel.from.row)}"][data-col-id="${CSS.escape(sel.from.col)}"]`);
    if (next && next !== at) next.focus({ preventScroll: false });
  }, [sel?.from.row, sel?.from.col]);
  const under = (x, y) => {
    const el = document.elementFromPoint(x, y)?.closest("[data-row-id][data-col-id]");
    return el && table.current?.contains(el) ? { row: el.dataset.rowId, col: el.dataset.colId } : null;
  };
  const follow = (move, done) => {
    const onMove = (e) => {
      const c = under(e.clientX, e.clientY);
      if (c) move(c);
    };
    const onUp = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      done?.();
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  };
  const cellProps = (row, col) => {
    if (!sheet) return {};
    const r = ri(row), c = ci(col);
    const inBox = (b) => !!b && r >= b.r0 && r <= b.r1 && c >= b.c0 && c <= b.c1;
    const edges = (b) => inBox(b) ? [r === b.r0 && "t", r === b.r1 && "b", c === b.c0 && "l", c === b.c1 && "r"].filter(Boolean).join(" ") || "in" : void 0;
    const active = !!sel && sel.from.row === row && sel.from.col === col;
    const here = { row, col };
    return {
      "data-row-id": row,
      "data-col-id": col,
      "data-sel": edges(box),
      "data-fill": grown ? edges(grown) : void 0,
      "aria-selected": inBox(box),
      tabIndex: active || !sel && r === 0 && c === 0 ? 0 : -1,
      onPointerDown: (e) => {
        if (e.button !== 0 || e.target.closest(".ad-table__fill")) return;
        const from = e.shiftKey && sel ? sel.from : here;
        anchor.current = from;
        sheet.onSelect({ from, to: here });
        if (!typing(e.target) && !e.target.closest("button, a")) follow((cell) => sheet.onSelect({ from: anchor.current, to: cell }));
      },
      onKeyDown: (e) => {
        const step = ARROWS[e.key];
        if (step && !typing(e.target) && sel) {
          e.preventDefault();
          const end = e.shiftKey ? sel.to : sel.from;
          const nr = Math.max(0, Math.min(rowIds.length - 1, ri(end.row) + step[0]));
          const nc = Math.max(0, Math.min(colIds.length - 1, ci(end.col) + step[1]));
          const moved = cellAt(nr, nc);
          sheet.onSelect(e.shiftKey ? { from: sel.from, to: moved } : { from: moved, to: moved });
          return;
        }
        if (!typing(e.target)) sheet.onKey?.(e, sel?.from ?? here);
      },
      onCopy: (e) => {
        if (!sheet.onCopy || !sel || typing(e.target)) return;
        e.preventDefault();
        e.clipboardData.setData("text/plain", sheet.onCopy(sel));
      },
      onPaste: (e) => {
        if (!sheet.onPaste || typing(e.target)) return;
        e.preventDefault();
        sheet.onPaste(e.clipboardData.getData("text/plain"), sel?.from ?? here);
      }
    };
  };
  const handleAt = (row, col) => {
    if (!sheet || !box || !sheet.onFill || ri(row) !== box.r1 || ci(col) !== box.c1) return null;
    return /* @__PURE__ */ jsx59(
      "span",
      {
        className: "ad-table__fill",
        role: "button",
        "aria-label": sheet.fillLabel ?? "Fill",
        onPointerDown: (e) => {
          if (e.button !== 0) return;
          e.preventDefault();
          e.stopPropagation();
          let last = null;
          follow((cell) => {
            last = cell;
            setFillTo(cell);
          }, () => {
            setFillTo(null);
            if (!last || !box) return;
            const r = ri(last.row), c = ci(last.col);
            const dr = r < box.r0 ? box.r0 - r : r > box.r1 ? r - box.r1 : 0;
            const dc = c < box.c0 ? box.c0 - c : c > box.c1 ? c - box.c1 : 0;
            if (!dr && !dc) return;
            const down = dr >= dc;
            const target = down ? r > box.r1 ? { ...box, r0: box.r1 + 1, r1: r } : { ...box, r0: r, r1: box.r0 - 1 } : c > box.c1 ? { ...box, c0: box.c1 + 1, c1: c } : { ...box, c0: c, c1: box.c0 - 1 };
            const whole = { r0: Math.min(box.r0, target.r0), r1: Math.max(box.r1, target.r1), c0: Math.min(box.c0, target.c0), c1: Math.max(box.c1, target.c1) };
            sheet.onFill({ source: rangeOf(box), target: rangeOf(target) });
            sheet.onSelect(rangeOf(whole));
          });
        }
      }
    );
  };
  return { cellProps, handleAt };
}

// src/components/Table/Table.tsx
import { Fragment as Fragment30, jsx as jsx60, jsxs as jsxs52 } from "react/jsx-runtime";
var NEAR = 8;
var Arrow = ({ up }) => /* @__PURE__ */ jsx60(SortGlyph, { direction: up ? "ascending" : "descending", size: "sm" });
var sizedByPerson = (width) => !!width && /^[\d.]+px$/.test(width);
var floorOf2 = (columns, ticked, ticks = "calc(var(--check-size) + 2 * var(--space-2))") => `calc(${[...ticked ? [ticks] : [], ...columns.flatMap((c) => {
  const w = c.width ?? c.minWidth;
  return w ? [w] : [];
})].join(" + ") || "100%"})`;
var TICKS = " ticks";
var REST = { id: " rest", label: "", labelHidden: true, movable: false, sortable: false, cell: () => null };
var LEAST = " least";
function NameRow({ on, children }) {
  return on ? /* @__PURE__ */ jsx60("span", { className: "ad-table__name-row", children }) : /* @__PURE__ */ jsx60(Fragment30, { children });
}
function Table({ columns: named, rows: given, rowId, caption, sort, onSort, picked, onPickedChange, onPickAllChange, pickLabel, pickAllLabel = "Pick all", onOpen, opens, openLabel = "Open", rowProps, groupProps, grip, addRow, addToGroup, addAtFoot, striped = true, columnLines, rowTone, group, groups, groupHeading, foldGroups, foldedGroups, onFoldGroup, depth, foldParents, foldedRows, onFoldRow, foldLabel, nameColumn, fixed, density, onInsertRow, onInsertColumn, insertRowLabel = "Insert a row here", insertColumnLabel = "Insert a column here", total, sheet, onMoveColumn, onResizeColumn, zoom, fill, className }) {
  const asked = onOpen && !named.some((c) => c.id === "open") ? [...named, { id: "open", label: openLabel, labelHidden: true, frozen: "end", width: "var(--h-btn)", cell: (r) => opens?.(r) === false ? null : /* @__PURE__ */ jsx60(Icon, { job: "chevron-right", size: "sm", className: "ad-table__arrow ad-glyph-quiet" }) }] : named;
  const holds = !!onResizeColumn && asked.some((c) => sizedByPerson(c.width));
  const [fits, setFits] = useState36(null);
  const own = useRef44({});
  const askedNow = useRef44(asked);
  askedNow.current = asked;
  asked.forEach((c) => {
    if (!sizedByPerson(c.width)) own.current[c.id] = c.width;
  });
  const atEnd = asked[asked.length - 1];
  const rest = holds && fits ? atEnd?.frozen === "end" && !sizedByPerson(atEnd.width) ? atEnd.id : REST.id : void 0;
  const columns = holds && fits ? [...asked.map((c) => c.id === rest ? { ...c, width: void 0, minWidth: c.width ?? c.minWidth } : sizedByPerson(c.width) || fits[c.id] == null ? c : { ...c, width: `${fits[c.id]}px` }), ...rest === REST.id ? [REST] : []] : asked;
  const ticks = holds && fits?.[TICKS] != null ? `${fits[TICKS]}px` : void 0;
  const span = columns.length + (onPickedChange ? 1 : 0);
  const appSorts = sort !== void 0 || onSort !== void 0;
  const [ownSort, setOwnSort] = useState36(null);
  const plain = (c) => typeof c.label === "string" && c.label.trim() !== "" || typeof c.label === "number";
  const sorts = (c) => !c.labelHidden && (appSorts ? !!c.sortable : c.sortable ?? plain(c));
  const by = !appSorts && ownSort ? columns.find((c) => c.id === ownSort.id && sorts(c)) : void 0;
  const sortBy = (c) => (r) => {
    if (c.sortValue) return c.sortValue(r);
    const said = cellText(c.cell(r));
    return c.numeric ? figureOf(said) ?? said : said;
  };
  const rows = by && ownSort ? sortRows(given, sortBy(by), ownSort.direction, depth, group) : given;
  const sheetTable = useRef44(null);
  const { cellProps, handleAt } = useSheet(sheet, sheet ? rows.map(rowId) : [], sheet ? columns.filter((c) => c.id !== "open" && c.id !== REST.id).map((c) => c.id) : [], sheetTable);
  const now2 = appSorts ? sort : by && ownSort ? ownSort : void 0;
  const press = (id) => {
    if (appSorts) {
      onSort?.(id);
      return;
    }
    setOwnSort((was) => was?.id !== id ? { id, direction: "ascending" } : was.direction === "ascending" ? { id, direction: "descending" } : null);
  };
  const ownAt = (at2) => rows === given ? at2 : at2 >= rows.length ? given.length : given.indexOf(rows[at2]);
  const [ownFolded, setOwnFolded] = useState36(() => /* @__PURE__ */ new Set());
  const folded = foldedGroups ?? ownFolded;
  const [ownRows, setOwnRows] = useState36(() => /* @__PURE__ */ new Set());
  const rowsShut = foldedRows ?? ownRows;
  const foldRow = (id) => {
    const shut = !rowsShut.has(id);
    if (!foldedRows) setOwnRows((was) => {
      const next = new Set(was);
      if (shut) next.add(id);
      else next.delete(id);
      return next;
    });
    onFoldRow?.(id, shut);
  };
  let hideBelow = null;
  const foldGroup = (g) => {
    const shut = !folded.has(g);
    if (!foldedGroups) setOwnFolded((was) => {
      const next = new Set(was);
      if (shut) next.add(g);
      else next.delete(g);
      return next;
    });
    onFoldGroup?.(g, shut);
  };
  let lastGroup;
  let stripe = 0;
  const all = rows.length > 0 && rows.every((r) => picked?.has(rowId(r)));
  const nameAt = Math.max(0, nameColumn ? columns.findIndex((c) => c.id === nameColumn) : 0);
  const bare = !onPickedChange && columns.every((c) => c.labelHidden);
  const headRow = useRef44(null);
  const fitsNow = useRef44(false);
  const room = useRef44(0);
  const [held, setHeld] = useState36({});
  const heldKey = columns.filter((c) => c.frozen === "start").map((c) => c.id).join(" ");
  useLayoutEffect19(() => {
    const tr = headRow.current;
    if (!tr || heldKey.split(" ").length < 2) return;
    const measure = () => {
      const next = {};
      let x = 0;
      tr.querySelectorAll("th[data-held]").forEach((th) => {
        next[th.dataset.held] = x;
        x += th.getBoundingClientRect().width;
      });
      setHeld((was) => Object.keys(next).every((k) => was[k] === next[k]) ? was : next);
    };
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const seen2 = new ResizeObserver(measure);
    tr.querySelectorAll("th").forEach((th) => seen2.observe(th));
    return () => seen2.disconnect();
  }, [heldKey, onPickedChange]);
  const firstHeld = columns.find((c) => c.frozen === "start")?.id;
  const lastHeld = [...columns].reverse().find((c) => c.frozen === "start")?.id;
  const endHeld = columns.some((c) => c.frozen === "end");
  const firstEnd = columns.find((c) => c.frozen === "end")?.id;
  const heldClass = (c) => c.id === REST.id ? "ad-table__rest" : c.frozen && cx(`ad-table__frozen--${c.frozen}`, c.id === firstHeld && "ad-table__frozen--first", c.frozen === "start" && c.id === lastHeld && "ad-table__frozen--last", c.frozen === "end" && c.id === firstEnd && "ad-table__frozen--end-first", c.id === rest && "ad-table__frozen--rest");
  const [wide, setWide] = useState36(false);
  useLayoutEffect19(() => {
    const t = sheetTable.current;
    if (!t || !(firstHeld || endHeld) || typeof window === "undefined") return;
    const find = () => {
      let el = t.parentElement;
      while (el && !/(auto|scroll)/.test(getComputedStyle(el).overflowX)) el = el.parentElement;
      return el;
    };
    let sc = find();
    let box = sc ?? document.documentElement;
    let scroller = sc ?? window;
    let edgeOff = 0;
    let endRoom = 0;
    const holder = t.parentElement;
    const measure = (probe = false) => {
      const cs = getComputedStyle(box);
      const edge2 = sc ? sc.getBoundingClientRect().left + sc.clientLeft + parseFloat(cs.paddingLeft || "0") : 0;
      const along = sc ? sc.scrollLeft : window.scrollX;
      const inset = Math.max(0, Math.round(t.getBoundingClientRect().left + along - edge2));
      t.style.setProperty("--ad-held-in", `${inset}px`);
      if (along > 0) t.setAttribute("data-ad-slid", "");
      else t.removeAttribute("data-ad-slid");
      if (!endHeld || !sc) return;
      const padEnd = parseFloat(cs.paddingRight || "0") - (parseFloat(cs.getPropertyValue("--ad-work-reach")) || 0);
      const seen2 = sc.getBoundingClientRect().left + sc.clientLeft + sc.clientWidth;
      const want = seen2 - padEnd - inset;
      for (let pass = 0; pass < 2; pass += 1) {
        t.style.setProperty("--ad-held-end", `${inset + edgeOff}px`);
        const cell2 = t.querySelector(".ad-table__frozen--end");
        if (!cell2) return;
        const at2 = cell2.getBoundingClientRect().right;
        const held2 = t.getBoundingClientRect().right > at2 + 0.5;
        if (!held2 || Math.abs(at2 - want) < 0.5) break;
        edgeOff += at2 - want;
      }
      const cell = t.querySelector(".ad-table__frozen--end");
      const cut = cell ? t.getBoundingClientRect().right - cell.getBoundingClientRect().right : 0;
      if (cut > 0.5) {
        t.style.setProperty("--ad-end-cut", `${cut}px`);
        t.setAttribute("data-ad-end-held", "");
      } else t.removeAttribute("data-ad-end-held");
      if (!probe || !holder) return;
      const from = sc.scrollLeft;
      sc.scrollTo({ left: sc.scrollWidth, behavior: "instant" });
      const end = sc.scrollLeft;
      if (end !== from) sc.scrollTo({ left: from, behavior: "instant" });
      const short = t.getBoundingClientRect().right - (end - from) - want;
      const next = Math.max(0, Math.round(endRoom + short));
      if (Math.abs(next - endRoom) < 1) return;
      endRoom = next;
      if (endRoom) {
        holder.style.setProperty("--ad-end-room", `${endRoom}px`);
        holder.setAttribute("data-ad-end-room", "");
      } else {
        holder.style.removeProperty("--ad-end-room");
        holder.removeAttribute("data-ad-end-room");
      }
    };
    measure(true);
    const onScroll = () => measure();
    scroller.addEventListener("scroll", onScroll, { passive: true });
    const ro = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(() => measure(true));
    ro?.observe(box);
    ro?.observe(t);
    const rebind = () => {
      const next = find();
      if (next === sc) return;
      scroller.removeEventListener("scroll", onScroll);
      ro?.unobserve(box);
      sc = next;
      box = sc ?? document.documentElement;
      scroller = sc ?? window;
      edgeOff = 0;
      scroller.addEventListener("scroll", onScroll, { passive: true });
      ro?.observe(box);
      measure(true);
    };
    const mo = typeof MutationObserver === "undefined" ? null : new MutationObserver(rebind);
    for (let el = t.parentElement; el; el = el.parentElement) mo?.observe(el, { attributes: true, attributeFilter: ["class"] });
    return () => {
      mo?.disconnect();
      scroller.removeEventListener("scroll", onScroll);
      ro?.disconnect();
      holder?.style.removeProperty("--ad-end-room");
      holder?.removeAttribute("data-ad-end-room");
    };
  }, [firstHeld, endHeld, wide]);
  const wrap = useRef44(null);
  useKeyScroll(wrap);
  const [snug, setSnug] = useState36(false);
  const askedKey = asked.map((c) => c.id).join(" ");
  useLayoutEffect19(() => {
    const el = wrap.current, t = sheetTable.current;
    if (!holds || !el || !t) {
      setFits(null);
      return;
    }
    const read2 = () => {
      if (!el.clientWidth) return;
      const natural = askedNow.current.map((c) => !sizedByPerson(c.width) || fixed && !(c.id in own.current) ? c : { ...c, width: own.current[c.id] });
      const heads = Array.from(headRow.current?.querySelectorAll("th") ?? []);
      const idOf = (th) => th.dataset.headId ?? TICKS;
      const { wide: scrolls } = el.dataset, slid = el.scrollLeft;
      delete el.dataset.wide;
      const { width, minWidth, marginRight } = t.style, was = heads.map((th) => [th.style.width, th.style.boxSizing]);
      if (!fixed) t.classList.remove("ad-table--fixed");
      t.style.width = "";
      t.style.minWidth = fixed ? floorOf2(natural, !!onPickedChange) : "";
      t.style.marginRight = "";
      heads.forEach((th) => {
        const w = idOf(th) === REST.id ? "0" : natural.find((c) => c.id === idOf(th))?.width;
        th.style.width = w ?? "";
        th.style.boxSizing = sizedByPerson(w) ? "border-box" : "";
      });
      const next = Object.fromEntries(heads.filter((th) => idOf(th) !== REST.id).map((th) => [idOf(th), th.getBoundingClientRect().width]));
      room.current = el.clientWidth;
      const over = t.offsetWidth - room.current > 1;
      t.style.width = "0";
      next[LEAST] = t.offsetWidth;
      heads.forEach((th, i) => {
        [th.style.width, th.style.boxSizing] = was[i];
      });
      t.style.width = width;
      t.style.minWidth = minWidth;
      t.style.marginRight = marginRight;
      if (fitsNow.current) t.classList.add("ad-table--fixed");
      if (scrolls != null) {
        el.dataset.wide = scrolls;
        el.scrollLeft = slid;
      }
      if (over && el.dataset.snug == null) setSnug(true);
      setFits((before) => before && Object.keys(next).length === Object.keys(before).length && Object.keys(next).every((k) => Math.abs((before[k] ?? -1) - next[k]) < 0.5) ? before : next);
    };
    read2();
    if (typeof ResizeObserver === "undefined") return;
    let across = el.clientWidth;
    const ro = new ResizeObserver(() => {
      if (el.clientWidth !== across) {
        across = el.clientWidth;
        read2();
      }
    });
    ro.observe(el);
    document.fonts?.addEventListener?.("loadingdone", read2);
    return () => {
      ro.disconnect();
      document.fonts?.removeEventListener?.("loadingdone", read2);
    };
  }, [holds, fixed, askedKey, given.length, snug, !!onPickedChange]);
  useLayoutEffect19(() => {
    const el = wrap.current;
    const t = el?.querySelector("table");
    if (!el || !t || typeof ResizeObserver === "undefined") return;
    const check = () => {
      const over = t.offsetWidth - el.clientWidth;
      if (el.dataset.holds != null) {
        setWide(t.offsetWidth - room.current > 1);
        return;
      }
      const head = t.querySelector("thead tr, tbody tr");
      const saved = (head?.children.length ?? 0) * 2 * (tokenPx("--space-2", 8) - tokenPx("--space-1", 4));
      if (over > 1 && el.dataset.snug == null) {
        setSnug(true);
        requestAnimationFrame(check);
        return;
      }
      if (el.dataset.snug != null && -over > saved + 1) {
        setSnug(false);
        setWide(false);
        return;
      }
      setWide(over > 1);
    };
    check();
    const ro = new ResizeObserver(check);
    ro.observe(el);
    ro.observe(t);
    return () => ro.disconnect();
  }, []);
  const [moving, setMoving] = useState36(null);
  const [landing, setLanding] = useState36(null);
  const pressedOn = useRef44(null);
  const moves = (c) => !!onMoveColumn && !c.labelHidden && c.movable !== false;
  const still = fixed || holds && !!fits;
  fitsNow.current = still;
  const sizedFloor = floorOf2(columns, !!picked, ticks);
  const edge = (c) => {
    if (!onResizeColumn || c.labelHidden || c.label === "" || c.label == null) return null;
    const least = (head) => Math.max(tokenPx("--h-btn", 32) * 2, head.querySelector(".ad-table__floor")?.offsetWidth ?? 0);
    return /* @__PURE__ */ jsx60(
      "span",
      {
        role: "separator",
        "aria-orientation": "vertical",
        "aria-label": typeof c.label === "string" ? `Resize ${c.label}` : "Resize this column",
        tabIndex: 0,
        className: "ad-table__edge",
        draggable: false,
        ref: (el) => {
          if (el) el.setAttribute("aria-valuenow", String(Math.round(el.parentElement.offsetWidth)));
        },
        onMouseDown: (e) => {
          e.preventDefault();
          e.stopPropagation();
        },
        onClick: (e) => e.stopPropagation(),
        onDoubleClick: (e) => {
          e.stopPropagation();
          onResizeColumn(c.id, null);
        },
        onKeyDown: (e) => {
          if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
          e.preventDefault();
          e.stopPropagation();
          const head = e.currentTarget.parentElement;
          const step = tokenPx("--space-4", 16) * (e.key === "ArrowRight" ? 1 : -1);
          onResizeColumn(c.id, Math.max(least(head), Math.round(head.getBoundingClientRect().width + step)));
        },
        onPointerDown: (e) => {
          if (e.button !== 0) return;
          e.preventDefault();
          e.stopPropagation();
          const el = e.currentTarget, head = el.parentElement;
          const start = head.getBoundingClientRect().width, from = e.clientX, floor = least(head);
          el.setPointerCapture(e.pointerId);
          el.dataset.dragging = "";
          const move = (m) => onResizeColumn(c.id, Math.max(floor, Math.round(start + m.clientX - from)));
          const up = () => {
            delete el.dataset.dragging;
            el.removeEventListener("pointermove", move);
            el.removeEventListener("pointerup", up);
            el.removeEventListener("pointercancel", up);
          };
          el.addEventListener("pointermove", move);
          el.addEventListener("pointerup", up);
          el.addEventListener("pointercancel", up);
        }
      }
    );
  };
  const moveProps = (c) => {
    if (!onMoveColumn || c.labelHidden) return {};
    const shown = columns.filter((x) => !x.labelHidden);
    const done = () => {
      setMoving(null);
      setLanding(null);
    };
    return {
      ...dropLineProps(landing?.id === c.id && moving && moving !== c.id ? landing.after ? "after" : "before" : null, "x"),
      draggable: moves(c) || void 0,
      // A press that starts on a resize edge (a separator) or on words typed in the heading drags that, never the column.
      onPointerDownCapture: moves(c) ? (e) => {
        pressedOn.current = e.target;
      } : void 0,
      onDragStart: moves(c) ? (e) => {
        if (pressedOn.current?.closest('[role="separator"], input, textarea, [contenteditable="true"]')) {
          e.preventDefault();
          return;
        }
        e.dataTransfer.effectAllowed = "move";
        e.dataTransfer.setData("application/x-ad-column", c.id);
        setMoving(c.id);
      } : void 0,
      onDragOver: (e) => {
        if (!moving || moving === c.id) return;
        e.preventDefault();
        const r = e.currentTarget.getBoundingClientRect();
        const after = c.movable === false || e.clientX > r.left + r.width / 2;
        setLanding((was) => was?.id === c.id && was.after === after ? was : { id: c.id, after });
      },
      onDragLeave: (e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setLanding((was) => was?.id === c.id ? null : was);
      },
      onDrop: (e) => {
        if (!moving) return;
        e.preventDefault();
        const from = moving, after = landing?.id === c.id ? landing.after : c.movable === false;
        done();
        if (from !== c.id) onMoveColumn(from, c.id, after);
      },
      onDragEnd: done,
      onKeyDown: moves(c) ? (e) => {
        if (!e.altKey || e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
        const i = shown.indexOf(c), to = shown[i + (e.key === "ArrowLeft" ? -1 : 1)];
        e.preventDefault();
        if (!to || to.movable === false && e.key === "ArrowLeft") return;
        const held2 = e.target;
        onMoveColumn(c.id, to.id, e.key === "ArrowRight");
        requestAnimationFrame(() => held2.focus());
      } : void 0
    };
  };
  const at = (c) => c.frozen === "start" && held[c.id] ? { ["--ad-held"]: `${held[c.id]}px` } : {};
  const [near, setNear] = useState36(null);
  const inserts = !!(onInsertRow || onInsertColumn);
  const findNear = (e) => {
    const el = wrap.current;
    if (!el) return;
    const box = el.getBoundingClientRect();
    const ox = el.scrollLeft - box.left, oy = el.scrollTop - box.top;
    const px3 = e.clientX + ox, py2 = e.clientY + oy;
    const table = el.querySelector(":scope > .ad-table");
    if (!table) return;
    const t = table.getBoundingClientRect();
    const width = t.width, half = NEAR;
    let best = null, dist = NEAR + 1;
    const head = table.querySelector(":scope > thead")?.getBoundingClientRect();
    if (onInsertColumn && head && py2 >= head.top + oy && py2 <= head.bottom + oy) {
      const ths = table.querySelectorAll(":scope > thead > tr > th[data-col-at]");
      for (const [i, th] of Array.from(ths).entries()) {
        const r = th.getBoundingClientRect();
        const edges = [[Number(th.dataset.colAt), r.left + ox]];
        if (i === ths.length - 1) edges.push([Number(th.dataset.colAt) + 1, r.right + ox]);
        for (const [where, x] of edges) {
          const d = Math.abs(px3 - x);
          if (d < dist) {
            dist = d;
            best = { kind: "column", at: where, x: Math.min(Math.max(x, t.left + ox + half), t.right + ox - half), y: head.top + oy, length: head.height };
          }
        }
      }
    } else if (onInsertRow) {
      const trs = table.querySelectorAll(":scope > tbody > tr[data-row-at]");
      for (const [i, tr] of Array.from(trs).entries()) {
        const r = tr.getBoundingClientRect();
        const edges = [[Number(tr.dataset.rowAt), r.top + oy]];
        if (i === trs.length - 1) edges.push([rows.length, r.bottom + oy]);
        for (const [where, y] of edges) {
          const d = Math.abs(py2 - y);
          if (d < dist) {
            dist = d;
            best = { kind: "row", at: where, x: t.left + ox, y, length: width };
          }
        }
      }
    }
    const found = best;
    setNear((was) => was && found && was.kind === found.kind && was.at === found.at && was.x === found.x && was.y === found.y ? was : found);
  };
  return /* @__PURE__ */ jsxs52("div", { ref: wrap, "data-wide": wide || void 0, "data-snug": snug || void 0, "data-holds": holds || void 0, className: cx("ad-table-wrap", inserts && "ad-table-wrap--inserts", fill && "ad-table-wrap--fill", className), onPointerMove: inserts ? findNear : void 0, onPointerLeave: inserts ? () => setNear(null) : void 0, children: [
    /* @__PURE__ */ jsxs52(
      "table",
      {
        ref: sheetTable,
        className: cx("ad-table", still && "ad-table--fixed", density === "compact" && "ad-table--compact", columnLines && "ad-table--column-lines", sheet && "ad-table--sheet", total && "ad-table--totals"),
        style: { ...zoom != null && zoom !== 1 ? { "--ad-table-zoom": String(zoom) } : {}, ...still && onResizeColumn ? { minWidth: sizedFloor, ...holds && fits ? { marginRight: `min(0px, ${fits[LEAST]}px - ${sizedFloor})` } : {} } : {} },
        children: [
          /* @__PURE__ */ jsx60("caption", { className: "ad-sr", children: caption }),
          bare ? /* @__PURE__ */ jsx60("colgroup", { children: columns.map((c) => /* @__PURE__ */ jsx60("col", { style: c.width ? { width: c.width } : void 0 }, c.id)) }) : /* @__PURE__ */ jsx60("thead", { children: /* @__PURE__ */ jsxs52("tr", { ref: headRow, children: [
            onPickedChange && /* @__PURE__ */ jsx60("th", { scope: "col", className: "ad-table__pick", style: ticks ? { width: ticks, boxSizing: "border-box" } : void 0, children: /* @__PURE__ */ jsx60(Checkbox, { "aria-label": pickAllLabel, checked: all, onChange: (on) => onPickAllChange?.(on) }) }),
            columns.map((c) => {
              const sorted = now2?.id === c.id ? now2.direction : void 0;
              return /* @__PURE__ */ jsxs52("th", { scope: "col", "data-head-id": c.id, ...moveProps(c), "data-col-at": onInsertColumn && c.id !== REST.id ? columns.indexOf(c) : void 0, "data-held": c.frozen === "start" ? c.id : void 0, "aria-sort": sorted ?? (sorts(c) ? "none" : void 0), className: cx(c.numeric && "ad-num", heldClass(c), moves(c) && "ad-table__head--moves"), style: { ...c.width ? { width: c.width } : {}, ...onResizeColumn && sizedByPerson(c.width) ? { boxSizing: "border-box" } : {}, ...c.minWidth ? { minWidth: c.minWidth } : {}, ...at(c) }, children: [
                c.minWidth && /* @__PURE__ */ jsx60("span", { className: "ad-table__floor", "aria-hidden": "true", style: { width: c.minWidth } }),
                c.labelHidden ? /* @__PURE__ */ jsx60("span", { className: "ad-sr", children: c.label }) : sorts(c) && (!appSorts || onSort) ? /* @__PURE__ */ jsxs52("button", { type: "button", className: "ad-table__sort ad-sort-button", title: typeof c.label === "string" ? c.label : void 0, onClick: () => press(c.id), children: [
                  /* @__PURE__ */ jsx60("span", { className: "ad-table__sort-words", children: c.label }),
                  sorted ? /* @__PURE__ */ jsx60(Arrow, { up: sorted === "ascending" }) : /* @__PURE__ */ jsx60("span", { className: "ad-table__sort-room", "aria-hidden": "true", children: /* @__PURE__ */ jsx60(Arrow, { up: true }) })
                ] }) : c.label,
                edge(c)
              ] }, c.id);
            })
          ] }) }),
          /* @__PURE__ */ jsx60("tbody", { children: /* @__PURE__ */ jsx60(ButtonSizeScope, { size: "row", children: (() => {
            const open = [];
            const withRows = new Set(group ? rows.map((r) => group(r)) : []);
            const drawnEmpty = /* @__PURE__ */ new Set();
            const emptyGroup = (g) => {
              drawnEmpty.add(g);
              const a = addToGroup?.(g);
              return [
                /* @__PURE__ */ jsx60("tr", { ...groupProps?.(g) ?? {}, className: "ad-table__group ad-table__group--empty", children: /* @__PURE__ */ jsx60("th", { scope: "colgroup", colSpan: span, children: groupHeading ? groupHeading(g) : /* @__PURE__ */ jsx60(GroupBandName, { children: g }) }) }, `group-empty-${g}`),
                a ? /* @__PURE__ */ jsx60("tr", { className: "ad-table__add ad-table__add--group", children: /* @__PURE__ */ jsx60("th", { scope: "row", colSpan: span, className: "ad-table__name", children: /* @__PURE__ */ jsx60(AddRow, { ...a }) }) }, `group-add-${g}`) : null
              ];
            };
            const emptiesBefore = (g) => {
              const at2 = groups ? groups.indexOf(g) : -1;
              return at2 < 0 ? [] : groups.slice(0, at2).filter((e) => !withRows.has(e) && !drawnEmpty.has(e)).flatMap(emptyGroup);
            };
            const depths = rows.map((r) => depth?.(r) ?? 0);
            const more = rows.map(() => []);
            const deepest = depths.reduce((a, b) => Math.max(a, b), 0);
            for (let l = 1; l <= deepest + 1; l++) {
              let seen2 = false;
              for (let i = rows.length - 1; i >= 0; i--) {
                more[i][l] = seen2;
                if (depths[i] < l) seen2 = false;
                else if (depths[i] === l) seen2 = true;
              }
            }
            const chain = [];
            const runs = (i, l) => !!more[i][l] || chain[l - 1] != null && !!addRow?.(chain[l - 1]);
            const trunks = (i, upTo) => Array.from({ length: upTo }, (_, k) => k + 1).filter((l) => runs(i, l)).map((l) => /* @__PURE__ */ jsx60("span", { className: "ad-table__trunk", "aria-hidden": "true", style: { ["--ad-level"]: l } }, l));
            const groupAdd = (g) => {
              const a = addToGroup?.(g);
              if (!a || !!foldGroups && folded.has(g)) return null;
              return /* @__PURE__ */ jsx60("tr", { className: "ad-table__add ad-table__add--group", children: /* @__PURE__ */ jsx60("th", { scope: "row", colSpan: span, className: "ad-table__name", children: /* @__PURE__ */ jsx60(AddRow, { ...a }) }) }, `group-add-${g}`);
            };
            const addFor = (r, d, rowAt) => {
              const a = addRow?.(r);
              if (!a) return null;
              return /* @__PURE__ */ jsx60("tr", { className: "ad-table__add", children: /* @__PURE__ */ jsxs52("th", { scope: "row", colSpan: span, className: "ad-table__name", style: { ["--ad-depth"]: d + 1 }, children: [
                trunks(rowAt, d),
                /* @__PURE__ */ jsx60("span", { className: "ad-table__elbow", "aria-hidden": "true" }),
                /* @__PURE__ */ jsx60(AddRow, { ...a })
              ] }) }, `add-${rowId(r)}`);
            };
            let groupNow;
            const out = rows.map((r, rowAt) => {
              const dd = depth?.(r) ?? 0;
              const closing = [];
              while (open.length && open[open.length - 1].depth >= dd) {
                const o = open.pop();
                if (o.node) closing.push(o.node);
              }
              chain[dd] = r;
              chain.length = dd + 1;
              const g = group?.(r);
              if (g !== groupNow) {
                const foot = groupNow != null ? groupAdd(groupNow) : null;
                if (foot) closing.push(foot);
                groupNow = g;
              }
              const drawn = draw2(r, rowAt);
              const hidden = drawn == null || !!foldGroups && g != null && folded.has(g) || !!foldParents && rowsShut.has(rowId(r));
              open.push({ depth: dd, node: hidden ? null : addFor(r, dd, rowAt) });
              return closing.length ? [...closing, drawn] : drawn;
            });
            while (open.length) {
              const o = open.pop();
              if (o.node) out.push(o.node);
            }
            if (groupNow != null) {
              const foot = groupAdd(groupNow);
              if (foot) out.push(foot);
            }
            if (group && groups) {
              for (const g of groups) if (!withRows.has(g) && !drawnEmpty.has(g)) out.push(...emptyGroup(g));
            }
            if (addAtFoot) out.push(/* @__PURE__ */ jsx60("tr", { className: cx("ad-table__add ad-table__add--group", !out.some(Boolean) && "ad-table__add--alone"), children: /* @__PURE__ */ jsx60("th", { scope: "row", colSpan: span, className: "ad-table__name", children: /* @__PURE__ */ jsx60(AddRow, { ...addAtFoot }) }) }, "add-at-foot"));
            return out;
            function draw2(r, rowAt) {
              const id = rowId(r);
              if (foldParents) {
                const deep = depth?.(r) ?? 0;
                if (hideBelow != null && deep > hideBelow) return null;
                hideBelow = null;
              }
              const on = picked?.has(id);
              const g = group?.(r);
              const head = g != null && g !== lastGroup ? g : null;
              lastGroup = g;
              const shut = !!foldGroups && g != null && folded.has(g);
              const heading = head != null && /* @__PURE__ */ jsx60("tr", { ...groupProps?.(head) ?? {}, className: "ad-table__group", children: /* @__PURE__ */ jsx60("th", { scope: "colgroup", colSpan: span, children: foldGroups ? /* @__PURE__ */ jsxs52("button", { type: "button", className: "ad-table__fold", "aria-expanded": !shut, onClick: () => foldGroup(head), children: [
                /* @__PURE__ */ jsx60(Icon, { name: "caret-down", size: "sm", className: cx("ad-table__chevron", shut && "ad-table__chevron--shut") }),
                groupHeading ? groupHeading(head) : /* @__PURE__ */ jsx60(GroupBandName, { children: head })
              ] }) : groupHeading ? groupHeading(head) : /* @__PURE__ */ jsx60(GroupBandName, { children: head }) }) }, `group-${id}`);
              const before = head != null ? emptiesBefore(head) : [];
              if (shut) return heading ? [...before, heading] : null;
              const d = depth?.(r) ?? 0;
              const parent = !!foldParents && rowAt + 1 < rows.length && (depth?.(rows[rowAt + 1]) ?? 0) > d;
              const rowShut = parent && rowsShut.has(id);
              if (rowShut) hideBelow = d;
              const { className: _c, style: _s, ...hooks } = rowProps?.(r) ?? {};
              const opening = onOpen && opens?.(r) !== false ? onOpen : void 0;
              const tr = /* @__PURE__ */ jsxs52("tr", { ...hooks, "data-row-at": onInsertRow ? rowAt : void 0, "data-picked": on || void 0, "data-depth": d || void 0, className: cx(opening && "ad-table__row--opens", rowTone?.(r) && `ad-table__row--tone-${rowTone(r)}`, striped && stripe++ % 2 === 1 && !rowTone?.(r) && "ad-table__row--alt"), onClick: (e) => {
                hooks.onClick?.(e);
                if (opening && !e.target.closest("input,button,a")) opening(r);
              }, children: [
                onPickedChange && /* @__PURE__ */ jsx60("td", { className: "ad-table__pick", children: /* @__PURE__ */ jsx60(Checkbox, { "aria-label": pickLabel?.(r) ?? id, checked: !!on, onChange: (v) => onPickedChange(id, v) }) }),
                columns.map((c, i) => {
                  const frozen = heldClass(c);
                  const sheetCell = sheet && c.id !== "open" && c.id !== REST.id ? cellProps(id, c.id) : {};
                  if (i !== nameAt) return /* @__PURE__ */ jsxs52("td", { ...sheetCell, className: cx(c.numeric && "ad-num", c.mono && "ad-mono", frozen), style: c.frozen === "start" ? at(c) : void 0, children: [
                    c.cell(r),
                    sheet && handleAt(id, c.id)
                  ] }, c.id);
                  const said = c.cell(r);
                  const named2 = fixed && (typeof said === "string" || typeof said === "number") ? /* @__PURE__ */ jsx60("span", { className: "ad-clamp-line", children: said }) : said;
                  const words2 = opening ? /* @__PURE__ */ jsx60("button", { type: "button", className: "ad-table__open", onClick: () => opening(r), children: named2 }) : named2;
                  const meta = c.meta?.(r);
                  return /* @__PURE__ */ jsxs52("th", { scope: "row", ...sheetCell, className: cx("ad-table__name", frozen, meta != null && "ad-table__name--two"), style: d || c.frozen === "start" ? { ...d ? { ["--ad-depth"]: d } : {}, ...at(c) } : void 0, children: [
                    d > 0 && /* @__PURE__ */ jsxs52(Fragment30, { children: [
                      trunks(rowAt, d - 1),
                      /* @__PURE__ */ jsx60("span", { className: cx("ad-table__elbow", runs(rowAt, d) && "ad-table__elbow--on"), "aria-hidden": "true" })
                    ] }),
                    /* @__PURE__ */ jsxs52(NameRow, { on: !!fixed || !!grip?.(r), children: [
                      grip?.(r) && /* @__PURE__ */ jsx60(Grip, {}),
                      parent && /* @__PURE__ */ jsx60("button", { type: "button", className: "ad-table__fold ad-table__fold--row", "aria-expanded": !rowShut, "aria-label": foldLabel?.(r) ?? "Fold", onClick: (e) => {
                        e.stopPropagation();
                        foldRow(id);
                      }, children: /* @__PURE__ */ jsx60(Icon, { name: "caret-down", size: "sm", className: cx("ad-table__chevron", rowShut && "ad-table__chevron--shut") }) }),
                      foldParents && !parent && /* @__PURE__ */ jsx60("span", { className: "ad-table__fold-room", "aria-hidden": "true" }),
                      meta != null ? /* @__PURE__ */ jsxs52("span", { className: "ad-table__words", children: [
                        /* @__PURE__ */ jsx60("span", { className: "ad-table__line", children: words2 }),
                        /* @__PURE__ */ jsx60("span", { className: "ad-table__meta", children: meta })
                      ] }) : words2
                    ] }),
                    sheet && handleAt(id, c.id)
                  ] }, c.id);
                })
              ] }, id);
              return heading ? [...before, heading, tr] : tr;
            }
          })() }) }),
          total && /* @__PURE__ */ jsx60("tfoot", { className: "ad-table__total", children: /* @__PURE__ */ jsxs52("tr", { children: [
            onPickedChange && /* @__PURE__ */ jsx60("td", { className: "ad-table__pick" }),
            columns.map((c, i) => {
              const frozen = heldClass(c);
              return i === nameAt ? /* @__PURE__ */ jsx60("th", { scope: "row", className: cx("ad-table__name", frozen), style: c.frozen === "start" ? at(c) : void 0, children: total[c.id] }, c.id) : /* @__PURE__ */ jsx60("td", { className: cx(c.numeric && "ad-num", c.mono && "ad-mono", frozen), style: c.frozen === "start" ? at(c) : void 0, children: total[c.id] }, c.id);
            })
          ] }) })
        ]
      }
    ),
    near && /* @__PURE__ */ jsx60("div", { className: cx("ad-insert", `ad-insert--${near.kind}`), style: near.kind === "row" ? { left: near.x, top: near.y, width: near.length } : { left: near.x, top: near.y, height: near.length }, children: /* @__PURE__ */ jsx60("button", { type: "button", className: "ad-insert__mark", "aria-label": near.kind === "row" ? insertRowLabel : insertColumnLabel, onClick: () => {
      const n = near;
      setNear(null);
      if (n.kind === "row") onInsertRow?.(ownAt(n.at));
      else onInsertColumn?.(n.at);
    }, children: /* @__PURE__ */ jsx60(Icon, { name: "plus", size: "sm" }) }) })
  ] });
}
function useDockRise(on) {
  const [rise, setRise] = useState36(null);
  useLayoutEffect19(() => {
    if (!on) {
      setRise(null);
      return void 0;
    }
    const measure = () => {
      const dock2 = document.querySelector(".ad-frame__dock");
      setRise(dock2 ? Math.max(0, window.innerHeight - dock2.getBoundingClientRect().top) : null);
    };
    measure();
    window.addEventListener("resize", measure);
    const dock = document.querySelector(".ad-frame__dock");
    const ro = typeof ResizeObserver !== "undefined" && dock ? new ResizeObserver(measure) : null;
    if (ro && dock) ro.observe(dock);
    return () => {
      window.removeEventListener("resize", measure);
      ro?.disconnect();
    };
  }, [on]);
  return rise;
}
function SelectionBar({ count, countLabel = (n) => `${n} selected`, actions, lead, onClear, clearLabel = "Clear", showAtZero, emptyLabel = "Nothing selected", onExit, exitLabel = "Exit", aboveDock, className }) {
  const [open, setOpen] = useState36(null);
  const rise = useDockRise(!!aboveDock && (count > 0 || !!showAtZero));
  const anchor = useRef44(null);
  const ordered2 = [...actions.filter((a) => !a.danger), ...actions.filter((a) => a.danger)];
  if (count <= 0 && !showAtZero) return null;
  const zero = count <= 0;
  const shown = ordered2.find((a) => a.id === open && a.picker);
  const close = () => setOpen(null);
  return /* @__PURE__ */ jsxs52(Portal, { children: [
    /* @__PURE__ */ jsxs52("div", { className: cx("ad-float", "ad-selection-bar", rise != null && "ad-selection-bar--above-dock", className), style: rise != null ? { ["--ad-dock-rise"]: `${rise}px` } : void 0, role: "toolbar", "aria-label": zero ? emptyLabel : countLabel(count), children: [
      /* @__PURE__ */ jsx60("span", { className: "ad-selection-bar__count", "aria-live": "polite", children: zero ? emptyLabel : countLabel(count) }),
      lead != null && /* @__PURE__ */ jsx60("span", { className: "ad-selection-bar__lead", children: lead }),
      /* @__PURE__ */ jsxs52(ButtonSizeScope, { size: "bar", children: [
        !zero && ordered2.map((a) => {
          const button = /* @__PURE__ */ jsxs52(
            Button,
            {
              icon: a.icon,
              dot: a.dot,
              danger: a.danger,
              active: !!a.picker && open === a.id,
              "aria-haspopup": a.picker ? "dialog" : void 0,
              "aria-expanded": a.picker ? open === a.id : void 0,
              onClick: (e) => {
                if (a.picker) {
                  anchor.current = e.currentTarget.parentElement;
                  setOpen((o) => o === a.id ? null : a.id);
                } else a.onSelect?.(e.currentTarget);
              },
              children: [
                a.label,
                a.picker && /* @__PURE__ */ jsx60(Icon, { name: "caret-down", size: "sm" })
              ]
            },
            a.id
          );
          return a.picker ? /* @__PURE__ */ jsx60("span", { className: "ad-selection-bar__slot", children: button }, a.id) : button;
        }),
        !zero && onClear && /* @__PURE__ */ jsx60(Button, { onClick: onClear, children: clearLabel }),
        onExit && /* @__PURE__ */ jsx60(Button, { onClick: onExit, children: exitLabel })
      ] })
    ] }),
    shown && /* @__PURE__ */ jsx60(Popover, { open: true, onClose: close, anchor, width: shown.pickerWidth ?? "menu", noClose: true, ariaLabel: shown.label, children: shown.picker(close) })
  ] });
}
function SelectionBarRoom() {
  return /* @__PURE__ */ jsx60("div", { className: "ad-selection-bar-room", "aria-hidden": "true" });
}

// src/components/Timeline/Ruler.tsx
import { useEffect as useEffect27, useRef as useRef45, useState as useState37 } from "react";
import { jsx as jsx61, jsxs as jsxs53 } from "react/jsx-runtime";
function DayLines({ days, dayWidth }) {
  if (!Number.isFinite(days) || !Number.isFinite(dayWidth) || days <= 0 || dayWidth <= 0) return null;
  return /* @__PURE__ */ jsx61("div", { "aria-hidden": "true", className: "ad-day-lines", style: { width: days * dayWidth, ["--ad-day-w"]: `${dayWidth}px` } });
}
function Ruler({ start, days, dayWidth, locale = "en-US", pinned, holdLeft, end, marks, picked, onPickDay, pickedReach, pickedDays = 1, className }) {
  const root = useRef45(null);
  const corner = useRef45(null);
  const [under, setUnder] = useState37(null);
  const hasEnd = end != null;
  useEffect27(() => {
    const el = root.current, c = corner.current;
    if (!hasEnd || !el || !c) {
      setUnder(null);
      return;
    }
    const read2 = () => {
      const r = el.getBoundingClientRect(), b = c.getBoundingClientRect();
      const lo = Math.round(b.left - r.left), hi = Math.round(b.right - r.left);
      setUnder((was) => was && was[0] === lo && was[1] === hi ? was : [lo, hi]);
      for (const m of el.querySelectorAll(".ad-ruler__month")) {
        const mb = m.getBoundingClientRect();
        const covers = mb.right > b.left && mb.left < b.right;
        if (covers !== m.hasAttribute("data-under")) {
          if (covers) m.setAttribute("data-under", "");
          else m.removeAttribute("data-under");
        }
      }
    };
    let frame = 0;
    const soon = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(read2);
    };
    read2();
    const scrollers = [window];
    for (let p = el.parentElement; p; p = p.parentElement) {
      const o = getComputedStyle(p).overflowX;
      if (o === "auto" || o === "scroll") scrollers.push(p);
    }
    const across = () => scrollers.reduce((sum, s) => sum + (s instanceof Window ? s.scrollX : s.scrollLeft), 0);
    let seen2 = across();
    const onScroll = () => {
      const now2 = across();
      if (now2 === seen2) return;
      seen2 = now2;
      soon();
    };
    for (const s of scrollers) s.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", soon);
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(soon) : null;
    ro?.observe(el);
    ro?.observe(c);
    return () => {
      cancelAnimationFrame(frame);
      for (const s of scrollers) s.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", soon);
      ro?.disconnect();
    };
  }, [hasEnd, days, dayWidth]);
  const at = (i) => new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
  const shadeWeekends = useShow().weekendShading;
  const weekendRuns = [];
  if (shadeWeekends) for (let i = 0; i < days; i++) {
    const wd = at(i).getDay();
    if (wd !== 0 && wd !== 6) continue;
    const last = weekendRuns[weekendRuns.length - 1];
    if (last && last.x + last.w === i * dayWidth) last.w += dayWidth;
    else weekendRuns.push({ x: i * dayWidth, w: dayWidth });
  }
  const months = [];
  const ticks = [];
  const numberRoom = tokenPx("--space-6", 24);
  const showDay = dayWidth >= tokenPx("--space-4", 16);
  const dayEvery = showDay ? [1, 2, 4].find((n) => n * dayWidth >= numberRoom) ?? 0 : 0;
  const weekEvery = showDay ? 0 : [1, 2].find((n) => n * 7 * dayWidth >= numberRoom) ?? 0;
  const weekdayRoom = tokenPx("--w-col-sm", 64);
  const withWeekday = dayEvery === 1 && dayWidth >= weekdayRoom;
  const dayLabel = (d) => withWeekday ? `${d.toLocaleDateString(locale, { weekday: "short" })} ${d.getDate()}` : String(d.getDate());
  const monthRoom = tokenPx("--w-col-sm", 64);
  let weeks = 0;
  const pad2 = (n) => String(n).padStart(2, "0");
  const dayKey2 = (d) => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
  const marked = new Map((marks ?? []).map((m) => [m.date, m.label]));
  const dots = [];
  const halfLabel = withWeekday ? weekdayRoom / 2 : tokenPx("--space-3", 12);
  const covered = (x) => !!under && x + dayWidth / 2 + halfLabel >= under[0] && x + dayWidth / 2 - halfLabel <= under[1];
  for (let i = 0; i < days; i++) {
    const d = at(i);
    if (d.getDate() === 1 || i === 0) {
      const last = months[months.length - 1];
      const room = last ? i * dayWidth - last.x : Infinity;
      if (room < monthRoom && last?.partial && d.getDate() === 1) months.pop();
      if (!months.length || i * dayWidth - months[months.length - 1].x >= monthRoom) {
        const first = !months.length;
        months.push({ x: i * dayWidth, partial: i === 0 && d.getDate() !== 1, label: d.toLocaleDateString(locale, { month: "short", year: d.getMonth() === 0 || first ? "numeric" : void 0 }).toUpperCase() });
      }
    }
    const mark = showDay && dayEvery && !covered(i * dayWidth) ? marked.get(dayKey2(d)) : void 0;
    if (mark) dots.push({ x: i * dayWidth, label: mark, words: `${mark}, ${d.toLocaleDateString(locale, { weekday: "long", month: "long", day: "numeric" })}` });
    const monday = d.getDay() === 1;
    const monthStart = d.getDate() === 1;
    if (showDay) ticks.push({ x: i * dayWidth, major: monday || monthStart, label: dayEvery && i % dayEvery === 0 && !covered(i * dayWidth) ? dayLabel(d) : void 0 });
    else if (monday) {
      const shown = weekEvery && weeks++ % weekEvery === 0;
      ticks.push({ x: i * dayWidth, major: true, label: shown && !covered(i * dayWidth) ? String(d.getDate()) : void 0 });
    } else if (monthStart) ticks.push({ x: i * dayWidth, major: true });
  }
  months.forEach((m, n) => {
    m.end = n + 1 < months.length ? months[n + 1].x : days * dayWidth;
  });
  return /* @__PURE__ */ jsxs53("div", { ref: root, className: cx("ad-ruler", pinned && "ad-ruler--pinned", onPickDay && "ad-ruler--pick", !!pickedReach && "ad-ruler--reach", className), onClick: onPickDay ? (e) => {
    const r = root.current?.getBoundingClientRect();
    if (!r) return;
    const i = Math.floor((e.clientX - r.left) / dayWidth);
    if (i >= 0 && i < days) onPickDay(dayKey2(at(i)));
  } : void 0, style: { width: days * dayWidth, ["--ad-day-w"]: `${dayWidth}px`, ...pickedReach ? { ["--ad-picked-reach"]: `${pickedReach}px` } : {}, ...holdLeft ? { ["--ad-hold-left"]: `${holdLeft}px` } : {} }, children: [
    weekendRuns.length > 0 && /* @__PURE__ */ jsx61("div", { className: "ad-ruler__weekends", "aria-hidden": "true", children: weekendRuns.map((r) => /* @__PURE__ */ jsx61("span", { className: "ad-ruler__weekend ad-weekend", style: { left: r.x, width: r.w } }, r.x)) }),
    /* @__PURE__ */ jsx61("div", { className: "ad-ruler__months", "aria-hidden": "true", children: months.map((m) => /* @__PURE__ */ jsx61("span", { className: "ad-ruler__span", style: { left: m.x, width: (m.end ?? m.x) - m.x }, children: /* @__PURE__ */ jsx61("span", { className: "ad-ruler__month", children: m.label }) }, m.x)) }),
    end != null && /* @__PURE__ */ jsx61("div", { ref: corner, className: "ad-ruler__end", children: end }),
    picked && (() => {
      const i = Array.from({ length: days }, (_, n) => n).find((n) => dayKey2(at(n)) === picked);
      return i == null ? null : /* @__PURE__ */ jsx61("span", { className: "ad-ruler__picked", "aria-hidden": "true", style: { left: i * dayWidth, width: Math.max(1, Math.min(pickedDays, days - i)) * dayWidth } });
    })(),
    /* @__PURE__ */ jsx61("div", { className: "ad-ruler__ticks", "aria-hidden": "true", children: ticks.map((t) => /* @__PURE__ */ jsx61("span", { className: "ad-ruler__tick", style: { left: t.x }, children: t.label && /* @__PURE__ */ jsx61("span", { className: "ad-ruler__day", children: t.label }) }, t.x)) }),
    dots.length > 0 && /* @__PURE__ */ jsx61("div", { className: "ad-ruler__marks", children: dots.map((m) => /* @__PURE__ */ jsx61(Tooltip, { text: m.label, children: /* @__PURE__ */ jsx61("span", { className: "ad-ruler__mark", role: "img", "aria-label": m.words, style: { left: m.x } }) }, m.x)) })
  ] });
}
var ORDER = ["days", "weeks", "months", "quarters"];
var NAMES = { days: "Days", weeks: "Weeks", months: "Months", quarters: "Quarters", zoomIn: "Zoom in", zoomOut: "Zoom out", previous: "Earlier", today: "Today", next: "Later" };
function ZoomCluster({
  zoom,
  onZoom,
  onZoomOut,
  onZoomIn,
  zoomOutOff,
  zoomInOff,
  onPrevious,
  onToday,
  onNext,
  previousOff,
  todayOff,
  nextOff,
  noPaging,
  ariaLabel,
  attrs,
  labels,
  range,
  level,
  onLevel,
  levelLabel
}) {
  const L = { ...NAMES, ...labels };
  const i = zoom ? ORDER.indexOf(zoom) : -1;
  const builtin = i >= 0 && onZoom;
  const out = onZoomOut ?? (builtin ? () => onZoom(ORDER[Math.min(i + 1, ORDER.length - 1)]) : void 0);
  const inside = onZoomIn ?? (builtin ? () => onZoom(ORDER[Math.max(i - 1, 0)]) : void 0);
  const outLabel = onZoomOut ? L.zoomOut : `${L.zoomOut} (${L[ORDER[Math.min(i + 1, ORDER.length - 1)]]})`;
  const inLabel = onZoomIn ? L.zoomIn : `${L.zoomIn} (${L[ORDER[Math.max(i - 1, 0)]]})`;
  const btn = (label, glyph, on, off, endpoint) => on && /* @__PURE__ */ jsx61(IconButton, { label: off ? `${label}: ${off}` : label, disabled: !!off || endpoint, onClick: on, children: glyph === "today" ? /* @__PURE__ */ jsx61("span", { className: "ad-zoom__today", "aria-hidden": "true" }) : /* @__PURE__ */ jsx61(Icon, { job: glyph, size: "sm" }) }, glyph);
  const cluster = /* @__PURE__ */ jsx61(ButtonSizeScope, { size: "row", children: /* @__PURE__ */ jsxs53("div", { ...range ? {} : attrs, className: "ad-zoom ad-zoom--compact", role: "group", "aria-label": ariaLabel ?? (zoom ? L[zoom] : "Zoom"), children: [
    btn(outLabel, "minus", out, zoomOutOff, !onZoomOut && i === ORDER.length - 1),
    !noPaging && btn(L.previous, "chevron-left", onPrevious, previousOff),
    !noPaging && btn(L.today, "today", onToday, todayOff),
    !noPaging && btn(L.next, "chevron-right", onNext, nextOff),
    btn(inLabel, "plus", inside, zoomInOff, !onZoomIn && i === 0),
    level != null && (onLevel ? /* @__PURE__ */ jsx61(IconButton, { className: "ad-zoom__level", label: `${levelLabel ?? "Zoom to 100%"}, now ${level}`, onClick: onLevel, children: level }) : /* @__PURE__ */ jsx61("span", { className: "ad-zoom__level", "aria-live": "polite", children: level }))
  ] }) });
  return range ? /* @__PURE__ */ jsxs53("div", { ...attrs, className: "ad-zoom-range", children: [
    cluster,
    /* @__PURE__ */ jsx61(DateRange, { exact: true, ...range })
  ] }) : cluster;
}

// src/components/Calendar/Calendar.tsx
import { useContext as useContext16, useEffect as useEffect28, useLayoutEffect as useLayoutEffect20, useRef as useRef46, useState as useState38 } from "react";
import { createPortal as createPortal3 } from "react-dom";
import { Fragment as Fragment31, jsx as jsx62, jsxs as jsxs54 } from "react/jsx-runtime";
var code = (it) => it.code ? /* @__PURE__ */ jsx62(ProjectPill, { code: it.code, color: it.color?.startsWith("project-") ? it.color : void 0 }) : null;
var hooksOf3 = (h) => {
  if (!h) return {};
  const { className: _c, style: _s, ...rest } = h;
  return rest;
};
var diff = (a, b) => daysBetween(b, a);
function MonthCalendar({ month, span = "month", items, today: todayIn, weekStart = 1, locale = "en-US", onOpen, dayProps, itemProps, marks, ringDay, dayContent, className }) {
  const today = dayOf(todayIn);
  const hueOf = useHueOf();
  const shadeWeekends = useShow().weekendShading;
  const first = new Date(month.getFullYear(), month.getMonth(), 1);
  const cols = span === "day" ? 1 : 7;
  const start = span === "day" ? dayOf(month) : weekStartOf(span === "week" ? month : first, weekStart);
  const last = new Date(month.getFullYear(), month.getMonth() + 1, 0);
  const weeks = span === "month" ? Math.ceil((diff(last, start) + 1) / 7) : 1;
  const dows = Array.from({ length: cols }, (_, i) => addDays(start, i).toLocaleDateString(locale, { weekday: "short" }));
  const sorted = [...items].sort((a, b) => a.start.getTime() - b.start.getTime() || diff(b.end, b.start) - diff(a.end, a.start));
  const name = span === "day" ? start.toLocaleDateString(locale, { weekday: "long", month: "long", day: "numeric", year: "numeric" }) : span === "week" ? `${start.toLocaleDateString(locale, { month: "short", day: "numeric" })} \u2013 ${addDays(start, 6).toLocaleDateString(locale, { month: "short", day: "numeric", year: "numeric" })}` : first.toLocaleDateString(locale, { month: "long", year: "numeric" });
  return /* @__PURE__ */ jsxs54("section", { className: cx("ad-month", span !== "month" && "ad-month--fill", className), style: cols !== 7 ? { "--ad-cols": cols } : void 0, "aria-label": name, children: [
    /* @__PURE__ */ jsx62("div", { className: "ad-month__dows", "aria-hidden": "true", children: dows.map((d, i) => /* @__PURE__ */ jsx62("span", { className: "ad-month__dow", children: d }, i)) }),
    Array.from({ length: weeks }, (_, w) => {
      const ws = addDays(start, w * 7);
      const we = addDays(ws, cols - 1);
      const lanes = [];
      const placed = [];
      for (const it of sorted) {
        if (diff(it.end, ws) < 0 || diff(it.start, we) > 0) continue;
        const from = Math.max(0, diff(it.start, ws));
        const to = Math.min(cols - 1, diff(it.end, ws));
        let lane = lanes.findIndex((l) => l.slice(from, to + 1).every((x) => !x));
        if (lane < 0) {
          lanes.push(Array(cols).fill(false));
          lane = lanes.length - 1;
        }
        for (let i = from; i <= to; i++) lanes[lane][i] = true;
        placed.push({ item: it, lane, from, to, cutStart: diff(it.start, ws) < 0, cutEnd: diff(it.end, we) > 0 });
      }
      return /* @__PURE__ */ jsxs54("div", { className: cx("ad-month__week", span !== "month" && !lanes.length && "ad-month__week--no-bars"), role: "group", style: { ["--ad-lanes"]: Math.max(1, lanes.length) }, "aria-label": `${ws.toLocaleDateString(locale, { month: "short", day: "numeric" })} \u2013 ${we.toLocaleDateString(locale, { month: "short", day: "numeric" })}`, children: [
        Array.from({ length: cols }, (_2, i) => {
          const d = addDays(ws, i);
          const wk = d.getDay() === 0 || d.getDay() === 6;
          const mark = marks?.(d);
          return /* @__PURE__ */ jsx62("div", { "aria-hidden": dayProps ? void 0 : true, ...hooksOf3(dayProps?.(d)), style: { gridColumn: i + 1 }, className: "ad-month__cell", "data-outside": span === "month" && d.getMonth() !== first.getMonth() || void 0, "data-weekend": shadeWeekends && wk || void 0, "data-ring": diff(d, today) === 0 || ringDay?.(d) || void 0, children: /* @__PURE__ */ jsxs54("span", { className: "ad-month__day", children: [
            /* @__PURE__ */ jsx62("span", { className: "ad-month__num", "data-today": diff(d, today) === 0 || void 0, children: d.getDate() }),
            mark != null && /* @__PURE__ */ jsx62("span", { className: "ad-month__marks", children: mark })
          ] }) }, i);
        }),
        placed.map(({ item, lane, from, to, cutStart, cutEnd }) => {
          const style = { gridColumn: `${from + 1} / ${to + 2}`, ["--ad-lane"]: lane, ...barColour(item.color, hueOf(item.color)) };
          const ms = !!item.milestone;
          const cls = cx("ad-bar", "ad-striped", "ad-month__bar", !ms && !item.unconfirmed && !!style["--ad-bar"] && "ad-bar--hued", !ms && (item.unconfirmed ? "ad-bar--unconfirmed" : "ad-bar--confirmed"), ms && "ad-month__bar--milestone", ms && diff(item.end, today) < 0 && "ad-month__bar--past", item.unconfirmed && "ad-month__bar--unconfirmed", cutStart && "ad-month__bar--cut-start", cutEnd && "ad-month__bar--cut-end", item.selected && "ad-month__bar--selected");
          const hooks = { ...hooksOf3(itemProps?.(item)), ...item.selected ? { "aria-current": true } : {} };
          const inner = /* @__PURE__ */ jsxs54("span", { className: "ad-bar__label", children: [
            ms && /* @__PURE__ */ jsx62("span", { className: "ad-month__diamond ad-diamond", "aria-hidden": "true", style: hueOf(item.color) ? { ["--ad-diamond"]: hueOf(item.color) } : void 0 }),
            code(item),
            /* @__PURE__ */ jsx62(DeptGlyph, { hue: item.color }),
            /* @__PURE__ */ jsx62("span", { className: "ad-bar__name", title: typeof item.label === "string" ? item.label : void 0, children: item.label })
          ] });
          return onOpen ? /* @__PURE__ */ jsx62("button", { type: "button", ...hooks, className: cls, style, onClick: (e) => {
            hooks.onClick?.(e);
            onOpen(item);
          }, children: inner }, item.id) : /* @__PURE__ */ jsx62("span", { ...hooks, className: cls, style, children: inner }, item.id);
        }),
        dayContent && Array.from({ length: cols }, (_2, i) => {
          const content = dayContent(addDays(ws, i));
          return content == null ? null : /* @__PURE__ */ jsx62("div", { className: "ad-month__content", style: { gridColumn: i + 1 }, children: content }, `content-${i}`);
        })
      ] }, w);
    })
  ] });
}
function YearCalendar({ year, today: todayIn, busy, onPressDay, weekStart = 1, locale = "en-US", className }) {
  const today = dayOf(todayIn);
  const y = year.getFullYear();
  return /* @__PURE__ */ jsx62("section", { className: cx("ad-year", className), "aria-label": String(y), children: Array.from({ length: 12 }, (_, m) => {
    const first = new Date(y, m, 1);
    const start = weekStartOf(first, weekStart);
    const last = new Date(y, m + 1, 0);
    const cells = Math.ceil((diff(last, start) + 1) / 7) * 7;
    return /* @__PURE__ */ jsxs54("div", { className: "ad-year__month", role: "group", "aria-label": first.toLocaleDateString(locale, { month: "long", year: "numeric" }), children: [
      /* @__PURE__ */ jsx62("div", { className: "ad-year__name", "aria-hidden": "true", children: first.toLocaleDateString(locale, { month: "short" }).toUpperCase() }),
      /* @__PURE__ */ jsx62("div", { className: "ad-year__days", children: Array.from({ length: cells }, (_2, i) => {
        const d = addDays(start, i);
        if (d.getMonth() !== m) return /* @__PURE__ */ jsx62("span", { className: "ad-year__day ad-year__day--outside", "aria-hidden": "true" }, i);
        const holds = !!busy?.(d);
        const attrs = { "data-busy": holds || void 0, "data-today": diff(d, today) === 0 || void 0 };
        const name = d.toLocaleDateString(locale, { weekday: "long", month: "long", day: "numeric" });
        return onPressDay ? /* @__PURE__ */ jsx62("button", { type: "button", ...attrs, className: "ad-year__day", "aria-label": name, onClick: () => onPressDay(d), children: d.getDate() }, i) : /* @__PURE__ */ jsx62("span", { ...attrs, className: "ad-year__day", children: d.getDate() }, i);
      }) })
    ] }, m);
  }) });
}
function Booking({ name, time, unconfirmed, color, stripe, style, onOpen, bookingProps, ends, actions, mark, labelOutside, meta, metaBeside, fit, narrow, dragging, selected, creating }) {
  const asButton = !!onOpen && !ends && actions == null;
  const Tag = asButton ? "button" : "div";
  const hue = useHue(color);
  const kind = useNamedColour(stripe);
  const hooks = hooksOf3(bookingProps);
  const boxRef = useRef46(null);
  const [gone, setGone] = useState38(0);
  useLayoutEffect20(() => {
    const el = boxRef.current;
    if (!el) return;
    const read2 = () => {
      const room = el.clientHeight - parseFloat(getComputedStyle(el).paddingBottom);
      let g = 0;
      [["ad-booking__time", 1], ["ad-booking__meta", 2]].forEach(([cls, bit2]) => {
        const c = el.querySelector(`:scope > .${cls}`);
        if (c && c.textContent?.trim() && c.offsetTop + c.offsetHeight > room + 0.5) g |= bit2;
      });
      setGone((p) => p === g ? p : g);
    };
    read2();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(read2) : null;
    ro?.observe(el);
    return () => ro?.disconnect();
  }, [name, time, meta, fit, narrow, labelOutside]);
  const grip = (side, h) => h && /* @__PURE__ */ jsx62("span", { role: h["aria-label"] ? "button" : void 0, "aria-hidden": h["aria-label"] ? void 0 : true, ...hooksOf3(h), className: `ad-booking__grip ad-booking__grip--${side}` });
  const inControl = (t) => !!t.closest(".ad-booking__grip, .ad-booking__actions");
  const beside = !!onOpen && !asButton;
  const controls = /* @__PURE__ */ jsxs54(Fragment31, { children: [
    grip("start", ends?.start),
    actions != null && /* @__PURE__ */ jsx62("span", { className: "ad-booking__actions", children: /* @__PURE__ */ jsx62(ButtonSizeScope, { size: "row", children: actions }) }),
    grip("end", ends?.end)
  ] });
  const block = /* @__PURE__ */ jsxs54(
    Tag,
    {
      ...hooks,
      ref: (n) => {
        boxRef.current = n;
      },
      type: asButton ? "button" : void 0,
      role: onOpen && !asButton ? "button" : hooks.role,
      tabIndex: onOpen && !asButton ? 0 : hooks.tabIndex,
      onClick: (e) => {
        hooks.onClick?.(e);
        if (!inControl(e.target)) onOpen?.();
      },
      onKeyDown: (e) => {
        hooks.onKeyDown?.(e);
        if (onOpen && !asButton && e.target === e.currentTarget && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          onOpen();
        }
      },
      className: cx("ad-booking", "ad-striped", !unconfirmed && !creating && !!barColour(color, hue)["--ad-bar"] && "ad-booking--hued", unconfirmed && !creating && "ad-booking--unconfirmed", creating && "ad-booking--creating", !asButton && onOpen && "ad-booking--press", labelOutside && "ad-booking--outside", metaBeside && "ad-booking--beside", fit && "ad-booking--fit", narrow && "ad-booking--narrow", dragging && "ad-booking--dragging", selected && "ad-booking--selected"),
      "data-dragging": dragging || void 0,
      "aria-current": selected || hooks["aria-current"],
      style: (() => {
        const c = { ...barColour(color, hue), ...kind ? { "--ad-stripe": kind } : {} };
        return beside ? c : { ...style, ...c };
      })(),
      "data-kind": kind ? stripe : void 0,
      children: [
        !beside && grip("start", ends?.start),
        /* @__PURE__ */ jsxs54("span", { className: "ad-booking__name", children: [
          /* @__PURE__ */ jsx62(DeptGlyph, { hue: color }),
          name
        ] }),
        !labelOutside && !fit && /* @__PURE__ */ jsx62("span", { className: "ad-booking__time", "data-gone": gone & 1 ? "" : void 0, children: time }),
        meta != null && !fit && !narrow && /* @__PURE__ */ jsx62("span", { className: "ad-booking__meta", "data-gone": gone & 2 ? "" : void 0, children: meta }),
        mark != null && mark !== false && /* @__PURE__ */ jsx62("span", { className: "ad-booking__mark", children: mark }),
        !beside && actions != null && /* @__PURE__ */ jsx62("span", { className: "ad-booking__actions", children: /* @__PURE__ */ jsx62(ButtonSizeScope, { size: "row", children: actions }) }),
        !beside && grip("end", ends?.end)
      ]
    }
  );
  return beside ? /* @__PURE__ */ jsxs54("div", { className: "ad-booking-hold", style, children: [
    block,
    controls
  ] }) : block;
}
function NowMarker({ time, style }) {
  return /* @__PURE__ */ jsxs54("span", { className: "ad-now", style, children: [
    /* @__PURE__ */ jsx62("span", { className: "ad-now__time", children: time }),
    /* @__PURE__ */ jsx62("span", { className: "ad-now__dot", "aria-hidden": "true" })
  ] });
}
function WeekendShade({ children, className }) {
  const on = useShow().weekendShading;
  return /* @__PURE__ */ jsx62("div", { className: cx(on && "ad-weekend", className), children });
}
var clockHour = (h) => String((h + 11) % 12 + 1);
function scrollerAbove(el) {
  let box = el.parentElement;
  while (box && !/auto|scroll/.test(getComputedStyle(box).overflowY)) box = box.parentElement;
  return box ?? document.documentElement;
}
var SCROLL_REST_MS = 120;
function headsInView(grid, across) {
  const all = [...grid.querySelectorAll(".ad-time-grid__head")];
  if (!across) return all;
  const left = grid.querySelector(".ad-time-grid__gutter")?.getBoundingClientRect().right ?? grid.getBoundingClientRect().left;
  const right = grid.querySelector(".ad-time-grid__tail")?.getBoundingClientRect().left ?? grid.getBoundingClientRect().right;
  const seen2 = all.filter((n) => {
    const b = n.getBoundingClientRect();
    return b.right > left + 1 && b.left < right - 1;
  });
  return seen2.length ? seen2 : all;
}
function headContentHeight(head) {
  let foot = 0;
  for (const n of head.children) {
    if (!(n instanceof HTMLElement)) continue;
    const cs = getComputedStyle(n);
    if (cs.position === "absolute" || cs.display === "none") continue;
    foot = Math.max(foot, n.offsetTop + n.offsetHeight + (parseFloat(cs.marginBottom) || 0));
  }
  if (!foot) return head.offsetHeight;
  return Math.ceil(foot + (parseFloat(getComputedStyle(head).paddingBottom) || 0));
}
function TimeGrid({ headerEnd, startHour, endHour, bookings = [], columns, now: now2, hourLabel = clockHour, onOpen, itemProps, columnProps, ariaLabel, bandHours, onPressAt, over, visibleHours, scrollTo, asideWidth = "narrow", hourHeight = "compact", bandHeading, allDayContent, todayLine, columnsShown, pageStart, pageEnd, className }) {
  const hours = Math.max(1, endHour - startHour);
  const frame = useRef46(null);
  const sectionEnd = useContext16(SectionEndCtx);
  const claim = sectionEnd?.claim, release2 = sectionEnd?.release;
  const wantsLine = headerEnd != null && (columns?.length ?? 1) > 1;
  const [onLine, setOnLine] = useState38(false);
  useLayoutEffect20(() => {
    const el = frame.current;
    if (!el || !wantsLine || !claim || !release2) return void 0;
    setOnLine(claim(el));
    return () => {
      release2(el);
      setOnLine(false);
    };
  }, [wantsLine, claim, release2]);
  const [barW, setBarW] = useState38(0);
  useEffect28(() => {
    const el = frame.current;
    if (!el || !headerEnd || !visibleHours) return;
    const read2 = () => {
      const cs = getComputedStyle(el);
      const w = el.offsetWidth - el.clientWidth - parseFloat(cs.borderLeftWidth) - parseFloat(cs.borderRightWidth);
      setBarW((was) => was === w ? was : Math.max(0, w));
    };
    read2();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(read2) : null;
    ro?.observe(el);
    return () => ro?.disconnect();
  }, [headerEnd, visibleHours]);
  const [headH, setHeadH] = useState38(0);
  const [asideCap, setAsideCap] = useState38(0);
  const [contentH, setContentH] = useState38(0);
  const across = !!visibleHours && !!columnsShown && columnsShown > 0;
  const [viewW, setViewW] = useState38(0);
  useLayoutEffect20(() => {
    const el = frame.current;
    if (!el || !across) return void 0;
    const read2 = () => setViewW((was) => was === el.clientWidth ? was : el.clientWidth);
    read2();
    if (typeof ResizeObserver === "undefined") return void 0;
    const ro = new ResizeObserver(read2);
    ro.observe(el);
    return () => ro.disconnect();
  }, [across]);
  useLayoutEffect20(() => {
    const el = frame.current;
    if (!el) return;
    const measure = () => {
      let h = 0;
      headsInView(el, across).forEach((n) => {
        h = Math.max(h, headContentHeight(n));
      });
      setHeadH((was) => was === h ? was : h);
      const content = el.querySelector(".ad-time-grid__allday-content");
      const contentHeight = content?.offsetHeight ?? 0;
      setContentH((was) => was === contentHeight ? was : contentHeight);
      if (asideWidth === "wide") {
        const col = el.querySelector(".ad-time-grid__column");
        const full = tokenPx("--w-aside", 160);
        const cap2 = col ? Math.min(full, Math.floor(col.offsetWidth / 2)) : full;
        setAsideCap((was) => was === cap2 ? was : cap2);
      }
      if (asideWidth === "narrow") return;
      el.querySelectorAll(".ad-time-grid__aside").forEach((a) => {
        let floor = -Infinity;
        a.querySelectorAll(":scope > .ad-time-grid__moment").forEach((m) => {
          m.style.marginTop = "";
          const top = m.offsetTop, push = Math.max(0, floor - top);
          m.style.marginTop = `${push}px`;
          floor = top + push + m.offsetHeight;
        });
      });
    };
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(measure);
    el.querySelectorAll(".ad-time-grid__head, .ad-time-grid__head > *, .ad-time-grid__allday-content").forEach((n) => ro.observe(n));
    let off = false;
    if (document.fonts?.status === "loading") void document.fonts.ready.then(() => {
      if (!off) measure();
    });
    let rest = 0;
    const onScroll = () => {
      window.clearTimeout(rest);
      rest = window.setTimeout(measure, SCROLL_REST_MS);
    };
    if (across) el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      off = true;
      ro.disconnect();
      window.clearTimeout(rest);
      el.removeEventListener("scroll", onScroll);
    };
  });
  useEffect28(() => {
    const el = frame.current;
    if (!el || scrollTo == null) return;
    const go = () => {
      const hour2 = el.querySelector(".ad-time-grid__hour");
      const hourPx = hour2?.offsetHeight || el.scrollHeight / Math.max(1, hours + (el.querySelector(".ad-time-grid__allday") ? 1 : 0));
      if (!hourPx) return false;
      if (visibleHours) {
        el.scrollTop = Math.max(0, (scrollTo - startHour) * hourPx);
        return true;
      }
      const box = scrollerAbove(el);
      const body = el.querySelector(".ad-time-grid__body");
      const lane = el.querySelector(".ad-time-grid__allday");
      if (!body) return false;
      const held = (el.querySelector(".ad-time-grid__allday-content")?.offsetHeight ?? 0) + (lane?.offsetHeight ?? 0) + (el.querySelector(".ad-time-grid__head, .ad-time-grid__day")?.offsetHeight ?? 0);
      box.scrollTop = Math.max(0, box.scrollTop + body.getBoundingClientRect().top - box.getBoundingClientRect().top + (scrollTo - startHour) * hourPx - held);
      return true;
    };
    go();
    if (typeof ResizeObserver === "undefined") return;
    const scroller = visibleHours ? el : scrollerAbove(el);
    const target = scroller === document.documentElement ? window : scroller;
    const kinds = ["wheel", "touchstart", "pointerdown", "keydown"];
    const ro = new ResizeObserver(() => {
      go();
    });
    const leave = () => {
      ro.disconnect();
      kinds.forEach((k) => target.removeEventListener(k, leave));
    };
    kinds.forEach((k) => target.addEventListener(k, leave, { passive: true }));
    ro.observe(el);
    const hour = el.querySelector(".ad-time-grid__hour");
    if (hour) ro.observe(hour);
    return leave;
  }, [scrollTo, startHour, hours, visibleHours]);
  const allDayCount = (columns ?? []).some((c) => c.allDay) ? Math.max(1, ...(columns ?? []).map((c) => c.allDay?.length ?? 0)) : 0;
  useLayoutEffect20(() => {
    const el = frame.current;
    if (!el || hourHeight !== "fill") return;
    const box = scrollerAbove(el);
    const least = tokenPx("--h-hour-min", 16);
    const fit = () => {
      const was = el.querySelector(".ad-time-grid__hour")?.offsetHeight ?? 0;
      const topHour = visibleHours && was ? el.scrollTop / was : null;
      let last2 = least;
      const set = (h2) => {
        last2 = h2;
        el.style.setProperty("--ad-hour", `${h2}px`);
      };
      set(least);
      const spare = box.getBoundingClientRect().bottom - el.getBoundingClientRect().bottom + box.scrollTop;
      const shown = Math.min(hours, visibleHours ?? hours);
      const h = least + Math.max(0, spare) / shown;
      set(h);
      const over2 = box.scrollHeight - box.clientHeight;
      if (over2 > 0) set(Math.max(least, h - over2 / shown));
      if (topHour != null) el.scrollTop = topHour * last2;
    };
    fit();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(fit);
    ro.observe(box);
    return () => {
      ro.disconnect();
      el.style.removeProperty("--ad-hour");
    };
  }, [hourHeight, hours, visibleHours, allDayCount, contentH]);
  const pressAt = (colId) => (e) => {
    if (!onPressAt) return;
    const t = e.target;
    if (t !== e.currentTarget && !t.classList.contains("ad-time-grid__hour")) return;
    const r = e.currentTarget.getBoundingClientRect();
    const h = startHour + (r.height > 0 ? (e.clientY - r.top) / r.height * hours : 0);
    onPressAt(colId, Math.round(h * 12) / 12);
  };
  const at = (h) => `calc(var(--ad-hour) * ${Math.max(0, Math.min(hours, h - startHour))})`;
  const cols = columns ?? [{ id: "day", label: "", bookings }];
  const hueOf = useHueOf();
  const allDayRows = allDayCount;
  const anyBand = cols.some((c) => c.band);
  const headBand = !!bandHeading && anyBand;
  const scrolls = !!visibleHours;
  const last = cols[cols.length - 1];
  const lastHeaded = !!last && (last.head != null || headBand || !!last.label);
  const corner = headerEnd != null && !onLine && !scrolls && lastHeaded ? /* @__PURE__ */ jsx62("span", { className: "ad-time-grid__corner", children: headerEnd }) : null;
  const grid = /* @__PURE__ */ jsxs54("div", { ref: frame, className: cx("ad-time-grid", !!visibleHours && "ad-time-grid--scrolls", `ad-time-grid--aside-${asideWidth}`, hourHeight === "roomy" && "ad-time-grid--roomy", across && "ad-time-grid--across", className), role: "group", "aria-label": ariaLabel, tabIndex: visibleHours ? 0 : void 0, style: { ["--ad-hours"]: hours, ["--ad-allday-rows"]: allDayRows, ["--ad-column-count"]: cols.length, ["--ad-allday-content-h"]: `${contentH}px`, ...visibleHours ? { ["--ad-visible-hours"]: visibleHours } : {}, ...headH ? { ["--ad-head-h"]: `${headH}px` } : {}, ...asideWidth === "wide" && asideCap ? { ["--ad-aside"]: `${asideCap}px` } : {}, ...across ? { ["--ad-across"]: columnsShown, ...viewW ? { ["--ad-view-w"]: `${viewW}px` } : {} } : {} }, children: [
    onLine && sectionEnd?.slot && createPortal3(headerEnd, sectionEnd.slot),
    headerEnd != null && !onLine && !scrolls && !lastHeaded && /* @__PURE__ */ jsx62("div", { className: "ad-time-grid__corner", children: headerEnd }),
    /* @__PURE__ */ jsxs54("div", { className: "ad-time-grid__gutter", "aria-hidden": pageStart != null && across ? void 0 : true, children: [
      across && pageStart != null && /* @__PURE__ */ jsx62("div", { className: "ad-time-grid__page ad-time-grid__page--start", children: pageStart }),
      anyBand && !headBand && /* @__PURE__ */ jsx62("div", { className: "ad-time-grid__band-space" }),
      allDayContent != null && /* @__PURE__ */ jsx62("div", { className: "ad-time-grid__content-space" }),
      allDayRows > 0 && /* @__PURE__ */ jsx62("div", { className: "ad-time-grid__allday-space" }),
      /* @__PURE__ */ jsxs54("div", { className: "ad-time-grid__hours", children: [
        Array.from({ length: hours }, (_, i) => now2 && Math.abs(startHour + i - now2.at) < (hourHeight === "fill" ? 0.75 : 0.5) ? null : /* @__PURE__ */ jsx62("span", { className: cx("ad-time-grid__hour-label", i === 0 && "ad-time-grid__hour-label--first"), style: { top: at(startHour + i) }, children: hourLabel(startHour + i) }, i)),
        now2 && /* @__PURE__ */ jsx62(NowMarker, { time: now2.time, style: { position: "absolute", top: at(now2.at), right: 0, transform: "translateY(-50%)" } })
      ] })
    ] }),
    cols.map((c, colAt) => /* @__PURE__ */ jsxs54("div", { className: cx("ad-time-grid__column", over === c.id && "ad-time-grid__column--over"), role: "group", "aria-label": c.label || void 0, children: [
      todayLine?.column === c.id && /* @__PURE__ */ jsx62("span", { className: "ad-today ad-time-grid__today", "aria-hidden": "true", style: { left: `${Math.max(0, Math.min(1, todayLine.at ?? 0)) * 100}%` } }),
      c.head != null || headBand ? /* @__PURE__ */ jsxs54("div", { className: "ad-time-grid__head", children: [
        headBand && /* @__PURE__ */ jsx62(BandHeading, { band: c.band }),
        c.head,
        colAt === cols.length - 1 && corner
      ] }) : c.label && /* @__PURE__ */ jsxs54("span", { className: "ad-time-grid__day", children: [
        /* @__PURE__ */ jsxs54("span", { className: "ad-time-grid__day-line", children: [
          /* @__PURE__ */ jsx62("span", { className: "ad-time-grid__day-label", children: c.label }),
          c.marks != null && /* @__PURE__ */ jsx62("span", { className: "ad-time-grid__marks", children: /* @__PURE__ */ jsx62(ButtonSizeScope, { size: "row", children: c.marks }) }),
          colAt === cols.length - 1 && corner
        ] }),
        c.figure != null && /* @__PURE__ */ jsx62("span", { className: "ad-time-grid__figure", children: c.figure })
      ] }),
      anyBand && !headBand && (c.band ? /* @__PURE__ */ jsx62(PhaseBand, { ...c.band }) : /* @__PURE__ */ jsx62("div", { className: "ad-time-grid__band-space" })),
      allDayContent != null && (colAt === 0 ? /* @__PURE__ */ jsx62("div", { className: "ad-time-grid__allday-content", children: allDayContent }) : /* @__PURE__ */ jsx62("div", { className: "ad-time-grid__content-space", "aria-hidden": "true" })),
      allDayRows > 0 && /* @__PURE__ */ jsx62("div", { role: "group", ...hooksOf3(columnProps?.(c.id)), className: "ad-time-grid__allday", style: { ["--ad-lane-over"]: cols.length - colAt }, children: (c.allDay ?? []).map((item) => {
        const hooks = hooksOf3(itemProps?.(item));
        const cls = cx("ad-bar", "ad-striped", "ad-month__bar", "ad-time-grid__item", item.unconfirmed ? "ad-bar--unconfirmed" : "ad-bar--confirmed", item.unconfirmed && "ad-month__bar--unconfirmed", !item.unconfirmed && !!barColour(item.color, hueOf(item.color))["--ad-bar"] && "ad-bar--hued");
        const style = { ...barColour(item.color, hueOf(item.color)), ...item.span && item.span > 1 ? { ["--ad-span"]: item.span } : {} };
        const inner = /* @__PURE__ */ jsxs54("span", { className: "ad-bar__label", children: [
          code(item),
          item.icon ? slotIcon(item.icon, { size: "sm" }) : /* @__PURE__ */ jsx62(DeptGlyph, { hue: item.color }),
          /* @__PURE__ */ jsx62("span", { className: "ad-bar__name", title: typeof item.label === "string" ? item.label : void 0, children: item.label })
        ] });
        return onOpen ? /* @__PURE__ */ jsx62("button", { type: "button", ...hooks, "data-span": item.span && item.span > 1 ? item.span : void 0, className: cls, style, onClick: (e) => {
          hooks.onClick?.(e);
          onOpen(item);
        }, children: inner }, item.id) : /* @__PURE__ */ jsx62("span", { ...hooks, "data-span": item.span && item.span > 1 ? item.span : void 0, className: cls, style, children: inner }, item.id);
      }) }),
      /* @__PURE__ */ jsxs54("div", { className: cx("ad-time-grid__body", c.aside && "ad-time-grid__body--aside"), onClick: pressAt(c.id), children: [
        (c.blocks ?? []).map((b) => {
          const reach = b.span ? Math.max(colAt, ...b.span.map((id) => cols.findIndex((x) => x.id === id))) - colAt + 1 : 1;
          const n = reach > 1 ? 1 : Math.max(1, b.lanes ?? 1), k = Math.min(n - 1, Math.max(0, b.lane ?? 0));
          return /* @__PURE__ */ jsx62("div", { className: cx("ad-time-grid__slot", reach > 1 && "ad-time-grid__slot--span"), "data-lane": n > 1 ? `${k + 1}/${n}` : void 0, style: { top: at(b.start), height: `calc(${at(b.end)} - ${at(b.start)})`, ...n > 1 ? { ["--ad-lane-k"]: k, ["--ad-lanes"]: n } : {}, ...reach > 1 ? { ["--ad-span"]: reach } : {} }, children: b.node }, b.id);
        }),
        c.aside && /* @__PURE__ */ jsx62("div", { className: "ad-time-grid__aside", children: [...c.aside].sort((x, y) => x.at - y.at).map((m, i) => {
          const words2 = [m.time, m.title].filter(Boolean).join(" ");
          const inner = m.node ?? (asideWidth === "narrow" ? /* @__PURE__ */ jsx62("span", { className: "ad-time-grid__moment-mark", "aria-label": m.onPress ? void 0 : words2, role: m.onPress ? void 0 : "img" }) : /* @__PURE__ */ jsxs54(Fragment31, { children: [
            m.time && /* @__PURE__ */ jsx62("span", { className: "ad-time-grid__moment-time", children: m.time }),
            m.title && /* @__PURE__ */ jsx62("span", { className: "ad-time-grid__moment-title", title: m.title, children: m.title })
          ] }));
          const shown = m.hue ? hueOf(m.hue) : void 0;
          const style = { top: at(m.at), ...shown ? { ["--ad-stripe"]: shown } : {} };
          const cls = cx("ad-time-grid__moment", m.unconfirmed && "ad-time-grid__moment--unconfirmed", m.hue && "ad-time-grid__moment--hued");
          return m.onPress ? /* @__PURE__ */ jsx62("button", { type: "button", className: cx(cls, "ad-time-grid__moment--press"), style, "aria-label": words2 || void 0, title: asideWidth === "narrow" ? words2 : void 0, onClick: (e) => {
            e.stopPropagation();
            m.onPress();
          }, children: inner }, i) : /* @__PURE__ */ jsx62("span", { className: cls, style, title: asideWidth === "narrow" && words2 ? words2 : void 0, children: inner }, i);
        }) }),
        Array.from({ length: hours }, (_, i) => /* @__PURE__ */ jsx62("div", { className: cx("ad-time-grid__hour", bandHours && i % 2 === 1 && "ad-time-grid__hour--band"), "aria-hidden": "true", "data-collision-ok": "line" }, i)),
        c.bookings.map(({ id, start, end, ...b }) => /* @__PURE__ */ jsx62("div", { className: "ad-time-grid__slot", style: { top: at(start), height: `calc(${at(end)} - ${at(start)})` }, children: /* @__PURE__ */ jsx62(Booking, { ...b, style: { height: "100%" } }) }, id))
      ] })
    ] }, c.id)),
    across && /* @__PURE__ */ jsx62("div", { className: "ad-time-grid__tail", children: pageEnd != null && /* @__PURE__ */ jsx62("div", { className: "ad-time-grid__page ad-time-grid__page--end", children: pageEnd }) })
  ] });
  if (headerEnd == null || !scrolls) return grid;
  return /* @__PURE__ */ jsxs54("div", { className: "ad-time-grid-frame", style: { ["--ad-bar-w"]: `${barW}px` }, children: [
    grid,
    !onLine && /* @__PURE__ */ jsx62("div", { className: "ad-time-grid__corner ad-time-grid__corner--pinned", children: headerEnd })
  ] });
}
function DayCell({ day, today, where, whereLabel, away, travel, letter, ground, label, compact, picked, dayProps }) {
  const colour = useNamedColour(where);
  const wash = useNamedColour(ground === "none" ? void 0 : ground);
  const n = daysBetween(today, day);
  const weekend = day.getDay() === 0 || day.getDay() === 6;
  const hooks = hooksOf3(dayProps);
  return /* @__PURE__ */ jsxs54(
    "div",
    {
      ...hooks,
      role: "group",
      "aria-label": [day.toDateString(), typeof label === "string" ? label : "", whereLabel, away ? "away" : "", travel ? "travelling" : ""].filter(Boolean).join(", "),
      className: cx("ad-day-cell", n < 0 && "ad-day-cell--past", n === 0 && "ad-day-cell--today", weekend && "ad-day-cell--weekend", away && "ad-day-cell--away", wash && "ad-day-cell--ground", compact && "ad-day-cell--compact", picked && "ad-day-cell--picked"),
      "data-picked": picked ? "" : void 0,
      style: wash ? { ["--ad-ground"]: wash } : void 0,
      children: [
        /* @__PURE__ */ jsx62("span", { className: "ad-day-cell__letter", "aria-hidden": "true", children: letter ?? ENGLISH.weekdayLetters[day.getDay()] }),
        /* @__PURE__ */ jsx62("span", { className: "ad-day-cell__number", "aria-hidden": "true", children: day.getDate() }),
        /* @__PURE__ */ jsx62("span", { className: "ad-day-cell__where", "aria-hidden": "true", style: colour ? { ["--ad-where"]: colour } : void 0, "data-where": colour ? true : void 0 }),
        label != null && label !== false && /* @__PURE__ */ jsx62("span", { className: "ad-day-cell__label", title: compact && typeof label === "string" ? label : void 0, "aria-hidden": typeof label === "string" ? true : void 0, children: label }),
        travel && /* @__PURE__ */ jsx62("span", { className: "ad-day-cell__travel", "aria-hidden": "true", children: /* @__PURE__ */ jsx62(Icon, { job: "plane", size: "sm" }) })
      ]
    }
  );
}
function BandHeading({ band }) {
  if (!band) return /* @__PURE__ */ jsx62("div", { className: "ad-time-grid__band-heading ad-time-grid__band-heading--none", "aria-hidden": "true" });
  return /* @__PURE__ */ jsx62("div", { className: cx("ad-group-heading", "ad-group-heading--rule-above", "ad-time-grid__band-heading", band.unconfirmed && "ad-time-grid__band-heading--unconfirmed"), children: band.label ? /* @__PURE__ */ jsx62("h2", { className: "ad-group-heading__title ad-time-grid__band-name", children: band.label }) : null });
}
function PhaseBand({ label, color, unconfirmed }) {
  const drawn = useNamedColour(color);
  return /* @__PURE__ */ jsx62("div", { className: cx("ad-time-grid__band", drawn && String(color).startsWith("project-") && "ad-time-grid__band--project", unconfirmed && "ad-time-grid__band--unconfirmed", label && "ad-time-grid__band--first"), style: drawn ? { ["--ad-wash"]: drawn } : void 0, children: label && /* @__PURE__ */ jsx62("span", { className: "ad-time-grid__band-label", children: label }) });
}

// src/components/Map/Map.tsx
import { useEffect as useEffect29, useMemo as useMemo7, useRef as useRef47, useState as useState39 } from "react";

// src/components/Map/worldGeo.ts
var GEO_LAT_MAX = 84;
var GEO_LAT_MIN = -56;
function decode(s) {
  return s.split(";").map((r) => r.split(" ").map((pt) => {
    const i = pt.indexOf(",");
    return [+pt.slice(0, i), +pt.slice(i + 1)];
  }));
}
var LAND_SRC = "-180,69 -177.5,68.2 -174.9,67.2 -175,66.6 -174.3,66.3 -174.6,67.1 -171.9,66.9 -169.9,66 -170.9,65.5 -172.5,65.4 -172.6,64.5 -173.9,64.3 -174.7,64.6 -176,64.9 -176.2,65.4 -177.2,65.5 -178.4,65.4 -178.9,65.7 -178.7,66.1 -179.9,65.9 -179.4,65.4 -180,65 -181.3,64.5 -182.6,64.6 -181.7,64.1 -180.6,63 -180.8,62.3 -182.6,62.5 -185.4,61.8 -186.3,61.7 -189.3,60.3 -189.7,59.9 -191.1,60.6 -193.7,59.8 -194.2,60.2 -195.1,59.7 -196.5,59.9 -196.8,59.2 -198,58.2 -197.9,57.8 -196.8,57.6 -196.9,56.2 -197.9,56.1 -198.3,55.3 -197.9,54.9 -199.6,54.3 -200,53.2 -201.5,53 -201.8,51.9 -203.2,51 -203.6,51.7 -204.6,55.4 -204.1,56.8 -203.2,57.4 -203.2,57.8 -201.6,58.1 -199.9,59.3 -198.1,60.3 -196.3,61.1 -195.5,62.6 -196.7,62.5 -197.3,61.6 -199.9,60.5 -200.7,61.8 -203.3,61.4 -205.8,59.8 -205,59.1 -208.7,58.8 -208.7,59.5 -210.2,59.7 -211.5,59.2 -214.5,59.3 -217.8,59 -224.9,54.7 -223.3,54.6 -222.8,54 -221.8,53.8 -221.2,54.3 -220.1,54.2 -218.7,53.1 -218.6,52.2 -219.4,51.2 -219.5,50 -219.9,48.4 -221.4,47 -221.8,46.3 -225.1,43.4 -226.5,42.8 -227.1,42.8 -227.7,43.3 -229.6,42.3 -230.3,41.6 -230.3,40.9 -231.4,40.2 -232.5,39.8 -232.6,39.2 -231.6,38.6 -230.8,37.4 -230.5,36.8 -230.5,35.6 -230.9,35.1 -232.6,34.5 -233.5,34.4 -233.4,35.7 -233.9,36.7 -233.1,36.9 -233.8,37.7 -235.3,38.1 -234.6,39.4 -235.7,39.9 -237.1,39.6 -237.9,39.2 -238.9,38.9 -238.4,39.4 -238.6,39.8 -237.8,40.4 -238.4,40.9 -240.4,39.9 -241,39.3 -242,39.2 -242.5,38.7 -241.9,38.1 -241.1,37.9 -241.1,37.4 -240.3,37.2 -239.2,37.9 -237.6,37.5 -237.5,36.9 -238.9,36.7 -239.4,36.1 -240.3,35.6 -240.8,34.9 -239.8,34.4 -239.4,33.4 -238.1,31.7 -238.1,30.9 -238.7,30.7 -238.5,30.1 -237.9,29.8 -238.3,28.2 -238.9,28.1 -240.4,25.7 -241.3,24.5 -244.1,22.8 -245.2,22.7 -245.8,22.2 -246.2,22.5 -246.8,22.1 -248.2,21.6 -249.2,21.4 -249.6,20.3 -250.1,20.3 -250.4,21 -250.1,21.4 -251.5,21.7 -253.3,20.7 -254.1,19.8 -254.3,19.1 -252.6,16.7 -251.7,16.1 -251.1,15.3 -250.7,13.4 -250.8,11.7 -252.8,10.4 -253.6,9.5 -254.8,8.6 -255.2,9.2 -254.9,9.9 -255.7,10.5 -256.5,10.6 -257.4,12.2 -258.3,12.6 -259.2,12.6 -259,13.4 -259.9,13.4 -260,12.3 -260.8,10 -260.8,9.2 -260.1,9.2 -259.5,7.4 -259,6.9 -258.4,6.7 -257,5.5 -256.6,4.9 -256.5,2.8 -256.1,2.5 -255.8,1.3 -256.5,1.2 -258.6,2.8 -259.3,3.9 -259.8,5.3 -259.7,6 -260.5,7.3 -261.5,8.4 -261.9,8.3 -261.4,9.9 -261.5,10.7 -261.2,11.4 -261.6,12 -261.5,13.1 -261.9,13.6 -262.4,16.1 -262.8,16.9 -264.6,15.7 -265.8,16 -265.5,17.3 -265.7,18.2 -266.5,19.4 -267.9,21.2 -268.2,22.2 -268.6,22.8 -269.5,22.8 -269.7,21.8 -271,22.1 -271.1,21.7 -273,21.5 -273,20.7 -273.5,20.2 -274.9,19.5 -276.1,18.3 -277.8,17 -277.8,16.6 -279.7,15.9 -280,15.1 -279.7,13 -280.1,12.1 -280.1,10.4 -280.7,10.3 -281.1,9.5 -280.8,9.2 -281.7,8.9 -282.5,8 -283.4,8.9 -284.3,11.3 -285.1,12.7 -285.6,14.6 -286.5,16 -287.2,19.2 -287.4,21.4 -288.8,20.8 -289.5,20.9 -290.8,22.1 -290.4,22.5 -291.8,23.7 -292.6,23.9 -292.9,24.7 -293.6,25.4 -295.5,25.2 -298.5,25.1 -302.6,25.7 -303,27 -303.5,27.1 -305.3,26.5 -306.5,26.8 -307.5,27.6 -308.5,27.9 -309.9,30.1 -310.4,30 -311.1,30.3 -311.4,29.9 -312,30 -311.9,29.3 -311.2,27.7 -309.8,26.7 -309.9,25.9 -309.2,24.8 -309.3,25.5 -308.7,26.1 -308.4,25.8 -308.6,24.6 -308.2,24 -307.4,24.2 -306,24.1 -303.6,26.4 -303.6,24.9 -302.6,23.9 -301.3,23.6 -300.2,22.3 -301.5,20.4 -302,20.5 -302.3,19.7 -302.2,19.1 -303.4,18.6 -303.7,17.9 -304.3,17.9 -304.7,17.2 -305.8,17 -307.6,16.4 -307.8,15.6 -310.4,14.7 -311.3,14 -312.1,14 -312.6,13.6 -314.4,13.3 -315,12.7 -316.5,12.6 -317.1,14.8 -317.3,16.8 -318.2,17.8 -319.1,19.5 -320.2,20.3 -320.9,21.3 -320.9,22.6 -321.5,23.7 -322.5,24.3 -322.8,25.1 -324.9,28.1 -325.4,28.1 -325,29.4 -326.1,27.6 -326.9,28.4 -327.6,29.9 -327.3,28.7 -325.9,26.1 -324.3,23.9 -324.5,23.1 -323.1,22 -322.8,21 -323,20.8 -322.5,18.6 -321.6,18 -320.7,15.9 -318.8,14.5 -316.7,12.4 -317.3,11.7 -316.5,11.3 -315.9,10.4 -313.4,10.8 -311.6,11.4 -310.7,11.4 -308.9,12 -309,10.6 -309.4,9.2 -310.5,6.8 -311.4,5.3 -313.4,2.9 -316.9,0.3 -318,-0.9 -318.4,-1.7 -319.7,-2.6 -320.4,-4.3 -320.8,-4.7 -321.3,-5.9 -321.2,-6.5 -320.6,-6.8 -320.8,-8.5 -320,-10.1 -319.5,-10.8 -319.6,-11.8 -319.4,-14.2 -319.2,-14.7 -319.9,-16.1 -320.5,-16.7 -322.6,-17.6 -323.7,-18.7 -325.2,-19.8 -325.3,-20.5 -324.4,-22.1 -324.4,-23.7 -325,-24.5 -327,-25.4 -327.4,-25.7 -327.1,-26.2 -327.5,-28.3 -328.7,-29.4 -329.9,-31.1 -331.8,-32.8 -334.2,-33.9 -335.3,-34 -336.4,-33.8 -337.4,-33.9 -340.4,-34.8 -341.8,-33.9 -342.1,-32.6 -341.8,-32.4 -341.8,-31.7 -342.4,-30.7 -343.7,-28.6 -344.4,-27.8 -344.8,-27.1 -345.6,-23.9 -345.7,-22.1 -346.6,-20.9 -347.4,-19 -348.2,-18.1 -348.4,-16.7 -347.8,-14.4 -347.3,-13.1 -346.4,-12 -346.3,-10.7 -347.1,-9.2 -346.8,-8.6 -347.3,-6.9 -348.1,-5 -348.9,-4 -350.6,-2.1 -351.2,-1.1 -350.5,1 -350.7,1.2 -350.2,3.1 -351.1,3.9 -351.5,4.8 -353.3,4.2 -354.1,4.3 -355,5.6 -355.7,6.3 -357.3,6.3 -358.9,5.9 -362,4.7 -364,5.2 -365.8,5 -367.5,4.3 -369,4.8 -370.8,6.1 -371.4,6.8 -372.4,7.3 -372.9,7.8 -373.2,8.9 -374.6,10.2 -374.8,10.9 -376.1,11.5 -376.6,12.2 -376.7,13.6 -377.6,14.7 -377.2,14.9 -376.5,16.1 -376.1,18.1 -376.4,19.6 -376.3,20.1 -377.1,21 -377,21.9 -376.3,22.7 -376,23.7 -375.1,24.5 -374.4,26.3 -373.8,26.6 -373.1,27.6 -372.6,28 -371.7,28.1 -370.4,29.1 -369.6,29.9 -369.8,31.2 -369.3,32.6 -368.7,33.2 -366.9,34.1 -365.9,35.8 -365.2,35.8 -364.6,35.3 -363.6,35.4 -362.2,35.2 -361.2,35.7 -360.1,35.9 -358.5,36.6 -355.2,36.9 -354.7,36.7 -353.7,37.1 -351.6,36.9 -350.5,37.4 -349.8,37.2 -349.8,36.7 -349,37.1 -349.4,36.4 -349.1,35.7 -349.2,34.8 -349.8,34.3 -349.7,33.8 -349.1,33.8 -348.9,33.3 -347.3,32.8 -346.1,32.7 -344.8,32.3 -344.3,31.4 -342,30.8 -340.9,30.3 -339.9,31 -340.2,31.8 -339.1,32.7 -338.5,32.8 -337.1,32.6 -336.8,32.2 -335.1,31.9 -334.8,31.6 -333.5,31.6 -331.1,30.9 -329.9,31.5 -328.3,31.4 -326.2,31 -325.7,31.2 -325,32.8 -324,34.6 -323.9,35.8 -324.4,36.6 -325.3,36.8 -326,36.2 -327.5,36.1 -328.3,36.6 -329.4,36.7 -329.6,36.3 -330.3,36.1 -331.3,36.7 -332.4,36.7 -333,37.7 -333.7,38.2 -333.2,39 -333.8,39.5 -332.7,40.4 -331.2,40.5 -330.8,41.2 -328.9,41.1 -327.7,41.7 -326.5,42 -324.8,42 -323.1,41.3 -321.7,40.9 -319.6,41 -318.4,41.5 -318.5,42.6 -319.7,43.1 -321.3,44.3 -322.5,44.7 -323.3,45.2 -322.6,45.4 -321.8,46.2 -322.3,46.6 -320.9,47 -320.9,47.3 -322.6,47 -323.2,46.7 -324.2,46.6 -325,46.3 -325,45.7 -324.5,45.4 -323.5,45.5 -323.7,45.1 -324.8,44.9 -326.1,44.4 -326.7,44.6 -326.5,45 -327.5,45.3 -326.4,45.9 -326.7,46.1 -328.3,46.3 -328.3,46.7 -329.3,46.6 -330.4,45.3 -331.2,44.9 -331.4,43.7 -332.3,42.6 -331.9,41.6 -331,41.3 -331.2,41.1 -332.4,41 -333.6,40.2 -333.9,40.8 -335.1,40.9 -336.3,40.7 -335.6,40.1 -336.7,40 -337.2,40.5 -337.1,39.7 -336.6,39.2 -337,39 -336,38.2 -336,37.7 -336.9,37.9 -336.6,37.4 -337.2,37.3 -336.8,36.4 -337.5,36.4 -338.3,36.8 -338.9,38.3 -340.6,40.3 -340.5,41.7 -341.1,42.3 -344,43.5 -344.8,44.2 -345.1,45.1 -345.7,45.2 -346,44.8 -346.1,45.6 -346.9,45.7 -347.7,45.4 -347.7,44.6 -347.4,44.1 -346.5,43.6 -346,42.8 -344.9,42 -344.1,42 -344.1,41.5 -342.5,40.9 -341.6,40.4 -341.7,39.8 -342.3,40.3 -343.1,40.4 -343.5,39.8 -342.8,39.4 -343.9,38 -344.3,37.9 -343.9,39 -344.6,40 -346.4,41.2 -347.1,41.3 -349.5,42.9 -349.8,43.9 -351.1,44.4 -353.5,43.1 -355.4,43.4 -356.9,43.1 -357,41.9 -357.9,41.2 -359.2,41 -360.3,39.3 -359.9,38.7 -360.5,38.3 -360.7,37.6 -361.4,37.4 -362.1,36.7 -364.4,36.7 -365.4,35.9 -365.9,36 -366.5,36.9 -367.5,37.1 -367.9,36.8 -368.9,36.9 -368.8,38.3 -369.5,38.7 -368.8,40.8 -369,42.6 -369.4,43 -368,43.7 -364.3,43.4 -361.9,43.4 -361.4,44 -361.2,46 -362.2,47.1 -363,47.6 -364.5,48 -364.6,48.7 -363.3,48.9 -361.6,48.6 -361.9,49.8 -361,49.3 -358.7,50.1 -358.4,50.9 -356.7,51.3 -356.2,51.6 -355.3,53.1 -353.9,53.5 -353.1,53.5 -352.1,53.7 -351.9,53.5 -351.2,54 -351.9,55.5 -351.9,56.5 -351.5,57.1 -350.6,57.2 -349.4,57.7 -349.6,56.6 -349.1,56.5 -350.4,55.5 -350.1,54.6 -349.1,54.4 -349.1,54 -347.5,54.5 -345.9,53.8 -345.2,54.1 -342.4,54.9 -341.3,54.4 -340.3,54.4 -340.1,54.9 -338.7,55.2 -338.9,56.8 -338.4,57.4 -337.5,57.8 -336.7,57 -335.9,57 -335.6,58.4 -336.6,58.6 -336.7,59.2 -334.1,59.6 -332,59.5 -330.9,60 -331.9,60.5 -333.7,60.4 -337.1,59.8 -337.7,60.4 -338.7,60.7 -338.5,61.7 -338.9,62.6 -337.6,63.8 -335.3,64.9 -334.6,65.1 -334.7,65.5 -336.1,66 -337.8,65.7 -338.8,65 -338.6,64.4 -342.2,62.7 -342.9,61.3 -342.2,60.6 -341.2,60.1 -342.1,59 -343.2,58.7 -343.6,57 -344.1,56.1 -345.3,56.2 -345.9,55.4 -347.1,55.4 -347.4,56.3 -348.2,57.4 -349,58.9 -349.6,59.5 -351.6,58.3 -352.9,58.1 -354.3,58.6 -354.7,59.7 -355,62 -354.1,62.6 -351.4,63.5 -349.5,64.5 -345.2,67.8 -340.8,69.8 -338.6,70.3 -337,70.2 -335.5,71 -333.6,71 -331.8,71.2 -328.7,70.5 -330,70.2 -328.9,69.6 -327.9,69.9 -326.2,69.3 -323.5,69.1 -319.7,67.9 -318.9,67.5 -318.9,66.8 -320,66.3 -321.6,66 -326.1,66.8 -326.8,66.6 -325.2,65.9 -325.1,64.4 -323,63.9 -322.9,64.3 -323.5,64.8 -322.8,65.1 -320.4,64.5 -319.6,64.8 -320.2,65.5 -317.9,66.5 -317,66.4 -316,66.1 -315.5,66.8 -316.3,67.4 -315.8,68 -316.5,68.6 -313.7,68.2 -313.2,67.7 -314.4,67.6 -314.4,67 -313.7,66.7 -312.1,66.9 -311.9,67.5 -306.3,68.9 -305.5,68.8 -306.5,68.2 -305.3,68.1 -304.6,68.4 -302.7,68.5 -301.2,68.9 -300.1,68.3 -298.9,68.9 -300,69.5 -299.4,69.9 -296.5,69.5 -295.1,69.2 -291.5,68.1 -290.8,68.6 -291.9,69.4 -293.1,69.5 -292.7,69.9 -293.3,71 -291.5,71.9 -290.8,72.8 -290.1,73 -287.4,72.8 -287.2,72.2 -288.2,71.4 -287.5,71.1 -287.2,70.4 -287.4,69 -286.3,68.4 -286.8,67.7 -288.7,66.3 -287.6,66.2 -287.2,66.5 -286.1,66.8 -285.8,67.3 -284.9,67.8 -285.5,68.3 -285.1,69 -286.2,69.1 -286.4,69.6 -285.6,70.6 -286.9,71.4 -285.1,72.1 -285.3,72.8 -284.8,72.9 -284.3,72.3 -284.7,71.3 -283.6,71.2 -284.1,71.9 -282.4,72.3 -280.3,72.3 -278.5,71.7 -279.4,72.6 -279.5,73.6 -277.7,73.9 -275.3,73.8 -273.2,73.9 -274,74.5 -272.8,75.1 -271.7,75.1 -269.7,75.6 -267.1,75.8 -266.8,76 -264.1,76.1 -263.3,75.9 -261.1,76.4 -259.2,76.4 -259,76.9 -258,77.3 -255.6,77.7 -253.9,77.4 -255.3,77.1 -253,77 -252.8,76.5 -251.8,76.7 -248.9,76.7 -246.7,76.2 -245.9,75.8 -246.1,75.3 -249.8,74.5 -250.6,74.2 -247.9,73.8 -247,74 -246.5,73.3 -246,73.6 -244.4,73.8 -241.2,73.6 -241,73.1 -236.8,73 -236.7,73.7 -234.6,73.6 -233,73.6 -231.4,73 -230.9,72.4 -231.5,72 -230.3,71.2 -228.7,70.8 -227.7,71.8 -226.1,71.4 -224.4,71.7 -222.5,71.3 -221.8,71.6 -220.1,71.5 -220.9,72.4 -219.5,72.8 -210.5,72.2 -209.6,71.6 -207,70.8 -203,71 -201,70.9 -200.2,70.5 -200.3,69.7 -199.1,69.4 -197.7,69.6 -195.9,69.7 -194.1,69.5 -192.2,69.6 -190.4,68.7 -189.2,69 -190,69.7 -189.5,70.1 -186.4,69.8 -184.3,69.9 -181.4,69.4 -180,69;-90.5,69.5 -90.5,68.5 -89.2,69.3 -88,68.6 -88.3,67.9 -87.3,67.2 -86.3,67.9 -85.6,68.8 -85.5,69.9 -82.6,69.7 -81.3,69.2 -81.2,68.7 -82,68.1 -81.3,67.6 -81.4,67.1 -83.3,66.4 -84.7,66.3 -85.8,66.6 -86.1,66.1 -87.3,64.8 -88.5,64.1 -89.9,64 -90.7,63.6 -90.8,63 -91.9,62.8 -93.2,62 -94.2,60.9 -94.6,60.1 -94.7,58.9 -93.2,58.8 -92.3,57.1 -90.9,57.3 -89,56.9 -87.3,56 -85,55.3 -82.3,55.1 -82.4,54.3 -82.1,53.3 -81.4,52.2 -79.9,51.2 -79.1,51.5 -78.6,52.6 -79.1,54.1 -79.8,54.7 -78.2,55.1 -77.1,55.8 -76.5,56.5 -76.6,57.2 -77.3,58.1 -78.5,58.8 -77.3,59.9 -77.8,60.8 -78.1,62.3 -77.4,62.6 -74.7,62.2 -73.8,62.4 -71.7,61.5 -71.4,61.1 -69.6,61.1 -69.6,60.2 -69.3,59 -68.4,58.8 -67.7,58.2 -66.2,58.8 -65.2,59.9 -64.6,60.3 -61.4,57 -61.8,56.3 -60.5,55.8 -59.6,55.2 -58,54.9 -57.3,54.6 -56.9,53.8 -56.2,53.6 -55.8,53.3 -55.7,52.1 -57.1,51.4 -58.8,51.1 -60,50.2 -61.7,50.1 -63.9,50.3 -66.4,50.2 -67.2,49.5 -68.5,49.1 -71.1,46.8 -70.3,47 -68.7,48.3 -66.6,49.1 -65.1,49.2 -64.2,48.7 -65.1,48.1 -64.5,46.2 -63.2,45.7 -61.5,45.9 -60.5,47 -60.5,46.3 -59.8,45.9 -61,45.3 -63.3,44.7 -64.2,44.3 -65.4,43.5 -66.1,43.6 -66.2,44.5 -64.4,45.3 -67.1,45.1 -67,44.8 -68,44.3 -70.1,43.7 -70.8,42.9 -70.5,41.8 -70,41.6 -72.9,41.2 -73.7,40.9 -72.2,41.1 -71.9,40.9 -74,40.6 -74.2,39.7 -74.9,38.9 -75.5,39.5 -75.1,38.4 -75.9,37.2 -75.7,37.9 -76.5,38.7 -76.3,37 -76,36.9 -75.7,35.6 -76.4,34.8 -77.4,34.5 -78.1,33.9 -78.6,33.9 -79.2,33.2 -80.3,32.5 -81.3,31.4 -81.5,30.7 -81,29.2 -80.1,26.9 -80.4,25.2 -81.2,25.2 -81.7,25.9 -82.9,27.9 -82.7,28.6 -83.7,29.9 -84.1,30.1 -85.1,29.6 -86.4,30.4 -88.4,30.4 -89.6,30.2 -89.4,29.2 -90.9,29.1 -91.6,29.7 -92.5,29.6 -93.2,29.8 -94.7,29.5 -95.6,28.7 -96.6,28.3 -97.4,27.4 -97.1,25.9 -97.7,24.3 -97.9,22.4 -97.2,20.6 -95.9,18.8 -94.8,18.6 -94.4,18.1 -91.4,18.9 -90.8,19.3 -90.3,21 -88.5,21.5 -87.1,21.5 -86.8,20.8 -87.4,20.3 -87.4,19.5 -87.8,18.3 -88.1,18.5 -88.4,16.5 -88.9,15.9 -86.4,15.8 -86,16 -84.4,15.8 -83.1,15 -83.6,13.1 -83.5,12.4 -83.9,11.4 -83.4,10.4 -82.2,9.2 -81.4,8.8 -79.9,9.3 -79.6,9.6 -78.1,9.2 -77.4,8.7 -76.8,8.6 -75.7,9.4 -75.5,10.6 -74.2,11.3 -73.4,11.2 -71.8,12.4 -71.1,12.1 -71.4,11.5 -71.9,11.4 -71.6,10.4 -72.1,9.9 -71.7,9.1 -71.3,9.1 -71,9.9 -71.4,11 -70.2,11.4 -69.9,12.2 -69.6,11.5 -68.9,11.4 -68.2,10.6 -66.2,10.6 -65.7,10.2 -64.9,10.1 -64.3,10.6 -61.9,10.7 -62.7,10.4 -62.4,9.9 -61.6,9.9 -60.8,9.4 -60.7,8.6 -60.2,8.6 -59.1,8 -58.1,6.8 -57.1,6 -55.9,5.8 -55,6 -52.9,5.4 -51.3,4.2 -50.5,1.9 -50,1.7 -49.9,1 -50.7,0.2 -50.4,-0.1 -48.6,-0.2 -48.6,-1.2 -47.8,-0.6 -44.9,-1.6 -44.4,-2.1 -44.6,-2.7 -43.4,-2.4 -41.5,-2.9 -40,-2.9 -38.5,-3.7 -37.2,-4.8 -35.6,-5.1 -35.2,-5.5 -34.7,-7.3 -35.1,-9 -37,-11 -37.7,-12.2 -39,-13.8 -38.9,-15.7 -39.3,-17.9 -39.6,-18.3 -39.8,-19.6 -40.8,-20.9 -40.9,-21.9 -41.8,-22.4 -42,-23 -43.1,-23 -44.6,-23.4 -45.4,-23.8 -46.5,-24.1 -47.6,-24.9 -48.5,-25.9 -48.5,-27.2 -48.9,-28.7 -49.6,-29.2 -50.7,-31 -52.3,-32.2 -52.7,-33.2 -53.8,-34.4 -54.9,-35 -56.2,-34.9 -57.1,-34.4 -57.8,-34.5 -58.4,-33.9 -58.5,-34.4 -57.2,-35.3 -57.4,-36 -56.7,-36.4 -56.8,-36.9 -57.7,-38.2 -59.2,-38.7 -61.2,-38.9 -62.3,-38.8 -62.1,-39.4 -62.3,-40.2 -62.1,-40.7 -62.7,-41 -63.8,-41.2 -64.7,-40.8 -65.1,-41.1 -65,-42.1 -64.3,-42.4 -63.8,-42 -63.5,-42.6 -64.4,-42.9 -65.2,-43.5 -65.6,-45 -66.5,-45 -67.3,-45.6 -67.6,-46.3 -66.6,-47 -65.6,-47.2 -66,-48.1 -67.2,-48.7 -67.8,-49.9 -68.7,-50.3 -69.1,-50.7 -68.8,-51.8 -68.2,-52.4 -69.5,-52.3 -70.8,-52.9 -71,-53.8 -72.6,-53.5 -74.9,-52.3 -75.3,-51.6 -75,-51 -75.5,-50.4 -75.6,-48.7 -75.2,-47.7 -74.1,-46.9 -75.6,-46.6 -74.7,-45.8 -74.4,-44.1 -73.2,-44.5 -72.7,-42.4 -73.4,-42.1 -73.7,-43.4 -74.3,-43.2 -73.7,-39.9 -73.2,-39.3 -73.6,-37.2 -73.2,-37.1 -71.9,-33.9 -71.4,-32.4 -71.7,-30.9 -71.4,-30.1 -71.5,-28.9 -70.9,-27.6 -70.7,-25.7 -70.1,-21.4 -70.2,-19.8 -70.4,-18.3 -71.4,-17.8 -71.5,-17.4 -73.4,-16.4 -75.2,-15.3 -76,-14.6 -76.4,-13.8 -76.3,-13.5 -77.1,-12.2 -79,-8.4 -79.8,-7.2 -81.3,-6.1 -80.9,-5.7 -81.4,-4.7 -81.1,-4 -80.3,-3.4 -79.8,-2.7 -80,-2.2 -80.4,-2.7 -81,-2.2 -80.9,-1.1 -80.6,-0.9 -80,0.4 -80.1,0.8 -78.9,1.4 -78.4,2.6 -77.9,2.7 -77.1,3.8 -77.5,4.1 -77.3,4.7 -77.5,5.6 -77.5,6.7 -78.2,7.5 -78.2,8.3 -79.1,9 -80.5,8.1 -80,7.5 -80.9,7.2 -81.1,7.8 -81.7,8.1 -83,8.2 -83.7,8.7 -83.6,9.1 -84.9,9.8 -85.1,9.6 -85.8,10.1 -85.7,11.1 -87.7,12.9 -87.8,13.4 -88.5,13.2 -91.2,13.9 -92.2,14.5 -93.4,15.6 -94.7,16.2 -96.6,15.7 -98,16.1 -98.9,16.6 -100.8,17.2 -101.9,17.9 -103.5,18.3 -103.9,18.7 -105,19.3 -105.7,20.4 -105.3,21.4 -106,22.8 -106.9,23.8 -107.9,24.5 -108.4,25.2 -109.4,25.8 -109.3,26.4 -110.4,27.2 -110.6,27.9 -111.2,27.9 -112.2,29 -113.2,30.8 -113.1,31.2 -114.8,31.8 -114.9,31.4 -114.7,30.2 -113,28.4 -112.8,27.8 -111.6,26.7 -110.7,24.8 -110.7,24.3 -110.2,24.3 -109.4,23.4 -110,22.8 -110.3,23.4 -112.2,24.7 -112.3,26 -113.5,26.8 -114.5,27.1 -115.1,27.7 -114.6,27.7 -114.2,28.6 -115.5,29.6 -116.7,31.6 -117.3,33 -118.5,34 -120.4,34.4 -120.7,35.2 -121.7,36.2 -122.5,37.6 -123.7,39 -123.9,39.8 -124.4,40.3 -124.2,42 -124.5,42.8 -124.1,43.7 -123.9,45.5 -124.1,46.9 -124.7,48.2 -124.6,48.4 -123.1,48 -122.6,47.1 -122.3,47.4 -122.5,48.2 -123,49 -125.6,50.4 -127.4,50.8 -128,51.7 -127.8,52.3 -129.1,52.8 -129.3,53.6 -130.5,54.3 -130.5,54.8 -132,55.5 -132.2,56.4 -133.5,57.2 -134.1,58.1 -136.6,58.2 -137.8,58.5 -139.9,59.5 -142.6,60.1 -144,60 -145.9,60.5 -147.1,60.9 -148.2,60.7 -148,60 -149.7,59.7 -151.7,59.2 -151.9,59.7 -151.4,60.7 -150.3,61 -150.6,61.3 -151.9,60.7 -152.6,60.1 -154,59.4 -153.3,58.9 -154.2,58.1 -156.3,57.4 -156.6,57 -158.1,56.5 -158.4,56 -159.6,55.6 -160.3,55.6 -163.1,54.7 -164.8,54.4 -164.9,54.6 -162.9,55.3 -161.8,55.9 -160.6,56 -160.1,56.4 -157.7,57.6 -157.6,58.3 -157,58.9 -159.1,58.4 -159.7,58.9 -160,58.6 -160.4,59.1 -161.4,58.7 -162,58.7 -161.9,59.6 -162.5,60 -163.8,59.8 -165.3,60.5 -165.4,61.1 -166.1,61.5 -165.7,62.1 -164.6,63.1 -163.1,63.1 -162.3,63.5 -161.5,63.5 -160.8,63.8 -161.5,64.4 -160.8,64.8 -162.5,64.6 -162.8,64.3 -163.5,64.6 -165,64.4 -166.4,64.7 -166.8,65.1 -168.1,65.7 -166.7,66.1 -164.5,66.6 -163.7,66.6 -163.8,66.1 -161.7,66.1 -162.5,66.7 -163.7,67.1 -165.4,68 -166.8,68.4 -166.2,68.9 -164.4,68.9 -163.2,69.4 -162.9,69.9 -161.9,70.3 -159,70.9 -158.1,70.8 -156.6,71.4 -155.1,71.1 -154.3,70.7 -153.9,70.9 -152.2,70.8 -152.3,70.6 -150.7,70.4 -149.7,70.5 -147.6,70.2 -144.9,70 -143.6,70.2 -142.1,69.9 -139.1,69.5 -137.5,69 -136.5,68.9 -134.4,69.6 -132.9,69.5 -131.4,69.9 -129.8,70.2 -129.1,69.8 -128.4,70 -128.1,70.5 -127.4,70.4 -125.8,69.5 -124.4,70.2 -124.3,69.4 -123.1,69.6 -122.7,69.9 -121.5,69.8 -119.9,69.4 -116.2,68.8 -115.2,68.9 -113.9,68.4 -115.3,67.9 -113.5,67.7 -110.8,67.8 -109.9,68 -108.9,67.4 -107.8,67.9 -108.8,68.3 -108.2,68.7 -106.1,68.8 -104.3,68 -103.2,68.1 -101.5,67.6 -99.9,67.8 -98.4,67.8 -98.6,68.4 -97.7,68.6 -96.1,68.2 -96.1,67.3 -95.5,68.1 -94.7,68.1 -94.2,69.1 -95.3,69.7 -96.5,70.1 -96.4,71.2 -95.2,71.9 -93.9,71.8 -92.9,71.3 -91.5,70.2 -92.4,69.7 -90.5,69.5;-27.1,83.5 -20.8,82.7 -22.7,82.3 -31.9,82.2 -31.4,82 -27.9,82.1 -24.8,81.8 -22.9,82.1 -22.1,81.7 -23.2,81.2 -20.6,81.5 -15.8,81.9 -12.8,81.7 -12.2,81.3 -16.3,80.6 -16.8,80.3 -20,80.2 -17.7,80.1 -19.7,78.8 -19.7,77.6 -18.5,77 -20,76.9 -21.7,76.6 -19.8,76.1 -19.6,75.2 -20.7,75.2 -19.4,74.3 -21.6,74.2 -20.4,73.8 -20.8,73.5 -23.6,73.3 -22.3,72.6 -22.3,72.2 -24.3,72.6 -24.8,72.3 -23.4,72.1 -22.1,71.5 -21.8,70.7 -23.5,70.5 -25.5,71.4 -25.2,70.8 -26.4,70.2 -22.3,70.1 -25,69.3 -27.7,68.5 -30.7,68.1 -31.8,68.1 -32.8,67.7 -34.2,66.7 -36.4,66 -39.8,65.5 -40.7,64.8 -40.7,64.1 -41.2,63.5 -42.8,62.7 -42.4,61.9 -43.4,60.1 -44.8,60 -46.3,60.9 -48.3,60.9 -49.2,61.4 -49.9,62.4 -51.6,63.6 -52.1,64.3 -52.3,65.2 -53.7,66.1 -53.3,66.8 -54,67.2 -53,68.4 -51.5,68.7 -50.9,69.9 -53.5,69.3 -54.7,69.6 -54.8,70.3 -54.4,70.8 -53.4,70.8 -51.4,70.6 -54,71.5 -55,71.4 -55.8,71.7 -54.7,72.6 -55.3,73 -57.3,74.7 -58.6,75.1 -58.6,75.5 -61.3,76.1 -63.4,76.2 -68.5,76.1 -71.4,77 -68.8,77.3 -66.8,77.4 -71,77.6 -73.3,78 -73.2,78.4 -65.7,79.4 -65.3,79.8 -68,80.1 -67.1,80.5 -63.7,81.2 -62.2,81.3 -62.6,81.8 -60.3,82 -57.2,82.2 -54.1,82.2 -53,81.9 -50.4,82.4 -48,82.1 -46.6,82 -44.5,81.7 -46.9,82.2 -46.8,82.6 -43.4,83.2 -39.9,83.2 -38.6,83.5 -35.1,83.6 -27.1,83.5;143.6,-13.8 143.9,-14.5 144.6,-14.2 145.4,-15 145.3,-15.4 145.6,-16.8 146.2,-17.8 146.4,-19 147.5,-19.5 148.8,-20.4 149.7,-22.3 150.1,-22.1 150.7,-22.4 150.9,-23.5 152.9,-25.3 153.1,-26.1 153.1,-27.3 153.6,-28.1 153.5,-29 153.1,-30.4 152.9,-31.6 152.4,-32.6 151.7,-33 151,-34.3 150.1,-36.4 150,-37.4 149.4,-37.8 148.3,-37.8 147.4,-38.2 146.3,-39 144.9,-38.4 145,-37.9 143.6,-38.8 140.6,-38 140,-37.4 139.6,-36.1 139.1,-35.7 138.1,-35.6 138.4,-35.1 138.2,-34.4 137.7,-35.1 136.8,-35.3 137.4,-34.7 137.9,-33.6 137.8,-32.9 137,-33.8 136.4,-34.1 136,-34.9 135.2,-34.5 135.2,-33.9 134.1,-32.8 134.3,-32.6 133,-32 132.3,-32 131.3,-31.5 129.5,-31.6 127.1,-32.3 126.1,-32.2 124.2,-33 123.7,-33.9 122.2,-34 121.3,-33.8 119.9,-34 118,-35.1 116.6,-35 115,-34.2 115,-33.6 115.5,-33.5 115.8,-32.2 115.2,-30.6 115,-29.5 114.6,-28.5 114.2,-28.1 114,-27.3 113.4,-25.6 114.2,-26.3 114.2,-25.8 113.4,-24.4 113.8,-23.1 113.7,-22.5 114.1,-21.8 114.2,-22.5 114.6,-21.8 116.7,-20.7 117.4,-20.7 120.9,-19.7 122.2,-18.2 122.3,-17.3 123,-16.4 123.4,-17.3 123.9,-17.1 123.5,-16.6 123.8,-16.1 124.3,-16.3 124.4,-15.6 125.7,-14.2 127.1,-13.8 128.4,-14.9 129.6,-15 129.4,-14.4 130.6,-12.5 131.2,-12.2 132.6,-12.1 132.6,-11.6 131.8,-11.3 132.4,-11.1 133.6,-11.8 135.3,-12.2 136.5,-11.9 137,-12.4 135.4,-14.7 135.5,-15 137.1,-15.9 139.3,-17.4 140.2,-17.7 140.9,-17.4 141.7,-15 141.5,-13.7 141.7,-12.4 142.1,-11 142.5,-10.7 142.9,-11.8 143.5,-12.8 143.6,-13.8;-180,-16.6 -180.6,-16.8 -181.3,-17 -181.4,-16.6 -180.6,-16.4 -180,-16.1 -180,-16.6;-86.6,73.2 -85.8,72.5 -84.9,73.3 -82.3,73.8 -80.6,72.7 -80.8,72.1 -78.8,72.4 -77.8,72.8 -75.6,72.2 -74.2,71.8 -74.1,71.3 -72.2,71.6 -71.2,70.9 -68.8,70.5 -67.9,70.1 -67,69.2 -68.8,68.7 -66.5,68.1 -64.9,67.8 -63.4,66.9 -61.9,66.9 -62.2,66.2 -63.9,65 -65.1,65.4 -66.7,66.4 -68,66.3 -68.1,65.7 -67.1,65.1 -65.3,64.4 -64.7,63.4 -65,62.7 -66.3,62.9 -68.8,63.7 -66.3,62.3 -66.2,61.9 -68.9,62.3 -71,62.9 -72.2,63.4 -71.9,63.7 -74.8,64.7 -74.8,64.4 -77.7,64.2 -78.6,64.6 -77.9,65.3 -74,65.5 -74.3,65.8 -73.9,66.3 -72.7,67.3 -73.3,68.1 -74.8,68.6 -76.9,68.9 -76.2,69.1 -77.3,69.8 -78.2,69.8 -79,70.2 -79.5,69.9 -81.3,69.7 -84.9,70 -88.7,70.4 -89.5,70.8 -88.5,71.2 -89.9,71.2 -90.2,72.2 -89.4,73.1 -88.4,73.5 -85.8,73.8 -86.6,73.2;-180,71.5 -180,70.8 -181.1,70.8 -181.3,71.1 -180,71.5;-68.5,83.1 -63.7,82.9 -61.9,82.6 -61.9,82.4 -64.3,81.9 -66.8,81.7 -67.7,81.5 -65.5,81.5 -67.8,80.9 -69.5,80.6 -71.2,79.8 -73.2,79.6 -73.9,79.4 -76.9,79.3 -75.5,79.2 -76.2,79 -75.4,78.5 -76.3,78.2 -77.9,77.9 -78.4,77.5 -79.8,77.2 -79.6,77 -77.9,77 -77.9,76.8 -80.6,76.2 -83.2,76.5 -86.1,76.3 -89.5,76.5 -89.6,77 -87.8,77.2 -88.3,77.9 -87.6,78 -85,77.5 -86.3,78.2 -88,78.4 -87.2,78.8 -85.4,79 -85.1,79.3 -86.5,79.7 -86.9,80.3 -84.2,80.2 -83.4,80.1 -81.8,80.5 -84.1,80.6 -87.6,80.5 -89.4,80.9 -91.4,81.6 -91.6,81.9 -90.1,82.1 -87,82.3 -85.5,82.7 -84.3,82.6 -83.2,82.3 -82.4,82.9 -79.3,83.1 -76.3,83.2 -75.7,83.1 -72.8,83.2 -68.5,83.1;134.1,-1.2 134.4,-2.8 135.5,-3.4 136.3,-2.3 137.4,-1.7 138.3,-1.7 139.9,-2.4 141,-2.6 142.7,-3.3 144.6,-3.9 145.8,-4.9 146,-5.5 147.6,-6.1 147.9,-6.6 147,-6.7 147.2,-7.4 148.1,-8 148.7,-9.1 149.3,-9.1 149.3,-9.5 150.8,-10.3 150,-10.7 149.8,-10.4 147.9,-10.1 146.6,-8.9 146,-8.1 144.7,-7.6 143.3,-8.2 143.4,-9 142.6,-9.3 141,-9.1 140.1,-8.3 139.1,-8.1 138.9,-8.4 137.6,-8.4 138,-7.6 138.7,-7.3 138.4,-6.2 137.9,-5.4 136,-4.5 135.2,-4.5 133.7,-3.5 133,-4.1 132.8,-3.3 132,-2.8 133.7,-2.2 132.2,-2.2 131.8,-1.6 130.9,-1.4 130.5,-0.9 131.9,-0.7 132.4,-0.4 134,-0.8 134.1,-1.2;141,37.1 140.6,36.3 140.8,35.8 140.3,35.1 139,34.7 137.2,34.6 135.8,33.5 135.1,33.8 135.1,34.6 133.3,34.4 132.2,33.9 131,33.9 132,33.1 131.3,31.5 130.7,31 130.2,31.4 130.4,32.3 129.8,32.6 129.4,33.3 130.4,33.6 130.9,34.2 131.9,34.8 132.6,35.4 134.6,35.7 135.7,35.5 136.7,37.3 137.4,36.8 139.4,38.2 140.1,39.4 139.9,40.6 140.3,41.2 141.4,41.4 141.9,40 141.9,39.2 141,38.2 141,37.1;105.8,-5.9 104.7,-5.9 103.9,-5 102.6,-4.2 101.4,-2.8 100.1,-0.7 99.3,0.2 98.6,1.8 97.7,2.5 97.2,3.3 96.4,3.9 95.4,5 95.3,5.5 97.5,5.2 98.4,4.3 99.7,3.2 100.6,2.1 101.7,2.1 102.5,1.4 103.1,0.6 103.8,0.1 103.4,-0.7 104.4,-1.1 104.9,-2.3 105.6,-2.4 106.1,-3.1 105.9,-4.3 105.8,-5.9;117.9,1.8 119,0.9 117.8,0.8 117.5,0.1 117.5,-0.8 116.6,-1.5 116.5,-2.5 116.1,-4 116,-3.7 114.9,-4.1 114.5,-3.5 113.3,-3.1 112.1,-3.5 111.7,-3 110.2,-2.9 110.1,-1.6 109.6,-1.3 109.1,-0.5 109.1,1.3 109.7,2 110.4,1.7 111.2,1.9 111.4,2.7 113,3.1 114.2,4.5 116.2,6.1 116.7,6.9 117.1,6.9 117.7,6 119.2,5.4 119.1,5 118.4,5 118.6,4.5 117.9,4.1 117.3,3.2 118,2.3 117.9,1.8;57.5,70.7 56.9,70.6 53.7,70.8 53.4,71.2 51.6,71.5 51.5,72 52.5,72.2 52.4,72.8 54.4,73.6 53.5,73.8 55.9,74.6 55.6,75.1 57.9,75.6 61.2,76.3 64.5,76.4 66.2,76.8 68.2,76.9 68.9,76.5 68.2,76.2 61.6,75.3 58.5,74.3 55.4,72.4 55.6,71.5 57.5,70.7;50.1,-13.6 50.5,-15.2 50.2,-16 49.9,-15.4 49.9,-16.5 49.5,-17.1 49.4,-18 47.1,-24.9 45.4,-25.6 44,-25 43.3,-22.1 43.4,-21.3 44.4,-20.1 44.5,-19.4 44,-18.3 44,-17.4 44.4,-16.2 46.3,-15.8 47.7,-14.6 48.8,-13.1 49.2,-12 50.1,-13.6;-114.2,73.1 -114.7,72.7 -112.4,73 -111.1,72.5 -109.9,73 -109,72.6 -108.2,71.7 -107.7,72.1 -108.4,73.1 -107.5,73.2 -105.4,72.7 -104.5,71 -101,70 -101.1,69.6 -102.7,69.5 -102.1,69.1 -102.4,68.8 -106,69.2 -107.1,69.1 -109,68.8 -113.3,68.5 -113.9,69 -115.2,69.3 -116.1,69.2 -117.3,70 -115.1,70.2 -113.7,70.2 -112.4,70.4 -114.3,70.6 -117.9,70.5 -118.4,70.9 -116.1,71.3 -117.7,71.3 -119.4,71.6 -117.9,72.7 -115.2,73.3 -114.2,73.1;-3,58.6 -4.1,57.6 -2,57.7 -2.2,56.9 -3.1,56 -2.1,55.9 -1.1,54.6 -0.4,54.5 0.5,52.9 1.7,52.7 1.6,52.1 1,51.8 1.4,51.3 0.5,50.8 -0.8,50.8 -2.5,50.5 -3,50.7 -3.6,50.2 -4.5,50.3 -5.2,50 -5.8,50.2 -4.3,51.2 -3.4,51.4 -5,51.6 -5.3,52 -4.2,52.3 -4.8,52.8 -4.6,53.5 -3.1,53.4 -2.9,54 -3.6,54.6 -4.8,54.8 -4.7,55.5 -5,55.8 -5.6,55.3 -5.6,56.3 -6.2,56.8 -5.8,57.8 -5,58.6 -3,58.6;-94.7,77.1 -93.6,76.8 -91.6,76.8 -90.7,76.5 -91,76.1 -89.2,75.6 -86.4,75.5 -84.8,75.7 -82.8,75.8 -81.1,75.7 -80.1,75.3 -79.8,74.9 -80.5,74.7 -81.9,74.4 -83.2,74.6 -86.1,74.4 -88.1,74.4 -92.4,74.8 -92.9,75.9 -93.9,76.3 -96,76.4 -97.1,76.8 -96.7,77.2 -94.7,77.1;173,-40.9 173.2,-41.3 174,-40.9 174.2,-41.8 172.7,-43.4 173.1,-43.9 172.3,-43.9 171.5,-44.2 170.6,-45.9 169.3,-46.6 168.4,-46.6 167.8,-46.3 166.7,-46.2 166.5,-45.9 167,-45.1 168.3,-44.1 168.9,-43.9 170.5,-43 172,-41.5 172.1,-41 172.8,-40.5 173,-40.9;125.2,1.4 124.4,0.4 123.7,0.2 122.7,0.4 120.2,0.2 120,-0.5 120.9,-1.4 121.5,-1 123.3,-0.6 122.4,-1.5 121.5,-1.9 122.5,-3.2 122.3,-3.5 123.2,-4.7 123.2,-5.3 122.6,-5.6 122.2,-5.3 122.7,-4.5 121.7,-4.9 121.6,-4.2 120.9,-3.6 121,-2.6 120.3,-2.9 120.4,-5.5 119.8,-5.7 119.4,-5.4 119.7,-4.5 119.5,-3.5 119.1,-3.5 118.8,-2.8 120,0.6 120.9,1.3 121.7,1 124.1,0.9 125.1,1.6 125.2,1.4;174.6,-36.2 175.3,-37.2 175.4,-36.5 175.8,-36.8 176,-37.6 177.4,-38 178,-37.6 178.5,-37.7 178,-39.2 177.2,-39.1 177,-39.9 176,-41.3 175.2,-41.7 174.7,-41.3 175.2,-40.5 174.9,-39.9 173.8,-39.5 173.9,-39.1 174.6,-38.8 174.7,-37.4 174.3,-36.5 173.1,-35.2 172.6,-34.5 173,-34.5 173.6,-35 174.3,-35.3 174.6,-36.2;-120.5,71.4 -123.1,70.9 -123.6,71.3 -125.9,71.9 -124.8,73 -123.9,73.7 -124.9,74.3 -121.5,74.4 -120.1,74.2 -117.6,74.2 -115.5,73.5 -116.8,73.2 -119.2,72.5 -120.5,71.8 -120.5,71.4;18.3,79.7 21.5,79 19,78.6 18.5,77.8 17.6,77.6 17.1,76.8 15.9,76.8 13.8,77.4 14.7,77.7 13.2,78 11.2,78.9 10.4,79.7 13.2,80 13.7,79.7 15.1,79.7 15.5,80 17,80.1 18.3,79.7;-79.7,22.8 -79.3,22.4 -78.3,22.5 -76.5,21.2 -75.6,21 -74.2,20.3 -74.3,20.1 -75.6,19.9 -77.8,19.9 -77.1,20.4 -78.1,20.7 -78.7,21.6 -79.3,21.6 -80.5,22 -81.8,22.2 -81.8,22.6 -82.8,22.7 -84.1,21.9 -85,21.9 -84.2,22.6 -82.3,23.2 -80.6,23.1 -79.7,22.8;-87,79.7 -85.8,79.3 -87.2,79 -89,78.3 -90.8,78.2 -92.9,78.3 -94,78.8 -93.9,79.1 -93.1,79.4 -95,79.4 -96.1,79.7 -96.7,80.2 -95.3,80.9 -94.3,81 -94.7,81.2 -92.4,81.3 -91.1,80.7 -87.8,80.3 -87,79.7;-56.1,50.7 -56.8,49.8 -56.1,50.1 -55.5,49.9 -55.8,49.6 -54.9,49.3 -54.5,49.6 -53.5,49.2 -53.8,48.5 -53.1,48.7 -52.6,47.5 -53.1,46.7 -54.2,46.8 -54,47.6 -54.2,47.8 -55.4,46.9 -56,46.9 -55.3,47.4 -56.3,47.6 -59.3,47.6 -58.8,48.3 -59.2,48.5 -58.4,49.1 -57.4,50.7 -56.7,51.3 -55.4,51.6 -56.1,50.7;-14.5,66.5 -14.7,65.8 -13.6,65.1 -14.9,64.4 -18.7,63.5 -22.8,64 -21.8,64.4 -24,64.9 -22.2,65.1 -22.2,65.4 -24.3,65.6 -23.7,66.3 -22.1,66.4 -20.6,65.7 -19.1,66.3 -17.8,66 -16.2,66.5 -14.5,66.5;-67.8,-53.8 -66.5,-54.5 -65.1,-54.7 -65.5,-55.2 -66.5,-55.2 -67,-54.9 -67.3,-55.3 -68.1,-55.6 -69.2,-55.5 -71,-55.1 -73.3,-54 -74.7,-52.8 -73.8,-53 -72.4,-53.7 -71.1,-54.1 -70.3,-52.9 -69.3,-52.5 -68.6,-52.6 -67.8,-53.8;108.6,-6.8 110.5,-6.9 110.8,-6.5 112.6,-6.9 113,-7.6 114.5,-7.8 115.7,-8.4 114.6,-8.8 113.5,-8.3 111.5,-8.3 109.4,-7.7 108.3,-7.8 106.5,-7.4 106.3,-6.9 105.4,-6.9 106.1,-5.9 107.3,-6 108.5,-6.4 108.6,-6.8;-108.2,76.2 -107.8,75.8 -105.9,76 -105.7,75.5 -106.3,75 -109.7,74.9 -112.2,74.4 -113.7,74.4 -113.9,74.7 -111.8,75.2 -116.3,75 -117.7,75.2 -116.3,76.2 -115.4,76.5 -112.6,76.1 -110.8,75.5 -109.1,75.5 -110.5,76.4 -109.6,76.8 -108.6,76.7 -108.2,76.2;143.6,50.7 144.7,49 143.2,49.3 142.6,47.9 143.5,46.8 143.5,46.1 142.7,46.7 142.1,46 141.9,46.8 141.9,48.9 142.1,49.6 142.2,51 141.6,51.9 141.7,53.3 142.6,53.8 142.2,54.2 142.7,54.4 143.3,52.7 143.2,51.8 143.6,50.7;121.3,18.5 121.9,18.2 122.5,17.1 122.3,16.3 121.7,15.9 121.5,15.1 121.7,14.3 122.7,14.3 124,13.8 124.1,12.5 122.9,13.6 122.7,13.2 122,13.8 121.1,13.6 120.6,13.9 120.1,15 119.9,16.4 120.3,16 120.4,17.6 120.7,18.5 121.3,18.5;143.9,44.2 144.6,44 145.3,44.4 145.5,43.3 144.1,43 143.2,42 141.6,42.7 141.1,41.6 140,41.6 139.8,42.6 140.3,43.3 141.4,43.4 142,45.6 143.1,44.5 143.9,44.2;99.9,78.9 97.8,78.8 95,79 93.3,79.4 92.5,80.1 91.2,80.3 93.8,81 95.9,81.3 97.9,80.7 100.2,79.8 99.9,78.9;126.4,8.4 126.5,7.2 126.2,6.3 125.8,7.3 125.4,6.8 125.7,6 125.4,5.6 124.2,6.2 123.9,6.9 124.2,7.4 123.6,7.8 122.1,6.9 121.9,7.2 122.3,8 123.5,8.7 123.8,8.2 124.6,8.5 124.8,9 125.5,9 125.4,9.8 126.2,9.3 126.4,8.4;-85.2,65.7 -85,65.2 -84.5,65.4 -81.6,64.5 -81.6,64 -80.8,64.1 -80.1,63.7 -81,63.4 -82.5,63.7 -83.1,64.1 -84.1,63.6 -85.5,63.1 -85.9,63.6 -87.2,63.5 -86.4,64 -85.9,65.7 -85.2,65.7;-100.4,73.8 -99.2,73.6 -97.4,73.8 -97.1,73.5 -98.1,73 -96.5,72.6 -96.7,71.7 -98.4,71.3 -99.3,71.4 -100,71.7 -102.5,72.5 -102.5,72.8 -100.4,72.7 -101.5,73.4 -100.4,73.8;-6.8,52.3 -8.6,51.7 -10,51.8 -9.2,52.9 -9.7,53.9 -7.6,55.1 -6.7,55.2 -5.7,54.6 -6.2,53.9 -6,53.2 -6.8,52.3;-72.6,19.9 -71.7,19.7 -70.8,19.9 -69.2,19.3 -68.3,18.6 -68.7,18.2 -70,18.4 -71,18.3 -71.4,17.6 -71.7,18 -73.5,18.2 -73.9,18 -74.4,18.7 -72.7,18.4 -72.3,18.7 -72.8,19.5 -73.4,19.6 -72.6,19.9;25.4,80.4 27.4,80.1 25.9,79.5 23,79.4 20.1,79.6 19.9,79.8 18.5,79.9 17.4,80.3 20.5,80.6 21.9,80.4 22.9,80.7 25.4,80.4;145.1,75.6 144.3,74.8 140.6,74.8 139,74.6 137,75.3 137.5,75.9 138.8,76.1 141.5,76.1 145.1,75.6;-93.2,72.8 -94.3,72 -95.4,72.1 -96,72.9 -96,73.4 -95.5,73.9 -94.5,74.1 -92.4,74.1 -90.5,73.9 -92,73 -93.2,72.8;-123.5,48.5 -124,48.4 -125.7,48.8 -127,49.8 -128.1,50 -128.4,50.8 -125.8,50.3 -124.9,49.5 -123.9,49.1 -123.5,48.5;-116.2,77.6 -116.3,76.9 -117.1,76.5 -118,76.5 -119.9,76.1 -121.5,75.9 -122.9,76.1 -121.2,76.9 -119.1,77.5 -117.6,77.5 -116.2,77.6;145.4,-40.8 146.4,-41.1 147.7,-40.8 148.3,-40.9 148.4,-42.1 147.9,-43.2 147.6,-42.9 146.9,-43.6 146,-43.5 145.4,-42.7 145.3,-42 144.7,-41.2 144.7,-40.7 145.4,-40.8;-98.5,76.7 -97.7,76.3 -97.7,75.7 -98.2,75 -99.8,74.9 -100.9,75.1 -100.9,75.6 -102.5,75.6 -102.6,76.3 -101.5,76.3 -100,76.6 -98.5,76.7;152,-5.5 150.2,-6.3 149.7,-6.3 148.3,-5.7 148.4,-5.4 150.8,-5.5 151.6,-4.8 151.5,-4.2 152.3,-4.3 152,-5.5;-100.1,78.3 -99.7,77.9 -101.3,78 -102.9,78.3 -105.2,78.4 -104.2,78.7 -105.4,78.9 -105.5,79.3 -103.5,79.2 -100.8,78.8 -100.1,78.3;105.1,78.3 99.4,77.9 101.3,79.2 102.8,79.3 105.4,78.7 105.1,78.3;81.2,6.2 80.3,6 79.9,6.8 79.7,8.2 80.1,9.8 80.8,9.3 81.8,7.5 81.6,6.5 81.2,6.2;118.5,9.3 117.2,8.4 117.7,9.1 119,10.4 119.5,11.4 119.7,10.6 118.5,9.3;167.1,-22.2 166.7,-22.4 165.5,-21.7 164.2,-20.4 164,-20.1 165,-20.5 167.1,-22.2;124.4,-10.1 123.6,-10.4 124,-9.3 125.1,-8.7 127,-8.3 127,-8.7 125.1,-9.4 124.4,-10.1;121.2,22.8 120.7,22 120.2,22.8 120.1,23.6 120.7,24.5 121.5,25.3 122,25 121.2,22.8;51.1,80.5 48.9,80.3 47.6,80 46.5,80.2 47.1,80.6 44.8,80.6 46.8,80.8 48.3,80.8 48.5,80.5 50,80.9 51.5,80.7 51.1,80.5;-95.6,69.1 -96.3,68.8 -97.6,69.1 -98.4,69 -99.8,69.4 -98.2,70.1 -96.6,69.7 -95.6,69.1;153.1,-4.5 152.8,-4.8 152.4,-3.8 151.4,-3 150.7,-2.7 150.9,-2.5 152.2,-3.2 153,-4 153.1,-4.5;15.5,38.2 15.2,37.4 15.1,36.6 14.3,37 12.4,37.6 12.6,38.1 13.7,38 15.5,38.2;-76.3,73.1 -76.3,72.8 -78.4,72.9 -79.5,72.7 -80.9,73.3 -80.4,73.8 -78.1,73.7 -76.3,73.1;110.3,18.7 109.5,18.2 108.7,18.5 108.6,19.4 109.1,19.8 110.8,20.1 111,19.7 110.3,18.7;-58.5,-51.1 -57.7,-51.5 -58,-51.9 -59.4,-52.2 -59.8,-51.8 -60.7,-52.3 -61.2,-51.8 -60,-51.3 -59.2,-51.5 -58.5,-51.1;24.7,77.9 22.5,77.4 20.7,77.7 21.4,77.9 20.8,78.3 22.9,78.5 23.3,78.1 24.7,77.9;134.6,34.1 134.8,33.8 134.2,33.2 133.8,33.5 133.3,33.3 133,32.7 132.4,33 132.4,33.5 132.9,34.1 133.5,33.9 133.9,34.4 134.6,34.1;128.7,1.1 128.6,0.3 128.1,0.4 128.1,-0.9 127.7,-0.3 127.4,1 127.9,2.2 128,1.6 128.7,1.1;9.2,41.2 9.8,40.5 9.7,39.2 8.8,38.9 8.4,39.2 8.4,40.4 8.2,41 9.2,41.2;124,10.3 123,9 122.4,9.7 122.9,10.9 123.5,10.9 123.3,10.3 124.1,11.2 124,10.3;150.7,75.1 149.6,74.7 148,74.8 146.1,75.2 146.4,75.5 150.7,75.1;125.5,12.2 125.8,11 125,11.3 125.3,10.4 124.8,10.1 124.8,10.8 124.3,11.5 124.9,11.4 124.3,12.6 125.2,12.5 125.5,12.2;-93.6,75 -94.2,74.6 -95.6,74.7 -96.8,74.9 -96.3,75.4 -94.9,75.6 -93.6,75;-95.8,78.1 -97.3,77.8 -98.1,78.1 -98.6,78.9 -96.8,78.8 -95.6,78.4 -95.8,78.1;-153,57.1 -154,56.7 -154.7,57.5 -153.2,58 -152.1,57.6 -153,57.1;130.5,-3.1 130.8,-3.9 130,-3.4 127.9,-3.4 128.1,-2.8 129.4,-2.8 130.5,-3.1;-110.2,77.7 -112.1,77.4 -113.5,77.7 -112.7,78.1 -111.3,78.2 -109.9,78 -110.2,77.7;34.6,35.7 34,35 33,34.6 32.3,35.1 34.6,35.7;122.9,-8.1 122.8,-8.7 121.3,-8.9 119.9,-8.8 119.9,-8.4 120.7,-8.2 121.3,-8.5 122.9,-8.1;-171.7,63.8 -170.5,63.7 -168.7,63.3 -169.5,63 -170.7,63.4 -171.8,63.4 -171.7,63.8;143.6,73.2 142.1,73.2 139.9,73.4 140.8,73.8 142.1,73.9 143.5,73.5 143.6,73.2;117.9,-8.1 118.9,-8.3 119.1,-8.7 116.7,-9 117.1,-8.5 117.9,-8.1;23.7,35.7 24.2,35.4 26.3,35.3 26.2,35 24.7,34.9 23.5,35.3 23.7,35.7;-104.5,73.4 -105.4,72.8 -106.9,73.5 -105.3,73.6 -104.5,73.4;-61.8,49.1 -63.6,49.4 -64.5,49.9 -62.9,49.7 -61.8,49.1;-180,71.5 -179,71.6 -177.6,71.3 -178.7,70.9 -180,70.8 -180,71.5;-109.7,78.6 -110.9,78.4 -112.5,78.4 -111.5,78.9 -109.7,78.6;-93.8,77.5 -96.2,77.6 -96.4,77.8 -94.4,77.8 -93.8,77.5";
var BORDER_SRC = "40.3,-10.3 39.5,-10.9 36.5,-11.7 34.6,-11.5 33.7,-9.4 32.8,-9.2 30.7,-8.3 29.6,-6.5 29.3,-4.5 30.8,-3.4 30.5,-2.4 30.4,-1.1 33.9,-1 37.7,-3.1 37.8,-3.7 39.2,-4.7;-17,21.4 -14.8,21.5 -13.9,23.7 -12.5,24.8 -11.4,26.9 -8.8,27.1 -8.7,27.7 -8.7,27.4 -8.7,25.9 -12,25.9 -11.9,23.4 -12.9,23.3 -12.9,21.3 -16.8,21.3 -17.1,21;-130.5,54.8 -130,55.9 -131.7,56.6 -133.4,58.4 -135.5,59.8 -137.5,58.9 -139,60 -141,60.3 -141,69.7;-67.1,45.1 -67.8,45.7 -67.8,47.1 -69.2,47.4 -70.7,45.5 -71.5,45 -74.9,45 -76.8,43.6 -79.2,43.5 -78.9,42.9 -82.4,41.7 -83.1,42.1 -82.1,43.6 -82.6,45.3 -84.9,46.9 -88.4,48.3 -89.6,48 -91.6,48.1 -95.2,49 -122.8,49;-97.1,25.9 -99,26.4 -99.5,27.5 -101,29.4 -102.5,29.8 -103.1,29 -104.5,29.6 -105,30.6 -106.5,31.8 -108.2,31.8 -108.2,31.3 -111,31.3 -114.8,32.5 -117.1,32.5;49.1,46.4 48.1,47.7 46.5,48.4 47.6,50.5 48.6,49.9 48.7,50.6 50.8,51.7 52.3,51.7 55.7,50.6 58.4,51.1 59.6,50.5 61.3,50.8 61.6,51.3 60,52 61.7,53 61.4,54 65.2,54.4 69.1,55.4 70.9,55.2 71.2,54.1 73.5,54 73.4,53.5 76.5,54.2 77.8,53.4 80,50.9 80.6,51.4 81.9,50.8 83.4,51.1 85.5,49.7 86.8,49.8 87.4,49.2 85.8,48.5 85.2,47 83.2,47.3 82.5,45.5 80,44.9 80.9,43.2 80.3,42.4 79.1,42.9 76,43 74.2,43.3 73.5,42.5 71.8,42.8 71,42.3 69.1,41.4 68.6,40.7 66.7,41.2 66,42 66.1,43 64.9,43.7 62,43.5 61.1,44.4 58.5,45.6 55.9,45 56,41.3 54.1,42.3 52.5,41.8;71,42.3 70.4,41.5 73.1,40.9 71,40.2 70.7,41 69.3,40.7 68.5,39.5 67.4,39.1 68.4,38.2 67.8,37.1 66.5,37.4 66.5,38 64.2,38.9 62.4,40.1 61.9,41.1 60.1,41.4 60,42.2 58.6,42.8 56,41.3;141,-9.1 141,-2.6;125,-8.9 125.1,-9.4;109.7,2 110.5,0.8 112.9,1.5 114.6,1.4 115.9,4.3 117.9,4.1;-67,-54.9 -68.6,-54.9 -68.6,-52.6;-68.6,-52.3 -71.9,-52 -72.3,-50.7 -73.3,-50.4 -73.4,-49.3 -72.6,-48.9 -71.2,-44.8 -71.8,-44.2 -72.2,-42.3 -71.4,-38.9 -70.8,-38.6 -71.1,-36.7 -70.4,-36 -69.8,-34.2 -70.5,-31.4 -69.9,-30.3 -69.7,-28.5 -68.3,-26.9 -68.4,-24.5 -67.3,-24 -67.1,-22.7 -66.3,-21.8 -65,-22.1 -64.4,-22.8 -64,-22 -62.7,-22.2 -60.8,-23.9 -57.8,-25.2 -58.6,-27.1 -56.5,-27.5 -54.8,-26.6 -54.6,-25.7 -53.6,-26.1 -53.6,-26.9 -55.2,-27.9 -57.6,-30.2 -58.4,-33.9;-70.4,-18.3 -69.6,-17.6 -68.4,-19.4 -68.8,-20.4 -67.8,-22.9 -67.1,-22.7;30.7,-8.3 28.7,-8.5 28.4,-11.8 29.7,-13.3 28.9,-13.2 27.2,-11.6 26.6,-11.9 23.9,-10.9 22.2,-11.1 21.7,-7.3 19.4,-7.2 19,-8 17.5,-8.1 16.3,-5.9 13.4,-5.9 12.3,-6.1;12.2,-5.8 13,-4.8 14.6,-5 16,-3.5 16.4,-1.7 17.5,-0.7 17.9,1.7 18.5,3.5 19.5,5 22.4,4 22.7,4.6 24.4,5.1 27.4,5.2 28,4.4 29.7,4.6 30.8,3.5 31.2,2.2 29.9,0.6 29.6,-1.3 29,-2.8 29.3,-4.5;41.6,-1.7 41,-0.9 41,2.8 41.9,3.9 43.7,5 45,5 47.8,8 48.9,9.5 48.9,11.4;33.9,-1 33.9,0.1 35,1.9 34,4.3 35.3,5.5 36.2,4.4 38.1,3.6 39.6,3.4 40.8,4.3 41.9,3.9;38.4,18 36.9,17 36.4,14.4 35.9,12.6 34.3,10.6 34,8.7 33.7,10.3 33.2,10.7 33.2,12.2 32.1,12 32.4,11.1 31.4,9.8 30,10.3 29,9.4 26.5,9.6 25.8,10.4 25.1,10.3 24.6,8.2 23.5,9 23.6,10.1 22.9,11.1 22.3,12.6 22.3,14.3 23,15.7 23.9,15.6 23.8,19.6 25,20 25,22 36.9,22;22.9,11.1 21.7,10.6 21,9.5 18.8,9 18,7.9 15.3,7.4 15,8.8 14,9.5 15.5,10 14.5,12.9 13.5,14.4 14,15.7 15.2,16.6 15.9,20.4 15.1,21.3 14.9,22.9 15.9,23.4 23.8,19.6;-71.7,19.7 -71.7,18;21.3,55.2 22.8,54.9 22.7,54.3 19.7,54.4;130.8,42.2 130.6,42.4 131.1,42.9 131,45 133.1,45.1 135,48.5 132.5,47.8 131,47.8 130.6,48.7 129.4,49.4 127.7,49.8 125.9,52.8 123.6,53.5 121,53.3 120.2,52.8 120.7,52 117.9,49.5 116.7,49.9 114.4,50.2 112.9,49.5 110.7,49.1 108.5,49.3 106.9,50.3 103.7,50.1 102.3,50.5 102.1,51.3 98.9,52 97.8,51 98.2,50.4 97.3,49.7 94.8,50 92.2,50.8 88.8,49.5 87.8,49.3 87.4,49.2;48.6,41.8 47.8,41.2 46.4,41.9 45.5,42.5 42.4,43.2 40,43.4;38.2,47.1 39.7,47.9 40.1,49.6 35.4,50.6 33.8,52.3 31.8,52.1 31.3,53.1 32.7,53.4 30.8,54.8 30.9,55.6 28.2,56.2 27.3,57.5 28,59.5;28.1,60.5 31.1,62.4 31.5,62.9 30,63.6 30.4,64.2 29.5,64.9 30.2,65.8 29.1,66.9 30,67.7 28.4,68.4 28.6,69.1 31.1,69.6;33.4,46 35,45.7;28.6,69.1 29,69.8 27.7,70.2 26.2,69.8 24.7,68.6 20.6,69.1 19.9,68.4 18,68.6 16.8,68 13.6,64.8 13.6,64 12.6,64.1 11.9,63.1 12,61.8 12.6,61.3 12.3,60.1 11,58.9;16.3,-28.6 16.8,-28.1 18.5,-29 19.9,-28.5 19.9,-24.8 20.9,-26.8 21.6,-26.7 23.3,-25.3 24.2,-25.7 25.7,-25.5 27.1,-23.6 29.4,-22.1 31.2,-22.3 31.9,-24.4 31.8,-25.8 31,-25.7 30.7,-26.7 31.3,-27.3 32.1,-26.7 32.8,-26.7;29,-29 28.5,-28.6 27,-29.9 27.8,-30.6 28.8,-30.1 29,-29;-88.3,18.5 -89.1,17.8 -91,17.8 -91.5,17.3 -90.5,16.1 -91.7,16.1 -92.2,14.5;-57.6,-30.2 -57,-30.1 -53.8,-32 -53.2,-32.7 -53.4,-33.8;-54.6,-25.7 -54.3,-24 -55.4,-24 -55.6,-22.7 -56.5,-22.1 -57.9,-22.1 -58.2,-20.2 -57.5,-18.2 -58.3,-17.3 -58.2,-16.3 -60.2,-16.3 -60.5,-13.8 -63.2,-12.6 -64.3,-12.5 -65.4,-11.6 -65.3,-9.8 -66.6,-9.9 -68.3,-11 -69.5,-11 -70.5,-11 -70.5,-9.5 -72.2,-10.1 -74,-7.5 -73.1,-6.6 -72.9,-5.3 -70.8,-4.3 -69.9,-4.3 -69.4,-1.6 -70,0.5 -69.8,1.7 -67.9,1.7 -66.9,1.3 -66.3,0.7 -64.2,1.5 -63.4,2.4 -64.3,2.5 -64.6,4.1 -63.1,3.8 -61,4.5 -60.7,5.2 -60,5 -59.5,4 -60,2.8 -59,1.3 -56.5,1.9 -56,2.5 -54.5,2.3 -53.4,2.1 -52.6,2.5 -51.7,4.2;-58.2,-20.2 -59.1,-19.4 -61.8,-19.6 -62.7,-22.2;-69.6,-17.6 -69,-16.5 -69.4,-15.7 -68.7,-12.6 -69.5,-11;-80.3,-3.4 -80.4,-4.4 -79.2,-5 -77.8,-3 -76.6,-2.6 -75.5,-1.6 -75.4,-0.2 -73.7,-1.3 -73.1,-2.3 -70.8,-2.3 -70,-2.7 -70.7,-3.7 -69.9,-4.3;-75.4,-0.2 -77.4,0.4 -78.9,1.4;-77.9,7.2 -77.4,8.7;-71.3,11.8 -72.9,10.5 -73.3,9.2 -72.8,9.1 -72,7 -70.1,7 -69.4,6.1 -67.3,6.1 -67.8,4.5 -67.3,3.3 -67.8,2.8 -66.9,1.3;-83,8.2 -82.5,9.6;-85.7,11.1 -83.7,10.9;-87.3,13 -84.9,14.8 -83.1,15;-87.8,13.4 -89.4,14.4 -88.2,15.7;-90.1,13.7 -89.4,14.4;-89.1,17.8 -88.9,15.9;-59.8,8.4 -60.6,7.8 -60.3,7 -61.4,6 -60.7,5.2;-57.1,6 -58,4.1 -56.5,1.9;-54,5.8 -54.5,4.9 -54,3.6 -54.5,2.3;2.5,51.1 4.3,49.9 5.7,49.5 6.2,49.5 8.1,49 7.5,47.6 6,46.7 6.8,46 6.7,45 7.4,43.7;3,42.5 1.8,42.3 -1.5,43 -1.9,43.4;29.4,-22.1 28,-21.5 27.7,-20.5 26.2,-19.3 25.3,-17.7 27,-17.9 29.5,-15.6 30.3,-15.5 32.8,-16.7 32.2,-21.1 31.2,-22.3;19.9,-24.8 19.9,-21.8 20.9,-21.8 20.9,-18.3 23.2,-17.9 23.6,-18.3 25.1,-17.7 25.3,-17.7;11.7,-17.3 12.8,-16.9 14.2,-17.4 18.3,-17.3 19,-17.8 21.4,-17.9 23.2,-17.5 25.1,-17.7;-16.5,16.1 -14.6,16.6 -13.4,16 -12.2,14.6 -11.5,12.4 -13.7,12.6 -16.7,12.4;-16.8,13.2 -14,13.8 -16.7,13.6;-12.2,14.6 -11.7,15.4 -5.5,15.5 -5.5,16.3 -6.5,25 -4.9,25 3.1,19.7 3.2,19.1 4.3,19.2 4.3,16.9 3.6,15.6 0.4,14.9 -0.5,15.1 -2,14.6 -3.5,13.3 -4,13.5 -5.2,11.7 -5.4,10.4 -8,10.2 -9.1,12.3 -10.2,11.8 -11.5,12.4;-8.7,27.4 -4.9,25;1.9,6.1 1.7,9.1 0.9,11 2.2,11.9 3.6,11.7 3.7,10.1 2.7,8.5 2.7,6.3;14.5,12.9 14.2,12.5 13.3,13.6 12.3,13 10.1,13.3 9,12.8 7.8,13.3 6.8,13.1 5.4,13.9 4.4,13.7 3.6,11.7;2.2,11.9 2.2,12.6 1,12.9 0.4,14.9;4.3,19.2 5.7,19.6 8.6,21.6 12,23.5 14.9,22.9;14.2,12.5 14.4,11.6 13.6,10.8 11.7,7 10.1,7 9.2,6.4 8.5,4.8;15.3,7.4 14.5,6.2 14.5,4.7 16,2.3 15.9,1.7 13.1,2.3 11.3,2.3 9.6,2.3;1.1,5.9 0.5,7.4 0.4,10.2 0,11 0.9,11;-2.9,5 -3.2,6.3 -2.6,8.2 -2.8,9.6 -2.9,11 0,11;-5.4,10.4 -4.3,9.6 -2.8,9.6;-7.7,4.4 -7.6,5.7 -8.6,6.5 -8.4,7.7 -7.8,8.6 -8,10.2;-8.4,7.7 -8.9,7.3 -10.2,8.4 -11.1,10 -12.4,9.8 -13.2,8.9;-15.1,11 -13.7,11.8 -13.7,12.6;-11.4,6.8 -10.2,8.4;18.5,3.5 17.1,3.7 16,2.3;24.6,8.2 27.4,5.2;13,-4.8 11.9,-5;11.1,-4 11.9,-3.4 11.5,-2.8 14,-2.5 14.4,-1.3 13.8,0 14.3,1.2 13.3,1.3 13.1,2.3;9.5,1 11.3,1.1 11.3,2.3;32.8,-9.2 33.5,-10.5 33.3,-12.4 32.7,-13.7 33.2,-14 30.2,-14.8 30.3,-15.5;23.2,-17.5 21.9,-16.1 21.9,-12.9 24,-12.9 23.9,-10.9;34.6,-11.5 34.6,-13.6 35.7,-14.6 35.8,-15.9 35,-16.8 34.4,-16.2 34.5,-14.6 33.2,-14;32.1,-26.7 31.8,-25.8;29,-2.8 30.5,-2.4;35.1,33.1 35.8,33.3 35.7,32.7 35.5,32.4 35.4,31.5 34.9,29.5 34.3,31.2;36,34.6 36.6,34.2 35.8,33.3;35.5,32.4 35.4,31.5;11.5,33.1 11.4,32.4 9.9,31.4 9.5,30.3 9.1,32.1 7.6,33.3 8.1,34.7 8.4,36.9;-8.7,27.7 -8.7,28.8 -5.2,30 -3.7,30.9 -3.6,31.6 -1.3,32.3 -2.2,35.2;9.5,30.3 9.9,29 9.7,26.5 9.3,26.1 10.3,24.4 10.8,24.6 12,23.5;35.7,32.7 36.8,32.3 38.8,33.4 39.2,32.2 37,31.5 38,30.5 36.1,29.2 35,29.4;56.1,26.1 56.3,25.7;56.4,24.9 55.9,24.9 55.2,22.7 55,22.5 52,23 51.6,24.2;51.4,24.6 50.8,24.8;48.4,28.6 46.6,29.1 47.3,30.1 48,30;38.8,33.4 41,34.4 41.3,36.4 42.3,37.2 44.8,37.2 46.2,35.1 45.4,34 46.1,33 47.3,32.5 47.7,31 48.6,29.9;46.6,29.1 44.7,29.2 41.9,31.2 39.2,32.2;53.1,16.7 52,19 55,20 55.7,22 55.2,22.7;102.6,12.2 102.3,13.4 103,14.2 105.2,14.3 106,13.9 106.5,14.6 107.4,14.2 107.5,12.3 105.8,11.6 106.2,11 104.3,10.5;102.1,6.2 101.2,5.7 100.1,6.5;98.6,9.9 99.6,11.9 99.1,13.8 98.2,15.1 98.9,16.2 97.4,18.4 98.3,19.7 100.1,20.4 101.3,19.5 101.1,17.5 102.1,18.1 104,18.2 104.8,16.4 105.6,15.6 105.2,14.3;100.1,20.4 101.2,21.4 101.8,21.2 102.2,22.5 103.2,20.8 104.4,20.8 104.8,19.9 103.9,19.3 105.1,18.7 107.6,15.2 107.4,14.2;92.4,20.7 92.7,22 93.2,22.3 93.3,24.1 94.1,23.9 95.1,26.6 96.4,27.3 97.1,27.1 97.3,28.3 98.7,27.5 98.7,25.9 97.7,25.1 97.6,23.9 98.7,24.1 99.5,22.9 99.2,22.1 101.2,21.4;102.2,22.5 104.5,22.8 105.3,23.4 106.7,22.8 106.6,22.2 108,21.6;128.4,38.6 126.2,37.7;124.3,39.9 126.9,41.8 130.6,42.4;116.7,49.9 115.5,48.1 115.7,47.7 118.1,48.1 119.8,47 119.7,46.7 117.4,46.7 116,45.7 113.5,44.8 111.9,45.1 111.8,43.7 109.2,42.5 106.1,42.1 105,41.6 101.8,42.5 96.3,42.7 95.3,44.2 93.5,45 90.9,45.3 91,46.9 90.3,47.7 88,48.6 87.8,49.3;92.7,22 92.1,23.6 91.2,23.5 92.4,25 89.9,25.3 89.8,26 88.6,26.4 88.9,25.2 88.1,24.5 89,22.1;68.2,23.7 68.8,24.4 71,24.4 70.2,26.5 69.5,26.9 70.6,28 71.8,27.9 74.4,31 75.3,32.3 74.5,32.8 73.7,34.3 74.2,34.7 76.9,34.7 77.8,35.5 78.9,34.3 79.2,32.5 78.5,32.6 78.7,31.5 81.1,30.2 80.1,28.8 83.3,27.4 85.3,26.7 88.1,26.4 88.1,27.9 88.8,27.3 89.7,26.7 92,26.8 91.7,27.8 92.5,27.9 94.6,29.3 96.1,29.5 96.2,28.4 97.3,28.3;88.8,27.3 90,28.3 91.7,27.8;81.1,30.2 81.5,30.4 84.2,28.8 85.8,28.2 88.1,27.9;61.5,25.1 61.9,26.2 63.3,26.8 62.7,28.3 60.9,29.8 62.5,29.3 65,29.5 66.3,29.9 66.9,31.3 68.9,31.6 69.9,34 70.9,34 71.6,35.2 71.8,36.5 75.2,37.1 76.2,35.9 77.8,35.5;67.8,37.1 70.1,37.6 70.8,38.5 71.8,36.7 73.3,37.5 75,37.4 75.2,37.1;60.9,29.8 61.8,30.7 60.9,31.5 60.5,33.7 61.2,35.6 62.2,35.3 64.5,36.3 65.7,37.7 66.5,37.4;71,40.2 69.6,40.1 69.5,39.5 71.8,39.3 73.7,39.4 73.9,38.5 74.9,38.4 75,37.4;80.3,42.4 78.2,41.2 76.9,41.1 76.5,40.4 75.5,40.6 73.7,39.4;61.2,35.6 61.1,36.5 57.3,38 55.5,38 53.9,37.2;44.8,37.2 44.2,38 44.1,39.4 44.8,39.7 46.1,38.7 46.5,38.8 47.7,39.5 48.9,38.3;36.1,35.8 37.1,36.6 39.5,36.7 42.3,37.2;46.1,38.7 44.8,39.7 43.7,40.3 43.6,41.1 45,41.2 46.5,39.5 46.5,38.8;20.6,69.1 23.5,67.9 23.9,66;31.8,52.1 30.6,51.3 26.3,51.8 23.5,51.6 23.5,53.9 25.5,54.3 26.5,55.6 28.2,56.2;29.6,45.3 28.2,45.5 28.9,46.4 30,46.4 29.1,47.8 27.5,48.5 26.6,48.2 24.9,47.7 22.7,47.9 22.1,48.4 22.6,49.1 24,50.7 23.5,51.6;22.6,49.1 21.6,49.5 19.8,49.2 18.9,49.5 17.6,50.4 16.7,50.2 15,51.1 14.1,53 14.1,53.8;22.7,54.3 23.5,53.9;22.7,47.9 21,46.3 20.2,46.1 18.8,45.9 16.6,46.5 16.2,46.9;17,48.1 16.2,46.9 13.8,46.5 12.2,47.1 10.4,46.9 9.6,47.5 13,47.6 13.6,48.9 15.3,49 17,48.6 17,48.1 17.9,47.8 20.8,48.6 22.1,48.4;28.2,45.5 28.1,46.8 26.6,48.2;28.6,43.7 27.2,44.2 25.6,43.7 22.9,43.8 22.7,44.2 21.6,44.8 20.2,46.1;21.1,56 22.2,56.3 24.9,56.4 26.5,55.6;24.3,57.8 25.2,58 27.3,57.5;15,51.1 12.2,50.3 13.6,48.9;9.6,47.5 7.5,47.6;6.2,49.5 6,50.1 6.2,50.8 6.9,53.5;8.5,55 9.9,55;28,42 26.1,41.8 26.1,41.3 24.5,41.6 23,41.3 22.4,42.3 23,43.2 22.7,44.2;26.1,41.8 26.1,40.8;20.2,39.6 21,40.8 23,41.3;41.6,41.5 43.6,41.1;19.4,41.9 20.1,42.6 20.6,41.9 21,40.8;18.8,45.9 19,44.9 17,45.2 15.7,44.8 17.7,43 18.6,42.6 18.4,42.5;13.7,45.5 15.3,45.5 16.6,46.5;10.4,46.9 7.8,45.8 6.8,46;5.7,49.5 6,50.1;3.3,51.3 5,51.5 6.2,50.8;-9,41.9 -6.7,41.9 -7.5,37.1;-7.6,55.1 -7.6,54.1 -6.2,53.9;13.8,46.5 13.9,45.6;45,41.2 46.6,41.2 46.4,41.9;114.2,4.5 115.3,4.3 115.5,5.4;17,48.6 18.9,49.5;43.1,12.7 42.4,12.5 40.9,14.1 37.9,15 37.6,14.2 36.4,14.4;42.8,16.3 43.4,17.6 47.5,17.1 49.1,18.6 52,19;34,35.1 32.7,35.1;25,22 25,29.2 24.7,30 25.2,31.6;35.3,5.5 33.6,7.7 34,8.7;42.4,12.5 41.8,11.1 42.8,10.9 42.6,10.6 43.7,9.2 46.9,8 47.8,8;43.1,11.5 42.8,10.9;30.4,-1.1 29.6,-1.3;30.8,3.5 33.4,3.8 34,4.3;19,44.9 19.2,43.5 18.6,42.6;20.6,41.9 21.6,42.2 22.4,42.3;21.6,42.2 20.8,43.3 20.3,42.8 19.2,43.5;20.3,42.8 20.1,42.6";
var LAND = decode(LAND_SRC);
var BORDERS = decode(BORDER_SRC);

// src/components/Map/Map.tsx
import { jsx as jsx63, jsxs as jsxs55 } from "react/jsx-runtime";
var DAY_MS = 864e5;
var millerY = (lat) => {
  const p = Math.max(-89.5, Math.min(89.5, lat)) * Math.PI / 180;
  return 1.25 * Math.log(Math.tan(Math.PI / 4 + 0.4 * p));
};
var Y_TOP = millerY(GEO_LAT_MAX);
var Y_BOT = millerY(GEO_LAT_MIN);
var VBW = 720;
var VBH = Math.round(VBW * (Y_TOP - Y_BOT) / (2 * Math.PI));
var px2 = (lng) => (lng + 180) / 360 * VBW;
var py = (lat) => (Y_TOP - millerY(lat)) / (Y_TOP - Y_BOT) * VBH;
function toPath(ring, off, close) {
  let d = "";
  for (let i = 0; i < ring.length; i++) d += `${i ? "L" : "M"}${px2(ring[i][0] + off).toFixed(1)},${py(ring[i][1]).toFixed(1)}`;
  return close ? `${d} Z` : d;
}
function offsetsFor(ring) {
  let mn = Infinity, mx = -Infinity;
  for (const [lng] of ring) {
    if (lng < mn) mn = lng;
    if (lng > mx) mx = lng;
  }
  const out = [0];
  if (mx > 180) out.push(-360);
  if (mn < -180) out.push(360);
  return out;
}
var LAND_PATHS = LAND.flatMap((r) => offsetsFor(r).map((o) => toPath(r, o, true)));
var BORDER_PATHS = BORDERS.flatMap((r) => offsetsFor(r).map((o) => toPath(r, o, false)));
function nightPath(at) {
  const start = Date.UTC(at.getUTCFullYear(), 0, 0);
  const doy = (Date.UTC(at.getUTCFullYear(), at.getUTCMonth(), at.getUTCDate()) - start) / DAY_MS;
  const dec = -23.44 * Math.cos(2 * Math.PI / 365 * (doy + 10));
  if (Math.abs(dec) < 0.6) return null;
  const utcH = at.getUTCHours() + at.getUTCMinutes() / 60;
  const subsolarLng = 15 * (12 - utcH);
  const tanDec = Math.tan(dec * Math.PI / 180);
  const pts = [];
  for (let lng = -180; lng <= 180; lng += 3) {
    const H = (lng - subsolarLng) * Math.PI / 180;
    let lat = Math.atan(-Math.cos(H) / tanDec) * 180 / Math.PI;
    if (!Number.isFinite(lat)) lat = 0;
    pts.push(`${px2(lng).toFixed(1)},${py(Math.max(GEO_LAT_MIN, Math.min(GEO_LAT_MAX, lat))).toFixed(1)}`);
  }
  const y = dec > 0 ? VBH : 0;
  return `M${pts.join("L")}L${VBW},${y}L0,${y}Z`;
}
var LABEL_ALL_FROM = 760;
var LABEL_SOME_FROM = 380;
var PICKS = new Set(pickColours);
function WorldMap({ pins, at, ariaLabel, onPin, hoverCard, pinProps }) {
  const [hover, setHover] = useState39(null);
  const night = useMemo7(() => nightPath(at), [at]);
  const wrap = useRef47(null);
  const [w, setW] = useState39(0);
  useEffect29(() => {
    const el = wrap.current;
    if (!el) return;
    setW(el.getBoundingClientRect().width);
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver((e) => setW(e[0].contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const labelEvery = w >= LABEL_ALL_FROM ? 1 : w >= LABEL_SOME_FROM ? 3 : 0;
  const seen2 = /* @__PURE__ */ new Map();
  const placed = pins.map((p) => {
    const bx = px2(p.lng), by = py(p.lat);
    const key = `${Math.round(bx / 6)},${Math.round(by / 6)}`;
    const n = seen2.get(key) ?? 0;
    seen2.set(key, n + 1);
    const ang = n * (Math.PI * 2 / 6) - Math.PI / 2;
    return { pin: p, cx: bx + (n ? Math.cos(ang) * 11 : 0), cy: by + (n ? Math.sin(ang) * 11 : 0), colour: p.colour && PICKS.has(p.colour) ? `var(--pick-${p.colour})` : "var(--status-neutral)" };
  });
  const hovered = placed.find((p) => p.pin.id === hover) ?? null;
  const meridians = Array.from({ length: 25 }, (_, i) => -180 + i * 15);
  const parallels = [60, 40, 20, 0, -20, -40];
  return /* @__PURE__ */ jsxs55("div", { ref: wrap, className: "ad-world-map", children: [
    /* @__PURE__ */ jsxs55("svg", { viewBox: `0 0 ${VBW} ${VBH}`, width: "100%", role: "group", "aria-label": ariaLabel, className: "ad-world-map__svg", children: [
      /* @__PURE__ */ jsx63("g", { children: LAND_PATHS.map((d, i) => /* @__PURE__ */ jsx63("path", { d, className: "ad-world-map__land" }, i)) }),
      /* @__PURE__ */ jsx63("g", { children: BORDER_PATHS.map((d, i) => /* @__PURE__ */ jsx63("path", { d, className: "ad-world-map__border" }, i)) }),
      night && /* @__PURE__ */ jsx63("path", { d: night, className: "ad-world-map__night", "data-night": "" }),
      /* @__PURE__ */ jsx63("g", { children: parallels.map((lat) => /* @__PURE__ */ jsx63("line", { x1: 0, y1: py(lat), x2: VBW, y2: py(lat), className: lat === 0 ? "ad-world-map__equator" : "ad-world-map__parallel" }, lat)) }),
      /* @__PURE__ */ jsx63("g", { children: meridians.map((lng, i) => {
        const hour = Math.round(lng / 15);
        const show = labelEvery > 0 && Math.abs(hour) < 12 && (hour === 0 || i % labelEvery === 0);
        return /* @__PURE__ */ jsxs55("g", { children: [
          /* @__PURE__ */ jsx63("line", { x1: px2(lng), y1: 0, x2: px2(lng), y2: VBH, className: hour === 0 ? "ad-world-map__utc" : "ad-world-map__meridian" }),
          show && /* @__PURE__ */ jsx63("text", { x: px2(lng), y: 11, textAnchor: "middle", className: "ad-world-map__tz", "data-tz": hour, children: hour === 0 ? "UTC" : `${hour > 0 ? "+" : "\u2212"}${Math.abs(hour)}` })
        ] }, lng);
      }) }),
      /* @__PURE__ */ jsx63("g", { children: placed.filter((p) => p.pin.route).map(({ pin, colour }) => /* @__PURE__ */ jsx63("line", { x1: px2(pin.route.from[0]), y1: py(pin.route.from[1]), x2: px2(pin.route.to[0]), y2: py(pin.route.to[1]), className: "ad-world-map__route", style: { stroke: colour } }, `route-${pin.id}`)) }),
      hovered && /* @__PURE__ */ jsx63("circle", { cx: hovered.cx, cy: hovered.cy, className: "ad-world-map__hover", style: { fill: hovered.colour } }),
      placed.map(({ pin, cx: x, cy: y, colour }) => {
        const on = hover === pin.id;
        const hooks = pinProps?.(pin) ?? {};
        return /* @__PURE__ */ jsxs55(
          "g",
          {
            ...hooks,
            role: onPin ? "button" : void 0,
            tabIndex: onPin ? 0 : void 0,
            "aria-label": pin.name,
            className: cx("ad-world-map__pin", onPin && "ad-world-map__pin--press", on && "ad-world-map__pin--on", pin.assumed && "ad-world-map__pin--assumed"),
            onMouseEnter: () => setHover(pin.id),
            onMouseLeave: () => setHover((h) => h === pin.id ? null : h),
            onFocus: () => setHover(pin.id),
            onBlur: () => setHover((h) => h === pin.id ? null : h),
            onClick: () => onPin?.(pin.id),
            onKeyDown: (e) => {
              if (onPin && (e.key === "Enter" || e.key === " ")) {
                e.preventDefault();
                onPin(pin.id);
              }
            },
            style: { ["--ad-pin"]: colour },
            children: [
              /* @__PURE__ */ jsx63("circle", { cx: x, cy: y, className: "ad-world-map__halo" }),
              /* @__PURE__ */ jsx63("circle", { cx: x, cy: y, className: "ad-world-map__dot" }),
              /* @__PURE__ */ jsx63("text", { x, y: y + 2.6, textAnchor: "middle", className: "ad-world-map__initials", "aria-hidden": "true", children: pin.initials })
            ]
          },
          pin.id
        );
      })
    ] }),
    hovered && hoverCard && /* @__PURE__ */ jsx63("div", { className: "ad-float ad-world-map__card", style: { left: `${Math.min(72, hovered.cx / VBW * 100)}%`, top: `${hovered.cy / VBH * 100}%` }, children: hoverCard(hovered.pin) })
  ] });
}
function MapNightDot() {
  return /* @__PURE__ */ jsx63(Dot, { className: "ad-world-map__night-dot" });
}

// src/components/Charts/Graphs.tsx
import { jsx as jsx64, jsxs as jsxs56 } from "react/jsx-runtime";
var clamp012 = (n) => Math.max(0, Math.min(1, Number.isFinite(n) ? n : 0));
function points(values, top, floor = 0) {
  const span = Math.max(1e-9, top - floor);
  const n = values.length;
  return values.map((v, i) => [n === 1 ? 50 : i / (n - 1) * 100, 100 - clamp012((v - floor) / span) * 100]);
}
var linePath = (p) => p.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(2)} ${y.toFixed(2)}`).join(" ");
var areaPath = (p) => p.length ? `${linePath(p)} L${p[p.length - 1][0].toFixed(2)} 100 L${p[0][0].toFixed(2)} 100 Z` : "";
function Sparkline({ values, ariaLabel, area, max, className }) {
  const top = max ?? Math.max(1e-9, ...values);
  const floor = Math.min(0, ...values);
  const p = points(values, top, floor);
  const last = p[p.length - 1];
  return /* @__PURE__ */ jsxs56("span", { className: cx("ad-spark", className), role: "img", "aria-label": ariaLabel, children: [
    /* @__PURE__ */ jsxs56("svg", { viewBox: "0 0 100 100", preserveAspectRatio: "none", "aria-hidden": "true", children: [
      area && /* @__PURE__ */ jsx64("path", { className: "ad-graph-area", d: areaPath(p) }),
      /* @__PURE__ */ jsx64("path", { className: "ad-graph-line ad-graph-line--1", d: linePath(p) })
    ] }),
    last && /* @__PURE__ */ jsx64("span", { className: "ad-graph-point", style: { left: `${last[0]}%`, top: `${last[1]}%` } })
  ] });
}
function ShareBar({ parts, ariaLabel, noKey, className }) {
  const sorted = [...parts].filter((p) => p.value > 0).sort((a, b) => b.value - a.value);
  const total = sorted.reduce((s, p) => s + p.value, 0) || 1;
  const step = (i) => Math.max(1, 4 - i);
  return /* @__PURE__ */ jsxs56("figure", { className: cx("ad-sharebar", className), "aria-label": ariaLabel, children: [
    /* @__PURE__ */ jsx64("div", { className: "ad-sharebar__bar", role: "list", children: sorted.map((p, i) => /* @__PURE__ */ jsx64(
      "span",
      {
        role: "listitem",
        "aria-label": `${p.label}: ${p.display}`,
        title: `${p.label} \xB7 ${p.display}`,
        className: cx("ad-sharebar__part", `ad-graph-step--${step(i)}`),
        style: { flexGrow: p.value / total }
      },
      p.id
    )) }),
    !noKey && /* @__PURE__ */ jsx64("figcaption", { className: "ad-sharebar__key", "aria-hidden": "true", children: /* @__PURE__ */ jsx64(ChartKey, { items: sorted.map((p, i) => ({ label: `${p.label} ${p.display}`, mark: /* @__PURE__ */ jsx64("span", { className: cx("ad-chart-key__swatch", `ad-graph-step--${step(i)}`) }) })) }) })
  ] });
}
function Heatmap({ rows, columns = [], every = 1, ariaLabel, className }) {
  const named = rows.some((r) => r.label != null);
  const n = Math.max(columns.length, ...rows.map((r) => r.cells.length));
  return /* @__PURE__ */ jsxs56(
    "div",
    {
      className: cx("ad-heatmap", className),
      role: "table",
      "aria-label": ariaLabel,
      style: { gridTemplateColumns: `${named ? "max-content " : ""}repeat(${n}, var(--space-3))` },
      children: [
        columns.length > 0 && /* @__PURE__ */ jsxs56("div", { className: "ad-heatmap__row", role: "row", children: [
          named && /* @__PURE__ */ jsx64("span", { role: "columnheader" }),
          Array.from({ length: Math.ceil(n / every) }, (_, k) => {
            const i = k * every;
            return /* @__PURE__ */ jsx64("span", { role: "columnheader", className: "ad-heatmap__col", style: { gridColumn: `span ${Math.min(every, n - i)}` }, children: columns[i] }, i);
          })
        ] }),
        rows.map((r) => /* @__PURE__ */ jsxs56("div", { className: "ad-heatmap__row", role: "row", children: [
          named && /* @__PURE__ */ jsx64("span", { role: "rowheader", className: "ad-heatmap__label", children: r.label }),
          r.cells.map((c, i) => /* @__PURE__ */ jsx64("span", { role: "cell", "aria-label": c.label, title: c.label, className: cx("ad-heatmap__cell", `ad-graph-step--${c.level}`) }, i))
        ] }, r.id))
      ]
    }
  );
}
function DotMatrix({ total, filled, second = 0, columns = 10, rows, hold, tone, hue, priority, colour, swatch, ariaLabel, className, ...hooks }) {
  const cols = Math.max(1, columns);
  const t = Math.max(0, Math.round(rows ? Math.min(total, cols * rows) : total));
  const f = Math.min(t, Math.max(0, Math.round(filled)));
  const s = Math.min(t - f, Math.max(0, Math.round(second)));
  const one = tone != null || hue != null || priority != null || colour != null || !!swatch;
  return /* @__PURE__ */ jsx64(
    "span",
    {
      role: ariaLabel ? "img" : void 0,
      "aria-label": ariaLabel,
      "aria-hidden": ariaLabel ? void 0 : "true",
      ...hooks,
      className: cx("ad-dotmatrix", one && "ad-dotmatrix--one", className),
      style: { gridTemplateColumns: `repeat(${cols}, var(--dot-size))`, ...hold && rows ? { gridTemplateRows: `repeat(${rows}, var(--dot-size))` } : {} },
      children: Array.from({ length: t }, (_, i) => one && i < f ? /* @__PURE__ */ jsx64(Dot, { tone: tone ?? "neutral", hue, priority, colour, swatch }, i) : /* @__PURE__ */ jsx64("span", { "aria-hidden": "true", className: cx("ad-dotmatrix__dot", `ad-graph-step--${i < f ? 4 : i < f + s ? 3 : 0}`) }, i))
    }
  );
}
function Dots({ count, perRow = 10, tone, ...rest }) {
  return /* @__PURE__ */ jsx64(DotMatrix, { total: count, filled: count, columns: perRow, tone: tone ?? "neutral", ...rest });
}
function Tracker({ periods, ariaLabel, className }) {
  return /* @__PURE__ */ jsx64("div", { className: cx("ad-tracker", className), role: "list", "aria-label": ariaLabel, children: periods.map((p) => /* @__PURE__ */ jsx64("span", { role: "listitem", "aria-label": p.label, title: p.label, className: cx("ad-tracker__block", `ad-tracker__block--${p.tone}`) }, p.id)) });
}

// src/components/Path/Path.tsx
import { Fragment as Fragment32, jsx as jsx65, jsxs as jsxs57 } from "react/jsx-runtime";
function Steps({ steps, current, onPress, ariaLabel, compact, late, complete, waiting, className }) {
  const finished = useNamedColour(complete);
  const at = finished ? steps.length : Math.max(0, steps.findIndex((s) => s.id === current));
  return /* @__PURE__ */ jsx65(
    "ol",
    {
      className: cx("ad-steps", compact && "ad-steps--compact", finished && "ad-steps--complete", className),
      "aria-label": ariaLabel,
      style: { gridTemplateColumns: `repeat(${Math.max(1, steps.length)}, minmax(0, 1fr))`, ...finished ? { ["--ad-steps-complete"]: finished } : {} },
      children: steps.map((s, i) => {
        const state = i < at ? !finished && waiting?.includes(s.id) ? "waiting" : "done" : i === at ? "current" : "next";
        const words2 = /* @__PURE__ */ jsxs57(Fragment32, { children: [
          /* @__PURE__ */ jsx65("span", { className: cx("ad-steps__bar", `ad-steps__bar--${state}`, state === "current" && late && "ad-steps__bar--late"), "aria-hidden": "true" }),
          /* @__PURE__ */ jsx65("span", { className: compact ? "ad-sr" : "ad-steps__name ad-clamp-line", children: s.label }),
          s.note && !compact && /* @__PURE__ */ jsx65("span", { className: "ad-steps__note ad-clamp-line", children: s.note }),
          /* @__PURE__ */ jsx65("span", { className: "ad-sr", children: state === "done" ? ", done" : state === "waiting" ? ", waiting for feedback" : state === "next" ? ", to do" : late ? ", late" : "" })
        ] });
        return /* @__PURE__ */ jsx65("li", { className: cx("ad-steps__step", `ad-steps__step--${state}`), "aria-current": state === "current" ? "step" : void 0, children: (state === "done" || state === "waiting") && onPress ? /* @__PURE__ */ jsx65("button", { type: "button", className: "ad-steps__press", onClick: () => onPress(s.id), children: words2 }) : /* @__PURE__ */ jsx65("span", { className: "ad-steps__press", children: words2 }) }, s.id);
      })
    }
  );
}

// src/components/Comment/Comment.tsx
import { jsx as jsx66, jsxs as jsxs58 } from "react/jsx-runtime";
function Comment({ author, date, children, internal, resolved, onResolve, onReply, assignee, menu, replies, actions, selected, onContextMenu, labels: l = {}, id, className }) {
  const L = { resolve: "Resolve", reopen: "Reopen", reply: "Reply", menu: "Comment actions", assignee: "Assigned to", ...l };
  const foot = onReply != null || assignee != null || actions != null;
  return /* @__PURE__ */ jsxs58(
    "article",
    {
      id,
      className: cx("ad-comment", selected && "ad-comment--selected", resolved && "ad-comment--resolved", className),
      onContextMenu,
      "aria-label": `${author.name}${typeof date === "string" ? `, ${date}` : ""}`,
      children: [
        /* @__PURE__ */ jsx66(Avatar, { name: author.name, initials: author.initials, src: author.src, decorative: true }),
        /* @__PURE__ */ jsx66(ButtonSizeScope, { size: "row", children: /* @__PURE__ */ jsxs58("div", { className: "ad-comment__body", children: [
          /* @__PURE__ */ jsxs58("header", { className: "ad-comment__head", children: [
            /* @__PURE__ */ jsxs58("span", { className: "ad-comment__who", children: [
              internal && /* @__PURE__ */ jsx66(InternalBlock, { inline: true, children: null }),
              /* @__PURE__ */ jsx66("span", { className: "ad-comment__author ad-clamp-line", children: author.name }),
              date != null && /* @__PURE__ */ jsx66("span", { className: "ad-comment__date", children: date })
            ] }),
            (onResolve != null || menu && menu.length > 0) && /* @__PURE__ */ jsxs58("span", { className: "ad-comment__tools", children: [
              onResolve != null && /* @__PURE__ */ jsx66(Button, { icon: "check", onClick: () => onResolve(!resolved), children: resolved ? L.reopen : L.resolve }),
              menu && menu.length > 0 && /* @__PURE__ */ jsx66(
                MenuButton,
                {
                  label: L.menu,
                  items: menu,
                  face: (p) => /* @__PURE__ */ jsx66(IconButton, { ref: p.ref, onClick: p.onClick, "aria-haspopup": p["aria-haspopup"], "aria-expanded": p["aria-expanded"], label: L.menu, children: /* @__PURE__ */ jsx66(Icon, { job: "more" }) })
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsx66("div", { className: "ad-comment__text", children }),
          foot && /* @__PURE__ */ jsxs58("div", { className: "ad-comment__foot", children: [
            onReply != null && /* @__PURE__ */ jsx66(Button, { onClick: onReply, children: L.reply }),
            assignee != null && /* @__PURE__ */ jsxs58("span", { className: "ad-comment__assignee", "aria-label": `${L.assignee} ${assignee.name}`, children: [
              /* @__PURE__ */ jsx66(Avatar, { name: assignee.name, initials: assignee.initials, src: assignee.src, decorative: true }),
              /* @__PURE__ */ jsx66("span", { className: "ad-clamp-line", children: assignee.name })
            ] }),
            actions
          ] }),
          replies != null && /* @__PURE__ */ jsx66("div", { className: "ad-comment__replies", children: replies })
        ] }) })
      ]
    }
  );
}

// src/components/Search/Search.tsx
import { useRef as useRef48 } from "react";
import { jsx as jsx67 } from "react/jsx-runtime";
function CommandSearch({ open, onClose, query, onQuery, results, onPick, label = "Search everything", noMatch = "Nothing by that name" }) {
  const box = useRef48(null);
  const z = useLayer(open, onClose, [box], "dialog");
  usePageInert(open, [box]);
  useFocusReturn(open, box);
  if (!open) return null;
  return /* @__PURE__ */ jsx67(Portal, { children: /* @__PURE__ */ jsx67("div", { ref: box, role: "dialog", "aria-modal": "true", "aria-label": label, onKeyDown: (e) => trapTab(e, box.current), style: { zIndex: z }, className: "ad-float ad-search", children: /* @__PURE__ */ jsx67(
    PickList,
    {
      searchLabel: label,
      query,
      onQuery,
      noMatch,
      onPick: (id) => {
        onPick(id);
        onClose();
      },
      options: results.map((r) => ({ id: r.id, label: r.label, group: r.group, lead: slotIcon(r.icon), hint: r.code ? /* @__PURE__ */ jsx67(ProjectPill, { code: r.code }) : void 0 })),
      className: "ad-search__list"
    }
  ) }) });
}

// src/components/Guidance/Guidance.tsx
import { useCallback as useCallback9, useEffect as useEffect30, useLayoutEffect as useLayoutEffect21, useRef as useRef49, useState as useState40 } from "react";
import { Fragment as Fragment33, jsx as jsx68, jsxs as jsxs59 } from "react/jsx-runtime";
var useIsoLayoutEffect5 = typeof window === "undefined" ? useEffect30 : useLayoutEffect21;
function TourStep({ open, anchor, heading, step, total, title, children, onBack, onNext, onExit, backLabel = "Back", nextLabel = "Next", backOff, nextOff, exitLabel = "Skip tour", progressLabel = (s, t) => `${s} of ${t}`, placement, side: older, onClose, closeLabel, cardRef }) {
  const card = useRef49(null);
  const holdCard = useCallback9((el) => {
    card.current = el;
    if (typeof cardRef === "function") cardRef(el);
    else if (cardRef) cardRef.current = el;
  }, [cardRef]);
  const [rect, setRect] = useState40(null);
  const [size, setSize] = useState40(null);
  const asked = placement ?? older ?? "below";
  const doc = useFloatingDocument() ?? document;
  useFocusReturn(open, card);
  useIsoLayoutEffect5(() => {
    if (!open) return;
    const place = () => {
      const r = anchor?.current?.getBoundingClientRect();
      if (r) setRect(r);
    };
    place();
    const win2 = doc.defaultView ?? window;
    win2.addEventListener("resize", place);
    win2.addEventListener("scroll", place, true);
    const onKey = (e) => {
      if (e.key === "Escape") onExit?.();
    };
    doc.addEventListener("keydown", onKey);
    return () => {
      win2.removeEventListener("resize", place);
      win2.removeEventListener("scroll", place, true);
      doc.removeEventListener("keydown", onKey);
    };
  }, [open, anchor, onExit]);
  useIsoLayoutEffect5(() => {
    const el = card.current;
    if (!open || !el) return;
    const next = { w: el.offsetWidth, h: el.offsetHeight };
    setSize((o) => o && o.w === next.w && o.h === next.h ? o : next);
  });
  const centred = anchor == null;
  const foot = /* @__PURE__ */ jsx68("div", { className: "ad-tour-card__foot", children: /* @__PURE__ */ jsxs59(ButtonSizeScope, { size: "bar", children: [
    onExit && /* @__PURE__ */ jsx68(Button, { className: "ad-tour-card__exit", onClick: onExit, children: exitLabel }),
    onBack && /* @__PURE__ */ jsx68(Button, { onClick: onBack, disabled: backOff ?? step <= 1, children: backLabel }),
    /* @__PURE__ */ jsx68(Button, { variant: "main", onClick: onNext, unavailable: nextOff, "data-autofocus": true, children: nextLabel })
  ] }) });
  const body = /* @__PURE__ */ jsxs59(Fragment33, { children: [
    onClose && /* @__PURE__ */ jsx68(CloseButton, { onClose, label: closeLabel }),
    /* @__PURE__ */ jsxs59("div", { className: "ad-tour-card__top", children: [
      heading != null && /* @__PURE__ */ jsx68("span", { className: "ad-tour-card__heading", children: heading }),
      /* @__PURE__ */ jsx68("div", { className: "ad-tour-card__ticks", "aria-label": progressLabel(step, total), role: "img", children: Array.from({ length: total }, (_, i) => /* @__PURE__ */ jsx68("i", { "data-done": i < step || void 0 }, i)) })
    ] }),
    /* @__PURE__ */ jsx68("h2", { className: "ad-tour-card__title", children: title }),
    /* @__PURE__ */ jsx68("div", { className: "ad-tour-card__text", children }),
    foot
  ] });
  if (open && centred) {
    return /* @__PURE__ */ jsxs59(Portal, { children: [
      /* @__PURE__ */ jsx68("div", { className: "ad-tour-dim", "aria-hidden": "true" }),
      /* @__PURE__ */ jsx68("div", { ref: holdCard, role: "dialog", "aria-label": typeof title === "string" ? title : void 0, tabIndex: -1, className: cx("ad-tour-card", "ad-tour-card--centre", onClose && "ad-tour-card--closes"), children: body })
    ] });
  }
  if (!open || !rect) return null;
  const gap = tokenPx("--notch-size", 12);
  const pad2 = tokenPx("--space-1", 4);
  const notchMax = tokenPx("--space-8", 32);
  const win = doc.defaultView ?? window;
  const vw = win.innerWidth;
  const vh = win.innerHeight;
  const edge = pad2 * 4;
  const w = size?.w ?? 0;
  const h = size?.h ?? 0;
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(v, Math.max(lo, hi)));
  let side = asked;
  if (size) {
    if (side === "below" && rect.bottom + pad2 + gap + h > vh - edge && rect.top - pad2 - gap - h >= edge) side = "above";
    else if (side === "above" && rect.top - pad2 - gap - h < edge && rect.bottom + pad2 + gap + h <= vh - edge) side = "below";
    else if (side === "right" && rect.right + pad2 + gap + w > vw - edge && rect.left - pad2 - gap - w >= edge) side = "left";
    else if (side === "left" && rect.left - pad2 - gap - w < edge && rect.right + pad2 + gap + w <= vw - edge) side = "right";
  }
  let cardStyle;
  if (side === "below" || side === "above") {
    const left = size ? clamp(rect.left, edge, vw - w - edge) : Math.max(edge, rect.left);
    const target = rect.left + Math.min(rect.width / 2, notchMax);
    const notch = size ? clamp(target - left - gap / 2, gap, w - gap * 2) : Math.min(rect.width / 2, notchMax) - gap / 2;
    cardStyle = { top: side === "below" ? rect.bottom + pad2 + gap : rect.top - pad2 - gap - h, left, ["--ad-notch-x"]: `${Math.round(notch)}px` };
  } else {
    const top = size ? clamp(rect.top, edge, vh - h - edge) : Math.max(edge, rect.top);
    const target = rect.top + Math.min(rect.height / 2, notchMax);
    const notch = size ? clamp(target - top - gap / 2, gap, h - gap * 2) : Math.min(rect.height / 2, notchMax) - gap / 2;
    cardStyle = { top, left: side === "right" ? rect.right + pad2 + gap : rect.left - pad2 - gap - w, ["--ad-notch-y"]: `${Math.round(notch)}px` };
  }
  if (!size) cardStyle.visibility = "hidden";
  return /* @__PURE__ */ jsxs59(Portal, { children: [
    /* @__PURE__ */ jsx68("div", { className: "ad-spotlight", "aria-hidden": "true", style: { top: rect.top - pad2, left: rect.left - pad2, width: rect.width + pad2 * 2, height: rect.height + pad2 * 2 } }),
    /* @__PURE__ */ jsx68("div", { ref: holdCard, role: "dialog", "aria-label": typeof title === "string" ? title : void 0, tabIndex: -1, className: cx("ad-tour-card", `ad-tour-card--${side}`, onClose && "ad-tour-card--closes"), style: cardStyle, children: body })
  ] });
}
function PixxBrief({ open, face, greeting, children, onSnooze, onGotIt, snoozeLabel = "Snooze", gotItLabel = "Got it" }) {
  if (!open) return null;
  return /* @__PURE__ */ jsx68(Portal, { children: /* @__PURE__ */ jsxs59("section", { className: "ad-float ad-brief", "aria-label": typeof greeting === "string" ? greeting : "Pixx", role: "complementary", children: [
    /* @__PURE__ */ jsxs59("div", { className: "ad-brief__head", children: [
      /* @__PURE__ */ jsx68("img", { className: "ad-brief__face", src: face, alt: "" }),
      /* @__PURE__ */ jsx68("h2", { className: "ad-brief__greeting", children: greeting })
    ] }),
    /* @__PURE__ */ jsx68("div", { className: "ad-brief__text", children }),
    /* @__PURE__ */ jsxs59("div", { className: "ad-brief__foot", children: [
      /* @__PURE__ */ jsx68(Button, { onClick: onSnooze, children: snoozeLabel }),
      /* @__PURE__ */ jsx68(Button, { onClick: onGotIt, children: gotItLabel })
    ] })
  ] }) });
}
function PixxFigure({ onPress, open, unread = 0, tip = "Pixx", motion, body, tail, hooks, className }) {
  const { triggerProps, node } = useTooltip(tip, { describes: false });
  const data = hooks ? Object.fromEntries(Object.entries(hooks).filter(([k]) => k.startsWith("data-"))) : {};
  return /* @__PURE__ */ jsxs59(Fragment33, { children: [
    /* @__PURE__ */ jsxs59(
      "button",
      {
        type: "button",
        ...data,
        ...triggerProps,
        "aria-label": tip,
        "data-pixx": open ? "open" : "rest",
        className: cx("ad-pixx", open && "ad-pixx--open", unread > 0 && "ad-pixx--unread", motion && `ad-pixx--${motion}`, className),
        onClick: onPress,
        children: [
          /* @__PURE__ */ jsx68("img", { className: "ad-pixx__tail", src: tail, alt: "", draggable: false }),
          /* @__PURE__ */ jsx68("img", { className: "ad-pixx__body", src: body, alt: "", draggable: false }),
          unread > 0 && /* @__PURE__ */ jsx68(UnreadDot, { className: "ad-pixx__dot", label: `${unread} need you` })
        ]
      }
    ),
    node
  ] });
}
var pixxTip = (unread) => unread > 0 ? `Pixx \u2014 ${unread} ${unread === 1 ? "needs" : "need"} you` : "Pixx assistant";
var PIXX_BACKFLIP_MS = 820;
var PIXX_HAPPY_MS = 960;
var PIXX_FOCUS_DELAY_MS = 20;
function useHeadBottom(open, doc) {
  const [bottom, setBottom] = useState40(0);
  useLayoutEffect21(() => {
    if (!open || !doc) return void 0;
    const win = doc.defaultView ?? window;
    const run = () => setBottom(doc.querySelector(".ad-page-header")?.getBoundingClientRect().bottom ?? 0);
    run();
    win.addEventListener("resize", run);
    return () => win.removeEventListener("resize", run);
  }, [open, doc]);
  return bottom;
}
function useDockTop(open, doc) {
  const [top, setTop] = useState40(0);
  useLayoutEffect21(() => {
    if (!open || !doc) return void 0;
    const win = doc.defaultView ?? window;
    const run = () => setTop(doc.querySelector(".ad-frame__dock")?.getBoundingClientRect().top ?? 0);
    run();
    win.addEventListener("resize", run);
    return () => win.removeEventListener("resize", run);
  }, [open, doc]);
  return top;
}
function useWindowHeight(doc) {
  const win = doc?.defaultView ?? (typeof window !== "undefined" ? window : void 0);
  const [h, setH] = useState40(() => win?.innerHeight ?? 0);
  useLayoutEffect21(() => {
    if (!win) return void 0;
    const run = () => setH(win.innerHeight);
    win.addEventListener("resize", run);
    return () => win.removeEventListener("resize", run);
  }, [win]);
  return h;
}
function PixxAssistant({ body, tail, face, unread = 0, open: held, onOpenChange, children, brief, onAsk, thinking, askPlaceholder = "Ask Pixx", sendLabel = "Send", chat, conversation, action, onMarkAllRead, markAllLabel = "Mark all read", eyebrow = "Assistant", title = "Pixx", tip = pixxTip, completed, calm, hooks, cardHooks, fab, bottomBar }) {
  const [own, setOwn] = useState40(false);
  const open = held ?? own;
  const latest = useRef49({ held, onOpenChange });
  latest.current = { held, onOpenChange };
  const setOpen = useCallback9((next) => {
    if (latest.current.held === void 0) setOwn(next);
    latest.current.onOpenChange?.(next);
  }, []);
  const close = useCallback9(() => setOpen(false), [setOpen]);
  const anchor = useRef49(null);
  const card = useRef49(null);
  const doc = useFloatingDocument();
  const inMenu = useRef49(false);
  useEffect30(() => {
    if (!open) return void 0;
    const win = doc?.defaultView ?? window;
    let t = 0;
    const down = (e) => {
      const n = e.target;
      const el = n instanceof Element ? n : n?.parentElement;
      inMenu.current = !!el?.closest?.("[role=menu], [role=menuitem]");
      win.clearTimeout(t);
      t = win.setTimeout(() => {
        inMenu.current = false;
      }, 0);
    };
    win.addEventListener("pointerdown", down, true);
    return () => {
      win.removeEventListener("pointerdown", down, true);
      win.clearTimeout(t);
      inMenu.current = false;
    };
  }, [open, doc]);
  const z = useLayer(open, () => {
    if (!inMenu.current) close();
  }, [card, anchor]);
  useFocusReturn(open, card, "box");
  const [talking, setTalking] = useState40(false);
  useEffect30(() => {
    if (open) setTalking(false);
  }, [open]);
  const talk = useCallback9(() => setTalking(true), []);
  const showTalk = talking && conversation != null;
  const talkBox = useRef49(null);
  useEffect30(() => {
    if (!open || !showTalk) return void 0;
    talkBox.current?.lastElementChild?.scrollIntoView?.({ block: "nearest" });
    const t = setTimeout(() => card.current?.querySelector(".ad-popover__foot input, .ad-popover__foot textarea")?.focus(), PIXX_FOCUS_DELAY_MS);
    return () => clearTimeout(t);
  }, [open, showTalk, conversation]);
  const phone = useIsPhone();
  const winH = useWindowHeight(doc);
  const headBottom = useHeadBottom(open && !phone, doc);
  const dockTop = useDockTop(open && !phone, doc);
  const baseLift = tokenPx("--pixx-panel-lift", 100, doc) + (bottomBar ? tokenPx("--h-bottom-bar", 58, doc) : 0);
  const dockLift = dockTop > 0 && winH > dockTop ? Math.round(winH - dockTop + tokenPx("--space-2", 8, doc)) : 0;
  const lift = Math.max(baseLift, dockLift);
  const tallH = Math.max(0, winH - lift - headBottom - tokenPx("--space-4", 16, doc));
  const [happy, setHappy] = useState40(false);
  const before = useRef49(unread);
  useEffect30(() => {
    const was = before.current;
    before.current = unread;
    if (!(was > 0 && unread === 0)) return void 0;
    setHappy(true);
    const t = setTimeout(() => setHappy(false), PIXX_HAPPY_MS);
    return () => clearTimeout(t);
  }, [unread]);
  const [flip, setFlip] = useState40(false);
  const firstDone = useRef49(completed);
  useEffect30(() => {
    if (completed === firstDone.current) return void 0;
    firstDone.current = completed;
    let a = 0, b = 0;
    setFlip(false);
    a = requestAnimationFrame(() => {
      b = requestAnimationFrame(() => setFlip(true));
    });
    const t = setTimeout(() => setFlip(false), PIXX_BACKFLIP_MS);
    return () => {
      cancelAnimationFrame(a);
      cancelAnimationFrame(b);
      clearTimeout(t);
    };
  }, [completed]);
  const motion = calm ? void 0 : flip ? "backflip" : happy ? "happy" : void 0;
  const shown = open ? 0 : unread;
  const figure = /* @__PURE__ */ jsx68(PixxFigure, { body, tail, onPress: () => setOpen(!open), open, unread: shown, tip: tip(shown), motion, hooks: { ...hooks, "data-pixx-unread": String(unread) } });
  const cardData = { ...cardHooks, "data-pixx-panel": "", ...phone ? { "data-pixx-phone": "" } : null };
  return /* @__PURE__ */ jsxs59(
    "span",
    {
      ref: anchor,
      className: "ad-pixx-assistant",
      onAnimationEnd: (e) => {
        if (e.target.classList?.contains("ad-pixx")) {
          setFlip(false);
          setHappy(false);
        }
      },
      children: [
        fab ? /* @__PURE__ */ jsx68("span", { className: cx("ad-pixx-fab", bottomBar && "ad-pixx-fab--bar"), "data-open": open ? "" : void 0, children: figure }) : figure,
        open && /* @__PURE__ */ jsx68(Portal, { children: /* @__PURE__ */ jsx68(
          PopoverCard,
          {
            cardRef: card,
            onClose: close,
            width: "card",
            ariaLabel: typeof eyebrow === "string" ? eyebrow : title,
            cardProps: cardData,
            sheet: phone,
            className: cx("ad-pixx-card", phone && "ad-pixx-card--phone", bottomBar && "ad-pixx-card--bar"),
            style: { zIndex: z, ...phone ? null : { maxHeight: tallH, ...lift > baseLift ? { bottom: lift } : null } },
            foot: chat != null ? typeof chat === "function" ? chat(talk) : chat : onAsk ? /* @__PURE__ */ jsx68(PixxComposer, { onAsk, talk, thinking, placeholder: askPlaceholder, sendLabel }) : void 0,
            header: /* @__PURE__ */ jsx68(
              PopoverHeader,
              {
                eyebrow,
                lead: /* @__PURE__ */ jsx68(Avatar, { name: title, src: face, size: "md", decorative: true, className: "ad-pixx-card__face" }),
                title: /* @__PURE__ */ jsx68("span", { "data-pop-title": "", children: title }),
                action: action ?? (onMarkAllRead && unread > 0 ? /* @__PURE__ */ jsx68(Button, { onClick: onMarkAllRead, children: markAllLabel }) : void 0)
              }
            ),
            children: showTalk ? /* @__PURE__ */ jsx68("div", { ref: talkBox, className: "ad-pixx-card__talk", children: conversation }) : /* @__PURE__ */ jsxs59(Fragment33, { children: [
              brief != null && /* @__PURE__ */ jsx68("div", { className: "ad-pixx-card__brief", children: /* @__PURE__ */ jsx68(PixxMessage, { from: "pixx", children: brief }) }),
              typeof children === "function" ? children(close) : children
            ] })
          }
        ) })
      ]
    }
  );
}
function PixxComposer({ onAsk, talk, thinking, placeholder, sendLabel }) {
  const [draft, setDraft] = useState40("");
  const ready = !!draft.trim() && !thinking;
  const submit = () => {
    const t = draft.trim();
    if (!t || thinking) return;
    setDraft("");
    talk();
    onAsk(t);
  };
  return /* @__PURE__ */ jsxs59("div", { className: "ad-pixx-composer", "data-pop-composer": "", children: [
    /* @__PURE__ */ jsx68(TextField, { value: draft, onChange: (e) => setDraft(e.target.value), onKeyDown: (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        submit();
      }
    }, placeholder, "aria-label": placeholder }),
    /* @__PURE__ */ jsx68(Button, { variant: ready ? "main" : "quiet", onClick: submit, disabled: !ready, "aria-label": sendLabel, "data-ready": ready ? "" : void 0, children: thinking ? "\u2026" : "\u2191" })
  ] });
}
function PixxMessage({ from, pending: pending2, thinkingLabel = "Pixx is thinking", children, proposal, chips }) {
  return /* @__PURE__ */ jsxs59("div", { className: "ad-pixx-msg", "data-pixx-msg": from, children: [
    /* @__PURE__ */ jsx68("div", { className: "ad-pixx-msg__bubble", children: /* @__PURE__ */ jsx68("div", { "data-pixx-text": "", children: /* @__PURE__ */ jsx68("div", { className: "ad-pixx-msg__words ad-type-detail", children: pending2 ? /* @__PURE__ */ jsx68("span", { className: "ad-pixx-msg__dots", "aria-label": thinkingLabel, children: [0, 1, 2].map((i) => /* @__PURE__ */ jsx68(Dot, { tone: "neutral" }, i)) }) : children }) }) }),
    from === "pixx" && proposal != null && /* @__PURE__ */ jsx68("div", { className: "ad-pixx-msg__proposal", role: "alert", children: proposal }),
    from === "pixx" && chips != null && /* @__PURE__ */ jsx68("div", { className: "ad-pixx-msg__chips", children: chips })
  ] });
}

// src/components/CloudArt/CloudArt.tsx
import { useEffect as useEffect32, useRef as useRef51, useState as useState42 } from "react";

// src/components/CloudArt/bitCube.ts
var SIDE = 12;
var HALF = 0.85;
var EYE = 5;
var LENS = Math.tan(20 * Math.PI / 180);
var SHEET = 64;
var EDGES = [-1, 1].flatMap((a) => [-1, 1].flatMap((b) => [[[-1, a, b], [1, a, b]], [[a, -1, b], [a, 1, b]], [[a, b, -1], [a, b, 1]]]));
var turn = () => 0.6 + performance.now() / 1e3 * 0.12;
function drawBitCube(canvas, still) {
  const pen = canvas.getContext("2d");
  if (!pen) return () => {
  };
  const swarm = makeSwarm(cubeLattice(SIDE)), count = swarm.seed.length, tickMs = tokenMs("--tick-scramble", 30) * 3;
  const order = Array.from({ length: count }, (_, i) => i), at = new Float32Array(count * 3);
  let w = 1, h = 1, rx = 0.35, ry = still ? 0.6 : turn(), tx = 0, ty = 0, last = 0, clock = still ? 0 : performance.now() / 1e3, raf = 0;
  let aim = null, ink = "", dots = 1, edges = 1, sheet = null;
  const dress = () => {
    const css = getComputedStyle(canvas), pal = readPalette(css), to = document.createElement("canvas"), s = to.getContext("2d");
    if (!pal || !s) return;
    ink = pal.ink;
    dots = parseFloat(css.getPropertyValue("--cloud-dot-alpha")) || 1;
    edges = parseFloat(css.getPropertyValue("--cloud-edge-alpha")) || 1;
    to.width = SHEET * 2;
    to.height = SHEET * 2;
    s.font = `500 ${SHEET * 0.8}px ${css.getPropertyValue("--font-mono")}`;
    s.textAlign = "center";
    s.textBaseline = "middle";
    [pal.ink, pal.coral].forEach((c, row) => {
      s.fillStyle = c;
      [0, 1].forEach((d) => s.fillText(String(d), SHEET * (d + 0.5), SHEET * (row + 0.5)));
    });
    sheet = to;
  };
  const size = () => {
    const r = canvas.getBoundingClientRect(), px3 = Math.min(2, window.devicePixelRatio || 1);
    w = Math.max(1, r.width);
    h = Math.max(1, r.height);
    canvas.width = w * px3;
    canvas.height = h * px3;
    pen.setTransform(px3, 0, 0, px3, 0, 0);
  };
  const paint = () => {
    if (!sheet) return;
    const cy = Math.cos(ry), sy = Math.sin(ry), cx2 = Math.cos(rx), sx = Math.sin(rx), lens = h / 2 / LENS;
    const spot = (x, y, z) => {
      const X2 = (x * cy + z * sy) * HALF, Z = (-x * sy + z * cy) * HALF, Y = y * HALF, far = EYE - (Y * sx + Z * cx2);
      return [w / 2 + X2 * lens / far, h / 2 - (Y * cx2 - Z * sx) * lens / far, far];
    };
    pen.clearRect(0, 0, w, h);
    pen.globalAlpha = edges;
    pen.strokeStyle = ink;
    pen.lineWidth = 1;
    pen.beginPath();
    for (const [a, b] of EDGES) {
      const p = spot(a[0], a[1], a[2]), q = spot(b[0], b[1], b[2]);
      pen.moveTo(p[0], p[1]);
      pen.lineTo(q[0], q[1]);
    }
    pen.stroke();
    for (let i = 0, j = 0; i < count; i++, j += 3) {
      const p = spot(swarm.pos[j], swarm.pos[j + 1], swarm.pos[j + 2]);
      at[j] = p[0];
      at[j + 1] = p[1];
      at[j + 2] = p[2];
    }
    order.sort((a, b) => at[b * 3 + 2] - at[a * 3 + 2]);
    const tick = Math.floor(clock * 1e3 / tickMs), em = Math.min(w, h) * 0.105 / 0.8;
    for (const i of order) {
      const far = at[i * 3 + 2], heat = swarm.heat[i], side = em * (1 + heat * 0.5) / far;
      const x = at[i * 3] - side / 2, y = at[i * 3 + 1] - side / 2, d = bit(Math.floor(i / (SIDE * SIDE)), i % (SIDE * SIDE), tick) * SHEET;
      const a = dots * (1 - 0.62 * Math.min(1, Math.max(0, (far - 4) / 2)));
      if (heat < 1) {
        pen.globalAlpha = a * (1 - heat);
        pen.drawImage(sheet, d, 0, SHEET, SHEET, x, y, side, side);
      }
      if (heat > 0.01) {
        pen.globalAlpha = a * heat;
        pen.drawImage(sheet, d, SHEET, SHEET, SHEET, x, y, side, side);
      }
    }
  };
  const probe = () => {
    if (!aim) return null;
    const cy = Math.cos(ry), sy = Math.sin(ry), cx2 = Math.cos(rx), sx = Math.sin(rx);
    const back = (x, y, z) => {
      const Y = y * cx2 + z * sx, Z = -y * sx + z * cx2;
      return [x * cy - Z * sy, Y, x * sy + Z * cy];
    };
    const dx = aim[0] * LENS * w / h, dy = aim[1] * LENS, l = Math.hypot(dx, dy, 1), o = back(0, 0, EYE / HALF);
    return { o, d: back(dx / l, dy / l, -1 / l) };
  };
  const frame = (ms) => {
    const dt = Math.min(1 / 30, last ? (ms - last) / 1e3 : 1 / 60), ease = 1 - Math.exp(-1.5 * dt);
    last = ms;
    clock = performance.now() / 1e3;
    ry += (turn() + tx - ry) * ease;
    rx += (0.35 + ty - rx) * ease;
    stepSwarm(swarm, probe(), dt, clock, { field: CUBE_FIELD });
    paint();
    raf = requestAnimationFrame(frame);
  };
  const move = (e) => {
    const r = canvas.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 2 - 1, y = 1 - (e.clientY - r.top) / r.height * 2;
    aim = Math.abs(x) <= 1 && Math.abs(y) <= 1 ? [x, y] : null;
    tx = x * 0.35;
    ty = -y * 0.25;
  };
  const again = () => {
    dress();
    if (still) paint();
  };
  const room = new ResizeObserver(() => {
    size();
    paint();
  }), theme = new MutationObserver(again), system = window.matchMedia?.("(prefers-color-scheme: light)");
  room.observe(canvas);
  theme.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "class"] });
  system?.addEventListener?.("change", again);
  let gone = false;
  size();
  dress();
  paint();
  void document.fonts?.load(`500 16px ${getComputedStyle(canvas).getPropertyValue("--font-mono")}`).then(() => {
    if (!gone) again();
  }, () => {
  });
  if (!still) {
    window.addEventListener("pointermove", move);
    raf = requestAnimationFrame(frame);
  }
  return () => {
    gone = true;
    cancelAnimationFrame(raf);
    room.disconnect();
    theme.disconnect();
    system?.removeEventListener?.("change", again);
    window.removeEventListener("pointermove", move);
  };
}

// src/components/CloudArt/loudboxX.ts
var LOUDBOX_X = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAALEAAACxCAYAAACLKVzFAAAQAElEQVR4Aex9TWwcSZbe9yKrpdJY6uZePDWwp0UODAwXMNAcwEDTJ3Evo5Iu4sAGxD6JbRgWNZZECjDQ1EnUxaJOIru109RJJGBgpNOy10CLmsuwT8sGDIzmtOrLFqWxMdRpORLdLKor4+33giyq+F9FVhWripmIqPyLjJ8XX7x4P5FZDsmWUKACCuR+fT7zp8HzH7+8fv7Ci+vnvpy/dvbvctfPZivIoupJExBXnaStmWFuqLftxbVzn7nI/8F7P6fqp6E6IJBegbuTu3quF4e0VQ3EoZHXs5esobmrv+w8pPYkxVaZAsZ5rU9dnP8HQEeYfYZxQxDVLnG4dVhArhqIXSE/AMUEGzoqzrFBlQE519+T/n+D2Z/bVGWE20Cl5KTuFLD+eHk1e1Yi/5B9auA1xpTeqSIByKKDuavZnp3S1Op61UAsggVYZE1F0etELhfBaPsAzqFsO2+vh9y1c91GKOPieD/d+4NihFPVAKesC/bMesLkoG4UyLGPXl49d1FOHf+tCqYFyALYEby8tx4E0sV+70Kdt6qBOI7SlJFkeq3+aUAGXMoPBoAe8+kATi+fFcFp11n4RRJqhlPVPzvFbwn+PgD9AEZcpJcsDY+TUCcKmIImMQhefSSUdVks+5G/KDdqm4p+XBQnjZsb83pxPXtnVQHMWv+Wm1nZ6YijstPumrBjbHrRi3+qwNxawjTFiyEXL99yMc6qSFdQBCK/qs0uLuahfp5pFxg3B8pdOiLx8kPj1ptvJufVpYAxiyD3qjwUoPtAuSu64FyXMSt36vgdMq9Z4mBY2P+RosJBgbK2A4HYRtzLa2fvvbiWzc1fy/6DqLssAgJwvWxWWoZ4NmEyE/eUONAtKvfk/fRDdc64bml6S1KMaSE3EOhDjuRLuf4e5lW8leyrSYGosEwOqdZPO/VF2cUJ0MlZ9Z6LPBVBGeCDq/2myChw5uXguYu5ofNdvF614CrN6eXVswME7Z8Z1Yn7R4VY49uFI5iA64Vig9yLbTam7RRFXxHY2yRZv2RpmeeoO3Vi0DjG+o3koCoUyF091+udu8zMDgxg5lEMlpfhYBXAq1ftuF89Jpz3F41Tr14++G/ZIM6RExpH9CKDLNYqyV3dAsvTERNNqtn4utW+QQvKUYlzohfKYSbVa4K2kSkNmdXD8GR1OGjeZYMYbekMC+8JnPGgpe7veY5koeUiXlcO95dN8pRRwKZ08bjDY4oS/K1voKiILPE0KV7+zmaDgxRfNog7xmbmPeSBAjMHKfCAz7YskA9Il4oeXwWw/0xoCuWDpCl/DynYLCAHtC+XDWJrY8cXT+YE8hSQRRzeRqLLgEvprWpMRYfXjMMpOQA41lsEsHFg0vJw6lFaqlAZjKDmTCm9XPZxRSC2XKm8LUJ00Y4PMdJ8p/0u1sFERi6/F9YBDD20dQ471DbjnZwxa5fdtz59OZg9a/W1871ixSBWQTtlGdM8ccgbuQg5cpTIyOX0gwHDxfElMiHzwJXzSF3T2MxAa9cfaKr9PZW+36qiBzhmfgTstVUE4mDiUvlgr0zreD8BchnEtn5z9J6CXlQApBl/GzOkKVoQvMh7la/MgVZONcsGcY4mtqiwcpac2AopJ+96pWGnSGK12I3ahZUehRgHJq12S9gQ9/Ki+Mb0r3JrUzaIcTLd7UUHTJssN/M6pmPn7AXkOtamgYoy85U4UJHTqnrJatjENBnlJbMh/+nauTMWc2Sgu5VXPohTjsqcMO6W3aHeS4C8ifxNCODQAqG1AooJr9pTeLP8bcfkbD7c2OHH7XB96+W3WBDBdot1tqY9vCsJkNdo36wAXqu+7dLq0ImTx/Y0IpQP4mPH8hwdu44IK7kB4pEHcu5qtsccCA0q+pULkQXxOoelt3taKMoHMd62K7DnqEBjbEcWyLmh810iMsgpudEU8AqRIY986sSUiRLWphfXspdfXj+77csS5YO4oO0wG3GFVTnE5EcOyI1uC64EC1TuekCrij0Txb6L2BtWlWlJ6RNT+sxsaPcslg1iRwDLHsssLcMGiwbkPufii7k9NNwGq3fF1QkApuMHjW8LRjmbiUIiuGQc2AMXKcq223N2nfsR599eKgK5LBDb2xUKPQtoGzNotpCByHArr0fOcYC6SC8Bzl4y4MBtti7avr70Lpp7fEJW3/N7l8iYqfrR4tJc9+7OLkeiNgos7pKooW9lOABHio1u6JpWWLnAgd8/cY/tG2VsRiZTYYvXk6cV0o1U3LUniAORIGc4GjrXH2/OA3IoaSnRwqbTwIFVjWM1Z68coNYUNzKRSmZPEMP5TlVtdgAXSZUJosXJ45dznIKLF5txHwDs85+R+46w/hnGIxcUshirLO4K4hw72ol8LJAutM6WaXYgh37x+QvaAIva9wGLqj1CJe8ZUvosgPhPg+c/tq/vGHE2lHAy3a3QLKCtJms1LZCDePd++hZUxsTcsziqmywC8kd74yiA2Kt/VPB4JqfSv7evv+TIgWGbd8+pIT7jYTN46ljNikLTATkA2MxoiqEWZCyoZFNg1kcya88EEPOCffDE1nJ2q+iknDr+W1s9hO+/X2TCcSZ8xNiKoWmAvA7gFrEDHxBMC079046xr43BYhXEXh6rSLjAzAlm6fXQR44KEBbzC170sQIGdN5uudDwQE4AvAlzItOxj4qfTFsFccf9J9PO+wdMWrpKbb1z8Xpl1qlObbrP05YJa21NN9znAHL9PelgRoPrJ7VpJuTvEQ4KzHqvjzt+8/U6Vl2RHgHZRHjxfG2fUZEB+2JlvLQyCcgYIwVqtOJGIGPYUeY0ztcIDcwZgG02hFYmAzdC5WtTB4oRBPD9mSALF4tYB7Eh28N/pdgoNgg1YFHccu+nL8ZeKBt7ghn5YgYttienk4Z41SnXTw5sAKbLnDTOMB71kIdgMk6dIAY3kmIdxOEyxQaBUNaQDdxWCGQoRlMSn/NxdBciBuTwSAv+HDqQEwBvRZUKpr33U9u9PLoBxLZ208cyBcEWtDPbjLcPzznt9k4eaAA7r7ZmODQg5xIOvAVRCszRXzHVcf93z7fc5IUNIOY5glihmOKDM3ZeGukhCf/NgIK2q3gCGa1qsbBmE8iu35SqXH99Pitr5QSLUCJCGP1DVFrNVOVux+dPt+AxJODPFhDzGux1aT74wDKw89K4DmTv0kxzd7s0pemb+1jpqdQhA1auxkC2/K0cJAAuhcyCeD+JpeUdAWyJtwWx3TCzm0LvKrCFhRuQncNZgvgPoRBg3dxhz7ZYzBiw3MkN5reqNjHHAZIAeAtJ7Z3OCb+08sDE3C13Sy7sCOKQ5nV+moCd4PEWkKp9VFv0F1YIlT5Lk2e6Vg0EMmpifjNzHi0/tyBuhMTLMCYBIJZ0wnu3J4CNWM5+doo2AlZBqqNMswHIBHeQj6OTJy7E6mit0FYHMmVkqar5LQCYdmkygcQOTIAVg0JmfBRNmX5WvLbb3u120+7tBWQVnYwiHXYuesRpl2C2p1o2EsjVUfbWAZyshdgAFgUtETQaFNdFbLi5w8meILbn1oEsGGYhm2XkNDlJn/fa42g/1tY2vZEcasreiP0zkAGRFyoO9pwzDpwAeAPtzEhAPWtXS8SGB9ZOygKxpTUgn/58ZoqF3LTC7Nq7aB2LYa++1zmd0JYHMsiRZV+iRQLgd6gpPTJMqcdtMyiUXi/nuGwQFzOzQlRxRbf87YG2kSMPaYzuyMmoHhTIxQIbd18xkHP9dCU7fxkJB8aGTTDvVMcNWxuul3lSMYgt32BHjtxN3QrUNAQDPo4TIBuhSmLgwKeO3yF9hnk5zZiEIgUUs3GEWexz2xeIrSwTvDWS20Ugh+mA3hXey4AG+wTIpMRasM8wSaRfYvU//xIAY32jKQ2TXv1de81o/WqFB/sGsZUTgKzxTR5PCjDnICNroM6oc/2FWH9SCnSma9VAYFJGTvlBewu5tJEBwPZHL9Aj+Vp9KS02HechGPNR+sZOayI2pd/x1O14p8wbVgEfOwJZFxW+u6jYrdqR9SIKhfyRAbISyD6/vrA+AfCOIMqrrUpz7nHH2PSGFZM7PrHLjQOD2PI2o7QvuHF45EWxbmrjMa0V0SDgF48GkLWNyu2wpPy9l4PnLkrCgQ0eW6OZYgvuhs3kW29WdsVSVwXEllEA8lL+buF1/nZcwLcRMGajDaoDEuMhCr7taAAZsMGrXiliaSJCYOOmtGp5RdneuI1Pb39WNRBb9mZLtghXoEMAcIJJpQVDAHJn/NbFejaAm9csfQtHysiw2MJNrLxpCjwnY5sy61blT+/8RFVBXCwmyMnAL2hP7inKyLyXAXTEw1PEOBIOETY5CSUUWKCeNIHX+emSa1U5rAmIrWb+zfKEeMwiBkqcH+RO0qcx1hVAJNtRoECeDOyR99HjMFNXucU1A7FVNl7KfxNFmC+If1UiD2doWhnxHkMCneH08ggAG8nfJLQiBdi3OuHj6K7pTbVoYM1AbJU1IP+b8ZnvqNSlN5vaBMgSwD2RygRHKWMCZKNZ48UD1ajmALba1RTEVoBFk5FDHPv6WQlHhmnxJiNT4phMgGyUaqlYFwAbxeoCYiuoGM02SIVvSldd1CYjD5Ab98Y+GoNiy+L74nPJvqkoUDcAG1XqDmIr1FYrqcftdSALBiKJewtvCwSyJkA2IjVvrCuAjUyHAmIrOAD53ZJOKnsynDr+3kAcHX9EB0kCZCNS88W6A9hIdGggtsLN6K0RrvCYMjEylItHnf9hwkXRXAJkUqXZAt3JtbRC7ESOQwWxVcqW4PnIjeuaF49mt95YdULgFo4KkNECm/Wfd/KgVma03Uh06CC2ygVlz9Ymr34+K0/PTpcXHRAXzUPcKO3K85YuiY1JAdNtTFm3fjyMGjYEiK3hRgAtuBsUKYLNmHbkHlVPr1+84r3cMEJZuiQ2HAUWwgd09vhKTy1r3TAgzvX3pMPfK9CzUwQyG776EUMelFgzeJaEBqFAnrPkpE+dmDLH1mHVqWFAbEQI8TdfL5hyUASyiRbicMsIlADZqNA4UW1hu9/+c6v1rGXDgLi00aYcJEAupUjjHSsVcXXurnliD7t2DQliI8q2QBYdBHRRd/jQoT23fUyuVpMCAcBUxE2PqWa++82rYUFsDQpAfrNyE6vu6Lwpe+LkXkTTBcUMUwAXLF0S60eBRgOwtbyhQWwVNDnZwz82+cvOCV4zvw2Jw3xiR0Zdt0YEsBGg4UFslTS5S72/zWPz7BlH7la4bKzRdAJkUqUOQYFZta/0jH1d/L/DOpRaXhFNAeLctXPdKYl+HHs3AqiJEXmCtz8S3194GxuwR2jqSRwi5fV5xalU5JmqjHds+uutijOq0QOuRvlWNVtbY/HTL55887O//fpFidUCBO5A6ljU79/kpxKHCGq1LdgfddqCrVoVcNB8qwbig1ak3OeDshedoGghI+EZkVF5P/0QKZlP7MiBIlX7oQjxnIxiY8Px4QAAEABJREFUOF5asdmuavlWO6OmA7ERwL4as/pXZWJvzqZF0SdeH9q9BMhGhYNHApgyMK7Y53xNuT54jrXLoSlBHMjx/feLTmRSSxYNiegd5/QD5zGqlONCuuRnLwrkFUpmoGMKPLfERjttYBnY6lgamxfEJ4+1W0O8YIRT3hggi7L2z6cK7XSiw0qvEpJtZwoI5iFuWKMTn3I2+470a1NgTuFvNrIMjE1b04LYzG4FT57h5a/Cd+DgTW7Ls30ZgnpYvWad4hE7Zd/fvWVeLRtIuWemDHt3bMoV8oMq7g5p9Zw0G8HrlaaiWdOC2NBlVosQi4uGBIEjA7AXUPvIUTLslFF2TlN1Cutf02AANt3BuG1UWO7joB9QKDmw3Pzw/szTjslZYwa1qENN8mxqEJdSJFgtXudvQ3SIoDXZLnwjWR16ADRVp7C+NQtKHUJ9/IkBOHf1XK937jLpNU/xawJvlhvOkVEOIVoGxLmh3jb94P0P/Ov8YyolN5WKnbmooRimrJcthxitnoZgJbfVKSy9nX9xPXtJqAjTaZRWwfiHnz/9qtk4cLG/WgbEZnb72fjfvwodsbQ8Iz7IyMkCoWJPU4ljZz8weTf8Ba9ilIO7nQrdI9TgI3/FYuuxZ7vqUUx9yzAgeyevyHkO/BXy+ta8RqURwFCZKHj3+wBgkWHKwRSxZMSX+dezNapZVbJtSRCbrCeQz8RMblUhU/NmohSrghXizfJ4FPkeng+wNRmCetpHxw/l7WSWX9XQUiDODWXbX147d88JHgZ5uKqkapLMNlYzL+rpeZM/BA68JkJAZMJHOm4i2MbkzXnWMiAO/xMX66BCyWk0fKm+ObukqrU2U+NA5PwcnRojzJk2dJn0Bblt3/vgeUuElgCxWSZcChfJYew/MthxLdE31WqE0SMDaJr0mfBOa/ad4GpVuNJ8mh7Eqxx4+RbUj0IRXNFItu0poD6Pt44K3fa3m/VqU4M419+TdpFeAlw/OyDNmISdKUD6yICL4s9s4O+crPnuuOar8mqNrSPcyfRnnCaHGBMZeJUse/22JJCbFsTkwPT5CwEMynt79V1V7zd7Zi0H5KYDsYkQL66ete9PGBdOOPD+hlRLAbnpQIyTJ7LqnMnACQfeH4CLT7UMkF2xRc2wD544h1ui2tUM9W2COhqQhyTSL3ND55uWpk0DYiOyCC4lAK7+0BBor8R6y2hc/dxrn2NTgDhYIuL4EomdLKmsESZI26YFcmOCuKSjAoBp2wSE7mRw+kOy1YgCzQrkhgZxAuAaoXWXbJsRyA0LYpPPTOEAgi044cCo39ZsQG5IEOeun81K7L80Ytav65KSSilgtJcmUfYaDsS5q9ke0bCgvbuUqMlx/SnQLEBuKBAHGdjJRQHsDWUk2+FTIADZ68Pc1XO2zPXwK1RSg+Jhw4A4N9Tb5lJ+EKrmjSvWL9k3AAXMNi90MjUqkBsCxDlbUllYvgSFAThR4tB4WxHIL6+eu2j91Ug1PHQQByvE++mHEBklYZL1ECRCowYDsoqO2ft6jQTkQwVxkIHNE6cweSvhwGiKLUOGM2xrua3/GqHGhwZiG8kueSujETCwnzoQyBiRlL+Xu/rLThzydiggDgA+efwyoEOMbYdMg6T4HSmw+w3hDOpELh82R647iK3B7tTxO5ySEhl4d4w0w12KgDLgIn/nMDly3UEM5zsVYmtXSYBm6KekjntQwPqx7zA5cl1BbKM1Er0gyeel9sBF090mkF2/o46To7m03rWvC4jNkfHi+vlB59wTXV3Qk6l3Q5PyakMBBeYsruo2OnQY5reagzjX35N2cf4i4IfozGivDSmTXA+LApxV2x10juXb3020Udeh+e34Zet3XqtLqDmIcTLdrUBfAuDt+7MFrmYUYv07zz42ZR31BnJNQRyWVArucLQmC3qABQVmLILHjK0UMhAMqyCrIvZhc55L3ThyzUCcu3auW1QGCeBkSeUqXDOkhQ3mNIE8v3qppX7TbF83VBdV8Si0TNyIez99y8yq4bxGPzUBsVXawSdLKrd2mnV0T+jsrfda4oq1TQT/DiL/B6KLFDGGav39t6qDOGeKnIupyEkfe4WmF/4e7ZBX+8eiTX8MqXYuGFGRpvzHol261Pr8Pyh0iQC2v1+j0id0iNTuQ4ZVBzHeT/eyY+zN5MwuDT0StzTIwDrDzqRVRo0e659VFWgWkEz4C1/oNFrsb8qELmlAO8mVJxXgQJWaAbmqIDZ7MDP8SAB2GhpkO5Rq5Nlxsyo6rlF0G5AF0oS6geQ5zT6D/REMkKb8OOAFfbSfP1KBARkttJEjywDb2EUgT5Aez0Afgb38a8tvUcWNmKtOblYxiVcekusMM0c2gL9HNChkRiN3A69XZl3B00Op5LprxFBM2R/B6JoYQY7c6z36CHJaLqRlgexUxhSYFc5ALo4vmd6EKm1VAbH94YuLPS0RauuCq1S1Js2GXNZBv8Li98+drdQTDFhL1ORi0RlOsR8B8XP1uK0lQFaVXhGdVkgrAnkozDjixiBiThG6qKsnIzsj8EGijSgX6yDzMEWOuyMdFuB1LH6TfxSdPN7PDrNZqY3AndCCu6EufYUz1TzFh0vwMneEgAyB9nrVfhfMb45OEemtltXiwCCOXEzuKwbgNI70JouAjBXexpO0jV70IjawA4B9HIU/e7G/3PKp9DiA5y7yF3YFMjk30+UZWyYYkGNgyDmZpaw8BkhVgHwgENvbr/YH1wBM8+buqAZZhOhE7HT6vfSxHlX0C9CpVNbIfTb84WHH2PTi6c9nprzgLy7lL2MH0cIJOO3qBFrNaoFVjhxrNC0qwxSfukmHQTMKsK37CvsGcZCDbVmlate+Sm6dh8gt/aQvuHHx8lde/QAB3MPOmVbn7nbc/93zbZv6Oj9N0WLBSbTKkZ18as9YWrGO9jIgTkyGbjkgkwv3cwYfir18oyp3VdEVFZZtNrfmVxz3DeKooKZxW6y40BZ6IA/ohIkLcIU2EaVyi6wCcyr+QcfY1zQrbd/ajsnZvI/dV+Tgq9/beIsFjeS2ril2BHJWvWZjoBU5MkVPCXbjIFKB7Rb3Qe5q1tzyqHTbF4htXYQXucDCjrQYQcDNOBc9ipz/SMR9KYrATYQyL5xsz4FJtGLo+M3XC8bBobIYvaefgZtGeoM7AhfW0UMObiRwZAWVISzwXqsEa98qkGOZ9xp/FTklkCt/8dS1CkXq3Q4FZlV1vBDrT7yTUQI3cBElJ/WRG+8Ym5kvp04ByG+WxzX2884rZWTXZs8r87HnZU20cJGj508PB8iCeScYgUi1RZs0xKXBzcSu2EUvnHMXcxV+MqsiEJs57cW17GURfClAlmUfwSBU4mRC1V/BUn7OOf3YPipihDDgKUWC3cQIS7c5dphosbTyAN4/XwUyKDbGN5nOOHLegBx7HXZRNMcb9Qeyot2rtJl5jG2cQTU3M7tFqzZjoxtnpgcRcDxXgWhREYgRabsCvcVOw9HbKAObEie3sfR2PjgzFP0wCwK5lIkC1hE8rzgUgSwes7S7n7UMKDMTyBq436EDGdrn1Xel4EdYtzC4uK8k7JiWmGo3bFkCm5nipeUgWry8fvZCrr8ncGq7t1OsDMRvlp9R7ptjZuxM/h6twDZrUOKM0CXOjAynWVon5HZHmSLETmQzIH94/8ljAvaVE/eZvRnuaWOGwGyqi7zee4gcOaMifT8IfuLf5Om0UXPkVElGl7QT/+HC//jlvwY3o0P8euWpqFtMnTrx8V5ArgjEljlE/gIIOxRHatMSm6+tE/HijFsSwJjnzPStARtV2uLYccqW52IOE6fdnGLHacUgR5Z1IPtU9A2n+CsqsqMFpErVWc9GgG4C6zLaftTpTfxRrYZokxYI85WP3+ZTG4D80y+efFOI5Tv9Vz/68W5ArgjEJhND8HNA6Ylab1vLHygwSxfxgw7afA3AEust44ps+IJ4vfvhFzM2vfK0OsEGxOkvntxluXed0dv5TjpIbop6ihdYsLKtDkjJPOt1u75A1l6J/R2cOtFVPSBrmwK/Vuf/1/JK9J9yJSKE0eJnf/v1i8BAdyBvRSC2DAF9tUNeLXnZAKIq4x33Z2ZLAWzXRWUoXlqpKoBLidjxxZM5D3zjoB+ZWTOUtcb9BGpg+pIiR77+QEZWqNzj5ImsAdnoYPQorfs+jtNQ/JyA/J9021f0ShOfKb+43OoIOV7+E82d0jrGANJx/8m0gcg4kIFHbbG74orJr7txiGq0PgDZySsC+TLeP97jUyemOBvawKHVAjYN36OF5IOwuL6eooVqlzjcMiAbHYxORq+Dt5lcmR68oqJXTn4VgdhkIXKlznIybvI0JvNPqo8/CQAeOt8lwGeM9MbJtEbupoGrbm2ki5rcbsapXERhpce79F1ARgBQtECnKobVaTpSDCkHGK/XJQiB7ES/fHH17CCWllk/peyOsuzj2HETyv1oF+gdM+fmhnr3FF0rAzE8C9BFtP72yEe4vVkGVnI6AmZqv2a0/ZLNuL1xO08nSpCR/XK3p4ME66IFOkGPnqcJLHJuRNccJfstr8LnqNzKsJkbC979HpAZHGjTNGeaaYorNtt026DdK7uKQNxBE5JXTAEyZh2KltuMC8hYADDbagZ3ihD3hPInm7rgvKdy9+TQFq3b4PGRPnbqPqLceNGWfbJeI6BHjfsAJh/7bEQPImi35jWbUbireQhlRxL3xj/ol4D+N4U+Yan7Kd9k42E+22FY46A9k9vDg1cRiJkxTMHxkUxx5B9w2rDcGiuS8M9i1a9ssBrhxAkBDHMnLxjXC4oVDnezupH+T0WkK3U81Ueb7ZT3cmONqRBMGPY+7ovV0ySnjNgPkPbTSJbtRqL38Alt2/9b4+i/EMz7Ll9VPkLKLXr2x15ArhjE1jp6lHoEsM5FC20LYlNhKv0sRwWWytLHJvMZOLzKldP3n47btN4I7TWOHP9lmSY3WXSn0pfCSrB3rzulARlycCMOjrOGjICyM2MdgraRuQ3ZGxtWmI9O3Ab2Wz7zKvi2wDQV3zjRC8ZYsM3mtrm26yUzMylwhqNsT4F714wa6KYBFUIOFh1/0DE2vYiTx9qhyLCdswp/05S7BqpuqIoNqCAnC/7iUvHFTUBmc7Q3fvcWRTWcEqHcMn5sEA3YXyEAb9tLZfcynl1PInSsOIezptgZ/T3F2J04csUgjgpxN2XE7vXSmvxAqQSpk0/pTJjC4mL+xfXsJRH3kM3KimAO7oS52XkaQuP90HIBlbyLdJUjsy3WJqso+6n3kNzUaVH0UZ+4Y04Rm8U8Z7PALKxi5cW0qnTaQLDkgSNTjOUM+dFmjlwxiC3DFol5UPkpLtoxb6T9IxCo5RsXYBtnvMMqZ+ZJowbjyKe/mHlA2fFbl8JFq6eSaxUBswHInG3U1jpbojpE0jHL8u/ZhyWNm1ZuS9Y2UKSwquYo4mHx++d0wT+InNc/XTt3JlzjzZbsMB0AAAw6SURBVIpBHENnVTCL5t7yFIcmfEFud5gV4tfnM0GOYyezWRQjZNrMWXaP500RAqdy+MZ5/1Eqkj9HIgPKWcYqL1ByZD/m6W1V0RsK1G12IZDpkHGXTQxdBXIovyz88NkeJ3IhiBSTs3kbsOY1/vDzp18VlCg8mQ4SQcUgpsaY51RBEBh5mjIugMqGKR1GkMCBo/gzXhtQkeec9n7V/sWTX5nyhCbbrM7euT8qtE+9/2ubZWy2YTNWvXtwd0BPiYreri+QtVe8PjQxwAabRo4DSaZZrzKCDrh4+Zb104bES/k5/7bwh1x/T7pyEBd8WgUU3jdk2QQnYk6aSXLYc7a4pmNsetEIEzgwJADYpjvjFk3QmB2raECO4/gBZ5qPXAGXiqY2AnuazOeRE5wJQI7cFfajfYI1v2NmVbwhpd49igWq8U1mbw6NvcpPKySLlO9h+hCMM0cn02fc8ff+2rhz5SBGRGFbGEN+zfKTh+pdyo6fWidbpVsRwNYuix33f/c8frNyUyDPI0h37GRCJJqFSJ4dPk0g/xw+zmjB3SDY1225BmoR7XWCUQhq4QfIQCR497D0dt7H7ibW1kpjfZPAbHh9ROkhtctCpungfmzgtfMOMqAP7888Lbr+2Sa7XF60TKgdfsxRVTsQl1eVSlKZo2LYL+XHig8FAKf8IOD6SajnrcCBi20r7o1DBROcvVHtNR3HmIb6vKfpKoafcSqnI6dnUgQ4AOPI3Eln7J389POZm977c7xQDqdksopChjQfsK+nmjjnX+dvcyANE7Rrg0Y5y+uiKXBK86YCc1C0K7R/Jxd0RSCO4nwvq9vHyIL42/jBADzql1YeWKdadXND2XaX0lskzBAJ81xJqGYXIbDLZkD52RdP/yjv4a+cc88AXYzgsgRrWOMQx9IVQW2ATxpzEodbq7Lr754HTklrDarsLBGgk6LN5dzVbI/1C2fIByVeR2LL9QeT4euVWY3S5wjwfqhyFtFOY0AWWaf14NaP9jjIXT+b9cBldn77Hkkb4rZyBHNqHNgI4PNdEss9EmRA6Z2jgnGl4/OnoTMbotI1rISJUYUf8CL2bgbkyE78qAHaioyDyIFRiBumJaNtHcj2SYGl/F2ojjLdAmM1Q2bVmXG+yzI1RqKKKxpW4SkdaTpki4pA2z259WOhpUUFZ1zKn+X+eK7/3bt3ZYE4cC+Vi8KpyApsgjipET4xU4yNdKuvmXhk7Y0MNYLs461ky6eZYxT5LEWIvtg+IQWdUye9cUq+85H7NgW0+wIeG0e0Njqn92wppB0bI6gJkBXzqn65yFlNxiVjuWn9Q+6bl8i1o+1HndaHPpYpETwj0PtF9Bd2zepm0dnPbjFHxLtYaEQXEyV2S9oQ95TKgFf5qoP232KFSgCcRYmDo3j/qOzjyFGcAAzI4fV/Atl5vWwOhVjw3XuR+zFSx+1VrNsKWSRdRgI35EGVgJxnVhYhFClYRvY9uDYVHF8H8tjXz5QMRuCGKOZMmIMD3EwsOk1Z3ak+puL5c9PPeDkEF353+zl1okuhNG9o227JGuGeciriSL1iU1OxPqUAJrGmqbfQCzczX7x/lPYmUph5kSLDK++1J47drFM8smkdBen64c3Sd+D0bfQzZVft77yK1gQSaj/uY/bJLPvkESDDsTtmougQERzoz3pkvY/7wE1lI5CZ9pu3kn5VynGZDLaS0AFziFc67dwiz223S4yEI8fiLmkO/1YegcPiik1JxeqUAhjQ8I1g68ji/aO6j6P0NDt+LnI+WwBWvHOPo4jypq2IWyNKAPLqOow50jaYxXKclcP1dyvm1lLvvBNIl9DVTaXx2Xv+h07/Jl+6dJRKnAxELh6yHDYCeXrRTGl2vTQaqAtvlr/Fm+Uwq9g9tsV2O0frdAf9igXMQDDCPUfVzukP6c4j7/RuR6kIYa5kTpUc7b1KJc5H0ZRNSYdUv4Yq1sBh4KWcm44Up49RLo04yDlNt5v4kCNYrcLW98qpXSFbgUyrjgJzlm63SLzMw0kmdipWpn1Hwl5lUq/02mEWwI5A5r1tQ8eaC7p4c08QW0J7Jb3985lzHLFfQYWF2tVGiLIIcmCvfiuAzZWs2q9HVInbq3dsxvLQp+p8puDRoz6V/iF2E84+lWVLUdcyWAWy3iCdpxmDxSDX35PuoFWHShitCTK9lnTbHTlwBqbAxdE/Ijr+vGDfkfggfRqpNGVfd0NXPybOZ2Vbjswbe4ayQGy5WMXd5j9RsRuHFQWUq3TYv16+YR4qrG2hnpFegjkygGe6xydW1x47kjujm3+98oDa/oLXuPOYc20F8a/gU4v/dO3sR++UrZl57+NxEml2A5CDEqY3eG3d68c0m0MG0KFI4t4gb9NsRyvDCpBvCwPkndeQz60B2cVtGsU/LpbPG7uGskFs60JVYKuGNnFiMW74jA15hlWNFrXeFJijmDBk8pVNLcXycv09aWd/9kKisa4038hd4xjF+8l+KwWMfvHrlacq2haj0O2/L/wzvv9+0RwkpeJXALx9vgoYFZE+o7PR20Q4YyQUTYaZ+wLjdiFDfLyTqyn22XOW0Mrw9qkuijN2DshABPRLHL2yeyhjKx/E4s06YXE9WwXmvPhPTn/+5Bc+KAGYRY03hUzbNFZqA14v8uSJrDrXr9SqTbs2JWT9XnKwIwUMyD5KP3aQ5+5HxzrQ1pbODfVu6Gt72NKZdy22r7uLZN2pE4O5od42u16GCS4D5/6rO5n+z7n+d46KkC+5cwCygJ5DyYNAdpG/8385G/zTfz9/ei+O7FDupm5RCCDKNyOgucRBevRN/m/qyemU5ZuiYdMQNm3mwuS0OGiXEwAbFSqLpuzZt8+MtnaMt2/TAUCbABdyXVqeEYCysPa7tWWSZQFZQYaMn0cfpM9sBqZxXW/rKNQTX1gEQKeM9Mr//35PjuyYuKxgioDZGE/fn7lt+9BgaonFh2v88ihHp45pLFeMyMUyi/scXeIiuEMKtSUALlLlYHsD1U7fQDPAGkf2kE+Jy3ZHJdpAadd9yReKttZA/z3T/1uoS0fv+XWZu5guPL+08oDnIxAsqCBrXz3i+a6hbBDvlot94kmhZynAb5mCdntu73uyyEbPikq/f7Ny0wi7+RmzBdN6Yy7x5+rk00SE2Eyh2p0bY+PMeEPg4FJ+MAB5bNpWoFEJ1B2UPelV1U56ChdS7+G0iSMo2QKQaUuGx6QAXda3tuwBu2wHBrFVnPbFS1LlL8drcB/j0/YvZv7GlhRa4za3w8pOxfqBmdjIGdbXCm9Ol5zXjgIdVNLiWO5aCSbHGlMxZuPfKWucRe1uMSoZnQ7Fip4fkKKFqXj93d762ntHjhwGQk9U0Oy7u1uPDgRiG0U2AqmZ9m/Nev9XDMBKr9BeXNWIFcSa+zv8zdb+q5A8WQEFrB9MnhVzYXucWQfyzt+dsDXFWfE/dAT5e5uyQp6rzxtH3ybFu0sHAnHIxgzZwLYjCvvYygXwPrJuuEdaqULGPe1tC4/4O+pHZwOQKVqY/uQFN5Su59L2cubucao9pdc2HxvA7XlbL5HbTsFce+BAILZCvMoriJlF1nI8wE6BOaU7cy8OfIAikkdrTYHXK7Ow9cp0+RuQQ3Gv89P03BlHXQjnqz9pONnTfGZJbYBYtOPt4oFAbBk6aCcr2GnHB4h5DoQJjfBJPU12B6hv8ugOFDCwmYWCcvKoaurPuX66qGnFCnZkYASC9VlbFRkcY8TBtgOBOFglBGdYhTTjvoKJD2zYgHfHb3ZQSdhXJslDDUUBm6HNPPez8b9/ZaC2ytmeyvcD72Fmuao6xfYNYhthTvQCZZtSzdGmC4tW753iggKzBO6oc65bXy//x9Ofz0xZw5FsLU+Bjvsz9t7cr6zvnVOKGN4cGwdq975BbCPL2xfLFSN4t2YiA+w4PSyAaX3sfmFmMwL35k/Hv/7W8uEzSThCFDCGZX3/4fjM02rMvvsGsdHcKkNP2QuI7jWaCGAd9Uv5u2Y6sWfrE5NSjgIFDgRisxPbWwLeuV85SI+o9ClgC6UpMui0Ch6JiQ4U6D3diQnXPQqQqn8b3X6LNG+ZLRIxbmzrGczpEAMrBK19z+xK+xdPf9X++cwnH9LjZgJ9AuD9Ujp5bi8K7AvExoH1vZTautMNBaRk3kduvOP+k+kN15OThAI1pMC/AAAA//9kQjrDAAAABklEQVQDAGoejRhpAIwjAAAAAElFTkSuQmCC";

// src/components/Furniture/Furniture.tsx
import { createContext as createContext14, useContext as useContext17, useEffect as useEffect31, useId as useId22, useLayoutEffect as useLayoutEffect22, useMemo as useMemo8, useRef as useRef50, useState as useState41 } from "react";
import { createPortal as createPortal4 } from "react-dom";
import { Fragment as Fragment34, jsx as jsx69, jsxs as jsxs60 } from "react/jsx-runtime";
function useUndoTime(undo, held) {
  const dismiss = useRef50(undo?.onDismiss);
  dismiss.current = undo?.onDismiss;
  const key = undo && undo.autoDismiss && undo.onDismiss ? `${undo.id ?? ""}\0${undo.message}` : "";
  useEffect31(() => {
    if (!key || held) return void 0;
    const t = setTimeout(() => dismiss.current?.(), tokenMs("--dur-undo", 4e3));
    return () => clearTimeout(t);
  }, [key, held]);
}
function useFooterMessage(message) {
  const key = message ? `${message.id ?? ""}\0${message.text}\0${message.tone ?? ""}` : "";
  const [gone, setGone] = useState41(null);
  const clear = useRef50(message?.onClear);
  clear.current = message?.onClear;
  useEffect31(() => {
    if (!key || message?.stay) return;
    setGone(null);
    const t = setTimeout(() => {
      setGone(key);
      clear.current?.();
    }, tokenMs("--dur-undo", 4e3));
    return () => clearTimeout(t);
  }, [key, message?.stay]);
  return message && gone !== key ? message : void 0;
}
var REPEAT_SAID = { off: "Loop is off", all: "Looping the whole list", one: "Looping this song" };
var REPEAT_NEXT = { off: "all", all: "one", one: "off" };
var REPEAT_PRESS = { off: "off", all: "the whole list", one: "this song" };
var FooterPlayerSlots = createContext14(null);
function tipWhenCut2(e) {
  const t = e.target instanceof HTMLElement ? e.target : null;
  const el = t?.closest(".ad-footer__cell, .ad-footer__now, .ad-footer__venue-words, .ad-footer__description, .ad-footer__page") ?? null;
  if (!el) return;
  const cut = el.scrollWidth > el.clientWidth + 0.5;
  const words2 = (el.textContent ?? "").trim();
  if (cut && words2) {
    el.title = words2;
    el.dataset.adCutTip = "";
  } else if (el.dataset.adCutTip != null) {
    el.removeAttribute("title");
    delete el.dataset.adCutTip;
  }
}
function FooterTransport({
  title,
  loading,
  note,
  idle = "Nothing playing",
  playing = false,
  time,
  duration,
  total,
  totalLabel = "Total running time",
  onPlay,
  onPrevious,
  onNext,
  next = true,
  onSkip,
  skipSeconds = 10,
  skipOff,
  repeat,
  onRepeat,
  volume,
  extra
}) {
  const slots = useContext17(FooterPlayerSlots);
  const [volOpen, setVolOpen] = useState41(false);
  const volAnchor = useRef50(null);
  const volId = useId22();
  const on = title != null;
  const rep = repeat && REPEAT_SAID[repeat] ? repeat : "off";
  const clock = [time, duration].filter(Boolean).join(" / ");
  const buttons = /* @__PURE__ */ jsxs60(Fragment34, { children: [
    /* @__PURE__ */ jsx69(IconButton, { label: "Previous", disabled: !onPrevious, onClick: onPrevious, "data-player": "prev", children: /* @__PURE__ */ jsx69(Icon, { job: "previous-track", fill: true }) }),
    /* @__PURE__ */ jsx69(IconButton, { label: `Back ${skipSeconds} seconds`, disabled: !onSkip, unavailable: onSkip ? void 0 : skipOff, onClick: onSkip ? () => onSkip(-skipSeconds) : void 0, "data-player": "back", children: /* @__PURE__ */ jsx69(Icon, { job: "skip-back-10", fill: true }) }),
    /* @__PURE__ */ jsx69(IconButton, { label: playing ? "Pause" : "Play", disabled: !onPlay, onClick: onPlay, "aria-pressed": playing, "data-player": "play", children: /* @__PURE__ */ jsx69(Icon, { job: playing ? "pause" : "play", fill: true }) }),
    /* @__PURE__ */ jsx69(IconButton, { label: `Forward ${skipSeconds} seconds`, disabled: !onSkip, unavailable: onSkip ? void 0 : skipOff, onClick: onSkip ? () => onSkip(skipSeconds) : void 0, "data-player": "forward", children: /* @__PURE__ */ jsx69(Icon, { job: "skip-forward-10", fill: true }) }),
    next && /* @__PURE__ */ jsx69(IconButton, { label: "Next", disabled: !onNext, onClick: onNext, "data-player": "next", children: /* @__PURE__ */ jsx69(Icon, { job: "next-track", fill: true }) }),
    onRepeat && /* @__PURE__ */ jsxs60(
      IconButton,
      {
        label: `${REPEAT_SAID[rep]}. Press for ${REPEAT_PRESS[REPEAT_NEXT[rep]]}`,
        active: rep !== "off",
        "aria-pressed": rep !== "off",
        disabled: !on,
        onClick: () => onRepeat(REPEAT_NEXT[rep]),
        "data-player": "loop",
        "data-repeat": rep,
        children: [
          /* @__PURE__ */ jsx69(Icon, { name: "repeat" }),
          rep === "one" && /* @__PURE__ */ jsx69("span", { "aria-hidden": "true", children: /* @__PURE__ */ jsx69(DataText, { small: true, children: "1" }) })
        ]
      }
    ),
    volume && /* @__PURE__ */ jsxs60(Fragment34, { children: [
      /* @__PURE__ */ jsx69(IconButton, { ref: volAnchor, label: "Volume", active: volOpen, "aria-expanded": volOpen, "aria-haspopup": "dialog", onClick: () => setVolOpen((o) => !o), "data-player": "volume", children: volume.muted ? /* @__PURE__ */ jsx69(Icon, { job: "mute" }) : /* @__PURE__ */ jsx69(Icon, { name: "speaker-high" }) }),
      /* @__PURE__ */ jsx69("span", { className: "ad-footer__volume", "data-player": "volume-bar", children: /* @__PURE__ */ jsx69(
        Slider,
        {
          ariaLabel: "Volume level",
          min: 0,
          max: 100,
          step: 2,
          figure: "none",
          value: volume.muted ? 0 : Math.round((volume.value ?? 1) * 100),
          display: (v) => `${v}%`,
          onChange: (v) => {
            const n = Number(v) / 100;
            volume.onChange(n);
            volume.onMute(n === 0);
          }
        }
      ) }),
      /* @__PURE__ */ jsx69(Popover, { open: volOpen, onClose: () => setVolOpen(false), anchor: volAnchor, width: "menu", ariaLabel: "Volume", children: /* @__PURE__ */ jsxs60(PopoverSection, { label: "Volume", children: [
        /* @__PURE__ */ jsx69(FieldRow, { look: "setting", label: "Mute", children: /* @__PURE__ */ jsx69(Switch, { checked: !!volume.muted, "aria-label": "Mute", onChange: (m) => volume.onMute(m) }) }),
        volume.choices?.map((c) => /* @__PURE__ */ jsxs60(
          "div",
          {
            role: "group",
            "aria-labelledby": c.label ? `${volId}-${c.id}` : void 0,
            "aria-label": c.label ? void 0 : c.ariaLabel,
            className: "ad-menu__choice ad-footer__choice",
            "data-player-choice": c.id,
            children: [
              c.label && /* @__PURE__ */ jsx69("div", { id: `${volId}-${c.id}`, className: "ad-menu__choice-label", children: c.label }),
              /* @__PURE__ */ jsx69(Segmented, { ariaLabel: c.label ?? c.ariaLabel ?? c.id, value: c.value, onChange: c.onChange, options: c.options, className: "ad-menu__segmented" })
            ]
          },
          c.id
        )),
        volume.settings
      ] }) })
    ] })
  ] });
  const now2 = /* @__PURE__ */ jsxs60(Fragment34, { children: [
    /* @__PURE__ */ jsx69("span", { className: "ad-footer__sep", role: "separator", "aria-orientation": "vertical" }),
    /* @__PURE__ */ jsx69("span", { className: "ad-footer__now", "data-player": "name", children: on ? /* @__PURE__ */ jsxs60(Fragment34, { children: [
      loading ? /* @__PURE__ */ jsx69(TextScramble, { as: "span", text: title }, `loading:${title}`) : title,
      note ? ` \xB7 ${note}` : ""
    ] }) : /* @__PURE__ */ jsx69(Hint, { children: idle }) }),
    on && clock && /* @__PURE__ */ jsx69("span", { className: "ad-footer__clock", "data-player": "time", children: /* @__PURE__ */ jsx69(DataText, { children: clock }) }),
    total && /* @__PURE__ */ jsxs60(Fragment34, { children: [
      /* @__PURE__ */ jsx69("span", { className: "ad-footer__sep", role: "separator", "aria-orientation": "vertical", "data-footer-total": "" }),
      /* @__PURE__ */ jsx69("span", { className: "ad-footer__clock", "data-player": "total", "data-footer-total": "", title: totalLabel, children: /* @__PURE__ */ jsx69(DataText, { dim: true, children: total }) })
    ] })
  ] });
  if (slots) return /* @__PURE__ */ jsxs60(Fragment34, { children: [
    extra != null && slots.start && createPortal4(extra, slots.start),
    buttons,
    slots.end && createPortal4(now2, slots.end)
  ] });
  return /* @__PURE__ */ jsxs60(Fragment34, { children: [
    extra,
    buttons,
    now2
  ] });
}
function Footer({ code: code2, number, venue, description, countdown: countdown2, page, undo, news, message: given, transport }) {
  const shown = useFooterMessage(given);
  const message = undo ? void 0 : shown;
  const [held, setHeld] = useState41(false);
  useUndoTime(undo, held);
  useEffect31(() => {
    if (!undo) setHeld(false);
  }, [!!undo]);
  const toastRef = useRef50(null);
  const toasting = !!(undo || message);
  useLayoutEffect22(() => {
    const el = toastRef.current;
    const foot = el?.closest(".ad-footer");
    if (!toasting || !el || !foot) return void 0;
    const doc = el.ownerDocument;
    const win = doc.defaultView ?? window;
    let frame = 0;
    const place = () => {
      const base = foot.getBoundingClientRect().top;
      const own = el.getBoundingClientRect();
      let rise = 0;
      doc.querySelectorAll(".ad-selection-bar, [data-ad-foot-bar]").forEach((bar) => {
        const b = bar.getBoundingClientRect();
        if (b.height && b.right > own.left && b.left < own.right && b.top < base && b.bottom > base - b.height * 2) rise = Math.max(rise, base - b.top);
      });
      el.style.setProperty("--ad-toast-rise", `${Math.round(rise)}px`);
    };
    const later = () => {
      win.cancelAnimationFrame(frame);
      frame = win.requestAnimationFrame(place);
    };
    place();
    const seen2 = new MutationObserver(later);
    seen2.observe(doc.body, { childList: true, subtree: true });
    win.addEventListener("resize", later);
    return () => {
      win.cancelAnimationFrame(frame);
      seen2.disconnect();
      win.removeEventListener("resize", later);
      el.style.removeProperty("--ad-toast-rise");
    };
  }, [toasting, undo?.message, message]);
  const [playerStart, setPlayerStart] = useState41(null);
  const [playerEnd, setPlayerEnd] = useState41(null);
  const slots = useMemo8(() => ({ start: playerStart, end: playerEnd }), [playerStart, playerEnd]);
  const footerRef = useRef50(null);
  const hasTransport = transport != null;
  useLayoutEffect22(() => {
    const el = footerRef.current;
    if (!hasTransport || !el || typeof window === "undefined") return;
    const place = () => {
      if (!el.closest(".ad-frame")) {
        el.style.removeProperty("--ad-footer-shift");
        return;
      }
      const r = el.getBoundingClientRect();
      const cs = getComputedStyle(el);
      const left = r.left + parseFloat(cs.borderLeftWidth) + parseFloat(cs.paddingLeft);
      const right = r.right - parseFloat(cs.borderRightWidth) - parseFloat(cs.paddingRight);
      el.style.setProperty("--ad-footer-shift", `${document.documentElement.clientWidth / 2 - (left + right) / 2}px`);
    };
    const roomy = (words2, letters = 6) => {
      if (!words2 || !words2.offsetParent) return true;
      const cs = getComputedStyle(words2);
      const pad2 = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight);
      return words2.clientWidth + 0.5 >= Math.min(words2.scrollWidth, parseFloat(cs.fontSize) * letters + pad2);
    };
    const fit = () => {
      const start = el.querySelector('[data-footer-player="start"]')?.parentElement;
      const slot2 = el.querySelector('[data-footer-player="end"]');
      if (!start || !slot2) return;
      const levels = [
        [["", "venue"], () => start.scrollWidth <= start.clientWidth + 0.5 && roomy(start.querySelector("[data-footer-venue]"))],
        // With the total gone the name playing is cut on down to four letters' room before the volume bar steps out.
        // Still short with all of that gone, the name playing steps out whole (the header names it), never squeezed to one letter.
        [["", "page", "page total", "page total volume", "page total volume name"], (step) => step === "page total volume name" || slot2.scrollWidth <= slot2.clientWidth + 0.5 && !!slot2.parentElement && slot2.parentElement.scrollWidth <= slot2.parentElement.clientWidth + 0.5 && roomy(slot2.querySelector('[data-player="name"]'), step === "page total" ? 4 : 6) && roomy(slot2.parentElement?.querySelector("[data-footer-page]") ?? null)]
      ];
      const chosen = ["", ""];
      levels.forEach(([steps, fits], side) => {
        for (const step of steps) {
          chosen[side] = step;
          const v = chosen.filter(Boolean).join(" ");
          if (v) el.dataset.fit = v;
          else delete el.dataset.fit;
          if (fits(step)) break;
        }
      });
    };
    let frame = 0;
    const later = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(fit);
    };
    const both = () => {
      place();
      fit();
    };
    both();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(both) : null;
    ro?.observe(el);
    const mo = typeof MutationObserver !== "undefined" ? new MutationObserver(later) : null;
    const slot = el.querySelector('[data-footer-player="end"]');
    if (slot) mo?.observe(slot, { childList: true, subtree: true, characterData: true });
    window.addEventListener("resize", both);
    return () => {
      ro?.disconnect();
      mo?.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", both);
    };
  }, [hasTransport]);
  return transport != null ? /* @__PURE__ */ jsxs60("footer", { ref: footerRef, className: "ad-footer ad-footer--transport", onPointerOver: tipWhenCut2, children: [
    /* @__PURE__ */ jsxs60("span", { className: "ad-footer__side", children: [
      /* @__PURE__ */ jsxs60("span", { className: "ad-footer__cell ad-footer__code", children: [
        news && /* @__PURE__ */ jsx69(ButtonSizeScope, { size: "row", children: /* @__PURE__ */ jsx69(IconButton, { ref: news.anchorRef, className: "ad-footer__news", label: news.label, onClick: news.onOpen, children: /* @__PURE__ */ jsx69("span", { className: "ad-unread", "aria-hidden": "true" }) }) }),
        code2 ?? "LOUDBOX",
        number && /* @__PURE__ */ jsx69("span", { className: "ad-footer__number", children: number })
      ] }),
      (venue != null || description != null) && /* @__PURE__ */ jsxs60("span", { className: "ad-footer__cell ad-footer__venue", children: [
        venue != null && /* @__PURE__ */ jsx69("span", { className: "ad-footer__venue-words", "data-footer-venue": "", title: typeof venue === "string" ? venue : void 0, children: venue }),
        description != null && /* @__PURE__ */ jsx69("span", { className: "ad-footer__description", title: typeof description === "string" ? description : void 0, children: description })
      ] }),
      /* @__PURE__ */ jsx69("span", { className: "ad-footer__cell ad-footer__run", children: countdown2 }),
      /* @__PURE__ */ jsx69("span", { className: "ad-footer__player-start", "data-footer-player": "start", ref: setPlayerStart })
    ] }),
    /* @__PURE__ */ jsx69("span", { className: "ad-footer__transport", role: "group", "aria-label": "Player", children: /* @__PURE__ */ jsx69(ButtonSizeScope, { size: "row", children: /* @__PURE__ */ jsx69(FooterPlayerSlots.Provider, { value: slots, children: transport }) }) }),
    /* @__PURE__ */ jsxs60("span", { className: "ad-footer__side ad-footer__side--end", children: [
      /* @__PURE__ */ jsx69("span", { className: "ad-footer__player-end", "data-footer-player": "end", ref: setPlayerEnd }),
      /* @__PURE__ */ jsx69(
        "span",
        {
          ref: toastRef,
          className: "ad-footer__undo",
          "data-ad-layer": "",
          role: "status",
          "aria-live": "polite",
          onPointerEnter: undo ? () => setHeld(true) : void 0,
          onPointerLeave: undo ? () => setHeld(false) : void 0,
          onFocus: undo ? () => setHeld(true) : void 0,
          onBlur: undo ? (e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) setHeld(false);
          } : void 0,
          children: (undo || message) && /* @__PURE__ */ jsxs60("span", { className: "ad-footer__toast ad-float", children: [
            undo && /* @__PURE__ */ jsxs60(Fragment34, { children: [
              /* @__PURE__ */ jsx69("span", { className: "ad-footer__undo-words", children: undo.message }),
              (undo.onUndo || undo.onDismiss) && /* @__PURE__ */ jsxs60(ButtonSizeScope, { size: "row", children: [
                undo.onUndo && /* @__PURE__ */ jsx69(Button, { onClick: undo.onUndo, children: undo.label ?? "Undo" }),
                undo.extra && /* @__PURE__ */ jsx69(Button, { onClick: undo.extra.onPress, children: undo.extra.label }),
                undo.onDismiss && /* @__PURE__ */ jsx69(IconButton, { label: undo.dismissLabel ?? "Dismiss", onClick: undo.onDismiss, children: /* @__PURE__ */ jsx69(Icon, { job: "x" }) })
              ] })
            ] }),
            message && /* @__PURE__ */ jsxs60("span", { className: "ad-footer__undo-words ad-footer__message", "data-tone": message.tone && message.tone !== "neutral" ? message.tone : void 0, children: [
              message.tone && message.tone !== "neutral" && /* @__PURE__ */ jsx69(Dot, { tone: message.tone }),
              message.text
            ] })
          ] })
        }
      ),
      /* @__PURE__ */ jsx69("span", { className: "ad-footer__cell ad-footer__page", "data-footer-page": "", children: page })
    ] })
  ] }) : /* @__PURE__ */ jsxs60("footer", { className: "ad-footer", onPointerOver: tipWhenCut2, children: [
    /* @__PURE__ */ jsxs60("span", { className: "ad-footer__cell ad-footer__code", children: [
      news && /* @__PURE__ */ jsx69(ButtonSizeScope, { size: "row", children: /* @__PURE__ */ jsx69(IconButton, { ref: news.anchorRef, className: "ad-footer__news", label: news.label, onClick: news.onOpen, children: /* @__PURE__ */ jsx69("span", { className: "ad-unread", "aria-hidden": "true" }) }) }),
      code2 ?? "LOUDBOX",
      number && /* @__PURE__ */ jsx69("span", { className: "ad-footer__number", children: number })
    ] }),
    (venue != null || description != null) && /* @__PURE__ */ jsxs60("span", { className: "ad-footer__cell ad-footer__venue", children: [
      venue != null && /* @__PURE__ */ jsx69("span", { className: "ad-footer__venue-words", title: typeof venue === "string" ? venue : void 0, children: venue }),
      description != null && /* @__PURE__ */ jsx69("span", { className: "ad-footer__description", title: typeof description === "string" ? description : void 0, children: description })
    ] }),
    /* @__PURE__ */ jsx69("span", { className: "ad-footer__cell ad-footer__run", children: countdown2 }),
    /* @__PURE__ */ jsx69(
      "span",
      {
        ref: toastRef,
        className: "ad-footer__undo",
        "data-ad-layer": "",
        role: "status",
        "aria-live": "polite",
        onPointerEnter: undo ? () => setHeld(true) : void 0,
        onPointerLeave: undo ? () => setHeld(false) : void 0,
        onFocus: undo ? () => setHeld(true) : void 0,
        onBlur: undo ? (e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setHeld(false);
        } : void 0,
        children: (undo || message) && /* @__PURE__ */ jsxs60("span", { className: "ad-footer__toast ad-float", children: [
          undo && /* @__PURE__ */ jsxs60(Fragment34, { children: [
            /* @__PURE__ */ jsx69("span", { className: "ad-footer__undo-words", children: undo.message }),
            (undo.onUndo || undo.onDismiss) && /* @__PURE__ */ jsxs60(ButtonSizeScope, { size: "row", children: [
              undo.onUndo && /* @__PURE__ */ jsx69(Button, { onClick: undo.onUndo, children: undo.label ?? "Undo" }),
              undo.extra && /* @__PURE__ */ jsx69(Button, { onClick: undo.extra.onPress, children: undo.extra.label }),
              undo.onDismiss && /* @__PURE__ */ jsx69(IconButton, { label: undo.dismissLabel ?? "Dismiss", onClick: undo.onDismiss, children: /* @__PURE__ */ jsx69(Icon, { job: "x" }) })
            ] })
          ] }),
          message && /* @__PURE__ */ jsxs60("span", { className: "ad-footer__undo-words ad-footer__message", "data-tone": message.tone && message.tone !== "neutral" ? message.tone : void 0, children: [
            message.tone && message.tone !== "neutral" && /* @__PURE__ */ jsx69(Dot, { tone: message.tone }),
            message.text
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ jsx69("span", { className: "ad-footer__cell ad-footer__page", children: page })
  ] });
}
function Contents({ entries, ariaLabel = "Contents" }) {
  return /* @__PURE__ */ jsx69("ol", { className: "ad-contents", "aria-label": ariaLabel, children: entries.map((e, i) => {
    const inner = /* @__PURE__ */ jsxs60(Fragment34, { children: [
      /* @__PURE__ */ jsx69("span", { className: "ad-contents__numeral", children: e.numeral ?? String(i + 1).padStart(2, "0") }),
      /* @__PURE__ */ jsxs60("span", { className: "ad-contents__body", children: [
        /* @__PURE__ */ jsx69("span", { className: "ad-contents__name", children: e.name }),
        e.summary && /* @__PURE__ */ jsx69("span", { className: "ad-contents__summary", children: e.summary })
      ] })
    ] });
    return /* @__PURE__ */ jsx69("li", { className: "ad-contents__entry", "data-needs-you": e.needsYou || void 0, children: e.onOpen ? /* @__PURE__ */ jsx69("button", { type: "button", className: "ad-contents__button", onClick: e.onOpen, children: inner }) : /* @__PURE__ */ jsx69("div", { className: "ad-contents__button", children: inner }) }, e.id);
  }) });
}
function Caption({ children, bracket = "none", className }) {
  return /* @__PURE__ */ jsxs60("span", { className: cx("ad-caption", className), children: [
    bracket !== "none" && "[ ",
    children,
    bracket === "closed" && " ]"
  ] });
}
function DualUnit({ primary, secondary }) {
  return /* @__PURE__ */ jsxs60("span", { className: "ad-dual", children: [
    primary,
    " ",
    /* @__PURE__ */ jsxs60("span", { className: "ad-caption", children: [
      "[ ",
      secondary,
      " ]"
    ] })
  ] });
}
function Frame({ rail, pages, corner, header, toolbar, key, dock, footer, spacing, dockLook, dockStrip, dockSize, scroll, children, className }) {
  const slots = header !== void 0 || toolbar !== void 0 || footer !== void 0;
  return /* @__PURE__ */ jsxs60("div", { className: cx("ad-frame", corner != null && "ad-frame--corner", spacing === "tight" && "ad-frame--tight", className), children: [
    rail,
    pages,
    /* @__PURE__ */ jsx69("div", { className: "ad-frame__page", children: slots ? /* @__PURE__ */ jsxs60(Fragment34, { children: [
      header,
      toolbar != null && /* @__PURE__ */ jsx69(FrameToolbar, { children: toolbar }),
      key != null && /* @__PURE__ */ jsx69(FrameKey, { children: key }),
      /* @__PURE__ */ jsx69(FrameWork, { scroll, children }),
      dock != null && /* @__PURE__ */ jsx69(FrameDock, { look: dockLook, strip: dockStrip, size: dockSize, children: dock }),
      footer
    ] }) : children }),
    corner != null && /* @__PURE__ */ jsx69("div", { className: "ad-frame__corner", children: corner })
  ] });
}
function FrameToolbar({ children }) {
  return /* @__PURE__ */ jsx69("div", { className: "ad-frame__toolbar", children });
}
function FrameDock({ children, look, strip: strip4, size }) {
  const row = size === "slim" ? /* @__PURE__ */ jsx69(ButtonSizeScope, { size: "row", children }) : children;
  if (strip4 != null && children == null && look !== "panel") {
    return /* @__PURE__ */ jsx69("div", { className: cx("ad-frame__dock", "ad-frame__dock--strip", size === "slim" && "ad-frame__dock--slim"), children: strip4 });
  }
  if (look === "panel" || strip4 != null) {
    return /* @__PURE__ */ jsxs60("div", { className: cx("ad-frame__dock", look === "panel" && "ad-frame__dock--panel", look !== "panel" && "ad-frame__dock--stacked", size === "slim" && "ad-frame__dock--slim"), children: [
      strip4 != null && /* @__PURE__ */ jsx69("div", { className: "ad-frame__dock-strip", children: strip4 }),
      /* @__PURE__ */ jsx69("div", { className: "ad-frame__dock-row", children: row })
    ] });
  }
  return /* @__PURE__ */ jsx69("div", { className: cx("ad-frame__dock", size === "slim" && "ad-frame__dock--slim"), children: row });
}
function FrameKey({ children }) {
  return /* @__PURE__ */ jsx69("div", { className: "ad-frame__key", children });
}
function FrameWork({ scroll, children }) {
  const work = useRef50(null);
  const scrolls = scroll === true;
  useLayoutEffect22(() => {
    const el = work.current;
    if (!scrolls || !el || typeof window === "undefined") return;
    let reach = 0;
    const measure = () => {
      const max = el.scrollWidth - el.clientWidth;
      let short = 0;
      if (max > 0) {
        const was = el.scrollLeft;
        el.scrollLeft = max;
        short = Math.max(0, Math.round(max - el.scrollLeft));
        el.scrollLeft = was;
      }
      const next = max > 0 ? short : 0;
      if (next !== reach) {
        reach = next;
        el.style.setProperty("--ad-work-reach", `${reach}px`);
      }
    };
    measure();
    const ro = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(measure);
    const watch = () => {
      ro?.disconnect();
      ro?.observe(el);
      for (const c of Array.from(el.children)) ro?.observe(c);
    };
    watch();
    const mo = typeof MutationObserver === "undefined" ? null : new MutationObserver(() => {
      watch();
      measure();
    });
    mo?.observe(el, { childList: true });
    return () => {
      ro?.disconnect();
      mo?.disconnect();
      el.style.removeProperty("--ad-work-reach");
    };
  }, [scrolls]);
  return /* @__PURE__ */ jsx69("div", { ref: work, className: cx("ad-frame__work", scroll === "columns" ? "ad-frame__work--columns" : scroll && "ad-frame__work--scroll"), children });
}
function CloudGlow() {
  return /* @__PURE__ */ jsx69("div", { className: "ad-cloud-glow", "aria-hidden": "true", children: /* @__PURE__ */ jsx69("div", { className: "ad-cloud-glow__drift" }) });
}
function Ground({ children, className, style }) {
  return /* @__PURE__ */ jsx69("div", { className: cx("ad-ground", className), style, children });
}

// src/components/CloudArt/CloudArt.tsx
import { jsx as jsx70, jsxs as jsxs61 } from "react/jsx-runtime";
var VERT = `
  attribute float aHeat; attribute float aSpin;
  uniform float uPx; uniform vec3 uInk; uniform vec3 uCoral;
  varying vec3 vColor; varying float vSpin; varying float vDepth;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vColor = mix(uInk, uCoral, smoothstep(0.0, 1.0, aHeat));
    vSpin = aSpin;
    vDepth = clamp((-mv.z - 4.0) / 2.0, 0.0, 1.0);        // 0 at the near face, 1 at the far one
    gl_PointSize = uPx * (1.0 + aHeat * 0.6) / -mv.z;
    gl_Position = projectionMatrix * mv;
  }`;
var FRAG = `
  uniform sampler2D uMark; uniform float uAlpha; varying vec3 vColor; varying float vSpin; varying float vDepth;
  void main() {
    vec2 p = gl_PointCoord - 0.5; float c = cos(vSpin), s = sin(vSpin);
    p = mat2(c, -s, s, c) * p * 1.42 + 0.5;               // turned, and shrunk so the corners never clip
    if (p.x < 0.0 || p.x > 1.0 || p.y < 0.0 || p.y > 1.0) discard;
    float a = texture2D(uMark, p).a; if (a < 0.05) discard;
    gl_FragColor = vec4(vColor, a * uAlpha * mix(1.0, 0.45, vDepth));
    #include <colorspace_fragment>
  }`;
function CloudArt({ quiet = false, glow = true, caption, className }) {
  const host = useRef51(null);
  const [still] = useState42(() => (typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) ?? false);
  useEffect32(() => {
    const el = host.current;
    const pal = el && readPalette(getComputedStyle(el));
    if (!el || !pal) return;
    let gone = false;
    let stop = () => {
    };
    void import("../chunk-LX5XJTXN.js").then((THREE) => {
      if (gone) return;
      stop = draw(THREE, el, pal, quiet, still);
    }).catch(() => {
    });
    return () => {
      gone = true;
      stop();
    };
  }, [quiet, still]);
  return /* @__PURE__ */ jsxs61("div", { className: cx("ad-cloud-art", className), "aria-hidden": "true", "data-cloud-art": quiet ? "quiet" : "full", children: [
    glow && /* @__PURE__ */ jsx70(CloudGlow, {}),
    /* @__PURE__ */ jsx70("div", { ref: host, className: "ad-cloud-art__stage" }),
    !quiet && caption != null && /* @__PURE__ */ jsx70("span", { className: "ad-cloud-art__fig", children: /* @__PURE__ */ jsx70(Caption, { children: caption }) })
  ] });
}
function LoadingScreen({ label, children }) {
  const art = useRef51(null);
  useEffect32(() => {
    if (!art.current) return;
    return drawBitCube(art.current, window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false);
  }, []);
  return /* @__PURE__ */ jsxs61("div", { className: "ad-ground ad-loading-screen", role: "status", "aria-live": "polite", "aria-busy": "true", children: [
    /* @__PURE__ */ jsxs61("div", { className: "ad-cloud-art", "aria-hidden": "true", children: [
      /* @__PURE__ */ jsx70(CloudGlow, {}),
      /* @__PURE__ */ jsx70("div", { className: "ad-cloud-art__stage", children: /* @__PURE__ */ jsx70("canvas", { ref: art }) })
    ] }),
    /* @__PURE__ */ jsx70("span", { className: "ad-sr", children: label }),
    children != null && /* @__PURE__ */ jsx70("div", { className: "ad-loading-screen__line ad-type-body", children })
  ] });
}
function draw(THREE, el, pal, quiet, still) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  } catch {
    return () => {
    };
  }
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.setClearAlpha(0);
  el.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 50);
  camera.position.z = 5;
  const tok = (name) => parseFloat(getComputedStyle(el).getPropertyValue(name)) || 1;
  const k = quiet ? "-quiet" : "";
  const n = quiet ? 8 : 12, half = quiet ? 0.6 : 0.85;
  const swarm = makeSwarm(cubeLattice(n));
  const geo = new THREE.BufferGeometry();
  const posAttr = new THREE.BufferAttribute(swarm.pos, 3).setUsage(THREE.DynamicDrawUsage);
  const heatAttr = new THREE.BufferAttribute(swarm.heat, 1).setUsage(THREE.DynamicDrawUsage);
  const spinAttr = new THREE.BufferAttribute(swarm.spin, 1).setUsage(THREE.DynamicDrawUsage);
  geo.setAttribute("position", posAttr);
  geo.setAttribute("aHeat", heatAttr);
  geo.setAttribute("aSpin", spinAttr);
  const mark = new THREE.TextureLoader().load(LOUDBOX_X, () => {
    if (still) renderer.render(scene, camera);
  });
  const mat = new THREE.ShaderMaterial({
    vertexShader: VERT,
    fragmentShader: FRAG,
    transparent: true,
    depthWrite: false,
    uniforms: {
      uPx: { value: 1 },
      uInk: { value: new THREE.Color(pal.ink) },
      uCoral: { value: new THREE.Color(pal.coral) },
      uMark: { value: mark },
      uAlpha: { value: tok(`--cloud-dot-alpha${k}`) }
    }
  });
  const cube = new THREE.Points(geo, mat);
  cube.scale.setScalar(half);
  const edgeGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(2, 2, 2));
  const edgeMat = new THREE.LineBasicMaterial({ color: new THREE.Color(pal.ink), transparent: true, opacity: tok(`--cloud-edge-alpha${k}`) });
  cube.add(new THREE.LineSegments(edgeGeo, edgeMat));
  scene.add(cube);
  let raf = 0, tx = 0, ty = 0;
  const size = () => {
    const r = el.getBoundingClientRect();
    const w = Math.max(1, r.width), h = Math.max(1, r.height);
    renderer.setSize(w, h, false);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    mat.uniforms.uPx.value = Math.min(w, h) * renderer.getPixelRatio() * 0.075;
  };
  let aim = null;
  const eased = new THREE.Vector2(), ray = new THREE.Raycaster(), toLocal = new THREE.Matrix4(), local = new THREE.Ray();
  const move = (e) => {
    const r = el.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width * 2 - 1, ny = -((e.clientY - r.top) / r.height * 2 - 1);
    const inside = Math.abs(nx) <= 1 && Math.abs(ny) <= 1;
    if (inside && !aim) eased.set(nx, ny);
    aim = inside ? new THREE.Vector2(nx, ny) : null;
    tx = nx * 0.35;
    ty = -ny * 0.25;
  };
  let last = 0, clock = 0, spun = 0.6;
  const frame = (ms) => {
    const dt = Math.min(1 / 30, last ? (ms - last) / 1e3 : 1 / 60);
    last = ms;
    clock += dt;
    const ease = (rate) => 1 - Math.exp(-rate * dt);
    spun += dt * 0.12;
    cube.rotation.y += (spun + tx - cube.rotation.y) * ease(1.5);
    cube.rotation.x += (0.35 + ty - cube.rotation.x) * ease(1.5);
    cube.updateMatrixWorld();
    let probe = null;
    if (aim) {
      eased.lerp(aim, ease(14));
      ray.setFromCamera(eased, camera);
      local.copy(ray.ray).applyMatrix4(toLocal.copy(cube.matrixWorld).invert());
      probe = { o: [local.origin.x, local.origin.y, local.origin.z], d: [local.direction.x, local.direction.y, local.direction.z] };
    }
    stepSwarm(swarm, probe, dt, clock, { field: CUBE_FIELD });
    posAttr.needsUpdate = true;
    heatAttr.needsUpdate = true;
    spinAttr.needsUpdate = true;
    renderer.render(scene, camera);
    raf = requestAnimationFrame(frame);
  };
  const ro = new ResizeObserver(() => {
    size();
    if (still) renderer.render(scene, camera);
  });
  ro.observe(el);
  size();
  cube.rotation.set(0.35, 0.6, 0);
  if (still) renderer.render(scene, camera);
  else {
    window.addEventListener("pointermove", move);
    raf = requestAnimationFrame(frame);
  }
  return () => {
    cancelAnimationFrame(raf);
    ro.disconnect();
    window.removeEventListener("pointermove", move);
    geo.dispose();
    mat.dispose();
    edgeGeo.dispose();
    edgeMat.dispose();
    mark.dispose();
    renderer.dispose();
    renderer.domElement.remove();
  };
}

// src/runtime/AdsProvider.tsx
import { useContext as useContext18, useEffect as useEffect33, useMemo as useMemo9 } from "react";
import { jsx as jsx71 } from "react/jsx-runtime";
var MODE = typeof process !== "undefined" && process.env && process.env.NODE_ENV || "development";
var pending = [];
var warned = /* @__PURE__ */ new Set();
function resetDesignViolations() {
  pending.length = 0;
  warned.clear();
}
function report(found, atCommit) {
  if (MODE === "test") {
    for (const v of found) if (!pending.some((p) => p.message === v.message)) pending.push(v);
    if (atCommit && pending.length) {
      const all = pending.splice(0, pending.length);
      throw new Error(`Athena design violations:
${describeViolations(all)}`);
    }
    return;
  }
  for (const v of found) {
    const key = `${v.kind}|${v.message}`;
    if (warned.has(key)) continue;
    warned.add(key);
    console.warn(`[athena] ${v.message}`);
  }
}
function AdsProvider({ strict = false, show, children }) {
  const on = strict && MODE !== "production";
  useEffect33(() => {
    if (!on) return;
    report(scanIn(document.body), true);
  });
  useEffect33(() => {
    if (!on) return;
    const look = () => report(scanIn(document.body), false);
    const watch = new MutationObserver(look);
    watch.observe(document.body, { childList: true, subtree: true, attributes: true });
    document.addEventListener("focusin", look, true);
    look();
    return () => {
      watch.disconnect();
      document.removeEventListener("focusin", look, true);
    };
  }, [on]);
  const outer = useContext18(HueSwitches);
  const o = { ...SHOW_DEFAULTS, ...show ?? {} };
  const project = o.projectColours === true;
  const item = o.itemColours === true;
  const department = o.departmentColours === true;
  const value = useMemo9(() => ({ project, item, department, inProject: outer.inProject }), [project, item, department, outer.inProject]);
  const key = JSON.stringify(o);
  const options = useMemo9(() => o, [key]);
  return /* @__PURE__ */ jsx71(HueSwitches.Provider, { value, children: /* @__PURE__ */ jsx71(Show.Provider, { value: options, children }) });
}
function AdsScope({ project, children }) {
  const outer = useContext18(HueSwitches);
  const value = useMemo9(() => ({ ...outer, inProject: true }), [outer]);
  return /* @__PURE__ */ jsx71(HueSwitches.Provider, { value, children: /* @__PURE__ */ jsx71("div", { "data-ads-project": project, style: { display: "contents" }, children }) });
}

// src/components/PrintedPage/PrintedPage.tsx
import { jsx as jsx72, jsxs as jsxs62 } from "react/jsx-runtime";
function PrintedPage({ name, title, version, page, date, day, legend, confidential, wide, className, children, ...rest }) {
  return /* @__PURE__ */ jsxs62("section", { ...rest, className: cx("ad-paper", wide && "ad-paper--wide", className), children: [
    /* @__PURE__ */ jsxs62("header", { className: "ad-paper__head", children: [
      /* @__PURE__ */ jsxs62("div", { className: "ad-paper__names", children: [
        /* @__PURE__ */ jsx72("span", { className: "ad-paper__name", children: name }),
        /* @__PURE__ */ jsx72("span", { className: "ad-paper__title", children: title })
      ] }),
      /* @__PURE__ */ jsx72("span", { className: "ad-paper__x", "aria-hidden": true })
    ] }),
    /* @__PURE__ */ jsxs62("div", { className: "ad-paper__top", children: [
      date && /* @__PURE__ */ jsx72("h2", { className: "ad-paper__date", children: date }),
      day && /* @__PURE__ */ jsx72("span", { className: "ad-paper__day", children: day })
    ] }),
    legend && /* @__PURE__ */ jsx72("div", { className: "ad-paper__key", children: legend }),
    /* @__PURE__ */ jsx72("div", { className: "ad-paper__body", children }),
    /* @__PURE__ */ jsxs62("footer", { className: "ad-paper__foot", children: [
      /* @__PURE__ */ jsx72("span", {}),
      /* @__PURE__ */ jsx72("span", { className: "ad-paper__conf", children: confidential }),
      /* @__PURE__ */ jsxs62("span", { children: [
        version,
        " | ",
        page
      ] })
    ] })
  ] });
}

// src/components/ClockFace/ClockFace.tsx
import { forwardRef as forwardRef13 } from "react";
import { Fragment as Fragment35, jsx as jsx73, jsxs as jsxs63 } from "react/jsx-runtime";
var ClockFace = forwardRef13(function ClockFace2({ label, time: given, period, daytime, detail, size, className, ...props }, ref) {
  const time = period ? given.replace(/^0(?=\d:)/, "") : given;
  return /* @__PURE__ */ jsxs63("button", { type: "button", ...props, ref, title: detail, "aria-label": props["aria-label"] ?? `Options for ${label}, ${time}${period ? ` ${period}` : ""}${detail ? `, ${detail}` : ""}`, className: cx("ad-clock-face", size === "compact" && "ad-clock-face--compact", className), children: [
    /* @__PURE__ */ jsxs63("span", { className: "ad-clock-face__label", children: [
      label,
      typeof daytime === "boolean" && /* @__PURE__ */ jsx73(Icon, { job: daytime ? "weather-clear" : "moon", size: "sm", label: daytime ? "Daytime" : "Nighttime" })
    ] }),
    /* @__PURE__ */ jsxs63("span", { className: "ad-clock-face__bezel", children: [
      /* @__PURE__ */ jsx73("span", { className: "ad-clock-face__digits", children: /* @__PURE__ */ jsx73(ClockDigits, { time }) }),
      period && /* @__PURE__ */ jsx73("span", { className: "ad-clock-face__period", "aria-hidden": "true", children: /* @__PURE__ */ jsx73("span", { "data-active": "", children: period.toUpperCase() }) })
    ] })
  ] });
});
var segments = { 0: "abcdef", 1: "bc", 2: "abged", 3: "abgcd", 4: "fgbc", 5: "afgcd", 6: "afgecd", 7: "abc", 8: "abcdefg", 9: "abfgcd" };
var bars = { a: [1.5, 0, 6, 2], g: [1.5, 9, 6, 2], d: [1.5, 18, 6, 2], b: [7, 2, 2, 7], f: [0, 2, 2, 7], c: [7, 11, 2, 7], e: [0, 11, 2, 7] };
function ClockDigits({ time }) {
  if (!/^\d{1,2}:\d{2}$/.test(time)) return /* @__PURE__ */ jsx73(Fragment35, { children: time });
  let x = 0;
  const marks = time.split("").map((char, i) => {
    const left = x;
    x += (char === ":" ? 4 : 9) + 2;
    return /* @__PURE__ */ jsx73("g", { transform: `translate(${left} 0)`, children: char === ":" ? /* @__PURE__ */ jsxs63(Fragment35, { children: [
      /* @__PURE__ */ jsx73("circle", { cx: 2, cy: 6, r: 1 }),
      /* @__PURE__ */ jsx73("circle", { cx: 2, cy: 14, r: 1 })
    ] }) : segments[char].split("").map((name) => {
      const [x2, y, width2, height] = bars[name];
      return /* @__PURE__ */ jsx73("rect", { x: x2, y, width: width2, height, rx: 1 }, name);
    }) }, i);
  });
  const width = x - 2;
  return /* @__PURE__ */ jsxs63(Fragment35, { children: [
    /* @__PURE__ */ jsx73("span", { className: "ad-sr", children: time }),
    /* @__PURE__ */ jsx73("svg", { className: "ad-clock-face__segments", viewBox: `0 0 ${width} 20`, width, height: 20, "aria-hidden": "true", fill: "currentColor", children: marks })
  ] });
}

// src/components/ShowTodos/ShowTodos.tsx
import { createContext as createContext15, useContext as useContext19, useLayoutEffect as useLayoutEffect23, useMemo as useMemo11, useRef as useRef53, useState as useState44, useSyncExternalStore } from "react";

// src/components/ShowTodos/TodoLine.tsx
import { useEffect as useEffect34, useMemo as useMemo10, useRef as useRef52, useState as useState43 } from "react";

// src/components/ShowTodos/showTodosModel.ts
function departmentWords(d) {
  const k = (x) => x.trim().toLowerCase();
  const def = departmentDefinitions.find((x) => x.id === d.glyph || k(x.name) === k(d.name) || k(x.id) === k(d.id) || x.aliases.some((a) => k(a) === k(d.id) || k(a) === k(d.name)));
  const all = [d.id, d.name, ...def ? [def.name, ...def.aliases] : []];
  return all.filter((w, i) => w && all.findIndex((x) => k(x) === k(w)) === i);
}
var SHOW_TODOS_COLUMNS = ["title", "track", "dept", "to", "from", "priority", "date", "response"];
var SHOW_TODOS_GROUPS = ["none", "day", "dept", "to", "track"];
var SHOW_TODOS_SORTS = ["manual", "done", "track", "title", "dept", "to", "from", "priority", "date", "response"];
var GROUPED_COLUMN = { day: "date", dept: "dept", to: "to", track: "track", none: null };
var pad = (n) => String(n).padStart(2, "0");
var dayKey = (ms) => {
  const d = new Date(ms);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};
var dayOfKey = (key) => {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, m - 1, d);
};
function cellWords(t, col, v) {
  switch (col) {
    case "title":
      return t.title;
    case "track":
      return t.trackId ? v.tracks.find((x) => x.id === t.trackId)?.title ?? "" : "";
    case "dept":
      return t.dept ? v.departments.find((x) => x.id === t.dept)?.name ?? t.dept : "";
    case "to":
      return t.to ? v.people.find((x) => x.id === t.to)?.name ?? "" : "";
    case "from":
      return t.from ? v.people.find((x) => x.id === t.from)?.name ?? "" : "";
    case "priority":
      return t.priority ? `P${t.priority}` : "";
    case "date":
      return dayKey(t.takenAt);
    case "response":
      return t.response ?? "";
  }
}
var sortValue = (t, key, v) => {
  if (key === "manual") return null;
  if (key === "done") return t.done ? 1 : 0;
  if (key === "priority") return t.priority || null;
  if (key === "date") return t.takenAt;
  const w = cellWords(t, key, v);
  return w === "" ? null : w;
};
function sortShowTodos(rows, sort, v) {
  if (sort.key === "manual") return rows.slice();
  const keyed = rows.map((t, i) => ({ t, i, s: sortValue(t, sort.key, v) }));
  keyed.sort((a, b) => {
    const ab = a.s === null, bb = b.s === null;
    if (ab || bb) return ab === bb ? a.i - b.i : ab ? 1 : -1;
    const c = typeof a.s === "number" && typeof b.s === "number" ? a.s - b.s : String(a.s).localeCompare(String(b.s), void 0, { sensitivity: "base", numeric: true });
    return c ? c * sort.dir : a.i - b.i;
  });
  return keyed.map((k) => k.t);
}
function groupKeyOf(t, by) {
  switch (by) {
    case "day":
      return dayKey(t.takenAt);
    case "dept":
      return t.dept || "";
    case "to":
      return t.to || "";
    case "track":
      return t.trackId || "";
    default:
      return "all";
  }
}
function groupShowTodos(shown, all, by, v, today) {
  if (by === "none") return [{ key: "all", rows: shown.slice() }];
  const keys = /* @__PURE__ */ new Map();
  if (by === "day") keys.set(dayKey(today.getTime()), null);
  for (const t of all) {
    const k = groupKeyOf(t, by);
    if (!keys.has(k) || keys.get(k) === null) keys.set(k, t);
  }
  const nameOf = (k) => by === "dept" ? v.departments.find((d) => d.id === k)?.name ?? k : by === "to" ? v.people.find((p) => p.id === k)?.name ?? k : by === "track" ? v.tracks.find((x) => x.id === k)?.title ?? k : k;
  const ordered2 = [...keys.keys()].sort((a, b) => {
    if (by === "day") return a < b ? 1 : a > b ? -1 : 0;
    if (a === "" || b === "") return a === b ? 0 : a === "" ? 1 : -1;
    return nameOf(a).localeCompare(nameOf(b), void 0, { sensitivity: "base" });
  });
  for (const t of shown) {
    const k = groupKeyOf(t, by);
    if (!ordered2.includes(k)) ordered2.push(k);
  }
  return ordered2.map((k) => ({ key: k, rows: shown.filter((t) => groupKeyOf(t, by) === k) }));
}
function showTodosRows(groups, by) {
  if (!groups.length) return [{ id: "add:all", add: true, groupKey: "all" }];
  return groups.flatMap((g) => {
    const group = by === "none" ? void 0 : g.key;
    return [...g.rows.map((todo) => ({ id: todo.id, group, todo })), { id: `add:${g.key}`, group, add: true, groupKey: g.key }];
  });
}
function taskVocabularyOf(v) {
  return {
    projects: [],
    sections: v.departments.flatMap((d) => departmentWords(d).map((name) => ({ id: d.id, name }))),
    people: v.people.map((p) => ({ id: p.id, name: p.name, handle: p.name.split(" ")[0], aliases: p.initials ? [p.initials] : void 0 })),
    tracks: v.tracks.map((t) => ({ id: t.id, title: t.title, projectId: SHOW }))
  };
}
var SHOW = "show";
function readShowTodoLine(text, v, today) {
  const read2 = parseTask(text, { today, vocabulary: taskVocabularyOf(v), projectId: SHOW, fromSign: true });
  const patch = {};
  if (read2.trackId) patch.trackId = read2.trackId;
  if (read2.sectionId) patch.dept = read2.sectionId;
  if (read2.assigneeIds.length) patch.to = read2.assigneeIds[read2.assigneeIds.length - 1];
  if (read2.fromId) patch.from = read2.fromId;
  if (read2.priority) patch.priority = read2.priority;
  if (read2.dueDate) {
    const at = new Date(read2.dueDate);
    const now2 = /* @__PURE__ */ new Date();
    at.setHours(now2.getHours(), now2.getMinutes(), 0, 0);
    patch.takenAt = at.getTime();
  }
  return { title: read2.title, patch };
}
function ghostRow(base, text, v, today) {
  const { patch } = readShowTodoLine(text, v, today);
  const start = base ?? { id: "ghost", title: "", takenAt: today.getTime() };
  return { ...start, ...patch };
}
function firstMatch(options, typed) {
  const w = typed.trim().toLowerCase();
  if (!w) return null;
  const exact = options.find((o) => o.id.toLowerCase() === w || o.label.toLowerCase() === w || o.also?.some((a) => a.toLowerCase() === w));
  if (exact) return exact.id;
  const starts = options.find((o) => o.label.toLowerCase().startsWith(w) || o.also?.some((a) => a.toLowerCase().startsWith(w)));
  if (starts) return starts.id;
  const holds = options.find((o) => o.label.toLowerCase().includes(w));
  if (holds) return holds.id;
  const parts = w.split(/\s+/);
  const words2 = options.find((o) => {
    const ow = o.label.toLowerCase().split(/\s+/);
    return parts.every((p) => ow.some((x) => x.startsWith(p)));
  });
  if (words2) return words2.id;
  const n = /^\d+$/.test(w) ? Number(w) : 0;
  return n >= 1 && n <= options.length ? options[n - 1].id : null;
}
function typedPriority(typed) {
  const w = typed.trim().toLowerCase().replace(/^p/, "");
  if (w === "0" || w === "none") return 0;
  return w === "1" || w === "2" || w === "3" || w === "4" ? Number(w) : null;
}

// src/components/ShowTodos/TodoLine.tsx
import { jsx as jsx74, jsxs as jsxs64 } from "react/jsx-runtime";
function signAt(value, caret) {
  if (caret == null) return null;
  const before = value.slice(0, caret);
  const m = before.match(/(^|\s)([$/+~])([^$/+~\n]{0,40})$/);
  if (!m) return null;
  const query = m[3];
  if (query.split(/\s+/).length > 5) return null;
  return { start: before.length - query.length - 1, sign: m[2], query };
}
var wordsStart = (name, query) => {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  const n = name.toLowerCase();
  return n.startsWith(q) || n.split(/[\s—-]+/).some((w) => w.startsWith(q));
};
function TodoLine({ value, onChange, onSubmit, vocabulary, today, label, placeholder, autoFocus, onBlur, onEscape, suggestionsLabel = "Suggestions", size, caretTo: given, className }) {
  const wrap = useRef52(null);
  const [caret, setCaret] = useState43(null);
  const [sel, setSel] = useState43(0);
  const [navigated, setNavigated] = useState43(false);
  const [closed, setClosed] = useState43(false);
  const [caretTo, setCaretTo] = useState43();
  const read2 = useMemo10(() => ({ kind: "todo", today, vocabulary: taskVocabularyOf(vocabulary), projectId: SHOW, fromSign: true }), [vocabulary, today]);
  const at = signAt(value, caret);
  const cands = useMemo10(() => {
    if (!at) return [];
    const q = at.query;
    if (at.sign === "$") return vocabulary.tracks.filter((t) => wordsStart(t.title, q)).map((t) => ({ key: t.id, insert: `$${t.title}`, label: t.title, icon: "kind-track" }));
    if (at.sign === "/") return vocabulary.departments.filter((d) => wordsStart(d.name, q) || wordsStart(d.id, q)).map((d) => ({ key: d.id, insert: `/${d.name}`, label: d.name, icon: d.glyph ? `dept-${d.glyph}` : "tag" }));
    return vocabulary.people.filter((p) => wordsStart(p.name, q)).map((p) => ({ key: p.id, insert: `${at.sign}${p.name.split(" ")[0]}`, label: p.name, icon: "user" }));
  }, [at?.sign, at?.query, vocabulary]);
  const open = !closed && cands.length > 0;
  const lit = Math.min(Math.max(sel, 0), Math.max(cands.length - 1, 0));
  const picked = useRef52(false);
  const take = (c) => {
    if (!at) return;
    picked.current = true;
    setTimeout(() => {
      picked.current = false;
    }, 0);
    const end = at.start + 1 + at.query.length;
    const before = value.slice(0, at.start);
    const after = value.slice(end);
    const gap = after.startsWith(" ") ? "" : " ";
    const next = before + c.insert + gap + after;
    onChange(next);
    setSel(0);
    setNavigated(false);
    setClosed(true);
    setCaretTo({ at: (before + c.insert + gap).length, key: Date.now() });
  };
  const dropBareSign = () => {
    if (!at || at.query || picked.current) return;
    const before = value.slice(0, at.start).replace(/ $/, "");
    const next = before + value.slice(at.start + 1);
    onChange(next);
    setCaretTo({ at: before.length, key: Date.now() });
  };
  useEffect34(() => {
    if (given) setClosed(false);
  }, [given?.key]);
  const onKeyDown2 = (e) => {
    if (open) {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setNavigated(true);
        setSel((lit + 1) % cands.length);
        return;
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        setNavigated(true);
        setSel((lit - 1 + cands.length) % cands.length);
        return;
      }
      if (e.key === "Tab") {
        e.preventDefault();
        take(cands[lit]);
        return;
      }
      if (e.key === "Enter" && (navigated || cands[lit].insert.toLowerCase() !== value.slice(at.start, at.start + 1 + at.query.length).trim().toLowerCase())) {
        e.preventDefault();
        take(cands[lit]);
        return;
      }
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        dropBareSign();
        setClosed(true);
        return;
      }
    } else if (e.key === "Escape" && onEscape) {
      e.preventDefault();
      e.stopPropagation();
      onEscape();
      return;
    }
    if (e.key === "Enter") {
      e.preventDefault();
      onSubmit(value);
    }
  };
  const boxRect = open ? wrap.current?.querySelector(".ad-token-input__box")?.getBoundingClientRect() : void 0;
  const items = cands.map((c) => ({ id: c.key, label: c.label, sub: c.sub, icon: c.icon, onSelect: () => take(c) }));
  return /* @__PURE__ */ jsxs64("div", { ref: wrap, className, children: [
    /* @__PURE__ */ jsx74(
      TokenInput,
      {
        value,
        onChange: (v) => {
          setClosed(false);
          setNavigated(false);
          setSel(0);
          onChange(v);
        },
        read: read2,
        label,
        placeholder,
        showResolved: false,
        size,
        autoFocus,
        caretTo: given && (!caretTo || given.key > caretTo.key) ? given : caretTo,
        onCaret: setCaret,
        onKeyDown: onKeyDown2,
        onBlur
      }
    ),
    open && boxRect && /* @__PURE__ */ jsx74(
      Menu,
      {
        open: true,
        keepCursor: true,
        active: lit,
        onActiveChange: (i) => {
          setNavigated(true);
          setSel(i);
        },
        at: { x: boxRect.left, y: boxRect.bottom },
        items,
        onClose: () => {
          dropBareSign();
          setClosed(true);
        },
        ariaLabel: suggestionsLabel
      }
    )
  ] });
}

// src/components/ShowTodos/ShowTodos.tsx
import { Fragment as Fragment36, jsx as jsx75, jsxs as jsxs65 } from "react/jsx-runtime";
var SHOW_TODOS_WORDS = {
  caption: "Show Todos",
  quickAdd: "Type a todo: $track /department +to ~from p1",
  addTodo: "Add todo",
  typeLine: "Type a todo, press Return",
  columns: { title: "Todo", track: "Track", dept: "Department", to: "To", from: "From", priority: "Priority", date: "Date", response: "Response" },
  groups: { none: "None", day: "Day", dept: "Department", to: "To", track: "Track" },
  sorts: { manual: "None (My order)", done: "Done" },
  noTrack: "No track",
  noDept: "No department",
  nobody: "Nobody",
  noPriority: "No priority",
  done: (title) => `Done: ${title}`,
  showDone: "Show completed",
  trackFilter: "Track",
  allTracks: "All tracks",
  more: "More",
  open: "Open details",
  addResponse: "Add a response",
  archive: "Archive todo",
  groupBy: "Group by",
  sortBy: "Sort by",
  columnsShown: "Columns",
  suggestions: "Suggestions"
};
function liveStore() {
  const lines = /* @__PURE__ */ new Map();
  const subs = /* @__PURE__ */ new Set();
  return {
    set(key, words2) {
      if (words2 === null || !words2.trim()) {
        if (!lines.has(key)) return;
        lines.delete(key);
      } else if (lines.get(key) === words2) return;
      else lines.set(key, words2);
      subs.forEach((f) => f());
    },
    get: (key) => lines.get(key) ?? null,
    subscribe: (f) => {
      subs.add(f);
      return () => {
        subs.delete(f);
      };
    }
  };
}
var Live = createContext15(null);
function LiveCell({ rowKey, col, base, render, vocabulary, today }) {
  const store = useContext19(Live);
  const read2 = () => store.get(rowKey);
  const words2 = useSyncExternalStore(store.subscribe, read2, read2);
  if (words2 === null) return base ? /* @__PURE__ */ jsx75(Fragment36, { children: render(base) }) : null;
  const { patch } = readShowTodoLine(words2, vocabulary, today);
  const named = col === "track" ? "trackId" : col;
  if (!(named in patch)) return base ? /* @__PURE__ */ jsx75(Fragment36, { children: render(base) }) : null;
  return /* @__PURE__ */ jsx75("span", { inert: true, "data-live-cell": "", children: render(ghostRow(base, words2, vocabulary, today)) });
}
function TitleCell({ todo, disabled, vocabulary, today, label, onEdit, live }) {
  const [editing, setEditing] = useState44(null);
  const kept = useRef53(null);
  kept.current = editing;
  const save = () => {
    const text = kept.current;
    kept.current = null;
    setEditing(null);
    live.set(todo.id, null);
    if (text === null || !text.trim() || text === todo.title) return;
    const { title, patch } = readShowTodoLine(text, vocabulary, today);
    onEdit(todo.id, { ...patch, title: title || todo.title }, text);
  };
  if (editing === null) {
    return /* @__PURE__ */ jsx75(InlineEdit, { wrap: true, disabled, value: todo.title, size: "body", ariaLabel: label, onFocus: () => {
      if (!disabled) setEditing(todo.title);
    }, onCommit: () => {
    } });
  }
  return /* @__PURE__ */ jsx75(
    TodoLine,
    {
      autoFocus: true,
      value: editing,
      onChange: (v) => {
        setEditing(v);
        live.set(todo.id, v);
      },
      onSubmit: save,
      onBlur: save,
      onEscape: save,
      vocabulary,
      today,
      label,
      className: "ad-show-todos__line"
    }
  );
}
function AddLine({ groupKey, label, placeholder, vocabulary, today, onAdd, live }) {
  const [words2, setWords] = useState44("");
  const kept = useRef53("");
  kept.current = words2;
  const key = `add:${groupKey}`;
  const type = (v) => {
    setWords(v);
    live.set(key, v);
  };
  const add = () => {
    const w = kept.current.trim();
    live.set(key, null);
    if (!w) return;
    onAdd(w, groupKey);
    kept.current = "";
    setWords("");
  };
  return /* @__PURE__ */ jsx75(AddRow, { label, typing: (close) => /* @__PURE__ */ jsx75(
    TodoLine,
    {
      autoFocus: true,
      value: words2,
      onChange: type,
      onSubmit: (v) => {
        if (v.trim()) add();
        else close(true);
      },
      onBlur: () => {
        add();
        close();
      },
      onEscape: () => {
        type("");
        close(true);
      },
      vocabulary,
      today,
      label: placeholder,
      placeholder,
      className: "ad-show-todos__line ad-show-todos__line--add"
    }
  ) });
}
function ResponseCell({ todo, disabled, adding, label, onDone, onEdit }) {
  if (!todo.response && !adding) return null;
  return /* @__PURE__ */ jsx75("span", { onBlurCapture: onDone, ref: (el) => {
    if (adding && el) el.querySelector("input, textarea, [contenteditable]")?.focus();
  }, children: /* @__PURE__ */ jsx75(InlineEdit, { wrap: true, disabled, size: "detail", value: todo.response || "", ariaLabel: label, onCommit: (words2) => onEdit(todo.id, { response: words2 }) }) });
}
function popMs() {
  if (typeof document === "undefined") return 0;
  const v = getComputedStyle(document.documentElement).getPropertyValue("--dur-check-pop").trim();
  const n = parseFloat(v);
  return Number.isFinite(n) ? v.endsWith("ms") ? n : n * 1e3 : 0;
}
var rowToneOf = (p) => p === 1 ? "p1" : p === 2 ? "p2" : p === 3 ? "p3" : void 0;
function QuickAdd({ create, vocabulary, today, words: W }) {
  const [draft, setDraft] = useState44("");
  const [caretTo, setCaretTo] = useState44();
  const addSign = (sign) => {
    const next = draft + (draft && !draft.endsWith(" ") ? " " : "") + sign + (sign.startsWith("p") ? " " : "");
    setDraft(next);
    setCaretTo({ at: next.length, key: Date.now() });
  };
  return /* @__PURE__ */ jsxs65("div", { className: "ad-show-todos__add", children: [
    /* @__PURE__ */ jsx75(
      TodoLine,
      {
        value: draft,
        onChange: setDraft,
        onSubmit: (text) => {
          if (!text.trim()) return;
          create(text);
          setDraft("");
        },
        vocabulary,
        today,
        label: W.quickAdd,
        placeholder: W.quickAdd,
        size: "roomy",
        suggestionsLabel: W.suggestions,
        caretTo
      }
    ),
    /* @__PURE__ */ jsxs65("div", { className: "ad-show-todos__signs", children: [
      [["$", "kind-track", W.columns.track], ["/", "tag", W.columns.dept], ["+", "user", W.columns.to], ["~", "from", W.columns.from]].map(([sign, job, label]) => /* @__PURE__ */ jsx75(IconButton, { label, onMouseDown: (e) => {
        e.preventDefault();
        addSign(sign);
      }, children: /* @__PURE__ */ jsx75(Icon, { job, size: "sm" }) }, sign)),
      /* @__PURE__ */ jsx75(
        PickField,
        {
          label: W.columns.priority,
          value: null,
          options: [1, 2, 3, 4].map((p) => ({ id: `p${p}`, label: `P${p}` })),
          onPick: (id) => addSign(id),
          trigger: /* @__PURE__ */ jsx75(IconButton, { label: W.columns.priority, children: /* @__PURE__ */ jsx75(Icon, { job: "flag", size: "sm" }) })
        }
      )
    ] })
  ] });
}
function ShowTodos({ rows, vocabulary, today, weekStart = 1, view, onViewChange, onCreate, onEdit, onArchive, onOpen, rowMenu, canCreate = true, canEdit = () => true, canArchive = () => !!onArchive, extraColumns = [], sheet, frame, selection, density, words: given }) {
  const W = { ...SHOW_TODOS_WORDS, ...given, columns: { ...SHOW_TODOS_WORDS.columns, ...given?.columns } };
  const live = useMemo11(liveStore, []);
  const [respondingTo, setRespondingTo] = useState44(null);
  const [lingering, setLingering] = useState44(() => /* @__PURE__ */ new Set());
  const tick = (t) => {
    if (!t.done && !view.showDone) {
      setLingering((s) => new Set(s).add(t.id));
      setTimeout(() => setLingering((s) => {
        const n = new Set(s);
        n.delete(t.id);
        return n;
      }), popMs());
    }
    onEdit(t.id, { done: !t.done });
  };
  const visible2 = useMemo11(() => rows.filter((t) => (!view.track || t.trackId === view.track) && (view.showDone || !t.done || lingering.has(t.id))), [rows, view.showDone, view.track, lingering]);
  const todayKey = dayKey(today.getTime());
  const trackOptions = useMemo11(() => vocabulary.tracks.map((t) => ({ id: t.id, label: t.title })), [vocabulary]);
  const deptOptions = useMemo11(() => vocabulary.departments.map((d) => ({ id: d.id, label: d.name, also: departmentWords(d), lead: d.glyph ? /* @__PURE__ */ jsx75(Department, { dept: d.glyph, name: d.name, glyphOnly: true }) : void 0 })), [vocabulary]);
  const personOptions = useMemo11(() => vocabulary.people.map((p) => ({ id: p.id, label: p.name, lead: /* @__PURE__ */ jsx75(Avatar, { name: p.name, initials: p.initials, src: p.src, size: "sm" }) })), [vocabulary]);
  const create = (text, groupKey) => {
    const { title, patch } = readShowTodoLine(text, vocabulary, today);
    if (!title.trim() && !Object.keys(patch).length) return;
    const p = { ...patch };
    if (view.track && p.trackId === void 0) p.trackId = view.track;
    if (groupKey && groupKey !== "all" && groupKey !== "") {
      if (view.group === "day" && p.takenAt === void 0 && groupKey !== todayKey) {
        const at = dayOfKey(groupKey);
        const now2 = /* @__PURE__ */ new Date();
        at.setHours(now2.getHours(), now2.getMinutes(), 0, 0);
        p.takenAt = at.getTime();
      }
      if (view.group === "dept" && p.dept === void 0) p.dept = groupKey;
      if (view.group === "to" && p.to === void 0) p.to = groupKey;
      if (view.group === "track" && p.trackId === void 0) p.trackId = groupKey;
    }
    onCreate({ text, title, patch: p, groupKey });
  };
  const [faces, setFaces] = useState44({ to: false, from: false });
  const pick = (t, key, options, label, clearLabel, value, person) => /* @__PURE__ */ jsx75(
    PickField,
    {
      small: true,
      fill: true,
      typed: true,
      placeholder: "",
      disabled: !canEdit(t),
      value: value || null,
      options,
      label,
      clearLabel,
      ...person ? { faceOnly: faces[person], "data-show-person": person } : {},
      onTyped: (w) => {
        const id = firstMatch(options, w);
        if (id) onEdit(t.id, { [key]: id });
      },
      onPick: (id) => onEdit(t.id, { [key]: id }),
      onClear: () => onEdit(t.id, { [key]: null })
    }
  );
  const priority = (t) => /* @__PURE__ */ jsx75("span", { className: "ad-show-todos__prio", onKeyDown: (e) => {
    if (!canEdit(t) || e.altKey || e.metaKey || e.ctrlKey) return;
    const p = typedPriority(e.key);
    if (p === null) return;
    e.preventDefault();
    onEdit(t.id, { priority: p });
  }, children: /* @__PURE__ */ jsx75(PriorityPicker, { small: true, none: W.noPriority, disabled: !canEdit(t), label: W.columns.priority, value: t.priority ?? 0, onChange: (v) => onEdit(t.id, { priority: v }) }) });
  const all = [
    { id: "title", label: W.columns.title, frozen: "start", movable: false, minWidth: "calc(var(--h-btn) * 8)", sortValue: (t) => t.title, cell: (t) => /* @__PURE__ */ jsxs65("span", { className: "ad-show-todos__title", children: [
      /* @__PURE__ */ jsx75(TodoCheck, { disabled: !canEdit(t), checked: !!t.done, priority: t.priority ? t.priority : void 0, ariaLabel: W.done(t.title), onChange: () => tick(t) }),
      /* @__PURE__ */ jsx75("span", { className: "ad-show-todos__words", children: /* @__PURE__ */ jsx75(TitleCell, { todo: t, disabled: !canEdit(t), vocabulary, today, label: W.columns.title, onEdit, live }) })
    ] }) },
    { id: "track", label: W.columns.track, minWidth: "calc(var(--h-btn) * 3)", width: "10%", sortValue: (t) => trackOptions.find((o) => o.id === t.trackId)?.label ?? null, cell: (t) => pick(t, "trackId", trackOptions, W.columns.track, W.noTrack, t.trackId) },
    { id: "dept", label: W.columns.dept, minWidth: "calc(var(--h-btn) * 3)", width: "14%", sortValue: (t) => deptOptions.find((o) => o.id === t.dept)?.label ?? null, cell: (t) => pick(t, "dept", deptOptions, W.columns.dept, W.noDept, t.dept) },
    { id: "to", label: W.columns.to, minWidth: "calc(var(--h-btn) * 3)", width: "9%", sortValue: (t) => personOptions.find((o) => o.id === t.to)?.label ?? null, cell: (t) => pick(t, "to", personOptions, W.columns.to, W.nobody, t.to, "to") },
    { id: "from", label: W.columns.from, minWidth: "calc(var(--h-btn) * 3)", width: "9%", sortValue: (t) => personOptions.find((o) => o.id === t.from)?.label ?? null, cell: (t) => pick(t, "from", personOptions, W.columns.from, W.nobody, t.from, "from") },
    { id: "priority", label: W.columns.priority, minWidth: "calc(var(--h-btn) * 4)", width: "12%", sortValue: (t) => t.priority || null, cell: priority },
    ...extraColumns.map((c) => ({ id: c.id, label: c.label, width: c.width ?? "8%", sortValue: c.sortValue, cell: c.cell })),
    { id: "date", label: W.columns.date, mono: true, width: "8%", sortValue: (t) => t.takenAt, cell: (t) => /* @__PURE__ */ jsx75(
      DateField,
      {
        compact: true,
        disabled: !canEdit(t),
        label: W.columns.date,
        value: new Date(t.takenAt),
        today,
        weekStart,
        onChange: (d) => {
          if (!d) return;
          const was = new Date(t.takenAt);
          const at = new Date(d);
          at.setHours(was.getHours(), was.getMinutes(), 0, 0);
          onEdit(t.id, { takenAt: at.getTime() });
        }
      }
    ) },
    { id: "response", label: W.columns.response, width: "12%", sortValue: (t) => t.response || null, cell: (t) => /* @__PURE__ */ jsx75(ResponseCell, { todo: t, disabled: !canEdit(t), adding: respondingTo === t.id, label: W.columns.response, onDone: () => setRespondingTo(null), onEdit }) },
    { id: "menu", label: "", frozen: "end", sortable: false, movable: false, width: "calc(var(--h-btn-row) + var(--space-3) + var(--space-2) + var(--border-w))", cell: (t) => {
      const items = [
        ...onOpen ? [{ id: "open", label: W.open, onSelect: () => onOpen(t.id) }] : [],
        ...canEdit(t) && !t.response ? [{ id: "respond", label: W.addResponse, onSelect: () => setRespondingTo(t.id) }] : [],
        ...rowMenu?.(t) ?? [],
        ...onArchive && canArchive(t) ? [{ id: "archive", label: W.archive, onSelect: () => onArchive(t.id) }] : []
      ];
      return items.length ? /* @__PURE__ */ jsx75("span", { className: "ad-show-todos__menu", children: /* @__PURE__ */ jsx75(
        MenuButton,
        {
          label: W.more,
          items: t.title ? [{ kind: "title", id: "title", label: t.title }, ...items] : items,
          face: (o) => /* @__PURE__ */ jsx75(IconButton, { ref: o.ref, label: W.more, "aria-haspopup": o["aria-haspopup"], "aria-expanded": o["aria-expanded"], onClick: o.onClick, children: /* @__PURE__ */ jsx75(Icon, { job: "more", size: "sm" }) })
        }
      ) }) : null;
    } }
  ];
  const hidden = new Set(view.hidden ?? []);
  const grouped = GROUPED_COLUMN[view.group];
  const known = all.map((c) => c.id);
  const order = [...(view.order ?? []).filter((id) => known.includes(id)), ...known.filter((id) => !(view.order ?? []).includes(id))];
  const columns = order.map((id) => all.find((c) => c.id === id)).filter((c) => c.id === "title" || c.id === "menu" || !hidden.has(c.id) && c.id !== grouped).sort((a, b) => a.id === "title" ? -1 : b.id === "title" ? 1 : a.id === "menu" ? 1 : b.id === "menu" ? -1 : 0).map((c) => view.widths?.[c.id] ? { ...c, width: `${view.widths[c.id]}px` } : c);
  const sorted = useMemo11(() => sortShowTodos(visible2, view.sort, vocabulary), [visible2, view.sort, vocabulary]);
  const groups = useMemo11(() => groupShowTodos(sorted, visible2, view.group, vocabulary, today), [sorted, visible2, view.group, vocabulary, today]);
  const tableRows = useMemo11(() => showTodosRows(groups, view.group), [groups, view.group]);
  const groupName = (key) => {
    if (view.group === "day") return /* @__PURE__ */ jsx75(DayHeading, { day: dayOfKey(key), today, level: 3 });
    if (view.group === "dept") return key ? vocabulary.departments.find((d) => d.id === key)?.name ?? key : W.noDept;
    if (view.group === "to") return key ? vocabulary.people.find((p) => p.id === key)?.name ?? key : W.nobody;
    if (view.group === "track") return key ? vocabulary.tracks.find((x) => x.id === key)?.title ?? key : W.noTrack;
    return null;
  };
  const tableColumns = columns.map(({ meta: _m, sortValue: sortValue2, cell, ...c }) => ({
    ...c,
    sortValue: sortValue2 && ((r) => r.add ? null : sortValue2(r.todo)),
    cell: (r) => r.add ? c.id === "title" ? canCreate ? /* @__PURE__ */ jsx75(AddLine, { groupKey: r.groupKey, label: W.addTodo, placeholder: W.typeLine, vocabulary, today, onAdd: create, live }) : null : /* @__PURE__ */ jsx75(LiveCell, { rowKey: `add:${r.groupKey}`, col: c.id, base: null, render: cell, vocabulary, today }) : c.id === "title" || c.id === "menu" ? cell(r.todo) : /* @__PURE__ */ jsx75(LiveCell, { rowKey: r.todo.id, col: c.id, base: r.todo, render: cell, vocabulary, today })
  }));
  const ids = useMemo11(() => tableRows.flatMap((r) => r.todo ? [r.todo.id] : []), [tableRows]);
  const moveColumn = (from, to, after) => {
    const now2 = columns.map((c) => c.id).filter((id) => id !== "title" && id !== "menu");
    const rest = order.filter((id) => id !== from);
    const at = rest.indexOf(to === "title" ? now2[0] ?? to : to);
    rest.splice(to === "title" ? rest.indexOf(now2[0] ?? to) : after ? at + 1 : at, 0, from);
    onViewChange({ ...view, order: rest });
  };
  const wrap = useRef53(null);
  const turns = useRef53(0);
  const measureNames = () => {
    const cut = (who, was) => {
      const inputs = Array.from(wrap.current?.querySelectorAll(`input[data-show-person="${who}"]`) ?? []);
      const typing2 = inputs.some((el) => el === el.ownerDocument.activeElement);
      const long = inputs.some((el) => {
        const field = el.parentElement;
        if (!el.value || !field?.clientWidth || el === el.ownerDocument.activeElement) return false;
        const look = getComputedStyle(field);
        const gap = parseFloat(look.columnGap) || 0;
        const others = Array.from(field.children).filter((c) => c !== el && !c.classList.contains("ad-pick-field__lead") && c.getClientRects().length > 0);
        const taken = others.reduce((w, c) => w + c.getBoundingClientRect().width + gap, 0);
        const room = field.clientWidth - parseFloat(look.paddingLeft) - parseFloat(look.paddingRight) - taken;
        return el.scrollWidth > Math.max(room, 0) + 1;
      });
      return long || typing2 && was;
    };
    const next = { to: cut("to", faces.to), from: cut("from", faces.from) };
    if (next.to === faces.to && next.from === faces.from) return;
    if (turns.current >= 2) return;
    if (!turns.current) requestAnimationFrame(() => {
      turns.current = 0;
    });
    turns.current += 1;
    setFaces(next);
  };
  const measure = useRef53(measureNames);
  measure.current = measureNames;
  useLayoutEffect23(() => {
    measure.current();
  });
  useLayoutEffect23(() => {
    const box = wrap.current;
    if (!box || typeof ResizeObserver === "undefined") return void 0;
    const watch = new ResizeObserver(() => measure.current());
    watch.observe(box);
    ["to", "from"].forEach((who) => {
      const cell = box.querySelector(`input[data-show-person="${who}"]`)?.closest("td");
      if (cell) watch.observe(cell);
    });
    return () => watch.disconnect();
  }, [view, ids.length]);
  const resizeColumn = (id, width) => {
    const widths = { ...view.widths ?? {} };
    wrap.current?.querySelectorAll("th[data-head-id]").forEach((th) => {
      const at = th.dataset.headId;
      if (at !== "menu" && at !== id && widths[at] == null) widths[at] = Math.round(th.getBoundingClientRect().width);
    });
    if (width == null) delete widths[id];
    else widths[id] = width;
    onViewChange({ ...view, widths });
  };
  const table = /* @__PURE__ */ jsx75(
    Table,
    {
      sheet,
      fixed: true,
      striped: true,
      columnLines: true,
      columns: tableColumns,
      onMoveColumn: moveColumn,
      onResizeColumn: resizeColumn,
      rows: tableRows,
      rowId: (r) => r.id,
      rowTone: (r) => r.todo ? rowToneOf(r.todo.priority) : void 0,
      caption: W.caption,
      group: view.group === "none" ? void 0 : (r) => r.group,
      groupHeading: view.group === "none" ? void 0 : (g) => groupName(g),
      picked: selection?.picked,
      onPickedChange: selection ? (id, on) => selection.onPicked(id, on) : void 0,
      onPickAllChange: selection ? (on) => selection.onPickAll(on) : void 0,
      pickLabel: selection ? (r) => r.todo?.title ?? "" : void 0,
      rowProps: (r) => r.add ? {} : { "data-show-todo": r.todo.id }
    }
  );
  return /* @__PURE__ */ jsx75(Live.Provider, { value: live, children: /* @__PURE__ */ jsxs65(SectionFrame, { className: "ad-show-todos", "data-show-todos": "", "data-rows": ids.length, children: [
    canCreate && /* @__PURE__ */ jsx75(Section, { density, children: /* @__PURE__ */ jsx75(QuickAdd, { create, vocabulary, today, words: W }) }),
    /* @__PURE__ */ jsx75(Section, { density, children: /* @__PURE__ */ jsx75("div", { ref: wrap, className: "ad-show-todos__table", children: frame ? frame(table) : table }) })
  ] }) });
}
function showTodosViewParts(view, onViewChange, given, extraColumns = [], vocabTracks = []) {
  const W = { ...SHOW_TODOS_WORDS, ...given, columns: { ...SHOW_TODOS_WORDS.columns, ...given?.columns } };
  const word = (k) => W.sorts[k] ?? W.columns[k];
  const cols = [...SHOW_TODOS_COLUMNS.filter((c) => c !== "title").map((c) => ({ id: c, label: W.columns[c] })), ...extraColumns];
  const hidden = new Set(view.hidden ?? []);
  const tracks = [{ value: "", label: W.allTracks }, ...vocabTracks.map((t) => ({ value: t.id, label: t.title }))];
  return {
    groupBy: { value: view.group, onChange: (v) => onViewChange({ ...view, group: v }), options: SHOW_TODOS_GROUPS.map((g) => ({ value: g, label: W.groups[g] })) },
    sortBy: {
      value: view.sort.key,
      onChange: (v) => onViewChange({ ...view, sort: { key: v, dir: view.sort.dir } }),
      options: SHOW_TODOS_SORTS.map((k) => ({ value: k, label: word(k) })),
      direction: { value: view.sort.dir === 1 ? "ascending" : "descending", onChange: (d) => onViewChange({ ...view, sort: { key: view.sort.key, dir: d === "ascending" ? 1 : -1 } }) }
    },
    show: [
      ...vocabTracks.length ? [{ kind: "choice", filter: true, id: "show-todos-track", label: W.trackFilter, value: view.track ?? "", options: tracks, onChange: (v) => onViewChange({ ...view, track: v || null }) }] : [],
      {
        kind: "columns",
        id: "show-todos-columns",
        label: W.columnsShown,
        columns: cols.map((c) => ({ id: c.id, label: c.label, on: !hidden.has(c.id) })),
        onChange: (id, on) => {
          const h = new Set(hidden);
          if (on) h.delete(id);
          else h.add(id);
          onViewChange({ ...view, hidden: [...h] });
        },
        onReorder: (ids) => onViewChange({ ...view, order: ["title", ...ids] })
      },
      { kind: "switch", id: "show-todos-done", label: W.showDone, on: !!view.showDone, onChange: (on) => onViewChange({ ...view, showDone: on }) }
    ]
  };
}
export {
  AccessRow,
  ActiveFilters,
  ActivityThread,
  AddFields,
  AddRow,
  AdsProvider,
  AdsScope,
  AlertBarHead,
  AlertList,
  AlertRow,
  AlertsFloat,
  AlertsLine,
  AmountBars,
  AppearanceRow,
  Avatar,
  AvatarStack,
  Bar,
  BarMarker,
  Bell,
  Board,
  BoardCardMeta,
  BoardLane,
  Booking,
  BudgetBar,
  BudgetLines,
  Button,
  ButtonSizeScope,
  Caption,
  Card,
  CardGrid,
  CardName,
  ChangeList,
  ChartKey,
  Checkbox,
  Clash,
  ClockFace,
  CloseButton,
  CloudArt,
  CloudGlow,
  ColourPicker,
  Columns,
  CommandSearch,
  Comment,
  CommentPin,
  Composer,
  ConfirmDialog,
  Contents,
  CueBlock,
  DataText,
  DateField,
  DatePicker,
  DateRange,
  DayCell,
  DayHeading,
  DayLines,
  DeliverableBar,
  Department,
  Dial,
  Dialog,
  Dot,
  DotMatrix,
  Dots,
  DragBand,
  DropLine,
  DualUnit,
  EditorCard,
  EmptyState,
  Eyebrow,
  Fact,
  Facts,
  FieldLine,
  FieldPopover,
  FieldRow,
  Figures,
  FileButton,
  FileDrop,
  FilterTag,
  FloatingWindow,
  Footer,
  FooterTransport,
  FormActions,
  FormSection,
  Frame,
  FrameDock,
  FrameKey,
  FrameToolbar,
  FrameWork,
  Grip,
  Ground,
  GroupBand,
  GroupBandName,
  GroupHeading,
  HeaderActions,
  HeaderHost,
  Health,
  Heatmap,
  HelpMark,
  Hint,
  HoverCard,
  Icon,
  IconButton,
  InlineEdit,
  InternalBlock,
  ItemDates,
  Kbd,
  LabelBlock,
  Lane,
  LaneWash,
  Lanes,
  Lightbox,
  List,
  ListBranch,
  ListBranches,
  ListSection,
  LoadError,
  LoadingRows,
  LoadingScreen,
  MapNightDot,
  Menu,
  MenuButton,
  MenuFoot,
  MenuFrame,
  MenuItem,
  MenuList,
  MenuSeparator,
  Milestone,
  MonthCalendar,
  NoteBox,
  Notice,
  NotificationList,
  NowMarker,
  OffscreenStart,
  OneFigure,
  OverMark,
  OverTime,
  OverlayTextArea,
  PageHeader,
  PageList,
  PartStrip,
  PastHatch,
  Person,
  PersonPicker,
  PickField,
  PickList,
  Picture,
  PictureTile,
  PixxAssistant,
  PixxBrief,
  PixxFigure,
  PixxMessage,
  Popover,
  PopoverCard,
  PopoverHeader,
  PopoverSection,
  Portal,
  PrintedPage,
  PriorityPicker,
  ProgressBar,
  ProjectPicker,
  ProjectPill,
  RadioList,
  Rail,
  RegMark,
  Row,
  RowDate,
  RowFigure,
  RowPress,
  RuleBuilder,
  RuleGroups,
  RuleValue,
  Ruler,
  Section,
  SectionFrame,
  Segmented,
  Select,
  SelectBox,
  SelectionBar,
  SelectionBarRoom,
  SettingParams,
  SettingRow,
  SettingsLayout,
  SettingsList,
  SettingsNav,
  SettingsNavItem,
  ShareBar,
  ShowOptionsGear,
  ShowStrip,
  ShowStripPlayhead,
  ShowTodos,
  SideMenu,
  SidePanel,
  SideStripe,
  Slider,
  SortButton,
  SortGlyph,
  Sparkline,
  Splitter,
  Status,
  StatusPicker,
  Steps,
  Swatch,
  Switch,
  Table,
  Tabs,
  TextArea,
  TextField,
  TextScramble,
  TimeField,
  TimeGrid,
  TimeRange,
  TodayLine,
  TodoCheck,
  TodoLine,
  TodoRow,
  TokenInput,
  TokenPill,
  ToolButton,
  Toolbar,
  ToolbarItem,
  ToolbarSeparator,
  ToolbarSlot,
  ToolbarTray,
  Tooltip,
  TourStep,
  Tracker,
  UnreadDot,
  UnseenDeliverable,
  UpdateNotice,
  UploadDrop,
  Value,
  Verdict,
  ViewButton,
  ViewPopover,
  WeekendShade,
  WhatsNewCard,
  WorldMap,
  YearCalendar,
  ZoomCluster,
  applyAppearance,
  changeKindWords,
  cx,
  departmentDefinition,
  departmentDefinitions,
  describeViolations,
  dropLineProps,
  firstMatch,
  hexToHsl,
  hslToHex,
  hueNames,
  pickColours,
  pixxTip,
  projectHue,
  readAppearance,
  readHex,
  readShowTodoLine,
  resetDesignViolations,
  scanIn,
  showOrder,
  showTodosViewParts,
  studioDepartments,
  typedPriority,
  useAppearance,
  useContextMenu,
  useFloatingDocument,
  useLayer,
  usePlacement,
  useSaveAsYouGo,
  useSectionFrame,
  useTooltip,
  useViewInAddress
};
//# sourceMappingURL=index.js.map