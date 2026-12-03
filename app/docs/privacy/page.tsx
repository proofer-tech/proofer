import React from "react";
import LegalPage from "../LegalPage";

export const metadata = { title: "개인정보 처리방침" };

export default function PrivacyPage() {
  return (
    <LegalPage
      title="개인정보 처리방침"
      file="privacy.ko.md"
      edition="2026-12-04"
      effective="2026-12-11"
      // 다음 개정 때 이전 판 파일과 페이지를 더하고 이 목록에 한 줄만 추가한다.
      previous={[{ edition: "2026-11-29", href: "/docs/privacy/2026-11-29" }]}
    />
  );
}
