import React, { Suspense } from "react";
import Image from "next/image";
import type { Metadata } from "next";
import AxInquireButton from "@/app/subs/ax/components/AxInquireButton";
import Diagnosis from "@/app/subs/ax/diagnosis/Diagnosis";
import { diagnosisMetadata } from "@/app/subs/ax/segmentMetadata";
import { generateSubdomainPath } from "@/src/path";
import { SUB_DOMAIN } from "@/src/constants";
import s from "@/app/subs/ax/diagnosis/Diagnosis.module.scss";

export const metadata: Metadata = diagnosisMetadata();

const href = (path: string) => generateSubdomainPath(path, SUB_DOMAIN.ax);

/** AX 자가진단. 문항 정본은 WS `프로젝트/AX서비스/AX자가진단_문항_프루퍼톤_v0.2_20261130.md` */
export default function Page() {
  return (
    <div className={s.page}>
      <header className={s.header}>
        <a className={s.brand} href={href("/")} aria-label="proofer AX 홈">
          <Image
            src="/assets/images/branding.svg"
            alt=""
            width={20}
            height={21}
            priority
          />
          <span>AX</span>
        </a>
        <span className={s.headLabel}>AX 자가진단</span>
        <AxInquireButton className={s.headCta} spot="ax-diagnosis-header">
          무료상담 신청
        </AxInquireButton>
      </header>
      <main className={s.main}>
        <Suspense fallback={null}>
          <Diagnosis />
        </Suspense>
      </main>
      <footer className={s.footer}>
        <span>프루퍼 주식회사, 대표 임한솔, 임덕만</span>
        <span>사업자등록번호 337-81-03650</span>
        <span>info@proofer.tech</span>
        <a href="https://proofer.tech/docs/privacy">
          <b>개인정보 처리방침</b>
        </a>
      </footer>
    </div>
  );
}
