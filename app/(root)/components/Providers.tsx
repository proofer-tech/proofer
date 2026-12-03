"use client";

import React from "react";
import QuiryWidget from "@/src/components/QuiryWidget";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <QuiryWidget widget="proofer" />
    </>
  );
}
