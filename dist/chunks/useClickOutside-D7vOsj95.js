import { useEffect as s } from "react";
function f(n, e, r, o) {
  s(() => {
    if (!e) return;
    const i = (u) => {
      const t = u.target;
      t && (n.current?.contains(t) || o?.current?.contains(t) || r());
    };
    return document.addEventListener("pointerdown", i, !0), () => document.removeEventListener("pointerdown", i, !0);
  }, [n, e, r, o]);
}
export {
  f as u
};
