import { useEffect, useRef, useState } from "react";
const STORAGE_PREFIX = `unovia:`;
function readStored(e, t) {
  try {
    let n = localStorage.getItem(STORAGE_PREFIX + e);
    return n === null ? t : JSON.parse(n);
  } catch {
    return t;
  }
}
export function usePersistentState(e, t) {
  let [n, r] = useState(() => readStored(e, typeof t == `function` ? t() : t)),
    i = useRef(true);
  useEffect(() => {
    if (i.current) {
      i.current = false;
      return;
    }
    try {
      localStorage.setItem(STORAGE_PREFIX + e, JSON.stringify(n));
    } catch {}
  }, [e, n]);
  return [n, r];
}
