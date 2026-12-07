import { useState, useEffect } from "react";

function readValue(key, initialValue, validate) {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return initialValue;
    const parsed = JSON.parse(raw);
    if (validate && !validate(parsed)) throw new Error("Unexpected data shape");
    return parsed;
  } catch {
    try { window.localStorage.removeItem(key); } catch { /* storage blocked */ }
    return initialValue;
  }
}

export default function useLocalStorage(key, initialValue, validate) {
  const [value, setValue] = useState(() => readValue(key, initialValue, validate));
  useEffect(() => {
    try { window.localStorage.setItem(key, JSON.stringify(value)); } catch { /* ignore */ }
  }, [key, value]);
  return [value, setValue];
}