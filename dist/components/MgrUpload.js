import { jsxs as d, jsx as r } from "react/jsx-runtime";
import { useState as B, useRef as F } from "react";
import { c as L } from "../chunks/cx-BFx_MIdH.js";
import { u as R } from "../chunks/field-DMYDqTvq.js";
import { u as T } from "../chunks/ids-FY3T39z9.js";
/* empty css                       */
function O(a) {
  return a < 1024 ? `${a} B` : a < 1024 * 1024 ? `${Math.round(a / 1024)} kB` : `${(a / (1024 * 1024)).toFixed(1)} MB`;
}
function J({
  id: a,
  accept: f,
  multiple: M = !1,
  maxSizeMb: h = 10,
  disabled: g = !1,
  invalid: x = !1,
  hint: _ = "",
  browseLabel: z = "browse",
  onChange: b,
  onReject: w,
  className: C
}) {
  const c = T(), i = R(`${c}-upload`), W = a ?? i.id, v = x || i.invalid, [u, N] = B([]), [y, p] = B(!1), m = F(null), $ = (f ?? "").split(",").map((e) => e.trim()).filter(Boolean);
  function I(e) {
    return $.length === 0 ? !0 : $.some((t) => t.startsWith(".") ? e.name.toLowerCase().endsWith(t.toLowerCase()) : t.endsWith("/*") ? e.type.startsWith(t.slice(0, -1)) : e.type === t);
  }
  function k(e) {
    if (!e || g) return;
    const t = [], n = [], l = [...u];
    Array.from(e).forEach((s) => {
      if (s.size > h * 1024 * 1024) {
        const o = { file: s, status: "rejected", reason: `Larger than ${h} MB` };
        n.push(o), l.push(o);
        return;
      }
      if (!I(s)) {
        const o = { file: s, status: "rejected", reason: "Not an accepted file type" };
        n.push(o), l.push(o);
        return;
      }
      t.push(s), l.push({ file: s, status: "ready" });
    }), N(l), n.length > 0 && w?.(n), t.length > 0 && b?.(t);
  }
  function E(e) {
    k(e.target.files), m.current && (m.current.value = "");
  }
  function A(e) {
    p(!1), k(e.dataTransfer?.files ?? null);
  }
  const j = u.filter((e) => e.status === "ready"), D = u.filter((e) => e.status === "rejected");
  return /* @__PURE__ */ d("div", { className: L("mgr-upload", C), children: [
    /* @__PURE__ */ d(
      "div",
      {
        className: L(
          "mgr-upload__zone",
          v && "mgr-upload__zone--invalid",
          y && "mgr-upload__zone--dragging"
        ),
        onDragOver: (e) => {
          e.preventDefault(), p(!0);
        },
        onDragLeave: (e) => {
          e.preventDefault(), p(!1);
        },
        onDrop: (e) => {
          e.preventDefault(), A(e);
        },
        children: [
          /* @__PURE__ */ r(
            "input",
            {
              ref: m,
              id: W,
              className: "mgr-upload__input",
              type: "file",
              accept: f,
              multiple: M,
              disabled: g,
              "aria-invalid": v || void 0,
              "aria-labelledby": i.present ? void 0 : `${c}-title`,
              "aria-describedby": i.describedBy,
              onChange: E
            }
          ),
          /* @__PURE__ */ r("svg", { className: "mgr-upload__mark", viewBox: "0 0 24 24", "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ r(
            "path",
            {
              d: "M12 16V5m0 0L8 9m4-4 4 4M4 16v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2",
              fill: "none",
              stroke: "currentColor",
              strokeWidth: "1.6",
              strokeLinecap: "round",
              strokeLinejoin: "round"
            }
          ) }),
          /* @__PURE__ */ d("p", { id: `${c}-title`, className: "mgr-upload__title", children: [
            "Drop files here, or ",
            /* @__PURE__ */ r("span", { className: "mgr-upload__browse", children: z })
          ] }),
          _ && /* @__PURE__ */ r("p", { className: "mgr-upload__hint", children: _ })
        ]
      }
    ),
    j.length > 0 && /* @__PURE__ */ r("ul", { className: "mgr-upload__list", children: j.map((e) => /* @__PURE__ */ d("li", { className: "mgr-upload__item", children: [
      /* @__PURE__ */ r("span", { className: "mgr-upload__name", children: e.file.name }),
      /* @__PURE__ */ r("span", { className: "mgr-upload__size", children: O(e.file.size) }),
      /* @__PURE__ */ r(
        "button",
        {
          className: "mgr-upload__remove",
          type: "button",
          "aria-label": `Remove ${e.file.name}`,
          onClick: () => N((t) => t.filter((n) => n !== e)),
          children: /* @__PURE__ */ r("svg", { viewBox: "0 0 16 16", "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ r("path", { d: "M4.5 4.5 11.5 11.5M11.5 4.5 4.5 11.5", fill: "none", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" }) })
        }
      )
    ] }, `${e.file.name}-${e.file.size}`)) }),
    D.length > 0 && /* @__PURE__ */ r("p", { className: "mgr-error", role: "alert", children: D.map((e) => `${e.file.name}: ${e.reason}`).join(". ") })
  ] });
}
export {
  J as MgrUpload
};
//# sourceMappingURL=MgrUpload.js.map
