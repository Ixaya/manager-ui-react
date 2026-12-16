import { useEffect as y } from "react";
const a = [
  "a[href]",
  "button:not([disabled])",
  'input:not([disabled]):not([type="hidden"])',
  "select:not([disabled])",
  "textarea:not([disabled])",
  '[tabindex]:not([tabindex="-1"])'
].join(",");
function b(n, u) {
  y(() => {
    if (!u || typeof document > "u") return;
    const o = document.activeElement, f = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const c = (e) => {
      if (e.hidden) return !1;
      if (typeof getComputedStyle != "function") return !0;
      const t = getComputedStyle(e);
      return t.display !== "none" && t.visibility !== "hidden";
    }, l = () => Array.from(n.current?.querySelectorAll(a) ?? []).filter(c);
    function s(e) {
      if (e.key !== "Tab") return;
      const t = l();
      if (t.length === 0) {
        e.preventDefault(), n.current?.focus();
        return;
      }
      const d = t[0], i = t[t.length - 1], r = document.activeElement;
      !e.shiftKey && r === i ? (e.preventDefault(), d.focus()) : e.shiftKey && (r === d || !n.current?.contains(r)) && (e.preventDefault(), i.focus());
    }
    return n.current?.focus(), document.addEventListener("keydown", s, !0), () => {
      document.removeEventListener("keydown", s, !0), document.body.style.overflow = f, o && document.contains(o) && o.focus();
    };
  }, [u, n]);
}
export {
  b as u
};
//# sourceMappingURL=useFocusTrap-CejuTze8.js.map
