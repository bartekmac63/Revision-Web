import type {
  ExamBoardCode,
  TopicModule,
  TopicYear,
  TopicDifficulty,
} from "../src/lib/constants";

export interface SeedExamBoardInput {
  code: ExamBoardCode;
  name: string;
}

export interface SeedTopicInput {
  boardCode: ExamBoardCode;
  module: TopicModule;
  year: TopicYear;
  orderIndex: number;
  slug: string;
  title: string;
  difficulty: TopicDifficulty;
}

export interface SeedQuestionInput {
  topicSlug: string;
  difficulty: number;
  marks: number;
  promptLatex: string;
  markSchemeLatex: string;
  hints: string[];
}

export const EXAM_BOARDS_SEED: readonly SeedExamBoardInput[] = [
  { code: "AQA", name: "AQA A-Level Maths (7357)" },
  { code: "EDEXCEL", name: "Edexcel A-Level Maths (9MA0)" },
];

type TopicTemplate = Omit<SeedTopicInput, "boardCode" | "slug"> & {
  slugSuffix: string;
};

const CURRICULUM_TEMPLATES: readonly TopicTemplate[] = [
  // =========================================================================
  // PURE — AS (8 topics)
  // =========================================================================
  {
    module: "PURE",
    year: "AS",
    orderIndex: 1,
    slugSuffix: "as-algebra-and-quadratics",
    title: "Proof, Algebra & Quadratics",
    difficulty: "FOUNDATION",
  },
  {
    module: "PURE",
    year: "AS",
    orderIndex: 2,
    slugSuffix: "as-coordinate-geometry",
    title: "Coordinate Geometry & Circles",
    difficulty: "FOUNDATION",
  },
  {
    module: "PURE",
    year: "AS",
    orderIndex: 3,
    slugSuffix: "as-binomial-expansion",
    title: "Binomial Expansion",
    difficulty: "FOUNDATION",
  },
  {
    module: "PURE",
    year: "AS",
    orderIndex: 4,
    slugSuffix: "as-trigonometry",
    title: "Trigonometry & Identities",
    difficulty: "INTERMEDIATE",
  },
  {
    module: "PURE",
    year: "AS",
    orderIndex: 5,
    slugSuffix: "as-exponentials-and-logarithms",
    title: "Exponentials & Logarithms",
    difficulty: "INTERMEDIATE",
  },
  {
    module: "PURE",
    year: "AS",
    orderIndex: 6,
    slugSuffix: "as-differentiation",
    title: "Differentiation",
    difficulty: "FOUNDATION",
  },
  {
    module: "PURE",
    year: "AS",
    orderIndex: 7,
    slugSuffix: "as-integration",
    title: "Integration",
    difficulty: "INTERMEDIATE",
  },
  {
    module: "PURE",
    year: "AS",
    orderIndex: 8,
    slugSuffix: "as-vectors",
    title: "2D Vectors",
    difficulty: "FOUNDATION",
  },

  // =========================================================================
  // PURE — A2 (7 topics)
  // =========================================================================
  {
    module: "PURE",
    year: "A2",
    orderIndex: 1,
    slugSuffix: "a2-algebra-and-partial-fractions",
    title: "Proof, Partial Fractions & General Binomial",
    difficulty: "INTERMEDIATE",
  },
  {
    module: "PURE",
    year: "A2",
    orderIndex: 2,
    slugSuffix: "a2-functions-and-modulus",
    title: "Functions & Modulus",
    difficulty: "INTERMEDIATE",
  },
  {
    module: "PURE",
    year: "A2",
    orderIndex: 3,
    slugSuffix: "a2-sequences-and-series",
    title: "Sequences & Series",
    difficulty: "INTERMEDIATE",
  },
  {
    module: "PURE",
    year: "A2",
    orderIndex: 4,
    slugSuffix: "a2-trigonometry-advanced",
    title: "Radians & Advanced Trigonometry",
    difficulty: "CHALLENGE",
  },
  {
    module: "PURE",
    year: "A2",
    orderIndex: 5,
    slugSuffix: "a2-differentiation-advanced",
    title: "Advanced Differentiation & Parametric Curves",
    difficulty: "CHALLENGE",
  },
  {
    module: "PURE",
    year: "A2",
    orderIndex: 6,
    slugSuffix: "a2-integration-advanced",
    title: "Advanced Integration & Differential Equations",
    difficulty: "CHALLENGE",
  },
  {
    module: "PURE",
    year: "A2",
    orderIndex: 7,
    slugSuffix: "a2-numerical-methods-and-vectors",
    title: "Numerical Methods & 3D Vectors",
    difficulty: "INTERMEDIATE",
  },

  // =========================================================================
  // STATS — AS (3 topics)
  // =========================================================================
  {
    module: "STATS",
    year: "AS",
    orderIndex: 1,
    slugSuffix: "as-sampling-and-data",
    title: "Sampling & Data Presentation",
    difficulty: "FOUNDATION",
  },
  {
    module: "STATS",
    year: "AS",
    orderIndex: 2,
    slugSuffix: "as-probability",
    title: "Probability",
    difficulty: "FOUNDATION",
  },
  {
    module: "STATS",
    year: "AS",
    orderIndex: 3,
    slugSuffix: "as-distributions-and-hypothesis",
    title: "Binomial Distribution & Hypothesis Testing",
    difficulty: "INTERMEDIATE",
  },

  // =========================================================================
  // STATS — A2 (2 topics)
  // =========================================================================
  {
    module: "STATS",
    year: "A2",
    orderIndex: 1,
    slugSuffix: "a2-conditional-probability",
    title: "Conditional Probability & Set Notation",
    difficulty: "INTERMEDIATE",
  },
  {
    module: "STATS",
    year: "A2",
    orderIndex: 2,
    slugSuffix: "a2-normal-and-correlation",
    title: "Normal Distribution & Correlation Hypothesis Testing",
    difficulty: "CHALLENGE",
  },

  // =========================================================================
  // MECHANICS — AS (2 topics)
  // =========================================================================
  {
    module: "MECHANICS",
    year: "AS",
    orderIndex: 1,
    slugSuffix: "as-kinematics",
    title: "Kinematics",
    difficulty: "FOUNDATION",
  },
  {
    module: "MECHANICS",
    year: "AS",
    orderIndex: 2,
    slugSuffix: "as-forces-and-newtons-laws",
    title: "Forces & Newton's Laws",
    difficulty: "INTERMEDIATE",
  },

  // =========================================================================
  // MECHANICS — A2 (2 topics)
  // =========================================================================
  {
    module: "MECHANICS",
    year: "A2",
    orderIndex: 1,
    slugSuffix: "a2-moments-and-friction",
    title: "Moments & Friction",
    difficulty: "CHALLENGE",
  },
  {
    module: "MECHANICS",
    year: "A2",
    orderIndex: 2,
    slugSuffix: "a2-projectiles-and-kinematics",
    title: "Projectiles & 2D Kinematics",
    difficulty: "CHALLENGE",
  },
];

export const TOPICS_SEED: SeedTopicInput[] = EXAM_BOARDS_SEED.flatMap((board) =>
  CURRICULUM_TEMPLATES.map((tpl) => ({
    boardCode: board.code,
    module: tpl.module,
    year: tpl.year,
    orderIndex: tpl.orderIndex,
    slug: `${board.code.toLowerCase()}-${tpl.slugSuffix}`,
    title: tpl.title,
    difficulty: tpl.difficulty,
  })),
);

export const QUESTIONS_SEED: SeedQuestionInput[] = [
  // =========================================================================
  // AQA — PURE AS
  // =========================================================================
  {
    topicSlug: "aqa-as-differentiation",
    difficulty: 2,
    marks: 5,
    promptLatex:
      "A curve has equation $y = x^3 - 6x^2 + 9x + 4$. Find the coordinates of the two stationary points and determine the nature of each stationary point.",
    markSchemeLatex: `1. Differentiate to find $\\frac{\\mathrm{d}y}{\\mathrm{d}x} = 3x^2 - 12x + 9$ (**M1**).
2. Set $\\frac{\\mathrm{d}y}{\\mathrm{d}x} = 0$: $3(x-1)(x-3) = 0 \\implies x = 1$ or $x = 3$ (**M1**).
3. Substitute into $y$: points are $(1, 8)$ and $(3, 4)$ (**A1**).
4. Compute $\\frac{\\mathrm{d}^2 y}{\\mathrm{d}x^2} = 6x - 12$ (**M1**).
5. At $x = 1$, $\\frac{\\mathrm{d}^2 y}{\\mathrm{d}x^2} = -6 < 0$ (local maximum); at $x = 3$, $\\frac{\\mathrm{d}^2 y}{\\mathrm{d}x^2} = 6 > 0$ (local minimum) (**A1**).`,
    hints: [
      "Differentiate term-by-term and solve dy/dx = 0.",
      "Use the second derivative d²y/dx² to classify each point.",
    ],
  },
  {
    topicSlug: "aqa-as-algebra-and-quadratics",
    difficulty: 2,
    marks: 4,
    promptLatex:
      "The quadratic equation $kx^2 + (2k + 3)x + k = 0$, where $k \\ne 0$, has two distinct real roots. Find the set of possible values of $k$.",
    markSchemeLatex: `1. Identify discriminant condition $b^2 - 4ac > 0$ (**B1**).
2. Substitute $a = k$, $b = 2k+3$, $c = k$: $(2k+3)^2 - 4k^2 > 0$ (**M1**).
3. Expand and simplify: $4k^2 + 12k + 9 - 4k^2 > 0 \\implies 12k + 9 > 0$ (**A1**).
4. Solve and exclude $k = 0$: $k > -\\frac{3}{4},\\; k \\ne 0$ (**A1**).`,
    hints: [
      "Two distinct real roots means the discriminant b² - 4ac is strictly greater than 0.",
      "Remember the question states k ≠ 0.",
    ],
  },
  {
    topicSlug: "aqa-as-coordinate-geometry",
    difficulty: 3,
    marks: 5,
    promptLatex:
      "A circle $C$ has equation $x^2 + y^2 - 6x + 8y - 11 = 0$. Find the centre and radius of $C$, and determine whether the point $P(7, -1)$ lies inside, on, or outside $C$.",
    markSchemeLatex: `1. Complete the square: $(x - 3)^2 - 9 + (y + 4)^2 - 16 - 11 = 0$ (**M1**).
2. Rearrange to $(x - 3)^2 + (y + 4)^2 = 36$, giving centre $(3, -4)$ (**A1**) and radius $r = 6$ (**A1**).
3. Calculate $CP^2 = (7 - 3)^2 + (-1 - (-4))^2 = 4^2 + 3^2 = 25$ (**M1**).
4. Since $CP = 5 < 6$, $P$ lies inside the circle $C$ (**A1**).`,
    hints: [
      "Group the x terms and y terms separately and complete the square.",
      "Compare the distance from the centre to P with the radius r.",
    ],
  },
  {
    topicSlug: "aqa-as-integration",
    difficulty: 2,
    marks: 4,
    promptLatex:
      "Evaluate the definite integral $$\\int_1^4 \\left(3\\sqrt{x} - \\frac{4}{x^2}\\right)\\mathrm{d}x.$$",
    markSchemeLatex: `1. Rewrite integrand in index form: $3x^{1/2} - 4x^{-2}$ (**B1**).
2. Integrate term-by-term: $\\left[2x^{3/2} + 4x^{-1}\\right]_1^4$ (**M1** **A1**).
3. Evaluate limits: $(2(8) + 1) - (2(1) + 4) = 17 - 6 = 11$ (**A1**).`,
    hints: [
      "Write √x as x^(1/2) and 4/x² as 4x^(-2) before integrating.",
      "Do not forget to subtract the lower limit value from the upper limit value.",
    ],
  },

  // =========================================================================
  // AQA — PURE A2
  // =========================================================================
  {
    topicSlug: "aqa-a2-sequences-and-series",
    difficulty: 3,
    marks: 5,
    promptLatex:
      "A geometric series has first term $a = 12$ and sum to infinity $S_\\infty = 18$. Find the common ratio $r$ and the sum of the first $5$ terms, giving your answer as an exact fraction.",
    markSchemeLatex: `1. Use $S_\\infty = \\frac{a}{1 - r} \\implies 18 = \\frac{12}{1 - r}$ (**M1**).
2. Solve for $r$: $1 - r = \\frac{2}{3} \\implies r = \\frac{1}{3}$ (**A1**).
3. Substitute into $S_5 = \\frac{a(1 - r^5)}{1 - r} = \\frac{12\\left(1 - (1/3)^5\\right)}{2/3}$ (**M1**).
4. Simplify: $S_5 = 18\\left(1 - \\frac{1}{243}\\right) = 18 \\times \\frac{242}{243} = \\frac{484}{27}$ (**A1** **A1**).`,
    hints: [
      "Use S∞ = a / (1 - r) first to find r.",
      "Check |r| < 1 so the infinite sum is valid, then apply the finite sum formula.",
    ],
  },
  {
    topicSlug: "aqa-a2-differentiation-advanced",
    difficulty: 4,
    marks: 5,
    promptLatex:
      "A curve is defined implicitly by $x^2 + 3xy + y^2 = 11$. Find the gradient $\\frac{\\mathrm{d}y}{\\mathrm{d}x}$ at the point $(1, 2)$.",
    markSchemeLatex: `1. Differentiate term-by-term with respect to $x$: $2x + 3y + 3x\\frac{\\mathrm{d}y}{\\mathrm{d}x} + 2y\\frac{\\mathrm{d}y}{\\mathrm{d}x} = 0$ (**M1** for product rule on $3xy$, **M1** for $2y\\frac{\\mathrm{d}y}{\\mathrm{d}x}$).
2. Rearrange for $\\frac{\\mathrm{d}y}{\\mathrm{d}x}$: $\\frac{\\mathrm{d}y}{\\mathrm{d}x} = -\\frac{2x + 3y}{3x + 2y}$ (**A1**).
3. Substitute $(1, 2)$: $\\frac{\\mathrm{d}y}{\\mathrm{d}x} = -\\frac{2(1) + 3(2)}{3(1) + 2(2)}$ (**M1**).
4. Obtain $-\\frac{8}{7}$ (**A1**).`,
    hints: [
      "Apply the product rule to 3xy when differentiating with respect to x.",
      "Remember that differentiating y² with respect to x gives 2y(dy/dx).",
    ],
  },
  {
    topicSlug: "aqa-a2-integration-advanced",
    difficulty: 4,
    marks: 5,
    promptLatex:
      "Use integration by parts to find the exact value of $$\\int_0^{\\pi/2} x\\cos x\\,\\mathrm{d}x.$$",
    markSchemeLatex: `1. Choose $u = x$ ($u' = 1$) and $\\frac{\\mathrm{d}v}{\\mathrm{d}x} = \\cos x$ ($v = \\sin x$) (**M1**).
2. Apply parts formula: $\\big[x\\sin x\\big]_0^{\\pi/2} - \\int_0^{\\pi/2} \\sin x\\,\\mathrm{d}x$ (**A1**).
3. Integrate $\\sin x$: $\\big[x\\sin x + \\cos x\\big]_0^{\\pi/2}$ (**M1** **A1**).
4. Evaluate limits: $\\left(\\frac{\\pi}{2}(1) + 0\\right) - (0 + 1) = \\frac{\\pi}{2} - 1$ (**A1**).`,
    hints: [
      "Let u = x so it simplifies to 1 upon differentiation.",
      "Careful with signs when integrating -sin(x).",
    ],
  },

  // =========================================================================
  // AQA — STATS AS & A2
  // =========================================================================
  {
    topicSlug: "aqa-as-probability",
    difficulty: 2,
    marks: 4,
    promptLatex:
      "Events $A$ and $B$ satisfy $P(A) = 0.45$, $P(B) = 0.30$, and $P(A \\cup B) = 0.615$. Find $P(A \\cap B)$ and determine whether $A$ and $B$ are independent.",
    markSchemeLatex: `1. Use $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$ (**M1**).
2. Compute $P(A \\cap B) = 0.45 + 0.30 - 0.615 = 0.135$ (**A1**).
3. Compute $P(A)P(B) = 0.45 \\times 0.30 = 0.135$ (**M1**).
4. Since $P(A \\cap B) = P(A)P(B)$, $A$ and $B$ are independent (**A1**).`,
    hints: [
      "Rearrange the addition formula to isolate P(A ∩ B).",
      "Compare P(A ∩ B) with P(A) × P(B) to test independence.",
    ],
  },
  {
    topicSlug: "aqa-as-distributions-and-hypothesis",
    difficulty: 3,
    marks: 5,
    promptLatex:
      "A machine produces bolts with a historical defect rate of $p = 0.15$. A sample of $20$ bolts is inspected and $6$ are defective. Test at the $5\\%$ significance level whether the defect rate has increased, given $P(X \\ge 6) = 0.0673$ and $P(X \\ge 7) = 0.0219$ for $X \\sim B(20, 0.15)$.",
    markSchemeLatex: `1. State hypotheses: $H_0: p = 0.15$, $H_1: p > 0.15$ (**B1**).
2. Identify one-tailed test with significance level $\\alpha = 0.05$ (**B1**).
3. Compare observed $p$-value $P(X \\ge 6) = 0.0673$ with $0.05$ (**M1**).
4. Since $0.0673 > 0.05$, do not reject $H_0$ (**A1**).
5. Conclude there is insufficient evidence that the defect rate has increased (**A1**).`,
    hints: [
      "'Increased' indicates a one-tailed upper test: H₁: p > 0.15.",
      "Reject H₀ only if the tail probability P(X ≥ 6) is less than 0.05.",
    ],
  },
  {
    topicSlug: "aqa-a2-normal-and-correlation",
    difficulty: 4,
    marks: 5,
    promptLatex:
      "The mass $M$ of apples is modelled by $M \\sim N(160, 12^2)$ in grams. Find $P(M > 175)$, given $\\Phi(1.25) = 0.8944$.",
    markSchemeLatex: `1. Standardise: $z = \\frac{175 - 160}{12} = 1.25$ (**M1** **A1**).
2. Express upper tail: $P(M > 175) = P(Z > 1.25) = 1 - \\Phi(1.25)$ (**M1**).
3. Compute $1 - 0.8944 = 0.1056$ (**A1** **A1**).`,
    hints: [
      "Convert 175 to a standard normal z-score using z = (x - μ) / σ.",
      "Use symmetry or 1 - Φ(z) for a greater-than probability.",
    ],
  },

  // =========================================================================
  // AQA — MECHANICS AS & A2
  // =========================================================================
  {
    topicSlug: "aqa-as-kinematics",
    difficulty: 2,
    marks: 4,
    promptLatex:
      "A particle accelerates uniformly from rest along a straight line and covers $45\\text{ m}$ in $3\\text{ s}$. Find its acceleration and its speed after $3\\text{ s}$.",
    markSchemeLatex: `1. Use $s = ut + \\frac{1}{2}at^2$ with $u = 0, s = 45, t = 3$: $45 = 0 + \\frac{1}{2}a(9)$ (**M1**).
2. Solve for acceleration: $a = 10\\text{ m s}^{-2}$ (**A1**).
3. Use $v = u + at$: $v = 0 + 10(3)$ (**M1**).
4. Obtain $v = 30\\text{ m s}^{-1}$ (**A1**).`,
    hints: [
      "'From rest' means initial velocity u = 0.",
      "Pick the SUVAT formula connecting s, u, a, and t.",
    ],
  },
  {
    topicSlug: "aqa-a2-moments-and-friction",
    difficulty: 4,
    marks: 6,
    promptLatex:
      "A uniform plank $AB$ of length $6\\text{ m}$ and mass $20\\text{ kg}$ rests horizontally on two supports at $A$ and at $C$, where $AC = 4\\text{ m}$. A child of mass $40\\text{ kg}$ stands at $B$. Taking $g = 9.8\\text{ m s}^{-2}$, find the reaction forces at $A$ and $C$.",
    markSchemeLatex: `1. Model weight of plank $20g$ acting at midpoint $3\\text{ m}$ from $A$ (**B1**).
2. Take moments about $A$: $R_C \\times 4 = 20g(3) + 40g(6)$ (**M1** **A1**).
3. Solve for $R_C$: $4R_C = 300g \\implies R_C = 75g = 735\\text{ N}$ (**A1**).
4. Resolve vertically: $R_A + R_C = 20g + 40g = 60g$ (**M1**).
5. This would require $R_A = -15g = -147\\text{ N}$. A simple support cannot pull down, so both reactions cannot satisfy static equilibrium. The plank loses contact at $A$ and starts to tip about $C$ (**A1**).`,
    hints: [
      "The centre of mass of a uniform plank is at its midpoint, 3 m from A.",
      "Take moments about A first to eliminate the reaction at A.",
    ],
  },

  // =========================================================================
  // EDEXCEL — PURE AS
  // =========================================================================
  {
    topicSlug: "edexcel-as-differentiation",
    difficulty: 2,
    marks: 5,
    promptLatex:
      "Find the equation of the normal to the curve $y = x^2 - \\frac{8}{x}$ at the point where $x = 2$, giving your answer in the form $ax + by + c = 0$ where $a, b, c \\in \\mathbb{Z}$.",
    markSchemeLatex: `1. At $x = 2$, $y = 4 - 4 = 0$, so point is $(2, 0)$ (**B1**).
2. Differentiate: $\\frac{\\mathrm{d}y}{\\mathrm{d}x} = 2x + 8x^{-2}$ (**M1** **A1**).
3. At $x = 2$, tangent gradient $m_T = 4 + 2 = 6$, so normal gradient $m_N = -\\frac{1}{6}$ (**M1**).
4. Line equation $y - 0 = -\\frac{1}{6}(x - 2) \\implies x + 6y - 2 = 0$ (**A1**).`,
    hints: [
      "Rewrite 8/x as 8x^(-1) before differentiating.",
      "The normal gradient is the negative reciprocal of the tangent gradient.",
    ],
  },
  {
    topicSlug: "edexcel-as-binomial-expansion",
    difficulty: 2,
    marks: 4,
    promptLatex:
      "Find the first three terms, in ascending powers of $x$, of the binomial expansion of $(2 - 3x)^5$, simplifying each coefficient.",
    markSchemeLatex: `1. Write terms using $\\binom{5}{r}2^{5-r}(-3x)^r$: $2^5 + 5(2^4)(-3x) + 10(2^3)(-3x)^2$ (**M1**).
2. Constant term: $32$ (**B1**).
3. Linear term: $5 \\times 16 \\times (-3)x = -240x$ (**A1**).
4. Quadratic term: $10 \\times 8 \\times 9x^2 = 720x^2$, giving $32 - 240x + 720x^2$ (**A1**).`,
    hints: [
      "Keep the negative sign inside (-3x) when raising to powers.",
      "Check binomial coefficients: 1, 5, 10 for the first three terms of power 5.",
    ],
  },
  {
    topicSlug: "edexcel-as-trigonometry",
    difficulty: 3,
    marks: 5,
    promptLatex:
      "Solve the equation $2\\cos^2\\theta + 3\\sin\\theta = 3$ for $0^\\circ \\le \\theta < 360^\\circ$.",
    markSchemeLatex: `1. Substitute $\\cos^2\\theta = 1 - \\sin^2\\theta$: $2(1 - \\sin^2\\theta) + 3\\sin\\theta = 3$ (**M1**).
2. Rearrange: $2\\sin^2\\theta - 3\\sin\\theta + 1 = 0$ (**A1**).
3. Factorise: $(2\\sin\\theta - 1)(\\sin\\theta - 1) = 0 \\implies \\sin\\theta = \\frac{1}{2}$ or $\\sin\\theta = 1$ (**M1**).
4. Solve in $[0^\\circ, 360^\\circ)$: $\\theta = 30^\\circ, 90^\\circ, 150^\\circ$ (**A1** **A1**).`,
    hints: [
      "Use sin²θ + cos²θ = 1 to express everything in terms of sinθ.",
      "Do not miss the second-quadrant solution for sinθ = 1/2.",
    ],
  },
  {
    topicSlug: "edexcel-as-exponentials-and-logarithms",
    difficulty: 3,
    marks: 4,
    promptLatex:
      "Solve the equation $\\log_2(x + 5) - \\log_2(x - 1) = 3$.",
    markSchemeLatex: `1. Combine logs: $\\log_2\\!\\left(\\frac{x+5}{x-1}\\right) = 3$ (**M1**).
2. Convert to exponential form: $\\frac{x+5}{x-1} = 2^3 = 8$ (**M1**).
3. Solve: $x + 5 = 8x - 8 \\implies 7x = 13 \\implies x = \\frac{13}{7}$ (**A1**).
4. Verify domain $x > 1$: $\\frac{13}{7} > 1$, so solution is valid (**B1**).`,
    hints: [
      "Use log_a(M) - log_a(N) = log_a(M/N).",
      "Always check that your solution makes every log argument positive.",
    ],
  },

  // =========================================================================
  // EDEXCEL — PURE A2
  // =========================================================================
  {
    topicSlug: "edexcel-a2-algebra-and-partial-fractions",
    difficulty: 3,
    marks: 5,
    promptLatex:
      "Express $\\frac{7x - 1}{(x + 1)(x - 3)}$ in partial fractions, and hence find $\\int \\frac{7x - 1}{(x + 1)(x - 3)}\\,\\mathrm{d}x$ for $x > 3$.",
    markSchemeLatex: `1. Set $\\frac{7x - 1}{(x + 1)(x - 3)} \\equiv \\frac{A}{x + 1} + \\frac{B}{x - 3} \\implies 7x - 1 \\equiv A(x - 3) + B(x + 1)$ (**M1**).
2. Substitute $x = 3 \\implies 20 = 4B \\implies B = 5$; substitute $x = -1 \\implies -8 = -4A \\implies A = 2$ (**A1** **A1**).
3. Integrate $\\int \\left(\\frac{2}{x+1} + \\frac{5}{x-3}\\right)\\mathrm{d}x$ (**M1**).
4. Obtain $2\\ln(x + 1) + 5\\ln(x - 3) + c$ (**A1**).`,
    hints: [
      "Write A/(x+1) + B/(x-3) and multiply through by the denominator.",
      "Substitute x = 3 and x = -1 to find A and B quickly.",
    ],
  },
  {
    topicSlug: "edexcel-a2-trigonometry-advanced",
    difficulty: 4,
    marks: 5,
    promptLatex:
      "Express $3\\cos\\theta + 4\\sin\\theta$ in the form $R\\cos(\\theta - \\alpha)$, where $R > 0$ and $0 < \\alpha < \\frac{\\pi}{2}$. Give $\\alpha$ in radians to $3$ decimal places.",
    markSchemeLatex: `1. Expand $R\\cos(\\theta - \\alpha) = R\\cos\\theta\\cos\\alpha + R\\sin\\theta\\sin\\alpha$ (**M1**).
2. Equate coefficients: $R\\cos\\alpha = 3$ and $R\\sin\\alpha = 4$ (**A1**).
3. Calculate $R = \\sqrt{3^2 + 4^2} = 5$ (**A1**).
4. Compute $\\tan\\alpha = \\frac{4}{3}$ (**M1**) $\\implies \\alpha = \\arctan(4/3) \\approx 0.927\\text{ rad}$ (**A1**).`,
    hints: [
      "Use the compound angle identity cos(θ - α) = cosθ cosα + sinθ sinα.",
      "Make sure your calculator is in radian mode for α.",
    ],
  },
  {
    topicSlug: "edexcel-a2-numerical-methods-and-vectors",
    difficulty: 3,
    marks: 4,
    promptLatex:
      "Show that the equation $x^3 - 4x - 2 = 0$ has a root $\\alpha$ in the interval $[2, 3]$, and perform one iteration of the Newton-Raphson method starting at $x_0 = 2.2$ to find $x_1$ to $4$ decimal places.",
    markSchemeLatex: `1. Let $f(x) = x^3 - 4x - 2$. $f(2) = -2 < 0$ and $f(3) = 13 > 0$; since $f$ is continuous and changes sign, $\\alpha \\in (2, 3)$ (**M1** **A1**).
2. Differentiate: $f'(x) = 3x^2 - 4$ (**B1**).
3. Apply $x_1 = 2.2 - \\frac{2.2^3 - 4(2.2) - 2}{3(2.2)^2 - 4} = 2.2 - \\frac{-0.152}{10.52} \\approx 2.2144$ (**A1**).`,
    hints: [
      "State both the sign change and that f(x) is continuous on [2, 3].",
      "Newton-Raphson uses x_{n+1} = x_n - f(x_n) / f'(x_n).",
    ],
  },

  // =========================================================================
  // EDEXCEL — STATS AS & A2
  // =========================================================================
  {
    topicSlug: "edexcel-as-probability",
    difficulty: 2,
    marks: 4,
    promptLatex:
      "A bag contains $5$ red counters and $3$ blue counters. Two counters are drawn at random without replacement. Find the probability that the two counters are of different colours.",
    markSchemeLatex: `1. Identify the two mutually exclusive outcomes: Red then Blue ($RB$) or Blue then Red ($BR$) (**B1**).
2. Compute $P(RB) = \\frac{5}{8} \\times \\frac{3}{7} = \\frac{15}{56}$ (**M1**).
3. Compute $P(BR) = \\frac{3}{8} \\times \\frac{5}{7} = \\frac{15}{56}$ (**A1**).
4. Sum probabilities: $\\frac{15}{56} + \\frac{15}{56} = \\frac{15}{28}$ (**A1**).`,
    hints: [
      "Without replacement means the denominator decreases from 8 to 7 on the second draw.",
      "Add both orders: Red-then-Blue and Blue-then-Red.",
    ],
  },
  {
    topicSlug: "edexcel-a2-conditional-probability",
    difficulty: 3,
    marks: 5,
    promptLatex:
      "For events $A$ and $B$, $P(A) = 0.6$, $P(B \\mid A) = 0.25$, and $P(B \\mid A') = 0.4$. Find $P(B)$ and $P(A \\mid B)$.",
    markSchemeLatex: `1. Compute $P(A \\cap B) = P(A)P(B \\mid A) = 0.6 \\times 0.25 = 0.15$ (**M1**).
2. Compute $P(A' \\cap B) = 0.4 \\times 0.4 = 0.16$ (**M1**).
3. Sum: $P(B) = 0.15 + 0.16 = 0.31$ (**A1**).
4. Apply conditional formula: $P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)} = \\frac{0.15}{0.31}$ (**M1**) $= \\frac{15}{31} \\approx 0.484$ (**A1**).`,
    hints: [
      "Draw a tree diagram starting with A and A'.",
      "Use P(A | B) = P(A ∩ B) / P(B).",
    ],
  },

  // =========================================================================
  // EDEXCEL — MECHANICS AS & A2
  // =========================================================================
  {
    topicSlug: "edexcel-as-kinematics",
    difficulty: 2,
    marks: 5,
    promptLatex:
      "A ball is projected vertically upwards from ground level with speed $24.5\\text{ m s}^{-1}$. Taking $g = 9.8\\text{ m s}^{-2}$, find the greatest height reached by the ball and the total time before it returns to the ground.",
    markSchemeLatex: `1. At greatest height, $v = 0$. Use $v^2 = u^2 + 2as$: $0 = 24.5^2 - 2(9.8)h$ (**M1**).
2. Solve for $h$: $h = \\frac{600.25}{19.6} = 30.625\\text{ m}$ (**A1**).
3. For return to ground, $s = 0$ in $s = ut + \\frac{1}{2}at^2$: $0 = 24.5t - 4.9t^2$ (**M1**).
4. Factorise: $4.9t(5 - t) = 0$ (**A1**), giving $t = 5\\text{ s}$ ($t > 0$) (**A1**).`,
    hints: [
      "Take upwards as positive so acceleration is a = -9.8 m s⁻².",
      "At the highest point, vertical velocity v = 0; at ground return, displacement s = 0.",
    ],
  },
  {
    topicSlug: "edexcel-as-forces-and-newtons-laws",
    difficulty: 3,
    marks: 5,
    promptLatex:
      "Two particles $P$ and $Q$, of masses $5\\text{ kg}$ and $3\\text{ kg}$ respectively, are connected by a light inextensible string passing over a smooth fixed pulley. The system is released from rest. Taking $g = 9.8\\text{ m s}^{-2}$, find the acceleration of the particles and the tension in the string.",
    markSchemeLatex: `1. Equation of motion for $P$ (downwards): $5g - T = 5a$ (**M1**).
2. Equation of motion for $Q$ (upwards): $T - 3g = 3a$ (**M1**).
3. Add equations: $2g = 8a \\implies a = \\frac{g}{4} = 2.45\\text{ m s}^{-2}$ (**A1**).
4. Substitute back to find tension: $T = 3(9.8 + 2.45)$ (**M1**) $= 36.75\\text{ N}$ (**A1**).`,
    hints: [
      "Since the pulley is smooth and the string is light, tension T is the same on both sides.",
      "Add your two F = ma equations to eliminate T immediately.",
    ],
  },
  {
    topicSlug: "edexcel-a2-projectiles-and-kinematics",
    difficulty: 4,
    marks: 5,
    promptLatex:
      "A particle is projected from a point on horizontal ground with speed $20\\text{ m s}^{-1}$ at an angle of $30^\\circ$ above the horizontal. Taking $g = 9.8\\text{ m s}^{-2}$, find the horizontal range of the particle to $3$ significant figures.",
    markSchemeLatex: `1. Resolve initial velocity: $u_x = 20\\cos 30^\\circ = 10\\sqrt{3}\\text{ m s}^{-1}$, $u_y = 20\\sin 30^\\circ = 10\\text{ m s}^{-1}$ (**B1**).
2. Vertical motion at landing ($y = 0$): $0 = 10t - 4.9t^2$ (**M1**).
3. Solve for flight time ($t > 0$): $t = \\frac{10}{4.9} = \\frac{100}{49}\\text{ s}$ (**A1**).
4. Horizontal range: $R = u_x t = 10\\sqrt{3} \\times \\frac{100}{49}$ (**M1**) $\\approx 35.3\\text{ m}$ (3 s.f.) (**A1**).`,
    hints: [
      "Split the initial velocity into horizontal (U cos α) and vertical (U sin α) components.",
      "Find the time of flight from vertical displacement y = 0, then multiply by constant horizontal velocity.",
    ],
  },
];
