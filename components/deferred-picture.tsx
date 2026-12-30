"use client";

import { useEffect, useRef, useState } from "react";
import { Picture, type PictureProps } from "./photo";

export function DeferredPicture({ className, ...props }: Omit<PictureProps, "priority" | "eager" | "onSettled">) {
  const target = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    const frame = target.current;
    if (!frame) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setVisible(true);
      observer.disconnect();
    }, { rootMargin: "48px 0px" });
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={target} className={`picture-frame deferred-picture ${className ?? ""}`}>
      {visible && <Picture {...props} onSettled={() => setSettled(true)} />}
      <noscript><Picture {...props} /></noscript>
      {!settled && <span className="skeleton media-skeleton" aria-hidden="true" />}
    </div>
  );
}
