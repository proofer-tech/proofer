"use client";

import React from "react";
import { openQuiry } from "@/src/hooks/quiry";

interface AxInquireButtonProps {
  className?: string;
  children: React.ReactNode;
  /** 대화에 남는 누른 자리 이름 */
  spot?: string;
  style?: React.CSSProperties;
}

/** "무료 AX 상담" 버튼. quiry 상담창을 연다(Tally 아님). */
export default function AxInquireButton({
  className,
  children,
  spot = "ax-inquire",
  style,
}: AxInquireButtonProps) {
  return (
    <button
      type="button"
      className={className}
      style={style}
      onClick={() => openQuiry(spot)}
    >
      {children}
    </button>
  );
}
