"use client";

import { useEffect } from "react";
import { useLanguageStore } from "@/lib/store/language";

export function DirectionProvider({ children }: { children: React.ReactNode }) {
  const { dir } = useLanguageStore();

  useEffect(() => {
    document.documentElement.dir = dir;
    document.documentElement.lang = dir === "rtl" ? "ar" : "en";
  }, [dir]);

  return <>{children}</>;
}
