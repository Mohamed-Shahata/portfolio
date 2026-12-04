"use client";

import { useCallback, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { X } from "lucide-react";

export function Lightbox({
  src,
  alt,
  onClose,
}: {
  src: string;
  alt: string;
  onClose: () => void;
}) {
  const onCloseRef = useRef(onClose);
  const historyIdRef = useRef<string | null>(null);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  const requestClose = useCallback(() => {
    if (
      historyIdRef.current &&
      window.history.state?.__lightboxId === historyIdRef.current
    ) {
      window.history.back();
    } else {
      onCloseRef.current();
    }
  }, []);

  useEffect(() => {
    if (
      !historyIdRef.current ||
      window.history.state?.__lightboxId !== historyIdRef.current
    ) {
      const id = Math.random().toString(36).slice(2);
      historyIdRef.current = id;
      window.history.pushState(
        { ...(window.history.state ?? {}), __lightboxId: id },
        "",
      );
    }

    const handlePopState = () => {
      historyIdRef.current = null;
      onCloseRef.current();
    };

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        requestClose();
      }
    };

    window.addEventListener("popstate", handlePopState);
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("popstate", handlePopState);
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [requestClose]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={alt}
      className="fixed inset-0 z-100 flex items-center justify-center bg-background/90 p-4 backdrop-blur-sm sm:p-6"
      onClick={requestClose}
    >
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          requestClose();
        }}
        aria-label="Close"
        className="absolute end-4 top-4 z-10 flex size-11 cursor-pointer items-center justify-center rounded-full border border-border bg-surface text-foreground shadow-lg transition-colors hover:text-accent sm:end-5 sm:top-5"
      >
        <X className="size-5" />
      </button>

      <Image
        src={src}
        alt={alt}
        width={1600}
        height={1000}
        sizes="95vw"
        priority
        onClick={(e) => e.stopPropagation()}
        className="max-h-[85dvh] h-auto w-auto max-w-full rounded-xl object-contain shadow-2xl"
      />
    </div>,
    document.body,
  );
}
