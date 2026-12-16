import { useContext as t, createContext as d } from "react";
const n = d(null);
function l(i) {
  const e = t(n);
  return {
    present: e !== null,
    id: e?.id ?? i,
    describedBy: e?.describedBy,
    invalid: e?.invalid ?? !1,
    required: e?.required ?? !1
  };
}
export {
  n as F,
  l as u
};
//# sourceMappingURL=field-DMYDqTvq.js.map
