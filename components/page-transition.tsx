"use client";

import * as React from "react";
import { usePathname } from "next/navigation";

export function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <div key={usePathname()} className="page-in w-full flex flex-col">
      {children}
    </div>
  );
}
