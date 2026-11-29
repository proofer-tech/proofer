import React from "react";
import LegalPage from "../LegalPage";

export const metadata = { title: "이용약관" };

export default function TermsOfServicePage() {
  return (
    <LegalPage
      title="웹사이트 이용약관"
      file="terms.ko.md"
      edition="2026-11-29"
      effective="2026-11-30"
    />
  );
}
