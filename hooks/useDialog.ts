"use client";
import { useCallback, useEffect, useRef } from "react";

/** Native dialog owns Escape and the top layer; shared Tab handling and CSS keep focus and scroll contained. */
export function useDialog() {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const open = useCallback((trigger?: HTMLElement | null) => {
    opener.current = trigger ?? (document.activeElement instanceof HTMLElement ? document.activeElement : null);
    dialog.current?.showModal();
  }, []);
  const close = useCallback(() => dialog.current?.close(), []);
  const restoreFocus = useCallback(() => {
    if (opener.current?.isConnected) opener.current.focus({ preventScroll: true });
  }, []);
  useEffect(() => {
    const node = dialog.current;
    const viewport = window.visualViewport;
    const update = () => {
      if (!node || !viewport) return;
      node.style.setProperty("--viewport-height", `${viewport.height}px`);
      node.style.setProperty("--viewport-top", `${viewport.offsetTop}px`);
    };
    const trapTab = (event: KeyboardEvent) => {
      if (event.key !== "Tab" || !node?.open) return;
      const focusable = Array.from(node.querySelectorAll<HTMLElement>('button:not(:disabled), a[href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex="0"]')).filter((element) => element.getClientRects().length > 0);
      const first = focusable[0], last = focusable[focusable.length - 1];
      if (!first || !last) { event.preventDefault(); node.focus(); return; }
      const current = focusable.indexOf(document.activeElement as HTMLElement);
      const next = current < 0 ? (event.shiftKey ? focusable.length - 1 : 0) : (current + (event.shiftKey ? -1 : 1) + focusable.length) % focusable.length;
      event.preventDefault();
      focusable[next].focus();
    };
    node?.addEventListener("keydown", trapTab);
    update();
    viewport?.addEventListener("resize", update);
    viewport?.addEventListener("scroll", update);
    return () => {
      node?.removeEventListener("keydown", trapTab);
      viewport?.removeEventListener("resize", update);
      viewport?.removeEventListener("scroll", update);
      // Removing the native dialog also removes its top-layer entry and CSS lock.
      // Do not close here: React Strict Mode replays effect cleanup on mount.
    };
  }, []);
  return { dialog, open, close, restoreFocus };
}
