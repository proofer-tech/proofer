/** @jest-environment node */
import {
  INDUSTRIES,
  areaScores,
  questionsFor,
  stageOf,
  stagePosition,
  totalScore,
  weakest,
  type Answers,
} from "@/app/subs/ax/diagnosis/data";

const all = (v: number): Answers =>
  Object.fromEntries(questionsFor("other").map((q) => [q.id, v]));

describe("AX 자가진단 채점", () => {
  it("12문항, 영역마다 3문항이고 Q7 은 일곱 번째다", () => {
    for (const ind of ["manufacturing", "techService", "other"] as const) {
      const qs = questionsFor(ind);
      expect(qs).toHaveLength(12);
      expect(qs[6].id).toBe("Q7");
      expect(new Set(qs.map((q) => q.id)).size).toBe(12);
    }
    expect(questionsFor("other")[6].prompt).not.toBe(
      questionsFor("manufacturing")[6].prompt,
    );
    expect(questionsFor("techService")[6].prompt).toBe(
      questionsFor("other")[6].prompt,
    );
  });

  it("합계를 0~100 으로 환산한다", () => {
    expect(totalScore(all(1))).toBe(0);
    expect(totalScore(all(2))).toBe(33);
    expect(totalScore(all(3))).toBe(67);
    expect(totalScore(all(4))).toBe(100);
  });

  it("점수를 다섯 단계로 나눈다", () => {
    expect(stageOf(0).label).toBe("기초");
    expect(stageOf(19).label).toBe("기초");
    expect(stageOf(20).label).toBe("준비");
    expect(stageOf(48).label).toBe("구축");
    expect(stageOf(80).label).toBe("선도");
    expect(stageOf(100).label).toBe("선도");
    expect(stagePosition(42)).toBe("초입");
    expect(stagePosition(55)).toBe("후반");
  });

  it("영역 점수와 낮은 문항을 고른다", () => {
    const qs = questionsFor("other");
    const a = { ...all(3), Q7: 1, Q8: 1, Q5: 2, Q2: 2 };
    expect(areaScores(qs, a).system).toBe(Math.round(((5 - 3) / 9) * 100));
    expect(weakest(qs, a).map((q) => q.id)).toEqual(["Q7", "Q8", "Q2"]);
    expect(weakest(qs, all(4))).toEqual([]);
  });

  it("업종 평균은 비교 자료와 같다", () => {
    expect(INDUSTRIES.map((i) => [i.key, i.avg])).toEqual([
      ["manufacturing", 39.3],
      ["techService", 58.9],
      ["other", 47.1],
    ]);
  });
});
