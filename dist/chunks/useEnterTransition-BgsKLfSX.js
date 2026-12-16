import { useState as s, useEffect as u } from "react";
function l(n, t) {
  const [r, e] = s("idle");
  return u(() => {
    if (!n) {
      e("idle");
      return;
    }
    e("from");
    const i = typeof requestAnimationFrame == "function" ? requestAnimationFrame : (m) => setTimeout(m, 16), a = typeof cancelAnimationFrame == "function" ? cancelAnimationFrame : clearTimeout, o = i(() => e("active")), c = setTimeout(() => e("idle"), 400);
    return () => {
      a(o), clearTimeout(c);
    };
  }, [n]), r === "from" ? `${t}-enter-active ${t}-enter-from` : r === "active" ? `${t}-enter-active` : "";
}
export {
  l as u
};
//# sourceMappingURL=useEnterTransition-BgsKLfSX.js.map
