"use client";

import { useLenis } from "lenis/react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function HowItWorksButton() {
  const lenis = useLenis();

  const smoothScroll = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    lenis?.scrollTo("#how-it-works", { duration: 0.9 });
  };

  return (
    <Button
      variant="outline"
      render={<Link href="#how-it-works" onClick={smoothScroll} />}
      nativeButton={false}
      className="p-5"
    >
      How it works
    </Button>
  );
}
