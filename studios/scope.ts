export function createStudioContext(root: HTMLElement) {
  const document = root.ownerDocument;
  const lifetime = new AbortController();
  const cleanups: (() => void)[] = [];
  const scope = {
    querySelector: root.querySelector.bind(root),
    querySelectorAll: root.querySelectorAll.bind(root),
    getElementById: (id: string) =>
      root.querySelector<HTMLElement>("#" + CSS.escape(id)),
    createElement: document.createElement.bind(document),
    get activeElement() {
      return document.activeElement;
    },
    get hidden() {
      return document.hidden;
    },
  };
  const stop = () => {
    if (lifetime.signal.aborted) return;
    lifetime.abort();
    for (const cleanup of cleanups.splice(0)) cleanup();
  };
  window.addEventListener(
    "pagehide",
    (event) => {
      // A page in the browser's back-forward cache must remain usable when restored.
      if (!event.persisted) stop();
    },
    { signal: lifetime.signal },
  );
  return {
    context: {
      document: scope,
      asset: (path: string) =>
        (process.env.NEXT_PUBLIC_PORTFOLIO_BASE_PATH || "") + path,
      onLeave: (cleanup: () => void) => cleanups.push(cleanup),
      onVisibility: (handler: EventListener) =>
        document.addEventListener("visibilitychange", handler, {
          signal: lifetime.signal,
        }),
    },
    stop,
  };
}
export type StudioContext = ReturnType<typeof createStudioContext>["context"];
