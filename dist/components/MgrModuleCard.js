import { jsxs as a, jsx as r, Fragment as g } from "react/jsx-runtime";
import { Fragment as N } from "react";
import { c as u } from "../chunks/cx-CcykAxZN.js";
import { MgrBadge as f } from "./MgrBadge.js";
import { MgrButton as l } from "./MgrButton.js";
const v = {
  enabled: "success",
  disabled: "neutral",
  invalid: "danger",
  unchecked: "warning"
};
function M({
  module: e,
  canManage: c = !1,
  busy: t = !1,
  onToggle: d,
  onOpen: m,
  className: o,
  ...h
}) {
  const p = v[e.state] ?? "neutral", n = Object.entries(e.provides ?? {}), s = e.state === "enabled";
  return /* @__PURE__ */ a("article", { className: u("mgr-module", `mgr-module--${e.state}`, o), ...h, children: [
    /* @__PURE__ */ a("header", { className: "mgr-module__head", children: [
      /* @__PURE__ */ a("div", { className: "mgr-module__id", children: [
        /* @__PURE__ */ r("h3", { className: "mgr-module__title", children: e.title }),
        /* @__PURE__ */ a("p", { className: "mgr-module__key", children: [
          /* @__PURE__ */ r("code", { children: e.name }),
          /* @__PURE__ */ r("span", { className: "mgr-module__sep", "aria-hidden": "true", children: "·" }),
          /* @__PURE__ */ a("span", { children: [
            "contract ",
            e.contract
          ] }),
          e.version ? /* @__PURE__ */ a(g, { children: [
            /* @__PURE__ */ r("span", { className: "mgr-module__sep", "aria-hidden": "true", children: "·" }),
            /* @__PURE__ */ r("span", { children: e.version })
          ] }) : null,
          /* @__PURE__ */ r("span", { className: "mgr-module__sep", "aria-hidden": "true", children: "·" }),
          /* @__PURE__ */ r("span", { children: e.license })
        ] })
      ] }),
      /* @__PURE__ */ r(f, { tone: p, dot: !0, children: e.state })
    ] }),
    /* @__PURE__ */ r("p", { className: "mgr-module__description", children: e.description }),
    e.state === "invalid" && e.stateDetail ? /* @__PURE__ */ r("p", { className: "mgr-module__problem", children: e.stateDetail }) : null,
    n.length > 0 ? /* @__PURE__ */ r("dl", { className: "mgr-module__ports", children: n.map(([i, _]) => /* @__PURE__ */ a(N, { children: [
      /* @__PURE__ */ r("dt", { className: "mgr-module__port", children: i }),
      /* @__PURE__ */ r("dd", { className: "mgr-module__connections", children: _.join(", ") })
    ] }, i)) }) : null,
    /* @__PURE__ */ a("footer", { className: "mgr-module__foot", children: [
      e.permission ? /* @__PURE__ */ a("p", { className: "mgr-module__permission", children: [
        "Needs ",
        /* @__PURE__ */ r("code", { children: e.permission })
      ] }) : /* @__PURE__ */ r("p", { className: "mgr-module__permission", children: "No extra permission" }),
      /* @__PURE__ */ a("div", { className: "mgr-module__actions", children: [
        /* @__PURE__ */ r(
          l,
          {
            variant: "ghost",
            size: "sm",
            disabled: e.state === "invalid",
            onClick: () => m?.(e.name),
            children: "Open"
          }
        ),
        c ? /* @__PURE__ */ r(
          l,
          {
            variant: s ? "secondary" : "primary",
            size: "sm",
            loading: t,
            onClick: () => d?.(e.name, !s),
            children: s ? "Disable" : "Enable"
          }
        ) : /* @__PURE__ */ r("p", { className: "mgr-module__readonly", children: "Read only: you cannot change module state." })
      ] })
    ] })
  ] });
}
export {
  M as MgrModuleCard
};
