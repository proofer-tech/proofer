"use client";

import React, { useEffect, useRef, useState } from "react";

const TERM_ORIGIN = "https://term.quiry.me";
const ITEM = "proofer/f3e507f9-d8ed-4156-842f-fdd8ee9591d8";

// 개인정보 처리방침 본문은 quiry 약관과 동의가 단일 원본이다. iframe 이 매번 quiry 에서 직접 받으므로
// quiry 에서 새 버전을 배포해도 이 저장소를 재배포할 필요가 없다.
export default function PrivacyEmbed({ ver }: { ver?: string }) {
  const ref = useRef<HTMLIFrameElement>(null);
  const [h, setH] = useState<number | null>(null);
  const path = ver ? `${ITEM}/${ver}` : ITEM;

  useEffect(() => {
    const onMsg = (e: MessageEvent) => {
      if (e.origin !== TERM_ORIGIN) return;
      if (e.source !== ref.current?.contentWindow) return;
      const d = e.data;
      if (d?.quiry === true && d.type === "term-height" && Number.isFinite(d.h))
        setH(Math.ceil(d.h));
    };
    window.addEventListener("message", onMsg);
    // 하이드레이션이 iframe 의 첫 높이 메시지보다 늦으면 그 메시지를 놓친다. 수신 준비 뒤 한 번 다시 불러 첫 메시지를 받는다.
    // ponytail: 이중 로드. quiry 가 높이를 다시 보내는 요청 메시지를 지원하면 그것으로 대체
    const w = ref.current?.contentWindow;
    if (w) w.location.replace(ref.current!.src);
    return () => window.removeEventListener("message", onMsg);
  }, []);

  return (
    <div className="mx-auto w-full min-w-0 max-w-[1184px] px-4">
      <div className="flex min-w-0 flex-col gap-4 py-8">
        <h1 className="text-4xl font-bold">개인정보 처리방침</h1>
        <p className="text-sm">
          <a
            href={`${TERM_ORIGIN}/${path}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 underline"
          >
            quiry 공개 페이지에서 보기 (이전 판 포함)
          </a>
        </p>
        <iframe
          ref={ref}
          src={`${TERM_ORIGIN}/${path}?embed=inline`}
          title="개인정보 처리방침"
          scrolling="no"
          className="w-full border-0"
          style={{ height: h ?? "80vh" }}
        />
      </div>
    </div>
  );
}
