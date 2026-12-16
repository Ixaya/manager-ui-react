import { useContext as d, createContext as t } from "react";
const i = t(null), l = i.Provider;
function o(r) {
  const e = d(i);
  return {
    present: e !== null,
    id: e?.id ?? r,
    describedBy: e?.describedBy,
    invalid: e?.invalid ?? !1,
    required: e?.required ?? !1
  };
}
export {
  l as F,
  o as u
};
