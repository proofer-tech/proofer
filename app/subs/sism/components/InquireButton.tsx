"use client";

import React from "react";
import { openQuiry } from "@/src/hooks/quiry";

interface InquireButtonProps {
  className?: string;
  children: React.ReactNode;
  /** 대화에 남는 누른 자리 이름 */
  spot?: string;
}

/** "무료상담 신청" 버튼. quiry 상담창을 연다(docs/sism-home-spec.md 5절). */
export default function InquireButton({
  className,
  children,
  spot = "sism-inquire",
}: InquireButtonProps) {
  return (
    <button type="button" className={className} onClick={() => openQuiry(spot)}>
      {children}
    </button>
  );
}
