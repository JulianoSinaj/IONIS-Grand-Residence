"use client";

/**
 * The veil and the hero are separate components that share one moment: the
 * curtain parting. The veil calls `signal()`; anything waiting on it starts.
 */
type Listener = () => void;

let parted = false;
const waiting = new Set<Listener>();

export const opening = {
  get parted() {
    return parted;
  },
  /** True once the stylesheet has cleared a veil whose scripts came too late. */
  late: () => performance.now() > 5500,
  signal() {
    parted = true;
    const ready = [...waiting];
    waiting.clear();
    for (const run of ready) run();
  },
  onPart(run: Listener): () => void {
    if (parted) {
      run();
      return () => {};
    }
    waiting.add(run);
    return () => {
      waiting.delete(run);
    };
  },
};
