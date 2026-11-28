// quiry 문의 위젯 제어. 로더(w.js)가 아직 안 올라왔으면 호출을 큐에 쌓고, 로더가 올라오면 그대로 처리한다.
// 로더 규격: https://quiry.vercel.app/w.js (data-workspace, data-widget)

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

type QuiryStub = Partial<QuiryApi> & { q?: unknown[][] };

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
  return q as QuiryApi;
}

/** 상담창을 연다. spot 은 누른 자리 이름으로 대화에 남는다. */
export function openQuiry(spot: string) {
  quiry().open({ spot });
}
