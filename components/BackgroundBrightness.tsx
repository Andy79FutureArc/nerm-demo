"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Sun } from "lucide-react";
import { BRIGHTNESS_STORAGE_KEY } from "@/lib/background-brightness";

export default function BackgroundBrightness() {
  const [open, setOpen] = useState(false);
  const [brightness, setBrightness] = useState(() =>
    typeof document === "undefined"
      ? 100
      : Math.round(100 * (1 - Number(document.documentElement.style.getPropertyValue("--bg-dim"))))
  );
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const popoverId = useId();
  const sliderId = useId();

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const updateBrightness = (value: number) => {
    const next = Math.max(50, Math.min(100, Math.round(value / 5) * 5));
    setBrightness(next);
    document.documentElement.style.setProperty("--bg-dim", String(1 - next / 100));
    try {
      localStorage.setItem(BRIGHTNESS_STORAGE_KEY, String(next));
    } catch {}
  };

  return (
    <div ref={containerRef} className="brightness-control">
      <button
        ref={buttonRef}
        type="button"
        className="brightness-toggle"
        aria-label="Background brightness"
        aria-expanded={open}
        aria-controls={popoverId}
        onClick={() => setOpen(!open)}
      >
        <Sun className="h-5 w-5" aria-hidden="true" />
      </button>

      {open && (
        <div id={popoverId} className="brightness-popover glass-lite" role="group" aria-label="Background brightness">
          <div className="brightness-heading">
            <label htmlFor={sliderId}>Background brightness</label>
            <output htmlFor={sliderId}>{brightness}%</output>
          </div>
          <input
            id={sliderId}
            className="brightness-slider"
            type="range"
            min={50}
            max={100}
            step={5}
            value={brightness}
            aria-label="Background brightness"
            aria-valuetext={`${brightness}%`}
            onChange={(event) => updateBrightness(Number(event.target.value))}
          />
          <button type="button" className="brightness-reset" onClick={() => updateBrightness(100)}>
            Reset
          </button>
        </div>
      )}
    </div>
  );
}
