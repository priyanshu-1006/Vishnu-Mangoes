"use client";

import type { ComponentProps } from "react";
import { RouteLink } from "./route-transition";

export function SpotlightLink({ className, ...props }: ComponentProps<typeof RouteLink>) {
  return (
    <RouteLink
      {...props}
      className={`spotlight-link ${className ?? ""}`}
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse") return;
        const link = event.currentTarget;
        const bounds = link.getBoundingClientRect();
        link.style.setProperty("--spotlight-x", `${event.clientX - bounds.left}px`);
        link.style.setProperty("--spotlight-y", `${event.clientY - bounds.top}px`);
      }}
    />
  );
}
