"use client";

import type { ReactNode } from "react";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ToastProvider } from "@/components/Toast";
import { SmoothScroll } from "@/components/SmoothScroll";
import { KonamiLab } from "@/components/KonamiLab";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <SmoothScroll>
        <ToastProvider>
          {children}
          <KonamiLab />
        </ToastProvider>
      </SmoothScroll>
    </ThemeProvider>
  );
}
