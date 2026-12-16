import { jsx as r, jsxs as n, Fragment as i } from "react/jsx-runtime";
import { MgrBadge as N } from "./MgrBadge.js";
import { MgrButton as v } from "./MgrButton.js";
import { MgrState as f } from "./MgrState.js";
/* empty css                       */
function T({
  sessions: a,
  revoking: c = null,
  canRevoke: d = !0,
  state: s = "ready",
  error: m = null,
  locale: o,
  onRevoke: h,
  onStateAction: _,
  className: p
}) {
  const t = s === "ready" && a.length === 0 ? "empty" : s, g = new Intl.DateTimeFormat(o, { dateStyle: "medium", timeStyle: "short" });
  function u(e) {
    const l = new Date(e);
    return Number.isNaN(l.getTime()) ? e : g.format(l);
  }
  return /* @__PURE__ */ r("div", { className: ["mgr-sessions", p].filter(Boolean).join(" "), children: t !== "ready" ? /* @__PURE__ */ r(f, { variant: t, error: m, dense: !0, onAction: _ }) : /* @__PURE__ */ r("ul", { className: "mgr-sessions__list", children: a.map((e) => /* @__PURE__ */ n("li", { className: "mgr-sessions__row", children: [
    /* @__PURE__ */ n("div", { className: "mgr-sessions__where", children: [
      /* @__PURE__ */ n("p", { className: "mgr-sessions__device", children: [
        e.device,
        e.current && /* @__PURE__ */ r(N, { tone: "info", children: "This device" })
      ] }),
      /* @__PURE__ */ n("p", { className: "mgr-sessions__detail", children: [
        e.browser && /* @__PURE__ */ r("span", { children: e.browser }),
        e.os && /* @__PURE__ */ n(i, { children: [
          /* @__PURE__ */ r("span", { className: "mgr-sessions__sep", "aria-hidden": "true", children: "·" }),
          /* @__PURE__ */ r("span", { children: e.os })
        ] }),
        e.ip && /* @__PURE__ */ n(i, { children: [
          /* @__PURE__ */ r("span", { className: "mgr-sessions__sep", "aria-hidden": "true", children: "·" }),
          /* @__PURE__ */ r("span", { className: "mgr-sessions__mono", children: e.ip })
        ] }),
        e.location && /* @__PURE__ */ n(i, { children: [
          /* @__PURE__ */ r("span", { className: "mgr-sessions__sep", "aria-hidden": "true", children: "·" }),
          /* @__PURE__ */ r("span", { children: e.location })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ r("p", { className: "mgr-sessions__seen", children: /* @__PURE__ */ n("time", { dateTime: e.lastSeen, children: [
      "Last active ",
      u(e.lastSeen)
    ] }) }),
    /* @__PURE__ */ r("div", { className: "mgr-sessions__action", children: d && !e.current ? /* @__PURE__ */ r(
      v,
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
  T as MgrSessionList
};
//# sourceMappingURL=MgrSessionList.js.map
