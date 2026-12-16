import { useId as c, useState as i, useCallback as f } from "react";
function m() {
  return `mgr-${c().replace(/[^a-zA-Z0-9_-]/g, "")}`;
}
function p(t, s, a) {
  const [n, o] = i(s), e = t !== void 0, u = e ? t : n, l = f(
    (r) => {
      e || o(r), a?.(r);
    },
    [e, a]
  );
  return [u, l];
}
export {
  p as a,
  m as u
};
