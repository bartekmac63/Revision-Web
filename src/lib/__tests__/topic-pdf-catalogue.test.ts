import { describe, expect, it } from "vitest";
import { TOPICS_SEED } from "../../../prisma/curriculum-data";
import { getTopicPdfSources } from "@/lib/topic-pdf-catalogue";

describe("topic PDF catalogue", () => {
  it("offers question PDFs from all four sources for every seeded topic", () => {
    for (const topic of TOPICS_SEED) {
      const sources = getTopicPdfSources(topic.slug);
      expect(sources.map(({ id }) => id), topic.slug).toEqual([
        "pmt", "maths-genie", "a-level-maths-revision", "official",
      ]);
      for (const source of sources) {
        expect(source.packs.length, topic.slug + " " + source.id).toBeGreaterThan(0);
        for (const pack of source.packs) {
          for (const url of [pack.questionUrl, pack.markSchemeUrl].filter(Boolean)) {
            expect(url).toMatch(/^https:\/\/.+\.pdf$/i);
            expect(url).not.toBe(source.href);
          }
        }
      }
    }
  });

  it("pairs each Solomon coordinate geometry worksheet with its published answers", () => {
    const [pmt] = getTopicPdfSources("aqa-as-coordinate-geometry");
    expect(pmt.packs[0]).toMatchObject({ title: "Coordinate Geometry", answersInQuestionPdf: true });
    const worksheets = pmt.packs.filter(({ questionUrl }) => questionUrl.includes("/Solomon/"));
    expect(worksheets).toHaveLength(7);
    for (const [index, sheet] of worksheets.entries()) {
      const year = index < 6 ? 1 : 2;
      const number = index < 6 ? index + 1 : 1;
      expect(sheet.answerLabel).toBe("Answers");
      expect(sheet.title).toContain(`Year ${year}`);
      expect(decodeURI(sheet.questionUrl)).toContain(`Coordinate-Geometry-${year}/Solomon/${number}a.`);
      expect(decodeURI(sheet.markSchemeUrl ?? "")).toContain(`Coordinate-Geometry-${year}/Solomon/${number}b.`);
    }
    expect(decodeURI(worksheets[2].markSchemeUrl ?? "")).toMatch(/− Answers\.pdf$/);
    expect(new Set(pmt.packs.map(({ title }) => title)).size).toBe(pmt.packs.length);
  });

  it("keeps separately published mark schemes with their question sheet", () => {
    const [pmt] = getTopicPdfSources("aqa-a2-projectiles-and-kinematics");
    const kinematics = pmt.packs.find(({ title }) => title === "Kinematics");
    expect(kinematics?.questionUrl).toMatch(/Kinematics-2\/AQA-Set-A\/Kinematics\.pdf$/);
    expect(kinematics?.markSchemeUrl).toMatch(/Kinematics-2\/AQA-Set-A\/Kinematics%20MS\.pdf$/);
  });

  it("selects official papers by board, qualification and module", () => {
    const examples = [
      ["aqa-as-kinematics", "AQA-73561-QP"],
      ["aqa-as-sampling-and-data", "AQA-73562-QP"],
      ["aqa-a2-normal-and-correlation", "AQA-73573-QP"],
      ["edexcel-as-exponentials-and-logarithms", "8ma0-01-que"],
      ["edexcel-a2-projectiles-and-kinematics", "9ma0-32-que"],
    ];
    for (const [slug, code] of examples) {
      const paper = getTopicPdfSources(slug).find(({ id }) => id === "official")?.packs[0];
      expect(paper?.questionUrl).toContain(code);
      expect(paper?.title).toMatch(/^(Whole paper|Full section)/);
    }
  });

  it("provides archive links for unlisted topics on a known board", () => {
    const sources = getTopicPdfSources("aqa-as-unlisted");
    expect(sources).toHaveLength(4);
    expect(sources.every(({ href, packs }) => href && packs.length === 0)).toBe(true);
    expect(getTopicPdfSources("unlisted-as-kinematics")).toEqual([]);
  });
});
