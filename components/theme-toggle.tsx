"use client";

import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";
import { themeKey } from "@/lib/theme";

const themeChange = "vishnu-theme-change";

function subscribe(notify: () => void) {
  function sync(event: StorageEvent) {
    if (event.key !== themeKey) return;
    document.documentElement.dataset.theme = event.newValue === "light" ? "light" : "dark";
    notify();
  }

  window.addEventListener(themeChange, notify);
  window.addEventListener("storage", sync);
  return () => {
    window.removeEventListener(themeChange, notify);
    window.removeEventListener("storage", sync);
  };
}

function isLight() {
  return document.documentElement.dataset.theme === "light";
}

export function ThemeToggle() {
  const light = useSyncExternalStore(subscribe, isLight, () => false);
  const label = light ? "Switch to dark mode" : "Switch to light mode";

  function toggle() {
    const theme = isLight() ? "dark" : "light";
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem(themeKey, theme);
    } catch {
      // The theme still works for the current visit.
    }
    window.dispatchEvent(new Event(themeChange));
  }

  return (
    <button type="button" className="icon-button theme-toggle" aria-label={label} title={label} onClick={toggle}>
      <Sun className="theme-dark-only" size={22} aria-hidden="true" />
      <Moon className="theme-light-only" size={21} aria-hidden="true" />
    </button>
  );
}
