import { jsxs as i, jsx as e, Fragment as l } from "react/jsx-runtime";
import { c as M } from "../chunks/cx-CcykAxZN.js";
import { MgrSpinner as N } from "./MgrSpinner.js";
import { MgrButton as T } from "./MgrButton.js";
const W = {
  empty: {
    title: "Nothing here yet",
    description: "There is nothing to show. When there is, it will appear here.",
    action: ""
  },
  loading: { title: "Loading", description: "", action: "" },
  error: {
    title: "This did not load",
    description: "The server did not answer as expected. You can try again.",
    action: "Try again"
  },
  forbidden: {
    title: "You do not have access",
    description: "Ask an administrator for the permission this page needs.",
    action: ""
  }
};
function b({
  variant: t,
  title: g = "",
  description: u = "",
  actionLabel: f = "",
  error: o = null,
  permission: a = "",
  dense: k = !1,
  showAction: _ = !0,
  onAction: x,
  className: y,
  children: v,
  ...C
}) {
  const n = W[t], c = g || (t === "error" && o?.message ? o.message : n.title), d = u || n.description, h = _ ? f || n.action : "", s = [], r = o?.error;
  if (r) {
    const m = r.heading ?? r.class ?? r.severity ?? (r.errno !== void 0 ? `errno ${r.errno}` : "");
    m && s.push(String(m));
  }
  o?.httpStatus && s.push(`HTTP ${o.httpStatus}`);
  const p = s.join(" · ");
  return /* @__PURE__ */ i(
    "div",
    {
      className: M("mgr-state", k && "mgr-state--dense", y),
      role: t === "error" ? "alert" : t === "loading" ? "status" : void 0,
      "aria-live": t === "loading" ? "polite" : void 0,
      ...C,
      children: [
        t === "loading" ? /* @__PURE__ */ e(N, { size: "md", label: c }) : /* @__PURE__ */ e("svg", { className: "mgr-state__mark", viewBox: "0 0 24 24", "aria-hidden": "true", focusable: "false", children: t === "empty" ? /* @__PURE__ */ i(l, { children: [
          /* @__PURE__ */ e("rect", { x: "3.5", y: "5.5", width: "17", height: "13", rx: "2", fill: "none", stroke: "currentColor", strokeWidth: "1.5" }),
          /* @__PURE__ */ e("path", { d: "M3.5 10.5h17", fill: "none", stroke: "currentColor", strokeWidth: "1.5" })
        ] }) : t === "error" ? /* @__PURE__ */ i(l, { children: [
          /* @__PURE__ */ e("path", { d: "M12 4.5 21 19.5H3z", fill: "none", stroke: "currentColor", strokeWidth: "1.5", strokeLinejoin: "round" }),
          /* @__PURE__ */ e("path", { d: "M12 10v4.5", fill: "none", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round" }),
          /* @__PURE__ */ e("circle", { cx: "12", cy: "17", r: "0.9", fill: "currentColor" })
        ] }) : /* @__PURE__ */ i(l, { children: [
          /* @__PURE__ */ e("rect", { x: "5", y: "10.5", width: "14", height: "9.5", rx: "2", fill: "none", stroke: "currentColor", strokeWidth: "1.5" }),
          /* @__PURE__ */ e(
            "path",
            {
              d: "M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5",
              fill: "none",
              stroke: "currentColor",
              strokeWidth: "1.5",
              strokeLinecap: "round"
            }
          )
        ] }) }),
        /* @__PURE__ */ e("p", { className: "mgr-state__title", children: c }),
        d ? /* @__PURE__ */ e("p", { className: "mgr-state__description", children: d }) : null,
        a ? /* @__PURE__ */ i("p", { className: "mgr-state__meta", children: [
          "Required permission: ",
          /* @__PURE__ */ e("code", { children: a })
        ] }) : null,
        p ? /* @__PURE__ */ e("p", { className: "mgr-state__meta mgr-state__meta--diagnostic", children: p }) : null,
        h ? /* @__PURE__ */ e(T, { variant: "secondary", size: "sm", onClick: x, children: h }) : null,
        v
      ]
    }
  );
}
export {
  b as MgrState
};
