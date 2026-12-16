import { jsx as r, jsxs as n, Fragment as t } from "react/jsx-runtime";
import { c as v } from "../chunks/cx-CcykAxZN.js";
import { MgrBadge as f } from "./MgrBadge.js";
import { MgrButton as y } from "./MgrButton.js";
import { MgrState as S } from "./MgrState.js";
function k({
  sessions: a,
  revoking: c = null,
  canRevoke: m = !0,
  state: i = "ready",
  error: d = null,
  locale: o,
  onRevoke: h,
  onStateAction: _,
  className: p,
  ...g
}) {
  const s = i === "ready" && a.length === 0 ? "empty" : i, u = new Intl.DateTimeFormat(o, { dateStyle: "medium", timeStyle: "short" }), N = (e) => {
    const l = new Date(e);
    return Number.isNaN(l.getTime()) ? e : u.format(l);
  };
  return /* @__PURE__ */ r("div", { className: v("mgr-sessions", p), ...g, children: s !== "ready" ? /* @__PURE__ */ r(S, { variant: s, error: d, dense: !0, onAction: _ }) : /* @__PURE__ */ r("ul", { className: "mgr-sessions__list", children: a.map((e) => /* @__PURE__ */ n("li", { className: "mgr-sessions__row", children: [
    /* @__PURE__ */ n("div", { className: "mgr-sessions__where", children: [
      /* @__PURE__ */ n("p", { className: "mgr-sessions__device", children: [
        e.device,
        e.current ? /* @__PURE__ */ r(f, { tone: "info", children: "This device" }) : null
      ] }),
      /* @__PURE__ */ n("p", { className: "mgr-sessions__detail", children: [
        e.browser ? /* @__PURE__ */ r("span", { children: e.browser }) : null,
        e.os ? /* @__PURE__ */ r("span", { className: "mgr-sessions__sep", "aria-hidden": "true", children: "·" }) : null,
        e.os ? /* @__PURE__ */ r("span", { children: e.os }) : null,
        e.ip ? /* @__PURE__ */ n(t, { children: [
          /* @__PURE__ */ r("span", { className: "mgr-sessions__sep", "aria-hidden": "true", children: "·" }),
          /* @__PURE__ */ r("span", { className: "mgr-sessions__mono", children: e.ip })
        ] }) : null,
        e.location ? /* @__PURE__ */ n(t, { children: [
          /* @__PURE__ */ r("span", { className: "mgr-sessions__sep", "aria-hidden": "true", children: "·" }),
          /* @__PURE__ */ r("span", { children: e.location })
        ] }) : null
      ] })
    ] }),
    /* @__PURE__ */ r("p", { className: "mgr-sessions__seen", children: /* @__PURE__ */ n("time", { dateTime: e.lastSeen, children: [
      "Last active ",
      N(e.lastSeen)
    ] }) }),
    /* @__PURE__ */ r("div", { className: "mgr-sessions__action", children: m && !e.current ? /* @__PURE__ */ r(
      y,
      {
        variant: "secondary",
        size: "sm",
        loading: c === e.id,
        "aria-label": `Revoke the session on ${e.device}`,
        onClick: () => h?.(e.id),
        children: "Revoke"
      }
    ) : e.current ? /* @__PURE__ */ r("span", { className: "mgr-sessions__hint", children: "Sign out to end this one" }) : /* @__PURE__ */ r("span", { className: "mgr-sessions__hint", children: "Read only" }) })
  ] }, e.id)) }) });
}
export {
  k as MgrSessionList
};
