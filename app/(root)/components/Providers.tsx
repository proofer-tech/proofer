"use client";

import React from "react";
import TallyContext from "@/src/contexts/TallyContext";
import useTallyInquireForm from "@/src/hooks/tally";
import QuiryWidget from "@/src/components/QuiryWidget";

export default function Providers({ children }: { children: React.ReactNode }) {
  const tallyInquireForm = useTallyInquireForm({});

  return (
    <>
      <TallyContext.Provider value={tallyInquireForm}>
        {children}
      </TallyContext.Provider>
      <QuiryWidget widget="proofer" />
    </>
  );
}
