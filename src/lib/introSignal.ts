/**
 * The loader announces when it has finished so the hero can start its entrance.
 * Kept as a tiny module-level signal so the two components stay independent.
 */
type Listener = () => void;

let done = false;
const listeners = new Set<Listener>();

export function markIntroDone(): void {
  if (done) return;
  done = true;
  listeners.forEach((listener) => listener());
  listeners.clear();
}

/** Calls back once the intro is done (immediately if it already is). Returns an unsubscribe. */
export function onIntroDone(listener: Listener): () => void {
  if (done) {
    listener();
    return () => {};
  }
  listeners.add(listener);
  return () => listeners.delete(listener);
}
