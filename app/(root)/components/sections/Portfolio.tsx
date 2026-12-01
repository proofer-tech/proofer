import React from "react";
import Image from "next/image";

// 다음 서비스는 이 배열에 한 줄을 더하면 된다. 활동/운영 중이 앞, 준비 중이 뒤로 정렬된다.
type Service = {
  name: string;
  icon: string;
  logo?: boolean;
  status: string;
  live: boolean;
  href?: string;
  desc: string;
};

const SERVICES: Service[] = [
  {
    name: "with CTO:",
    icon: "/assets/images/with-cto/logo.svg",
    status: "활동 중",
    live: true,
    href: "https://with-cto.proofer.tech",
    desc: "CTO들이 고민과 사례를 나누는 커뮤니티입니다.",
  },
  {
    name: "스트림",
    icon: "/assets/images/stream/logo_with_label.png",
    logo: true,
    status: "준비 중",
    live: false,
    desc: "인재 데이터 허브 위에 채용 실무를 자동화하는 AX 솔루션.",
  },
  {
    name: "dira",
    icon: "/assets/images/dira/icon.svg",
    status: "활동 중",
    live: true,
    href: "https://dira.proofer.tech",
    desc: "티켓 큐로 AI 에이전트 팀을 돌리는 로컬 멀티 에이전트 매니지먼트 시스템입니다.",
  },
  {
    name: "context-protocol",
    icon: "/assets/images/context-protocol/icon.svg",
    status: "활동 중",
    live: true,
    href: "https://context-protocol.proofer.tech",
    desc: "Claude, Codex, Cursor가 쓰는 지침과 기억을 내 폴더의 파일로 두는 소버린 AI 메모리 프로토콜입니다.",
  },
  {
    name: "포폴",
    icon: "/assets/images/pofol/icon.svg",
    status: "활동 중",
    live: true,
    href: "https://pofol.works",
    desc: "국내 포트폴리오 웹사이트를 직군 구분 없이 모아 보여주는 아카이브입니다.",
  },
  {
    name: "HR Avengers",
    icon: "/assets/images/hravengers/icon.svg",
    status: "운영 중",
    live: true,
    href: "https://hravengers.co.kr",
    desc: "기업의 성장 단계에 따라 필요한 HR 사항을 진단하고 분석하여 최적의 해결방안을 찾아드립니다.",
  },
  {
    name: "오분만",
    icon: "/assets/images/obunman/icon.png",
    status: "활동 중",
    live: true,
    href: "https://obunman.app",
    desc: "약속 시각과 장소, 이동수단을 넣으면 출발할 때를 계산해 깨워 주는 모바일 알람 앱입니다.",
  },
  {
    name: "자소",
    icon: "/assets/images/jaso/app-icon.png",
    status: "활동 중",
    live: true,
    href: "https://github.com/hsol/jaso/releases/latest",
    desc: "윈도우에서 한글 파일 이름이 자모로 풀리는 문제를 막는 무료 macOS 메뉴바 앱입니다.",
  },
  {
    name: "quiry",
    icon: "/assets/images/quiry/icon.svg",
    status: "활동 중",
    live: true,
    href: "https://quiry.me",
    desc: "바이브 코더를 위한 고객센터입니다. 문의 위젯, 운영 콘솔, 알림, MCP를 한곳에서 씁니다.",
  },
].sort((x, y) => Number(y.live) - Number(x.live));

export default function Portfolio() {
  return (
    <section className="page snap" id="portfolio" data-sec="포트폴리오">
      <div className="wrap">
        <div className="sect-head reveal" style={{ maxWidth: 820 }}>
          <div className="eyebrow">PORTFOLIO · SERVICES</div>
          <h2>직접 만들고 운영하는 서비스</h2>
          <p className="muted" style={{ marginTop: 8 }}>
            기술 실행력의 증거입니다. 컨설팅에서 쓰는 방법을 직접 제품으로
            만들어 운영합니다.
          </p>
        </div>
        <div className="reveal d1">
          <div className="made-row">
            {SERVICES.map((v) => {
              const body = (
                <>
                  <div className="top">
                    <Image
                      src={v.icon}
                      alt={v.logo ? v.name : ""}
                      width={v.logo ? 96 : 28}
                      height={28}
                    />
                    {!v.logo && <b>{v.name}</b>}
                    <span className={`pill ${v.live ? "live" : "soon"}`}>
                      {v.live ? `● ${v.status}` : v.status}
                    </span>
                  </div>
                  <p className="muted">{v.desc}</p>
                </>
              );
              return v.href ? (
                <a
                  key={v.name}
                  className="made-card"
                  href={v.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {body}
                </a>
              ) : (
                <div key={v.name} className="made-card">
                  {body}
                </div>
              );
            })}
          </div>
          <div className="past">
            <a
              className="past-item"
              href="https://insight.proofer.tech/"
              target="_blank"
              rel="noreferrer"
            >
              <Image
                src="/assets/images/branding.svg"
                alt=""
                width={24}
                height={24}
              />
              <div>
                <b>Proofer Insight</b>
                <span>노코드 대시보드 빌더</span>
              </div>{" "}
            </a>
            <a
              className="past-item"
              href="https://devm.proofer.tech/"
              target="_blank"
              rel="noreferrer"
            >
              <Image
                src="/assets/images/branding.svg"
                alt=""
                width={24}
                height={24}
              />
              <div>
                <b>Proofer DevM</b>
                <span>개발자 성과 추적 대시보드</span>
              </div>{" "}
            </a>
            <a
              className="past-item"
              href="https://blog.proofer.tech/tag/%EA%B0%9C%EB%B0%9C%EC%9E%90-%EC%83%9D%EC%82%B0%EC%84%B1"
              target="_blank"
              rel="noreferrer"
            >
              <Image
                src="/assets/images/team/measurable-developer.webp"
                alt=""
                width={24}
                height={24}
              />
              <div>
                <b>Measurable Developer</b>
                <span>개발자 성과 측정 뉴스레터</span>
              </div>{" "}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
