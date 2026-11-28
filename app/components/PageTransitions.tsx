"use client";

import { useEffect, useRef, useState } from "react";
import { PageLoader } from "./PageLoader";

export function PageTransitions({ children }: { children: React.ReactNode }) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [outgoingPage, setOutgoingPage] = useState<{
    id: number;
    html: string;
  } | null>(null);
  const transitionId = useRef(0);

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target;
      if (!(target instanceof Element)) return;

      const link = target.closest("a");
      if (!link || link.target === "_blank") return;

      const destination = new URL(link.href, window.location.href);
      if (
        destination.origin !== window.location.origin ||
        destination.pathname !== "/projects" ||
        window.location.pathname === "/projects"
      ) return;

      const html = contentRef.current?.innerHTML;
      if (html) {
        setOutgoingPage({ id: ++transitionId.current, html });
      }
    };

    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, []);

  return (
    <>
      <div ref={contentRef}>{children}</div>
      {outgoingPage && (
        <PageLoader
          key={outgoingPage.id}
          mode="transition"
          frontPageHtml={outgoingPage.html}
          onComplete={() => setOutgoingPage(null)}
        />
      )}
    </>
  );
}
