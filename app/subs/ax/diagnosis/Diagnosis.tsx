"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { track } from "@vercel/analytics";
import AxInquireButton from "@/app/subs/ax/components/AxInquireButton";
import { generateSubdomainPath } from "@/src/path";
import { SUB_DOMAIN } from "@/src/constants";
import {
  AREAS,
  BENCHMARK,
  QUESTION_COUNT,
  RECOMMEND,
  STAGES,
  areaScores,
  questionsFor,
  stageOf,
  stagePosition,
  totalScore,
  weakest,
  type Answers,
  type Industry,
} from "@/app/subs/ax/diagnosis/data";
import s from "@/app/subs/ax/diagnosis/Diagnosis.module.scss";

type Step = "intro" | "industry" | "q" | "result";

const href = (path: string) => generateSubdomainPath(path, SUB_DOMAIN.ax);

/**
 * 진단을 마친 1건을 HR Avengers 의 누적 참여자 수에 더한다. 업종, 단계, 유입 경로만 보낸다.
 * 운영 도메인에서만 보내서 미리보기와 로컬 실행은 세지 않는다. 실패해도 화면에는 영향이 없다.
 */
const COMPLETION_ENDPOINT = "https://hravengers.co.kr/api/ax-completions";

function recordCompletion(industry: Industry, stage: string, source: string) {
  if (window.location.hostname !== "ax.proofer.tech") return;
  fetch(COMPLETION_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ industry, stage, source }),
    keepalive: true,
  }).catch(() => {});
}

function Bar({
  label,
  value,
  strong,
  decimal,
}: {
  label: string;
  value: number;
  strong?: boolean;
  /** 공개 평균처럼 소수 한 자리로 보여 줄 값 */
  decimal?: boolean;
}) {
  return (
    <div className={`${s.bar}${strong ? ` ${s.barStrong}` : ""}`}>
      <span className={s.barLabel}>{label}</span>
      <span className={s.barTrack}>
        <span className={s.barFill} style={{ width: `${value}%` }} />
      </span>
      <span className={s.barValue}>{decimal ? value.toFixed(1) : value}</span>
    </div>
  );
}

export default function Diagnosis() {
  const params = useSearchParams();
  const from = params?.get("utm_source") ?? "direct";
  const [step, setStep] = useState<Step>(
    params?.get("start") === "1" ? "industry" : "intro",
  );
  const [industry, setIndustry] = useState<Industry | null>(null);
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const topRef = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  const questions = useMemo(
    () => questionsFor(industry ?? "general"),
    [industry],
  );
  const q = questions[idx];

  // 단계가 바뀌면 카드 머리로 올린다
  useEffect(() => {
    topRef.current?.scrollIntoView({ block: "start", behavior: "smooth" });
  }, [step, idx]);

  const begin = () => {
    setStep("industry");
  };

  const pickIndustry = (v: Industry) => {
    setIndustry(v);
    if (!started.current) {
      started.current = true;
      track("ax_diagnosis_start", { from, industry: v });
    }
    setIdx(0);
    setStep("q");
  };

  const pick = (value: number) => {
    const next = { ...answers, [q.id]: value };
    setAnswers(next);
    // 고르면 잠깐 표시한 뒤 다음 문항으로 넘어간다
    window.setTimeout(() => {
      if (idx < questions.length - 1) {
        setIdx(idx + 1);
      } else {
        const score = totalScore(next);
        const stage = stageOf(score).label;
        track("ax_diagnosis_complete", {
          from,
          industry: industry ?? "general",
          stage,
          score,
        });
        recordCompletion(industry ?? "general", stage, from);
        setStep("result");
      }
    }, 220);
  };

  const back = () => {
    if (idx > 0) setIdx(idx - 1);
    else setStep("industry");
  };

  const restart = () => {
    setAnswers({});
    setIndustry(null);
    setIdx(0);
    started.current = false;
    setStep("industry");
  };

  return (
    <div ref={topRef} className={s.stage}>
      {step === "intro" && (
        <section className={s.card}>
          <span className={s.chip}>무료 · 약 3분</span>
          <h1 className={s.title}>
            우리 회사 AI 전환은
            <br />몇 단계일까요?
          </h1>
          <p className={s.lead}>
            {QUESTION_COUNT}개 문항으로 방향, 사람과 예산, 시스템과 데이터, 실제
            활용 네 영역을 봅니다. 결과는 기초, 준비, 구축, 확산, 선도 다섯
            단계로 나오고, 점수가 낮은 문항마다 다음에 할 일을 알려 드립니다.
          </p>
          <ul className={s.facts}>
            <li>
              <span>문항</span>
              <strong>{QUESTION_COUNT}문항</strong>
            </li>
            <li>
              <span>소요 시간</span>
              <strong>약 3분</strong>
            </li>
            <li>
              <span>결과</span>
              <strong>5단계 · 영역별 점수</strong>
            </li>
          </ul>
          <div className={s.actions}>
            <span className={s.note}>
              답한 내용은 저장하지 않고, 회사명이나 연락처도 묻지 않습니다.
            </span>
            <button type="button" className={s.primary} onClick={begin}>
              진단 시작하기
            </button>
          </div>
        </section>
      )}

      {step === "industry" && (
        <section className={s.card}>
          <div className={s.qHead}>
            <span className={s.chip}>시작하기 전에</span>
          </div>
          <h2 className={s.prompt}>우리 회사는 어떤 일을 하나요?</h2>
          <p className={s.hint}>
            업종에 따라 한 문항의 문장과 비교 기준이 달라집니다.
          </p>
          <div className={s.options}>
            <button
              type="button"
              className={`${s.option}${industry === "manufacturing" ? ` ${s.on}` : ""}`}
              onClick={() => pickIndustry("manufacturing")}
            >
              제품을 직접 만들어요 (제조업)
            </button>
            <button
              type="button"
              className={`${s.option}${industry === "general" ? ` ${s.on}` : ""}`}
              onClick={() => pickIndustry("general")}
            >
              서비스, 소프트웨어, 유통, 그 밖의 일을 해요
            </button>
          </div>
        </section>
      )}

      {step === "q" && q && (
        <section className={s.card} aria-live="polite">
          <div className={s.progress} aria-hidden="true">
            <span
              style={{ width: `${((idx + 1) / questions.length) * 100}%` }}
            />
          </div>
          <div className={s.qHead}>
            <span className={s.chip}>
              {AREAS.find((a) => a.key === q.area)?.label}
            </span>
            <span className={s.count}>
              {idx + 1} / {questions.length}
            </span>
          </div>
          <h2 className={s.prompt}>{q.prompt}</h2>
          {q.hint && <p className={s.hint}>{q.hint}</p>}
          <div className={s.options} role="radiogroup" aria-label={q.prompt}>
            {q.options.map((label, i) => {
              const v = i + 1;
              const on = answers[q.id] === v;
              return (
                <button
                  key={label}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  className={`${s.option}${on ? ` ${s.on}` : ""}`}
                  onClick={() => pick(v)}
                >
                  <i>{v}</i>
                  {label}
                </button>
              );
            })}
          </div>
          <div className={s.nav}>
            <button type="button" className={s.textBtn} onClick={back}>
              이전
            </button>
            {answers[q.id] !== undefined && idx < questions.length - 1 && (
              <button
                type="button"
                className={s.textBtn}
                onClick={() => setIdx(idx + 1)}
              >
                다음
              </button>
            )}
          </div>
        </section>
      )}

      {step === "result" && (
        <Result
          industry={industry ?? "general"}
          answers={answers}
          onRestart={restart}
        />
      )}
    </div>
  );
}

function Result({
  industry,
  answers,
  onRestart,
}: {
  industry: Industry;
  answers: Answers;
  onRestart: () => void;
}) {
  const questions = questionsFor(industry);
  const score = totalScore(answers);
  const stage = stageOf(score);
  const pos = stagePosition(score);
  const areas = areaScores(questions, answers);
  const weak = weakest(questions, answers);
  const manufacturing = industry === "manufacturing";

  return (
    <section className={s.result}>
      <div className={s.card}>
        <span className={s.chip}>진단 결과</span>
        <div className={s.scoreRow}>
          <div>
            <p className={s.scoreLabel}>우리 회사 AX 점수</p>
            <p className={s.score}>
              {score}
              <small>/ 100</small>
            </p>
          </div>
          <div className={s.stageBox}>
            <p className={s.stageName}>
              {stage.label} 단계 <span>{pos}</span>
            </p>
            <p className={s.stageDesc}>{stage.desc}</p>
          </div>
        </div>
        <div className={s.stages} aria-hidden="true">
          {STAGES.map((st) => (
            <span
              key={st.key}
              className={st.key === stage.key ? s.stageOn : undefined}
            >
              {st.label}
            </span>
          ))}
          <i
            className={s.marker}
            style={{ left: `${Math.min(99, Math.max(1, score))}%` }}
          />
        </div>
      </div>

      <div className={s.grid}>
        <div className={s.card}>
          <h3 className={s.h3}>영역별 점수</h3>
          {AREAS.map((a) => (
            <Bar key={a.key} label={a.label} value={areas[a.key]} />
          ))}
        </div>
        <div className={s.card}>
          <h3 className={s.h3}>다른 회사와 비교</h3>
          <Bar label="우리 회사" value={score} strong />
          <Bar label="벤처기업 전체 평균" value={BENCHMARK.all} decimal />
          {manufacturing ? (
            <Bar label="제조업 평균" value={BENCHMARK.manufacturing} decimal />
          ) : (
            <Bar
              label="기술서비스업 평균"
              value={BENCHMARK.techService}
              decimal
            />
          )}
          <p className={s.small}>
            평균은 {BENCHMARK.source} 기준입니다. 조사와 계산 방식이 달라 점수가
            정확히 같지는 않으니 참고용으로 보세요.
            {!manufacturing &&
              " 업무 흐름 문항은 제조업이 아닌 회사에 맞게 바꿔서, 비교는 더 느슨합니다."}
          </p>
        </div>
      </div>

      <div className={s.card}>
        <h3 className={s.h3}>먼저 손볼 곳</h3>
        {weak.length === 0 ? (
          <p className={s.lead}>
            모든 문항에서 가장 높은 답을 고르셨습니다. 지금 방식을 다른 팀과
            회사 전체로 넓히는 이야기를 나눠 보면 좋겠습니다.
          </p>
        ) : (
          <ol className={s.weak}>
            {weak.map((wq) => {
              const r = RECOMMEND[wq.id];
              return (
                <li key={wq.id}>
                  <div className={s.weakHead}>
                    <strong>{wq.short}</strong>
                    <span>{wq.options[(answers[wq.id] ?? 1) - 1]}</span>
                  </div>
                  <p>
                    <b>{r.service}</b> {r.why}
                  </p>
                </li>
              );
            })}
          </ol>
        )}
      </div>

      <div className={`${s.card} ${s.cta}`}>
        <div>
          <h3>이 결과를 놓고 30분만 이야기해 보세요</h3>
          <p>
            어디서부터 바꿀지, 바우처로 덮을 수 있는지까지 같이 정리해 드립니다.
            상담은 무료입니다.
          </p>
        </div>
        <div className={s.ctaBtns}>
          <AxInquireButton className={s.primary} spot="ax-diagnosis-result">
            결과로 무료상담 받기
          </AxInquireButton>
          <a className={s.secondary} href={href("/")}>
            프루퍼 AX 둘러보기
          </a>
        </div>
      </div>

      <div className={s.after}>
        <button type="button" className={s.textBtn} onClick={onRestart}>
          처음부터 다시 하기
        </button>
        <span className={s.note}>
          답한 내용은 저장하지 않습니다. 진단을 마친 횟수와 업종, 단계만 익명
          통계로 셉니다.
        </span>
      </div>
    </section>
  );
}
