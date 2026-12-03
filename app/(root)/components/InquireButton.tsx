"use client";

import React from "react";
import { openInquireForm } from "@/src/hooks/quiry";

interface InquireButtonProps {
  className?: string;
  children: React.ReactNode;
  style?: React.CSSProperties;
}

/** "무료상담 신청" 버튼. quiry 문의 폼을 연다. */
export default function InquireButton({
  className,
  children,
  style,
}: InquireButtonProps) {
  return (
    <button
      type="button"
      className={className}
      style={style}
      onClick={() => openInquireForm()}
    >
      {children}
    </button>
  );
}
