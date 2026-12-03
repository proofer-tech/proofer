"use client";

import Script from "next/script";
import { useEffect } from "react";
import { quiry } from "@/src/hooks/quiry";

const QUIRY_URL = process.env.NEXT_PUBLIC_QUIRY_URL ?? "https://quiry.me";

interface QuiryWidgetProps {
  /** quiry 위젯 키: proofer, ax, blog, sism, withcto */
  widget: string;
  /** false 면 우하단 런처를 숨기고 코드(openQuiry)로만 연다 */
  launcher?: boolean;
}

/**
 * quiry 문의 위젯 로더. 첫 로드에는 압축 2KB 안팎의 로더 하나만 받고,
 * iframe 은 런처에 손이 가거나 openQuiry 가 불릴 때 만든다.
 */
export default function QuiryWidget({
  widget,
  launcher = true,
}: QuiryWidgetProps) {
  // 로더보다 먼저 스텁을 둬서 로드 전에 눌린 상담 버튼도 큐에 쌓인다
  useEffect(() => {
    quiry();
  }, []);

  return (
    <>
      <Script
        id="quiry-form"
        src={`${QUIRY_URL}/m/form.js`}
        strategy="lazyOnload"
      />
      <Script
        id="quiry-loader"
        src={`${QUIRY_URL}/w.js`}
        strategy="lazyOnload"
        data-workspace="proofer"
        data-widget={widget}
        {...(launcher ? {} : { "data-launcher": "false" })}
      />
    </>
  );
}
