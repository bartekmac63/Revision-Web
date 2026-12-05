import { describe, expect, it } from "vitest";
import { TOPICS_SEED } from "../../../prisma/curriculum-data";
import { getStarterPractice } from "@/lib/starter-practice";

describe("Starter practice", () => {
  it("offers distinct methods for every seeded topic on both boards", () => {
    for (const topic of TOPICS_SEED) {
      const exercises = getStarterPractice(topic.slug);
      expect(exercises.length, topic.slug).toBeGreaterThanOrEqual(3);
      expect(new Set(exercises.map(({ method }) => method)).size, topic.slug).toBe(exercises.length);
      for (const { prompt, answer } of exercises) {
        expect(prompt.trim()).not.toBe("");
        expect(answer.trim()).not.toBe("");
      }
    }
    expect(getStarterPractice("aqa-unknown")).toEqual([]);
  });

  it("covers changing forms, solving equations and both kinds of linearisation", () => {
    const methods = getStarterPractice("aqa-as-exponentials-and-logarithms").map(({ method }) => method);
    expect(methods).toEqual(expect.arrayContaining([
      "Rewrite in logarithmic form",
      "Rewrite in exponential form",
      "Solve an exponential equation",
      "Solve a logarithmic equation",
      "Linearise an exponential graph",
      "Linearise a power graph",
    ]));
  });
});
