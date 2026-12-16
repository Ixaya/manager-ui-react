import { useEffect as y } from "react";
const m = [
  "a[href]",
  "button:not([disabled])",
  'input:not([disabled]):not([type="hidden"])',
  "select:not([disabled])",
  "textarea:not([disabled])",
  '[tabindex]:not([tabindex="-1"])'
].join(",");
function p(u, d) {
  y(() => {
    if (!d) return;
    const n = u.current, o = document.activeElement instanceof HTMLElement ? document.activeElement : null, l = document.body.style.overflow, f = (e) => {
      if (e.hidden) return !1;
      if (typeof getComputedStyle != "function") return !0;
      const t = getComputedStyle(e);
      return t.display !== "none" && t.visibility !== "hidden";
    }, a = () => Array.from(n?.querySelectorAll(m) ?? []).filter(f), c = (e) => {
      if (e.key !== "Tab") return;
      const t = a();
      if (t.length === 0) {
        e.preventDefault(), n?.focus();
        return;
      }
      const r = t[0], s = t[t.length - 1], i = document.activeElement;
      r === void 0 || s === void 0 || (!e.shiftKey && i === s ? (e.preventDefault(), r.focus()) : e.shiftKey && (i === r || !n?.contains(i)) && (e.preventDefault(), s.focus()));
    };
    return document.body.style.overflow = "hidden", n?.focus(), document.addEventListener("keydown", c, !0), () => {
      document.removeEventListener("keydown", c, !0), document.body.style.overflow = l, o && document.contains(o) && o.focus();
    };
  }, [u, d]);
}
export {
  p as u
};
