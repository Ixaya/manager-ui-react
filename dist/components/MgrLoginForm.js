import { jsxs as t, jsx as r } from "react/jsx-runtime";
import { useState as s } from "react";
import { MgrButton as i } from "./MgrButton.js";
import { MgrCheckbox as F } from "./MgrCheckbox.js";
import { MgrFormField as h } from "./MgrFormField.js";
import { MgrInput as f } from "./MgrInput.js";
import { MgrState as j } from "./MgrState.js";
/* empty css                       */
function U({
  title: w = "Sign in",
  submitLabel: b = "Sign in",
  loading: o = !1,
  error: m = null,
  notice: c = "",
  ssoProviders: d = [],
  passkeyEnabled: u = !1,
  rememberLabel: _ = "Keep me signed in on this device",
  onSubmit: y,
  onSso: v,
  onPasskey: k,
  className: M
}) {
  const [a, l] = s({ email: "", password: "", remember: !0 }), [p, N] = s({ email: null, password: null }), [g, x] = s(!1), C = u || d.length > 0;
  function S() {
    const e = a.email.trim() === "" ? "Enter the email address you use for Manager." : a.email.includes("@") ? null : "That address has no @: check it and try again.", n = a.password === "" ? "Enter your password." : null;
    return N({ email: e, password: n }), e === null && n === null;
  }
  function E() {
    x(!0), S() && y?.({ email: a.email.trim(), password: a.password, remember: a.remember });
  }
  return /* @__PURE__ */ t("div", { className: ["mgr-login", M].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ r("h2", { className: "mgr-login__title", children: w }),
    c && /* @__PURE__ */ r("p", { className: "mgr-login__notice", children: c }),
    m && /* @__PURE__ */ r(j, { variant: "error", error: m, dense: !0, showAction: !1, className: "mgr-login__error" }),
    /* @__PURE__ */ t(
      "form",
      {
        className: "mgr-login__form",
        noValidate: !0,
        onSubmit: (e) => {
          e.preventDefault(), E();
        },
        children: [
          /* @__PURE__ */ r(h, { label: "Email", error: g ? p.email : null, children: /* @__PURE__ */ r(
            f,
            {
              value: a.email,
              onChange: (e) => l((n) => ({ ...n, email: e })),
              type: "email",
              name: "email",
              autocomplete: "username",
              inputMode: "email",
              placeholder: "you@example.com"
            }
          ) }),
          /* @__PURE__ */ r(h, { label: "Password", error: g ? p.password : null, children: /* @__PURE__ */ r(
            f,
            {
              value: a.password,
              onChange: (e) => l((n) => ({ ...n, password: e })),
              type: "password",
              name: "password",
              autocomplete: "current-password",
              placeholder: "Your password"
            }
          ) }),
          /* @__PURE__ */ r(F, { checked: a.remember, onChange: (e) => l((n) => ({ ...n, remember: e })), children: _ }),
          /* @__PURE__ */ r(i, { type: "submit", block: !0, loading: o, children: o ? "Signing in" : b })
        ]
      }
    ),
    C && /* @__PURE__ */ t("div", { className: "mgr-login__alternatives", children: [
      /* @__PURE__ */ r("p", { className: "mgr-login__or", children: "or" }),
      u && /* @__PURE__ */ r(i, { variant: "secondary", block: !0, type: "button", disabled: o, onClick: () => k?.(), children: "Use a passkey" }),
      d.map((e) => /* @__PURE__ */ t(
        i,
        {
          variant: "secondary",
          block: !0,
          type: "button",
          disabled: o,
          onClick: () => v?.(e.id),
          children: [
            "Continue with ",
            e.label
          ]
        },
        e.id
      ))
    ] }),
    /* @__PURE__ */ r("p", { className: "mgr-login__legal", children: "Manager never shows your password back and never stores it in the page. Sessions end from the account's security page, one device at a time." })
  ] });
}
export {
  U as MgrLoginForm
};
//# sourceMappingURL=MgrLoginForm.js.map
