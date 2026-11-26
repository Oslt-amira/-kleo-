"use client";

import { useEffect } from "react";

/** Adds small, context-aware responses to the custom pointer. */
export default function EditorialCursor() {
  useEffect(() => {
    const cursor = document.querySelector<HTMLElement>(".editorial-cursor");
    if (!cursor || window.matchMedia("(pointer: coarse)").matches) return;

    const handleMove = (event: PointerEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      const interactive = target?.closest("a, button, input, textarea, select, [role='button']");
      const text = target?.closest("h1, h2, h3, h4, h5, h6, p, blockquote, li, label, .editorial-copy, .editorial-heading");
      cursor.classList.toggle("is-interactive", Boolean(interactive));
      cursor.classList.toggle("is-text", !interactive && Boolean(text));
    };
    const handleDown = () => cursor.classList.add("is-pressed");
    const handleUp = () => cursor.classList.remove("is-pressed");

    window.addEventListener("pointermove", handleMove);
    window.addEventListener("pointerdown", handleDown);
    window.addEventListener("pointerup", handleUp);
    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerdown", handleDown);
      window.removeEventListener("pointerup", handleUp);
    };
  }, []);

  return null;
}
