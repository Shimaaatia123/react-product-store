import { useCallback, useSyncExternalStore } from "react";

const KEY = "ps-favourites";
const listeners = new Set();
let cache = null;

function read() {
  try {
    const raw = window.localStorage.getItem(KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((n) => Number.isInteger(n)) : [];
  } catch (err) {
    return [];
  }
}

function getSnapshot() {
  if (cache === null) cache = read();
  return cache;
}

function write(next) {
  cache = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch (err) {
    // storage can be blocked: the list still works until the page closes
  }
  listeners.forEach((listener) => listener());
}

function subscribe(callback) {
  listeners.add(callback);
  const onStorage = (event) => {
    if (event.key === KEY || event.key === null) {
      cache = read();
      callback();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

export default function useFavourites() {
  const ids = useSyncExternalStore(subscribe, getSnapshot);

  const isFavourite = useCallback((id) => ids.includes(id), [ids]);

  const toggle = useCallback((id) => {
    const current = getSnapshot();
    write(current.includes(id) ? current.filter((x) => x !== id) : [...current, id]);
  }, []);

  const clear = useCallback(() => write([]), []);

  return { ids, count: ids.length, isFavourite, toggle, clear };
}