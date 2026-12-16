import { jsx as a, Fragment as u } from "react/jsx-runtime";
import { createContext as f, useContext as c } from "react";
import { MgrState as d } from "../components/MgrState.js";
const l = f(null);
function x({
  can: e,
  children: t
}) {
  return /* @__PURE__ */ a(l.Provider, { value: { can: e }, children: t });
}
function g(e = [], t = "all") {
  const r = c(l), n = (Array.isArray(e) ? e : [e]).filter(Boolean);
  if (r === null) return { wired: !1, allowed: !1, missing: n };
  const s = n.map((i) => r.can(i)), o = n.length === 0 ? !0 : t === "any" ? s.some(Boolean) : s.every(Boolean), m = n.filter((i) => !r.can(i));
  return { wired: !0, allowed: o, missing: m };
}
function v({
  require: e = [],
  mode: t = "all",
  fallback: r = "hide",
  dense: n = !1,
  children: s
}) {
  const o = g(e, t);
  return o.allowed ? /* @__PURE__ */ a(u, { children: s }) : r === "state" ? /* @__PURE__ */ a(d, { variant: "forbidden", permission: o.missing.join(", "), dense: n }) : null;
}
export {
  v as M,
  l as P,
  x as a,
  g as u
};
