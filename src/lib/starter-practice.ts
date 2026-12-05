import { isExamBoardCode } from "@/lib/constants";
import { appliedStarters } from "@/lib/starter-applied";
import { pureStarters } from "@/lib/starter-pure";

const practice = new Map<string, readonly (readonly [string, string, string])[]>([
  ...Object.entries(pureStarters),
  ...Object.entries(appliedStarters),
]);

export function getStarterPractice(slug: string) {
  const separator = slug.indexOf("-");
  if (separator < 0 || !isExamBoardCode(slug.slice(0, separator).toUpperCase())) return [];
  const questions = practice.get(slug.slice(separator + 1)) ?? [];

  return questions.map(([method, prompt, answer]) => ({ method, prompt, answer }));
}
