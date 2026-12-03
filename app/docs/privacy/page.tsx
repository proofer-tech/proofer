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
    />
  );
}
