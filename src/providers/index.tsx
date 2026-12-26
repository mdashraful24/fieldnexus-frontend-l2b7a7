"use client";

import type { ReactNode } from "react";
import { TooltipProvider } from "@/components/ui/tooltip";
import GoogleAuthProvider from "./google-auth.provider";
import LenisProvider from "./lenis.provider";
import OfflineSyncProvider from "./offline.provider";
import QueryProviders from "./query.provider";

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <LenisProvider>
      <GoogleAuthProvider>
        <QueryProviders>
          <TooltipProvider>
            <OfflineSyncProvider />
            {children}
          </TooltipProvider>
        </QueryProviders>
      </GoogleAuthProvider>
    </LenisProvider>
  );
}
