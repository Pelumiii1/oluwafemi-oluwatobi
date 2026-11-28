"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { PageLoader } from "./PageLoader";

export function PageTransitions({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const previousPathname = useRef(pathname);
  const [transitionPath, setTransitionPath] = useState(
    () => (pathname === "/" ? null : pathname)
  );

  useEffect(() => {
    if (previousPathname.current === pathname) return;

    previousPathname.current = pathname;
    setTransitionPath(pathname);
  }, [pathname]);

  return (
    <>
      {children}
      {transitionPath && (
        <PageLoader
          key={transitionPath}
          mode="transition"
          onComplete={() => setTransitionPath(null)}
        />
      )}
    </>
  );
}
