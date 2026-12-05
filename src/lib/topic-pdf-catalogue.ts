export interface TopicPdfPack {
  title: string;
  questionUrl: string;
  markSchemeUrl?: string;
  answersInQuestionPdf?: boolean;
  answerLabel?: "Answers";
}

interface TopicPdfSource {
  id: string;
  name: string;
  href: string;
  packs: TopicPdfPack[];
}

type Module = "pure" | "statistics" | "mechanics";
type Board = "aqa" | "edexcel";

interface TopicPacks {
  module: Module;
  pmtPage: string;
  aqaPage?: string;
  aqa: TopicPdfPack[];
  edexcel: TopicPdfPack;
  genie: TopicPdfPack;
  geniePage?: string;
  revision: TopicPdfPack;
}

const pmtBase = "https://pmt.physicsandmathstutor.com/download/Maths/A-level/";
const genieBase = "https://old-asset.mathsgenie.co.uk/resources/";
const genieCurrentBase = "https://old-asset.mathsgenie.co.uk/alevel/";
const revisionBase = "https://alevelmathsrevision.com/downloads/questions-by-category/a-level-maths/";

function pdfPair(base: string, title: string, question: string, solution?: string): TopicPdfPack {
  return {
    title,
    questionUrl: new URL(question + ".pdf", base).href,
    ...(solution && { markSchemeUrl: new URL(solution + ".pdf", base).href }),
  };
}

function pmtEdexcel(folder: string, title: string) {
  const base = pmtBase + folder + "/Edexcel-Set-C/";
  return pdfPair(base, title, "QP/" + title + " QP", "MS/" + title + " MS");
}

function pmtAqa(folder: string, title: string, solution?: string) {
  const pack = pdfPair(pmtBase + folder + "/AQA-Set-A/", title, title, solution);
  return solution ? pack : { ...pack, answersInQuestionPdf: true };
}

// Most Solomon filenames follow the publisher's numbered a/b convention.
// An explicit pair preserves exceptions in punctuation or letter ordering.
function solomonWorksheets(folder: string, year: 1 | 2, sheets: (string | [string, string])[]) {
  return sheets.map((sheet) => {
    const [question, answer] = typeof sheet === "string"
      ? [sheet, sheet.replace(/^(\d+)a/, "$1b") + " - Answers"]
      : sheet;
    const title = `Solomon Press · Year ${year} · ${question}`;
    return { ...pdfPair(pmtBase + folder + "/Solomon/", title, question, answer), answerLabel: "Answers" as const };
  });
}

function mathsGenie(title: string, file: string, answers = file + "ans") {
  return pdfPair(genieBase, title, file, answers);
}

function mathsRevision(title: string, file: string) {
  return pdfPair(revisionBase, title, file + "-exam-questions");
}

// The source directories below list these packs. Where a publisher reserves
// downloads for a scheme, its own directory provides access to the viewer.
const topics: Record<string, TopicPacks> = {
  "as-algebra-and-quadratics": {
    module: "pure",
    pmtPage: "algebra-and-functions",
    aqa: [
      pmtAqa("Pure/Algebra-and-Functions-1", "Algebra (Quadratics)"),
      pmtAqa("Pure/Algebra-and-Functions-1", "Algebra (Surds)"),
      pmtAqa("Pure/Algebra-and-Functions-1", "Transformations"),
      ...solomonWorksheets("Pure/Proof-1", 1, [
        "1a. Proof",
        "2a. Mixed exam-style questions on proof",
      ]),
      ...solomonWorksheets("Pure/Algebra-and-Functions-1", 1, [
        "01a. Indices",
        "02a. Surds",
        "03a. Indices and surds − further questions",
        "04a. Quadratics – the quadratic formula and the discriminant",
        "05a. Quadratics – completing the square",
        "06a. Quadratics – factorising",
        "07a. Quadratics – further questions",
        "08a. Simultaneous equations",
        "09a. Inequalities",
        "10a. Inequalities - further questions",
        "11a. Polynomials",
        "12a. Algebraic division, the factor theorem and the remainder theorem",
        "13a. The factor theorem and the remainder theorem − further questions",
        "14a. Graphs of functions",
        "15a. Transformations of graphs",
        "16a. Mixed exam-style questions on algebra",
        "17a. Mixed exam-style questions on algebra",
        "18a. Mixed exam-style questions on algebra",
        "19a. Mixed exam-style questions on algebra",
        "20a. Mixed exam-style questions on graphs of functions",
      ]),
    ],
    edexcel: pmtEdexcel("Pure/Algebra-and-Functions-1", "Quadratics"),
    genie: mathsGenie("Algebra and Functions 1", "c1-algebra-and-functions"),
    revision: mathsRevision("Completing the square", "y1-pure-completing-the-square"),
  },
  "as-coordinate-geometry": {
    module: "pure",
    pmtPage: "coordinate-geometry",
    aqa: [
      pmtAqa("Pure/Coordinate-Geometry-1", "Coordinate Geometry"),
      ...solomonWorksheets("Pure/Coordinate-Geometry-1", 1, [
        "1a. Equations of straight lines",
        "2a. Parallel and perpendicular lines",
        ["3a. Coordinate geometry − further questions", "3b. Coordinate geometry − further questions − Answers"],
        "4a. Circles",
        "5a. Mixed exam-style questions on coordinate geometry",
        "6a. Mixed exam-style questions on coordinate geometry",
      ]),
      ...solomonWorksheets("Pure/Coordinate-Geometry-2", 2, [
        "1a. Circles − further questions",
      ]),
    ],
    edexcel: pmtEdexcel("Pure/Coordinate-Geometry-1", "Straight Lines"),
    genie: mathsGenie("Coordinate Geometry", "c1-coordinate-geometry"),
    revision: mathsRevision("Straight lines", "y1-pure-straight-lines"),
  },
  "as-binomial-expansion": {
    module: "pure",
    pmtPage: "sequences-and-series",
    aqa: [
      pmtAqa("Pure/Sequences-and-Series-1", "Binomial Expansion"),
      ...solomonWorksheets("Pure/Sequences-and-Series-1", 1, [
        "1a. Binomial expansions",
        "2a. Binomial expansions − further questions",
      ]),
    ],
    edexcel: pmtEdexcel("Pure/Sequences-and-Series-1", "Binomial Expansion"),
    genie: mathsGenie("The Binomial Expansion", "c2-binomial"),
    revision: mathsRevision("Binomial expansion", "y1-pure-binomial-expansion"),
  },
  "as-trigonometry": {
    module: "pure",
    pmtPage: "trigonometry",
    aqa: [
      pmtAqa("Pure/Trigonometry-1", "Trigonometry"),
      ...solomonWorksheets("Pure/Trigonometry-1", 1, [
        "1a. The sine rule and the cosine rule",
        "2a. Trigonometric ratios and graphs",
        "3a. Using trigonometric identities",
        "4a. Trigonometric Equations",
      ]),
    ],
    edexcel: pmtEdexcel("Pure/Trigonometry-1", "Trigonometric Equations"),
    genie: mathsGenie("Trigonometry", "c2-trigonometry"),
    revision: mathsRevision("Trigonometric equations and identities", "y1-pure-trigonometric-equations-and-identities"),
  },
  "as-exponentials-and-logarithms": {
    module: "pure",
    pmtPage: "exponentials-and-logarithms",
    aqa: [
      pmtAqa("Pure/Exponentials-and-Logarithms-1", "Exponentials & Logarithms"),
      pmtAqa("Pure/Exponentials-and-Logarithms-1", "Exponentials"),
      pmtAqa("Pure/Exponentials-and-Logarithms-1", "Indices & Logarithms"),
      ...solomonWorksheets("Pure/Exponentials-and-Logarithms-1", 1, [
        "1a. Exponential graphs and using logarithms to solve equations",
        "2a. e and ln x",
        "3a. Laws of logarithms",
        "4a. Laws of logarithms − further questions",
        "5a. Mixed exam-style questions on exponentials and logarithms",
        "6a. Mixed exam-style questions on exponentials and logarithms",
      ]),
    ],
    edexcel: pmtEdexcel("Pure/Exponentials-and-Logarithms-1", "Laws of Logarithms"),
    genie: mathsGenie("Logs", "c2-logs"),
    revision: mathsRevision("Exponential and logarithmic equations", "y1-pure-exponential-and-logarithmic-equations"),
  },
  "as-differentiation": {
    module: "pure",
    pmtPage: "differentiation",
    aqa: [
      pmtAqa("Pure/Differentiation-1", "Differentiation 1.1"),
      pmtAqa("Pure/Differentiation-1", "Differentiation 1.2"),
      ...solomonWorksheets("Pure/Differentiation-1", 1, [
        "1a. Gradient of a curve",
        "2a. Gradients, tangents, normals and rates of change",
        "3a. Maximum and minimum problems",
        "4a. Increasing and decreasing functions and stationary points",
        "5a. Differentiation",
        "6a. Differentiation − further questions",
        "7a. Mixed exam-style questions on differentiation",
        "8a. Mixed exam-style questions on differentiation",
      ]),
    ],
    edexcel: pmtEdexcel("Pure/Differentiation-1", "Basic Differentiation"),
    genie: mathsGenie("Differentiation and Integration 1", "c1-differentiation-and-integration1"),
    revision: mathsRevision("Differentiation mixed", "y1-pure-differentiation-mixed"),
  },
  "as-integration": {
    module: "pure",
    pmtPage: "integration",
    aqa: [
      pmtAqa("Pure/Integration-1", "Integration 1.1"),
      pmtAqa("Pure/Integration-1", "Integration 1.2"),
      ...solomonWorksheets("Pure/Integration-1", 1, [
        "1a. Integration",
        "2a. Definite integrals and the area under a curve",
        "3a. Area under a curve − further questions",
        "4a. Boundary conditions",
        "5a. Mixed exam-style questions on integration",
        "6a. Mixed exam-style questions on integration",
        "7a. Mixed exam-style questions on integration",
      ]),
    ],
    edexcel: pmtEdexcel("Pure/Integration-1", "Basic Integration"),
    genie: mathsGenie("Differentiation and Integration", "c2-differentiation-and-integration"),
    revision: mathsRevision("Integration mixed", "y1-pure-integration-mixed"),
  },
  "as-vectors": {
    module: "pure",
    pmtPage: "vectors",
    edexcel: pmtEdexcel("Pure/Vectors-1", "Vectors"),
    aqa: [
      ...solomonWorksheets("Pure/Vectors-1", 1, [
        "1a. Vectors",
        "2a. Cartesian components of a vector",
      ]),
    ],
    genie: pdfPair(genieCurrentBase, "Vectors", "vectors", "vectorsans"),
    geniePage: "a-level-year-1-questions-vectors.php",
    revision: mathsRevision("Vectors", "y1-pure-vectors"),
  },
  "a2-algebra-and-partial-fractions": {
    module: "pure",
    pmtPage: "algebra-and-functions",
    aqa: [
      pmtAqa("Pure/Algebra-and-Functions-2", "Algebra & Functions"),
      ...solomonWorksheets("Pure/Algebra-and-Functions-2", 2, [
        "02a. Rational expressions",
        "03a. Rational expressions − further questions",
        "09a. Partial fractions",
        "12a. Mixed exam-style questions on partial fractions",
        "13a. Mixed exam-style questions on rational expressions",
      ]),
      ...solomonWorksheets("Pure/Sequences-and-Series-2", 2, [
        "01a. Binomial expansions",
        "02a. Binomial expansions − further questions",
      ]),
    ],
    edexcel: pmtEdexcel("Pure/Algebra-and-Functions-2", "Partial Fractions"),
    genie: mathsGenie("Partial Fractions and The Binomial Expansion", "c4-partial-and-binomial"),
    revision: mathsRevision("Partial fractions", "y2-pure-partial-fractions"),
  },
  "a2-functions-and-modulus": {
    module: "pure",
    pmtPage: "algebra-and-functions",
    aqa: [
      pmtAqa("Pure/Algebra-and-Functions-2", "Functions"),
      ...solomonWorksheets("Pure/Algebra-and-Functions-2", 2, [
        "01a. Domain, range and values of functions",
        "04a. The modulus function",
        "05a. Composite functions",
        "06a. Inverse of a function",
        "07a. Transformations of functions",
        "08a. Transformations of functions − further questions",
        "10a. Mixed exam-style questions on functions",
        ["11a. Mixed exam-style questions on functions", "11b. Mixed exam-style questions on functions- Answers"],
      ]),
    ],
    edexcel: pmtEdexcel("Pure/Algebra-and-Functions-2", "Modulus of Functions"),
    genie: mathsGenie("Functions", "c3-functions"),
    revision: mathsRevision("The modulus function", "y2-pure-the-modulus-function"),
  },
  "a2-sequences-and-series": {
    module: "pure",
    pmtPage: "sequences-and-series",
    aqa: [
      pmtAqa("Pure/Sequences-and-Series-2", "Sequences & Series"),
      ...solomonWorksheets("Pure/Sequences-and-Series-2", 2, [
        "03a. Sequences",
        "04a. Arithmetic series",
        "05a. Arithmetic series − further questions",
        "06a. Geometric series",
        "07a. Geometric series − further questions",
        "08a. Mixed exam-style questions on series",
        "09a. Mixed exam-style questions on sequences and series",
        "10a. Mixed exam-style questions on sequences and series",
        "11a. Mixed exam-style questions on sequences and series",
      ]),
    ],
    edexcel: pmtEdexcel("Pure/Sequences-and-Series-2", "Arithmetic Sequences"),
    genie: mathsGenie("Sequences and Series", "c2-sequences-and-series"),
    revision: mathsRevision("Arithmetic series", "y2-pure-arithmetic-series"),
  },
  "a2-trigonometry-advanced": {
    module: "pure",
    pmtPage: "trigonometry",
    aqa: [
      pmtAqa("Pure/Trigonometry-2", "Trigonometry 2.1"),
      pmtAqa("Pure/Trigonometry-2", "Trigonometry 2.2"),
      ...solomonWorksheets("Pure/Trigonometry-2", 2, [
        "01a. Radians, arcs and sectors",
        "02a. Radians, arcs and sectors − further questions",
        "03a. Inverse trigonometric functions",
        "04a. Secant, cosecant and cotangent",
        "05a. Pythagorean identities",
        "06a. Addition and double angle formulae",
        "07a. The expression a cos x + b sin x",
        "08a. Factor formulae",
        "09a. Trigonometry − further questions",
        "10a. Mixed exam-style questions on trigonometry",
        "11a. Mixed exam-style questions on trigonometry",
        "12a. Mixed exam-style questions on trigonometry",
        "13a. Mixed exam-style questions on trigonometry",
      ]),
    ],
    edexcel: pmtEdexcel("Pure/Trigonometry-2", "Small Angle Approximation"),
    genie: mathsGenie("Trigonometry", "c3-trigonometry"),
    revision: mathsRevision("Reciprocal trig functions and compound angles", "y2-pure-reciprocal-trig-functions-and-compound-angles"),
  },
  "a2-differentiation-advanced": {
    module: "pure",
    pmtPage: "differentiation",
    aqa: [
      pmtAqa("Pure/Differentiation-2", "Differentiation"),
      pmtAqa("Pure/Differentiation-2", "Calculus"),
      ...solomonWorksheets("Pure/Differentiation-2", 2, [
        "01a. Connected rates of change",
        "02a. Differentiating exponentials and logarithms",
        ["03b. Differentiating exponentials and logarithms − further questions", "03a. Differentiating exponentials and logarithms − further questions - Answers"],
        "04a. Differentiating trigonometric functions",
        "05a. The product rule",
        "06a. The quotient rule",
        "07a. The product rule and the quotient rule − further questions",
        "08a. The chain rule",
        "09a. The chain rule − further questions",
        "10a. Using dydx = 1 ÷ dxdy",
        "11a. Differentiating functions defined implicitly",
        "12a. Differentiating functions defined parametrically",
        "13a. Parametric equations",
        "14a. Mixed exam-style questions on differentiation",
        "15a. Mixed exam-style questions on differentiation",
        "16a. Mixed exam-style questions on differentiation",
        ["17a.Mixed exam-style questions on differentiation", "17b. Mixed exam-style questions on differentiation - Answers"],
      ]),
    ],
    edexcel: pmtEdexcel("Pure/Differentiation-2", "Implicit Differentiation"),
    genie: mathsGenie("Differentiation", "c4-differentiation"),
    revision: mathsRevision("Implicit differentiation", "y2-pure-implicit-differentiation"),
  },
  "a2-integration-advanced": {
    module: "pure",
    pmtPage: "integration",
    aqa: [
      pmtAqa("Pure/Integration-2", "Integration"),
      pmtAqa("Pure/Integration-2", "Calculus"),
      ...solomonWorksheets("Pure/Integration-2", 2, [
        "01a. Integrating exponentials and the reciprocal of x",
        "02a. Integrating trigonometric functions",
        "03a. Integrating functions of ax + b",
        "04a. Integration by substitution",
        "05a. Integration by parts",
        "06a. Integration using partial fractions",
        "07a. Differential equations",
        "08a. Differential equations − further questions",
        "09a. Integrating functions defined parametrically",
        "10a. Integration − further questions",
        "11a. Numerical integration − the trapezium rule",
        "12a. Numerical integration − the trapezium rule",
        "13a. Mixed exam-style questions on integration",
        "14a. Mixed exam-style questions on integration",
        "15a. Mixed exam-style questions on integration",
      ]),
    ],
    edexcel: pmtEdexcel("Pure/Integration-2", "Integration by Parts"),
    genie: mathsGenie("Integration", "c4-integration"),
    revision: mathsRevision("Integration by parts", "y2-pure-integration-by-parts"),
  },
  "a2-numerical-methods-and-vectors": {
    module: "pure",
    pmtPage: "numerical-methods",
    aqa: [
      pmtAqa("Pure/Numerical-Methods-2", "Numerical Methods"),
      ...solomonWorksheets("Pure/Numerical-Methods-2", 2, [
        "1a. Locating roots using changes of sign",
        "2a. Iterative methods of solving equations",
        "3a. Iterative methods of solving equations − further questions",
        "4a. Mixed exam-style questions on numerical methods",
      ]),
      pmtAqa("Pure/Vectors-2", "Vectors"),
    ],
    edexcel: pmtEdexcel("Pure/Numerical-Methods-2", "Newton Raphson"),
    genie: mathsGenie("Numerical Methods", "c3-numerical-methods"),
    revision: mathsRevision("The Newton–Raphson method", "y2-pure-the-newton-raphson-method"),
  },
  "as-sampling-and-data": {
    module: "statistics",
    pmtPage: "sampling",
    aqaPage: "data-presentation-and-interpretation",
    aqa: [
      pmtAqa("Statistics/Data-Presentation-and-Interpretation-1", "Numerical Measures"),
      pmtAqa("Statistics/Data-Presentation-and-Interpretation-1", "Correlation & Regression"),
    ],
    edexcel: pmtEdexcel("Statistics/Statistical-Sampling-1", "Sampling"),
    genie: mathsGenie("Representing Data", "s1-representing-data"),
    revision: mathsRevision("Sampling and data collection", "y1-stats-sampling-and-data-collection"),
  },
  "as-probability": {
    module: "statistics",
    pmtPage: "probability",
    edexcel: pmtEdexcel("Statistics/Probability-1", "Probability"),
    aqa: [{
      ...pdfPair(pmtBase, "Probability · Legacy S1", "S1/Topic-Qs/AQA/S1 Probability"),
      answersInQuestionPdf: true,
    }],
    genie: mathsGenie("Probability", "s1-probability"),
    revision: mathsRevision("Intro to probability", "y1-stats-intro-to-probability"),
  },
  "as-distributions-and-hypothesis": {
    module: "statistics",
    pmtPage: "hypothesis-testing",
    aqaPage: "statistical-distributions",
    aqa: [pmtAqa("Statistics/Statistical-Distributions-1", "Binomial Distribution")],
    edexcel: pmtEdexcel("Statistics/Hypothesis-Testing-1", "Hypothesis Testing - Tests on Binomial"),
    genie: mathsGenie("Discrete Random Variables", "s1-discrete-random-variables"),
    revision: mathsRevision("Binomial hypothesis testing", "y1-stats-binomial-hypothesis-testing"),
  },
  "a2-conditional-probability": {
    module: "statistics",
    pmtPage: "probability",
    aqa: [pmtAqa("Statistics/Probability-2", "Probability")],
    edexcel: pmtEdexcel("Statistics/Probability-2", "Conditional Probability"),
    genie: pdfPair(genieCurrentBase, "Conditional probability", "conditional-probability", "conditional-probability-ans"),
    geniePage: "a-level-stats-questions-conditional-probability.php",
    revision: mathsRevision("Conditional probability and Venn diagrams", "y2-stats-conditional-probability-and-venn-diagrams"),
  },
  "a2-normal-and-correlation": {
    module: "statistics",
    pmtPage: "statistical-distributions",
    aqa: [
      pmtAqa("Statistics/Statistical-Distributions-2", "Normal Distribution"),
      pmtAqa("Statistics/Data-Presentation-and-Interpretation-1", "Correlation & Regression"),
      pmtAqa("Statistics/Hypothesis-Testing-2", "Hypothesis Testing"),
    ],
    edexcel: pmtEdexcel("Statistics/Statistical-Distributions-2", "Normal Distribution"),
    genie: mathsGenie("Normal Distribution", "s1-normal-distribution", "s1-normal-distributionans2"),
    revision: mathsRevision("Normal distribution", "y2-stats-normal-distribution"),
  },
  "as-kinematics": {
    module: "mechanics",
    pmtPage: "kinematics",
    aqa: [
      pmtAqa("Mechanics/Kinematics-1", "Kinematics"),
      pmtAqa("Mechanics/Kinematics-1", "Modelling"),
      pmtAqa("Mechanics/Kinematics-1", "Differential Equations", "Differential Equations MS"),
    ],
    edexcel: pmtEdexcel("Mechanics/Kinematics-1", "Kinematics - Uniform Acceleration Formulae"),
    genie: mathsGenie("The Equations of Motion", "m1-suvat"),
    revision: mathsRevision("Kinematics with constant acceleration SUVAT", "y1-mech-kinematics-with-constant-acceleration-suvat"),
  },
  "as-forces-and-newtons-laws": {
    module: "mechanics",
    pmtPage: "forces-and-newtons-laws",
    aqa: [
      {
        ...pdfPair(pmtBase, "Resolving forces · Legacy M1", "M1/Topic-Qs/AQA/M1 Resolving Forces"),
        answersInQuestionPdf: true,
      },
      pmtAqa("Mechanics/Forces-and-Newtons-Laws-1", "Newton's Laws"),
    ],
    edexcel: pdfPair(pmtBase, "Horizontal forces · Legacy M1", "M1/Topic-Qs/Edexcel-Set-1/M1 Dynamics - F = ma horizontally"),
    genie: mathsGenie("Dynamics - F=ma", "m1-dynamics-fma"),
    revision: mathsRevision("Forces in two dimensions", "y1-mech-forces-in-two-dimensions"),
  },
  "a2-moments-and-friction": {
    module: "mechanics",
    pmtPage: "moments",
    aqa: [
      pmtAqa("Mechanics/Moments-2", "Moments and Equilibrium", "Moments and Equilibrium MS"),
      pmtAqa("Mechanics/Forces-and-Newtons-Laws-2", "Resolving Forces"),
    ],
    edexcel: pmtEdexcel("Mechanics/Moments-2", "Moments"),
    genie: mathsGenie("Moments", "m1-moments"),
    revision: mathsRevision("Moments in 1 dimension", "y2-mech-moments-in-1-dimension"),
  },
  "a2-projectiles-and-kinematics": {
    module: "mechanics",
    pmtPage: "kinematics",
    aqa: [
      pmtAqa("Mechanics/Kinematics-2", "Projectiles"),
      pmtAqa("Mechanics/Kinematics-2", "Kinematics", "Kinematics MS"),
    ],
    edexcel: pmtEdexcel("Mechanics/Kinematics-2", "Kinematics - Projectiles"),
    genie: pdfPair(genieCurrentBase, "Projectiles", "projectiles", "projectiles-ans"),
    geniePage: "a-level-mechanics-questions-projectiles.php",
    revision: mathsRevision("Projectiles", "y2-mech-projectiles"),
  },
};

function aqaPaper(title: string, code: string): TopicPdfPack {
  const base = "https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2023/june/";
  return {
    title: "Whole paper · Summer 2023 · " + title,
    questionUrl: base + "AQA-" + code + "-QP-JUN23.PDF",
    markSchemeUrl: base + "AQA-" + code + "-MS-JUN23.PDF",
  };
}

function edexcelPaper(title: string, code: string, date: string) {
  const base = "https://qualifications.pearson.com/content/dam/pdf/A-Level/Mathematics/2017/Exam-materials/";
  return pdfPair(base, title + " · Summer 2023", code + "-que-" + date, code + "-rms-20230817");
}

const officialPapers = {
  aqa: {
    as: {
      pure: aqaPaper("AS Paper 1 · Pure and mechanics", "73561"),
      mechanics: aqaPaper("AS Paper 1 · Pure and mechanics", "73561"),
      statistics: aqaPaper("AS Paper 2 · Pure and statistics", "73562"),
    },
    a2: {
      pure: aqaPaper("A-level Paper 1 · Pure", "73571"),
      mechanics: aqaPaper("A-level Paper 2 · Pure and mechanics", "73572"),
      statistics: aqaPaper("A-level Paper 3 · Pure and statistics", "73573"),
    },
  },
  edexcel: {
    as: {
      pure: edexcelPaper("Whole paper · AS Paper 1 · Pure", "8ma0-01", "20230519"),
      statistics: edexcelPaper("Full section · AS Paper 2 · Statistics", "8ma0-21", "20230526"),
      mechanics: edexcelPaper("Full section · AS Paper 2 · Mechanics", "8ma0-22", "20230526"),
    },
    a2: {
      pure: edexcelPaper("Whole paper · A-level Paper 1 · Pure", "9ma0-01", "20230607"),
      statistics: edexcelPaper("Full section · A-level Paper 3 · Statistics", "9ma0-31", "20230621"),
      mechanics: edexcelPaper("Full section · A-level Paper 3 · Mechanics", "9ma0-32", "20230621"),
    },
  },
};

function source(id: string, name: string, href: string, pack?: TopicPdfPack | TopicPdfPack[]): TopicPdfSource {
  return { id, name, href, packs: Array.isArray(pack) ? pack : pack ? [pack] : [] };
}

export function getTopicPdfSources(slug: string): TopicPdfSource[] {
  const [boardCode, ...parts] = slug.split("-");
  if (boardCode !== "aqa" && boardCode !== "edexcel") return [];
  const board: Board = boardCode;
  const profile = parts.join("-");
  const topic = Object.hasOwn(topics, profile) ? topics[profile] : undefined;
  const year = parts[0] === "as" ? "as" : "a2";
  const page = board === "aqa" ? topic?.aqaPage ?? topic?.pmtPage : topic?.pmtPage;
  const pmtArchive = `https://www.physicsandmathstutor.com/maths-revision/a-level-${board}/`;
  const officialArchive = board === "edexcel"
    ? "https://qualifications.pearson.com/en/qualifications/edexcel-a-levels/mathematics-2017.coursematerials.html"
    : year === "as"
      ? "https://www.aqa.org.uk/subjects/mathematics/as-level/mathematics-7356/assessment-resources"
      : "https://www.aqa.org.uk/subjects/mathematics/a-level/mathematics-7357/assessment-resources";
  return [
    source("pmt", "Physics & Maths Tutor", page ? pmtArchive + page + "/" : pmtArchive, topic?.[board]),
    source("maths-genie", "Old Maths Genie", "https://old.mathsgenie.co.uk/" + (topic?.geniePage ?? "alevel.php"), topic?.genie),
    source("a-level-maths-revision", "ALevelMathsRevision.com",
      "https://alevelmathsrevision.com/maths-categorised-exam-questions/", topic?.revision),
    source("official", board === "aqa" ? "Official AQA past papers" : "Official Edexcel past papers",
      officialArchive, topic && officialPapers[board][year][topic.module]),
  ];
}
