import { jsxs as c, jsx as r } from "react/jsx-runtime";
import { useState as L, useRef as R } from "react";
import { c as x } from "../chunks/cx-CcykAxZN.js";
import { u as T } from "../chunks/field-D0kr0Aqx.js";
import { u as E } from "../chunks/state-D-mntTxf.js";
function O(a) {
  return a < 1024 ? `${a} B` : a < 1024 * 1024 ? `${Math.round(a / 1024)} kB` : `${(a / (1024 * 1024)).toFixed(1)} MB`;
}
function H({
  id: a,
  accept: h,
  multiple: z = !1,
  maxSizeMb: g = 10,
  disabled: _ = !1,
  invalid: C = !1,
  hint: v = "",
  browseLabel: M = "browse",
  onChange: b,
  onReject: w,
  className: W,
  ...y
}) {
  const u = E(), o = T(`${u}-upload`), I = a ?? o.id, N = C || o.invalid, [p, $] = L([]), [A, m] = L(!1), f = R(null), k = (h ?? "").split(",").map((e) => e.trim()).filter(Boolean), F = (e) => k.length === 0 ? !0 : k.some((t) => t.startsWith(".") ? e.name.toLowerCase().endsWith(t.toLowerCase()) : t.endsWith("/*") ? e.type.startsWith(t.slice(0, -1)) : e.type === t), j = (e) => {
    if (!e || _) return;
    const t = Array.from(e), s = [], l = [], d = [...p];
    for (const n of t) {
      if (n.size > g * 1024 * 1024) {
        const i = { file: n, status: "rejected", reason: `Larger than ${g} MB` };
        l.push(i), d.push(i);
        continue;
      }
      if (!F(n)) {
        const i = { file: n, status: "rejected", reason: "Not an accepted file type" };
        l.push(i), d.push(i);
        continue;
      }
      s.push(n), d.push({ file: n, status: "ready" });
    }
    $(d), l.length > 0 && w?.(l), s.length > 0 && b?.(s);
  }, B = p.filter((e) => e.status === "ready"), D = p.filter((e) => e.status === "rejected");
  return /* @__PURE__ */ c("div", { className: x("mgr-upload", W), ...y, children: [
    /* @__PURE__ */ c(
      "div",
      {
        className: x(
          "mgr-upload__zone",
          N && "mgr-upload__zone--invalid",
          A && "mgr-upload__zone--dragging"
        ),
        onDragOver: (e) => {
          e.preventDefault(), m(!0);
        },
        onDragLeave: (e) => {
          e.preventDefault(), m(!1);
        },
        onDrop: (e) => {
          e.preventDefault(), m(!1), j(e.dataTransfer?.files ?? null);
        },
        children: [
          /* @__PURE__ */ r(
            "input",
            {
              ref: f,
              id: I,
              className: "mgr-upload__input",
              type: "file",
              accept: h,
              multiple: z,
              disabled: _,
              "aria-invalid": N || void 0,
              "aria-labelledby": o.present ? void 0 : `${u}-title`,
              "aria-describedby": o.describedBy,
              onChange: (e) => {
                j(e.target.files), f.current && (f.current.value = "");
              }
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
          /* @__PURE__ */ c("p", { id: `${u}-title`, className: "mgr-upload__title", children: [
            "Drop files here, or ",
            /* @__PURE__ */ r("span", { className: "mgr-upload__browse", children: M })
          ] }),
          v ? /* @__PURE__ */ r("p", { className: "mgr-upload__hint", children: v }) : null
        ]
      }
    ),
    B.length > 0 ? /* @__PURE__ */ r("ul", { className: "mgr-upload__list", children: B.map((e) => /* @__PURE__ */ c("li", { className: "mgr-upload__item", children: [
      /* @__PURE__ */ r("span", { className: "mgr-upload__name", children: e.file.name }),
      /* @__PURE__ */ r("span", { className: "mgr-upload__size", children: O(e.file.size) }),
      /* @__PURE__ */ r(
        "button",
        {
          className: "mgr-upload__remove",
          type: "button",
          "aria-label": `Remove ${e.file.name}`,
          onClick: () => $((t) => t.filter((s) => s !== e)),
          children: /* @__PURE__ */ r("svg", { viewBox: "0 0 16 16", "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ r(
            "path",
            {
              d: "M4.5 4.5 11.5 11.5M11.5 4.5 4.5 11.5",
              fill: "none",
              stroke: "currentColor",
              strokeWidth: "1.5",
              strokeLinecap: "round"
            }
          ) })
        }
      )
    ] }, `${e.file.name}-${e.file.size}`)) }) : null,
    D.length > 0 ? /* @__PURE__ */ r("p", { className: "mgr-error", role: "alert", children: D.map((e) => `${e.file.name}: ${e.reason}`).join(". ") }) : null
  ] });
}
export {
  H as MgrUpload
};
