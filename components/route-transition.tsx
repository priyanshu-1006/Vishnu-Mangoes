"use client";

import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ComponentProps, type ReactNode } from "react";
import { Picture } from "./photo";

type Passage = { source: string; target: string; started: number; hold: number };
const PassageContext = createContext<(href: string) => void>(() => {});

function createPassage(source: string, target: string): Passage {
  const quiet = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return { source, target, started: performance.now(), hold: quiet ? 180 : 760 };
}

function MangoLoader() {
  return (
    <div className="route-loader" data-route-loader>
      <div className="route-loader-card">
        <div className="route-loader-scene" aria-hidden="true">
          <Picture className="route-loader-tree" photo={{ src: "/images/transition/mango-tree.webp", alt: "" }} width={240} height={240} sizes="158px" eager />
          <span className="route-fruit route-fruit-first" />
          <span className="route-fruit route-fruit-second" />
          <span className="route-fruit route-fruit-third" />
        </div>
        <p className="route-loader-message" aria-hidden="true">Opening the next page…</p>
        <div className="route-satisfaction" aria-hidden="true">
          <span>Satisfaction level</span>
          <div className="route-satisfaction-track"><div className="route-satisfaction-fill" /></div>
        </div>
      </div>
    </div>
  );
}

export function RouteTransitionProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const previousPath = useRef(pathname);
  const [passage, setPassage] = useState<Passage | null>(null);

  const start = useCallback((href: string) => {
    const next = new URL(href, window.location.href);
    const source = previousPath.current;
    if (next.origin !== window.location.origin || next.pathname === source) return;
    setPassage(createPassage(source, next.pathname));
  }, []);

  useEffect(() => {
    const navigateBackOrForward = () => start(window.location.href);
    window.addEventListener("popstate", navigateBackOrForward, true);
    return () => window.removeEventListener("popstate", navigateBackOrForward, true);
  }, [start]);

  useEffect(() => {
    const source = previousPath.current;
    previousPath.current = pathname;
    if (source === pathname) return;
    const next = createPassage(source, pathname);
    queueMicrotask(() => setPassage((current) => current ?? next));
  }, [pathname]);

  useEffect(() => {
    if (!passage) return;
    const committed = pathname === passage.target || pathname !== passage.source;
    const delay = committed ? Math.max(0, passage.hold - (performance.now() - passage.started)) : 5000;
    const timer = window.setTimeout(() => setPassage((current) => current === passage ? null : current), delay);
    return () => window.clearTimeout(timer);
  }, [passage, pathname]);

  return (
    <PassageContext.Provider value={start}>
      {children}
      <p className="sr-only" aria-live="polite" aria-atomic="true">{passage ? "Opening the next page…" : ""}</p>
      {passage && <MangoLoader key={passage.started} />}
    </PassageContext.Provider>
  );
}

export function useRouteTransition() {
  return useContext(PassageContext);
}

type LinkProps = Omit<ComponentProps<typeof NextLink>, "href" | "onNavigate"> & { href: string };

export function RouteLink({ href, ...props }: LinkProps) {
  const start = useRouteTransition();
  return <NextLink {...props} href={href} onNavigate={() => start(href)} />;
}
