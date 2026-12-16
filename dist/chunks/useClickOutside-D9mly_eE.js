import { useEffect as f } from "react";
function s(t, e, r, o) {
  f(() => {
    if (!e || typeof document > "u") return;
    function u(i) {
      const n = i.target;
      n && (t.current?.contains(n) || o?.current?.contains(n) || r());
    }
    return document.addEventListener("pointerdown", u, !0), () => document.removeEventListener("pointerdown", u, !0);
  }, [e, t, o, r]);
}
export {
  s as u
};
//# sourceMappingURL=useClickOutside-D9mly_eE.js.map
