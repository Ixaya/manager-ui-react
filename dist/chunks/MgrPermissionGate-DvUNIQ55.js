import { jsx as o, Fragment as l } from "react/jsx-runtime";
import { MgrState as u } from "../components/MgrState.js";
import { useContext as m, createContext as c } from "react";
/* empty css               */
const a = c(null);
function v(e) {
  return /* @__PURE__ */ o(a.Provider, { value: { can: e.can }, children: e.children });
}
function f() {
  return m(a);
}
function d(e, s = "all") {
  const t = f(), r = (Array.isArray(e) ? e : [e]).filter(Boolean);
  if (!t) return { wired: !1, allowed: !1, missing: r };
  if (r.length === 0) return { wired: !0, allowed: !0, missing: [] };
  const i = r.map((n) => t.can(n));
  return {
    wired: !0,
    allowed: s === "any" ? i.some(Boolean) : i.every(Boolean),
    missing: r.filter((n) => !t.can(n))
  };
}
function x({
  require: e = [],
  mode: s = "all",
  fallback: t = "hide",
  dense: r = !1,
  children: i
}) {
  const n = d(e, s);
  return n.allowed ? /* @__PURE__ */ o(l, { children: i }) : t === "state" ? /* @__PURE__ */ o(u, { variant: "forbidden", permission: n.missing.join(", "), dense: r }) : null;
}
export {
  x as M,
  v as P,
  d as a,
  f as u
};
//# sourceMappingURL=MgrPermissionGate-DvUNIQ55.js.map
