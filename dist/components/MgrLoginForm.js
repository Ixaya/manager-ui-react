import { jsxs as t, jsx as e } from "react/jsx-runtime";
import { useState as n } from "react";
import { c as D } from "../chunks/cx-CcykAxZN.js";
import { MgrButton as s } from "./MgrButton.js";
import { MgrCheckbox as I } from "./MgrCheckbox.js";
import { MgrFormField as f } from "./MgrFormField.js";
import { MgrInput as b } from "./MgrInput.js";
import { MgrState as K } from "./MgrState.js";
function z({
  title: w = "Sign in",
  submitLabel: _ = "Sign in",
  loading: a = !1,
  error: i = null,
  notice: m = "",
  ssoProviders: c = [],
  passkeyEnabled: d = !1,
  rememberLabel: y = "Keep me signed in on this device",
  onSubmit: v,
  onSso: k,
  onPasskey: M,
  className: N
}) {
  const [l, S] = n(""), [o, C] = n(""), [u, x] = n(!0), [p, E] = n({
    email: null,
    password: null
  }), [g, A] = n(!1), F = d || c.length > 0, j = () => {
    const r = l.trim() === "" ? "Enter the email address you use for Manager." : l.includes("@") ? null : "That address has no @: check it and try again.", h = o === "" ? "Enter your password." : null;
    return E({ email: r, password: h }), r === null && h === null;
  }, B = (r) => {
    r.preventDefault(), A(!0), j() && v?.({ email: l.trim(), password: o, remember: u });
  };
  return /* @__PURE__ */ t("div", { className: D("mgr-login", N), children: [
    /* @__PURE__ */ e("h2", { className: "mgr-login__title", children: w }),
    m ? /* @__PURE__ */ e("p", { className: "mgr-login__notice", children: m }) : null,
    i ? /* @__PURE__ */ e(K, { variant: "error", error: i, dense: !0, showAction: !1, className: "mgr-login__error" }) : null,
    /* @__PURE__ */ t("form", { className: "mgr-login__form", noValidate: !0, onSubmit: B, children: [
      /* @__PURE__ */ e(f, { label: "Email", error: g ? p.email : null, children: /* @__PURE__ */ e(
        b,
        {
          value: l,
          onChange: S,
          type: "email",
          name: "email",
          autocomplete: "username",
          inputMode: "email",
          placeholder: "you@example.com"
        }
      ) }),
      /* @__PURE__ */ e(f, { label: "Password", error: g ? p.password : null, children: /* @__PURE__ */ e(
        b,
        {
          value: o,
          onChange: C,
          type: "password",
          name: "password",
          autocomplete: "current-password",
          placeholder: "Your password"
        }
      ) }),
      /* @__PURE__ */ e(I, { checked: u, onChange: x, children: y }),
      /* @__PURE__ */ e(s, { type: "submit", block: !0, loading: a, children: a ? "Signing in" : _ })
    ] }),
    F ? /* @__PURE__ */ t("div", { className: "mgr-login__alternatives", children: [
      /* @__PURE__ */ e("p", { className: "mgr-login__or", children: "or" }),
      d ? /* @__PURE__ */ e(s, { variant: "secondary", block: !0, type: "button", disabled: a, onClick: () => M?.(), children: "Use a passkey" }) : null,
      c.map((r) => /* @__PURE__ */ t(
        s,
        {
          variant: "secondary",
          block: !0,
          type: "button",
          disabled: a,
          onClick: () => k?.(r.id),
          children: [
            "Continue with ",
            r.label
          ]
        },
        r.id
      ))
    ] }) : null,
    /* @__PURE__ */ e("p", { className: "mgr-login__legal", children: "Manager never shows your password back and never stores it in the page. Sessions end from the account's security page, one device at a time." })
  ] });
}
export {
  z as MgrLoginForm
};
