// quiry 문의 위젯 제어. 로더(core.js)가 아직 안 올라왔으면 호출을 큐에 쌓고, 로더가 올라오면 그대로 처리한다.
// 로더 규격: https://quiry.me/core.js (data-modules, data-workspace, data-widget)

type QuiryApi = {
  open: (o?: { spot?: string; conversationId?: string }) => void;
  close: () => void;
  identify: (u: {
    id: string;
    email?: string;
    name?: string;
    hash: string;
  }) => void;
  onReady: (cb: () => void) => void;
  onError: (cb: () => void) => void;
  onUnread: (cb: (n: number) => void) => void;
};

type QuiryStub = Partial<QuiryApi> & {
  q?: unknown[][];
  form?: { open: (id: string, o?: unknown) => void };
};

const METHODS = [
  "open",
  "close",
  "identify",
  "onReady",
  "onError",
  "onUnread",
] as const;

export function quiry(): QuiryApi {
  const w = window as unknown as { Quiry?: QuiryStub };
  if (!w.Quiry) w.Quiry = { q: [] };
  const q = w.Quiry;
  for (const m of METHODS) {
    if (!q[m]) {
      (q as Record<string, unknown>)[m] = (...args: unknown[]) => {
        (q.q ??= []).push([m, args]);
      };
    }
  }
  // 설문 모듈(form.js)은 코어가 올라오면 코어가 불러온다. 그 전의 호출은 큐에 쌓인다
  q.form ??= {
    open: (...args: unknown[]) => {
      (q.q ??= []).push(["form.open", args]);
    },
  };
  return q as QuiryApi;
}

/** 상담창을 연다. spot 은 누른 자리 이름으로 대화에 남는다. */
export function openQuiry(spot: string) {
  quiry().open({ spot });
}

/** quiry 문의 폼 "다목적 문의". email 이 있으면 폼의 이메일 질문에 미리 채운다. */
const INQUIRE_FORM_ID = "0e96138f-b8e0-4192-8c7a-fe6c774e632b";
export function openInquireForm(email?: string) {
  const e = email?.trim();
  (quiry() as unknown as Required<Pick<QuiryStub, "form">>).form.open(
    INQUIRE_FORM_ID,
    { mode: "modal", ...(e ? { values: { email: e } } : {}) },
  );
}
