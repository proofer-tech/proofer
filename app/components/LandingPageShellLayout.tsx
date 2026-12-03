"use client";
import LandingPageShell, {
  LandingPageShellProps,
} from "@/app/components/LandingPageShell";

import { NotReadyYetModal, ServiceEndedModal } from "@/app/components/Modal";
import React, { useCallback, useEffect, useState } from "react";
import Footer from "@/app/components/Footer";
import Header, { HeaderPortal } from "@/app/components/Header";
import QuiryWidget from "@/src/components/QuiryWidget";
import { openInquireForm } from "@/src/hooks/quiry";

function useDisclosure(initial: boolean) {
  const [opened, setOpened] = useState(initial);
  return [
    opened,
    {
      open: useCallback(() => setOpened(true), []),
      close: useCallback(() => setOpened(false), []),
      toggle: useCallback(() => setOpened((o) => !o), []),
    },
  ] as const;
}

function useHash() {
  const [hash, setHash] = useState("");
  useEffect(() => {
    const sync = () => setHash(window.location.hash);
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  return hash;
}

const linkClass = "text-black no-underline";

interface LandingPageShellLayoutProps extends Omit<
  LandingPageShellProps,
  "isNavbarOpened"
> {
  portals: readonly HeaderPortal[];
  logoSrc?: string;
  /** quiry 위젯. widget 기본값 proofer, launcher 가 false 면 런처 없이 코드로만 연다 */
  quiry?: {
    widget?: string;
    launcher?: boolean;
  };
  isServiceEnded?: boolean;
}
export default function LandingPageShellLayout({
  portals,
  children,
  logoSrc = "/assets/images/branding.svg",
  quiry,
  isServiceEnded = false,
  ...props
}: LandingPageShellLayoutProps) {
  const navbarDisclosure = useDisclosure(false);

  const [serviceEndedModalOpened, serviceEndedModal] =
    useDisclosure(isServiceEnded);
  const [notReadyYetModalOpened, notReadyYetModal] = useDisclosure(false);

  const hash = useHash();
  useEffect(() => {
    if (hash) {
      setTimeout(() => {
        const hashAnchor = document.getElementById(hash.replace("#", ""));
        if (hashAnchor !== null) {
          const y = hashAnchor.getBoundingClientRect().top + window.scrollY;
          window.scrollTo({ top: y });
        }
      }, 600);
    }
  }, [hash]);
  return (
    <>
      <LandingPageShell isNavbarOpened={navbarDisclosure[0]} {...props}>
        <Header
          isNavbarOpened={navbarDisclosure[0]}
          portals={portals}
          onBurgerClick={navbarDisclosure[1].toggle}
          onInquireClick={() => openInquireForm()}
          logoSrc={logoSrc}
        />
        <main className="w-full pt-[60px]">
          <div className="h-full w-full">{children}</div>
        </main>
        <footer className="bg-transparent">
          <Footer
            linkGroups={{
              프루퍼: [
                <a key={2} href="https://proofer.tech" className={linkClass}>
                  About 프루퍼
                </a>,
                <span key={1} onClick={() => openInquireForm()}>
                  문의 & 지원
                </span>,
                <a key={3} href="/health" className={linkClass}>
                  서비스 상태보기
                </a>,
              ],
              바로가기: portals.map((portal) => (
                <a key={portal.title} href={portal.href} className={linkClass}>
                  {portal.title}
                </a>
              )),
            }}
          />
        </footer>
      </LandingPageShell>
      <NotReadyYetModal
        isOpened={notReadyYetModalOpened}
        onCloseClick={notReadyYetModal.close}
      />
      <ServiceEndedModal
        isOpened={serviceEndedModalOpened}
        onCloseClick={serviceEndedModal.close}
      />
      <QuiryWidget
        widget={quiry?.widget ?? "proofer"}
        launcher={quiry?.launcher ?? true}
      />
    </>
  );
}
