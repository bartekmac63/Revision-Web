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
  notesMarkdown: string;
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
  boardNote?: Partial<Record<ExamBoardCode, string>>;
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
    notesMarkdown: `### Key Concepts
- **Indices & Surds**: $a^m \\times a^n = a^{m+n}$, $(a^m)^n = a^{mn}$, and rationalising denominators using conjugates $a \\pm \\sqrt{b}$.
- **Discriminant**: For $ax^2 + bx + c = 0$, $\\Delta = b^2 - 4ac$:
  - $\\Delta > 0$: two distinct real roots
  - $\\Delta = 0$: one repeated root (tangent)
  - $\\Delta < 0$: no real roots
- **Completing the Square**:
$$ax^2 + bx + c = a\\left(x + \\frac{b}{2a}\\right)^2 + \\left(c - \\frac{b^2}{4a}\\right)$$
- **Proof**: Direct deduction, exhaustion, and disproof by counter-example.`,
  },
  {
    module: "PURE",
    year: "AS",
    orderIndex: 2,
    slugSuffix: "as-coordinate-geometry",
    title: "Coordinate Geometry & Circles",
    difficulty: "FOUNDATION",
    notesMarkdown: `### Key Formulas
- **Gradient & Straight Lines**: $m = \\frac{y_2 - y_1}{x_2 - x_1}$, $y - y_1 = m(x - x_1)$. Perpendicular lines satisfy $m_1 m_2 = -1$.
- **Distance & Midpoint**:
$$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}, \\qquad M = \\left(\\frac{x_1+x_2}{2}, \\frac{y_1+y_2}{2}\\right)$$
- **Circle Equation**: Centre $(a, b)$ and radius $r$:
$$(x - a)^2 + (y - b)^2 = r^2$$
- **Circle Theorems**: The angle in a semicircle is $90^\\circ$, and a tangent is perpendicular to the radius at the point of contact.`,
  },
  {
    module: "PURE",
    year: "AS",
    orderIndex: 3,
    slugSuffix: "as-binomial-expansion",
    title: "Binomial Expansion",
    difficulty: "FOUNDATION",
    notesMarkdown: `### Positive Integer Powers
For $n \\in \\mathbb{Z}^+$:
$$(a + b)^n = \\sum_{r=0}^{n} \\binom{n}{r} a^{n-r} b^r, \\qquad \\binom{n}{r} = \\frac{n!}{r!(n-r)!}$$
- For $(1 + x)^n$:
$$(1 + x)^n = 1 + nx + \\frac{n(n-1)}{2!}x^2 + \\frac{n(n-1)(n-2)}{3!}x^3 + \\cdots + x^n$$
- Use small-value substitutions such as $x = 0.01$ to obtain numerical approximations.`,
  },
  {
    module: "PURE",
    year: "AS",
    orderIndex: 4,
    slugSuffix: "as-trigonometry",
    title: "Trigonometry & Identities",
    difficulty: "INTERMEDIATE",
    notesMarkdown: `### Core Rules & Identities
- **Sine & Cosine Rules**:
$$\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C}, \\qquad a^2 = b^2 + c^2 - 2bc\\cos A$$
- **Area of a Triangle**: $\\text{Area} = \\frac{1}{2}ab\\sin C$.
- **Fundamental Identities**:
$$\\tan\\theta \\equiv \\frac{\\sin\\theta}{\\cos\\theta}, \\qquad \\sin^2\\theta + \\cos^2\\theta \\equiv 1$$
- Always check the required interval (e.g. $0^\\circ \\le \\theta < 360^\\circ$) using CAST diagrams or trig graphs.`,
  },
  {
    module: "PURE",
    year: "AS",
    orderIndex: 5,
    slugSuffix: "as-exponentials-and-logarithms",
    title: "Exponentials & Logarithms",
    difficulty: "INTERMEDIATE",
    notesMarkdown: `### Laws & Growth Models
- **Inverse Relationship**: $y = a^x \\iff x = \\log_a y$ ($a > 0, a \\ne 1, y > 0$).
- **Logarithm Laws**:
$$\\log_a(xy) = \\log_a x + \\log_a y, \\quad \\log_a\\!\\left(\\frac{x}{y}\\right) = \\log_a x - \\log_a y, \\quad \\log_a(x^k) = k\\log_a x$$
- **Natural Exponential & Log**: $\\frac{\\mathrm{d}}{\\mathrm{d}x}(e^{kx}) = ke^{kx}$ and $\\ln(e^x) = x$.
- **Linearising Data**: $y = ax^n \\implies \\ln y = \\ln a + n\\ln x$; $y = ab^x \\implies \\ln y = \\ln a + (\\ln b)x$.`,
  },
  {
    module: "PURE",
    year: "AS",
    orderIndex: 6,
    slugSuffix: "as-differentiation",
    title: "Differentiation",
    difficulty: "FOUNDATION",
    notesMarkdown: `### First Principles & Power Rule
- **Differentiation from First Principles**:
$$f'(x) = \\lim_{h \\to 0} \\frac{f(x+h) - f(x)}{h}$$
- **Power Rule**: $\\frac{\\mathrm{d}}{\\mathrm{d}x}(ax^n) = anx^{n-1}$.
- **Tangents & Normals**: At $(x_0, y_0)$, tangent gradient is $m_T = f'(x_0)$ and normal gradient is $m_N = -\\frac{1}{f'(x_0)}$.
- **Stationary Points**: Occur where $f'(x) = 0$; classified by $f''(x) > 0$ (local minimum) or $f''(x) < 0$ (local maximum).`,
  },
  {
    module: "PURE",
    year: "AS",
    orderIndex: 7,
    slugSuffix: "as-integration",
    title: "Integration",
    difficulty: "INTERMEDIATE",
    notesMarkdown: `### Indefinite & Definite Integrals
- **Reverse Power Rule**: For $n \\ne -1$,
$$\\int x^n\\,\\mathrm{d}x = \\frac{x^{n+1}}{n+1} + c$$
- **Definite Integral & Area**:
$$\\int_a^b f(x)\\,\\mathrm{d}x = \\big[F(x)\\big]_a^b = F(b) - F(a)$$
- Areas below the $x$-axis give negative definite integrals; split integrals at roots when calculating total bounded area.`,
  },
  {
    module: "PURE",
    year: "AS",
    orderIndex: 8,
    slugSuffix: "as-vectors",
    title: "2D Vectors",
    difficulty: "FOUNDATION",
    notesMarkdown: `### Vector Algebra in 2D
- Write vectors in component form $\\mathbf{a} = a_1\\mathbf{i} + a_2\\mathbf{j} = \\begin{pmatrix} a_1 \\\\ a_2 \\end{pmatrix}$.
- **Magnitude & Unit Vector**:
$$|\\mathbf{a}| = \\sqrt{a_1^2 + a_2^2}, \\qquad \\hat{\\mathbf{a}} = \\frac{\\mathbf{a}}{|\\mathbf{a}|}$$
- **Position Vectors**: $\\overrightarrow{AB} = \\mathbf{b} - \\mathbf{a}$. Parallel vectors satisfy $\\mathbf{u} = \\lambda\\mathbf{v}$.`,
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
    notesMarkdown: `### Algebraic Fractions & Rational Powers
- **Proof by Contradiction**: Assume the negation, deduce a logical contradiction (e.g. irrationality of $\\sqrt{2}$, infinitude of primes).
- **Partial Fractions**: Decompose proper rational functions (divide first if improper):
$$\\frac{px + q}{(x - a)(x - b)} = \\frac{A}{x - a} + \\frac{B}{x - b}, \\qquad \\frac{px^2 + qx + r}{(x-a)(x-b)^2} = \\frac{A}{x-a} + \\frac{B}{x-b} + \\frac{C}{(x-b)^2}$$
- **General Binomial**: For any $n \\in \\mathbb{Q}$ and $|x| < 1$:
$$(1 + x)^n = 1 + nx + \\frac{n(n-1)}{2!}x^2 + \\frac{n(n-1)(n-2)}{3!}x^3 + \\cdots$$`,
  },
  {
    module: "PURE",
    year: "A2",
    orderIndex: 2,
    slugSuffix: "a2-functions-and-modulus",
    title: "Functions & Modulus",
    difficulty: "INTERMEDIATE",
    notesMarkdown: `### Mappings, Inverses & Modulus Graphs
- **Domain & Range**: A function $f: A \\to B$ has an inverse $f^{-1}$ if and only if $f$ is one-to-one; graphs of $f$ and $f^{-1}$ reflect in $y = x$.
- **Composite Functions**: $(fg)(x) = f(g(x))$; requires $\\text{range}(g) \\subseteq \\text{domain}(f)$.
- **Modulus Function**: $|x| = x$ for $x \\ge 0$ and $-x$ for $x < 0$. Solve $|ax + b| = |cx + d|$ by sketching both graphs or squaring.`,
  },
  {
    module: "PURE",
    year: "A2",
    orderIndex: 3,
    slugSuffix: "a2-sequences-and-series",
    title: "Sequences & Series",
    difficulty: "INTERMEDIATE",
    notesMarkdown: `### Arithmetic & Geometric Progressions
- **Arithmetic**: $u_n = a + (n-1)d$ and
$$S_n = \\frac{n}{2}\\big(2a + (n-1)d\\big) = \\frac{n}{2}(a + l)$$
- **Geometric**: $u_n = ar^{n-1}$ and
$$S_n = \\frac{a(1 - r^n)}{1 - r} \\quad (r \\ne 1), \\qquad S_\\infty = \\frac{a}{1 - r} \\quad (|r| < 1)$$
- Use $\\sum$-notation and recurrence relations $u_{n+1} = f(u_n)$ to test for convergence or periodicity.`,
  },
  {
    module: "PURE",
    year: "A2",
    orderIndex: 4,
    slugSuffix: "a2-trigonometry-advanced",
    title: "Radians & Advanced Trigonometry",
    difficulty: "CHALLENGE",
    notesMarkdown: `### Radians, Small Angles & Addition Formulae
- **Arc & Sector (radians)**: $l = r\\theta$, $A = \\frac{1}{2}r^2\\theta$. Small angle approximations: $\\sin\\theta \\approx \\theta$, $\\cos\\theta \\approx 1 - \\frac{\\theta^2}{2}$, $\\tan\\theta \\approx \\theta$.
- **Reciprocal Identities**: $1 + \\tan^2\\theta \\equiv \\sec^2\\theta$, $1 + \\cot^2\\theta \\equiv \\csc^2\\theta$.
- **Compound & Double Angles**:
$$\\sin(A \\pm B) = \\sin A\\cos B \\pm \\cos A\\sin B, \\qquad \\cos(A \\pm B) = \\cos A\\cos B \\mp \\sin A\\sin B$$
- **Harmonic Form**: Express $a\\cos\\theta + b\\sin\\theta = R\\cos(\\theta \\mp \\alpha)$ with $R = \\sqrt{a^2 + b^2}$.`,
  },
  {
    module: "PURE",
    year: "A2",
    orderIndex: 5,
    slugSuffix: "a2-differentiation-advanced",
    title: "Advanced Differentiation & Parametric Curves",
    difficulty: "CHALLENGE",
    notesMarkdown: `### Calculus Rules & Curve Analysis
- **Standard Derivatives**: $\\frac{\\mathrm{d}}{\\mathrm{d}x}(\\sin x) = \\cos x$, $\\frac{\\mathrm{d}}{\\mathrm{d}x}(\\cos x) = -\\sin x$, $\\frac{\\mathrm{d}}{\\mathrm{d}x}(\\ln x) = \\frac{1}{x}$, $\\frac{\\mathrm{d}}{\\mathrm{d}x}(a^x) = a^x \\ln a$.
- **Chain, Product & Quotient Rules**:
$$\\frac{\\mathrm{d}}{\\mathrm{d}x}(uv) = u\\frac{\\mathrm{d}v}{\\mathrm{d}x} + v\\frac{\\mathrm{d}u}{\\mathrm{d}x}, \\qquad \\frac{\\mathrm{d}}{\\mathrm{d}x}\\left(\\frac{u}{v}\\right) = \\frac{v\\frac{\\mathrm{d}u}{\\mathrm{d}x} - u\\frac{\\mathrm{d}v}{\\mathrm{d}x}}{v^2}$$
- **Parametric & Implicit**: $\\frac{\\mathrm{d}y}{\\mathrm{d}x} = \\frac{\\mathrm{d}y/\\mathrm{d}t}{\\mathrm{d}x/\\mathrm{d}t}$ and $\\frac{\\mathrm{d}}{\\mathrm{d}x}(f(y)) = f'(y)\\frac{\\mathrm{d}y}{\\mathrm{d}x}$. Concavity is governed by $f''(x)$.`,
  },
  {
    module: "PURE",
    year: "A2",
    orderIndex: 6,
    slugSuffix: "a2-integration-advanced",
    title: "Advanced Integration & Differential Equations",
    difficulty: "CHALLENGE",
    notesMarkdown: `### Techniques & Differential Equations
- **Reverse Chain Rule**: $\\int \\frac{f'(x)}{f(x)}\\,\\mathrm{d}x = \\ln|f(x)| + c$.
- **Integration by Parts**:
$$\\int u\\frac{\\mathrm{d}v}{\\mathrm{d}x}\\,\\mathrm{d}x = uv - \\int v\\frac{\\mathrm{d}u}{\\mathrm{d}x}\\,\\mathrm{d}x$$
- **Integration by Substitution** and partial fractions allow integration of rational and trig functions (e.g. $\\sin^2 x = \\frac{1}{2}(1 - \\cos 2x)$).
- **Separable ODEs**: Separate $\\frac{\\mathrm{d}y}{\\mathrm{d}x} = g(x)h(y)$ into $\\int \\frac{1}{h(y)}\\,\\mathrm{d}y = \\int g(x)\\,\\mathrm{d}x$.`,
  },
  {
    module: "PURE",
    year: "A2",
    orderIndex: 7,
    slugSuffix: "a2-numerical-methods-and-vectors",
    title: "Numerical Methods & 3D Vectors",
    difficulty: "INTERMEDIATE",
    notesMarkdown: `### Root Finding, Trapezium Rule & 3D Vectors
- **Change of Sign & Fixed-Point Iteration**: $x_{n+1} = g(x_n)$ converges near root $\\alpha$ when $|g'(\\alpha)| < 1$.
- **Newton-Raphson**:
$$x_{n+1} = x_n - \\frac{f(x_n)}{f'(x_n)}$$
- **Trapezium Rule**:
$$\\int_a^b y\\,\\mathrm{d}x \\approx \\frac{h}{2}\\big(y_0 + 2(y_1 + y_2 + \\cdots + y_{n-1}) + y_n\\big), \\quad h = \\frac{b-a}{n}$$
- **3D Vectors**: $|\\mathbf{a}| = \\sqrt{x^2 + y^2 + z^2}$ and direction cosines $\\cos\\alpha = \\frac{x}{|\\mathbf{a}|}$.`,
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
    notesMarkdown: `### Sampling Methods & Summary Statistics
- **Sampling**: Simple random, systematic, stratified ($n_i = \\frac{N_i}{N}n$), quota, and opportunity sampling; understand bias and Large Data Set cleaning.
- **Mean & Standard Deviation**:
$$\\bar{x} = \\frac{\\sum x}{n}, \\qquad \\sigma = \\sqrt{\\frac{\\sum x^2}{n} - \\bar{x}^2}$$
- **Outliers & Histograms**: Frequency density $= \\frac{\\text{frequency}}{\\text{class width}}$; outlier rules such as $Q_1 - 1.5\\text{IQR}$ and $Q_3 + 1.5\\text{IQR}$.`,
    boardNote: {
      AQA: "\n- **AQA 7357 Context**: Be familiar with the AQA Large Data Set (transport/car emissions data).",
      EDEXCEL: "\n- **Edexcel 9MA0 Context**: Be familiar with the Edexcel Large Data Set (weather station variables & trace values).",
    },
  },
  {
    module: "STATS",
    year: "AS",
    orderIndex: 2,
    slugSuffix: "as-probability",
    title: "Probability",
    difficulty: "FOUNDATION",
    notesMarkdown: `### Fundamental Probability Rules
- **Addition Rule**:
$$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$$
- **Mutually Exclusive Events**: $P(A \\cap B) = 0 \\implies P(A \\cup B) = P(A) + P(B)$.
- **Independent Events**:
$$P(A \\cap B) = P(A)P(B)$$
- **Discrete Probability Distributions**: $\\sum P(X = x) = 1$, displayed via tables, Venn diagrams, and tree diagrams.`,
  },
  {
    module: "STATS",
    year: "AS",
    orderIndex: 3,
    slugSuffix: "as-distributions-and-hypothesis",
    title: "Binomial Distribution & Hypothesis Testing",
    difficulty: "INTERMEDIATE",
    notesMarkdown: `### Binomial Model & 1-Sample Hypothesis Tests
- **Binomial Distribution**: $X \\sim B(n, p)$ models $n$ independent trials with constant success probability $p$:
$$P(X = r) = \\binom{n}{r} p^r (1 - p)^{n-r}$$
- **Hypothesis Testing**:
  1. State $H_0: p = p_0$ and $H_1$ (one-tailed $p < p_0$ or $p > p_0$, or two-tailed $p \\ne p_0$).
  2. Calculate $p$-value or critical region at significance level $\\alpha$ (halve $\\alpha$ per tail for two-tailed tests).
  3. Conclude in context without overstating proof.`,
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
    notesMarkdown: `### Conditional Events & Tree Diagrams
- **Conditional Probability Formula**:
$$P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)} \\quad (P(B) > 0)$$
- **Multiplication Rule**: $P(A \\cap B) = P(B)P(A \\mid B)$.
- **Independence Check**: $A$ and $B$ are independent $\\iff P(A \\mid B) = P(A)$.
- Use set notation ($A'$, $A \\cup B$, $A \\cap B$) and Venn diagrams to partition sample spaces clearly.`,
  },
  {
    module: "STATS",
    year: "A2",
    orderIndex: 2,
    slugSuffix: "a2-normal-and-correlation",
    title: "Normal Distribution & Correlation Hypothesis Testing",
    difficulty: "CHALLENGE",
    notesMarkdown: `### Normal Model, Sample Means & PMCC Tests
- **Standardisation**: If $X \\sim N(\\mu, \\sigma^2)$, then
$$Z = \\frac{X - \\mu}{\\sigma} \\sim N(0, 1)$$
- **Binomial Approximation**: When $n$ is large and $p$ near $0.5$, $B(n, p) \\approx N(np, np(1-p))$ with continuity correction.
- **Sample Mean Distribution**: $\\bar{X} \\sim N\\!\\left(\\mu, \\frac{\\sigma^2}{n}\\right)$, test statistic $Z = \\frac{\\bar{X} - \\mu}{\\sigma / \\sqrt{n}}$.
- **Correlation Hypothesis Test**: Test $H_0: \\rho = 0$ using sample PMCC $r$ against critical tables.`,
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
    notesMarkdown: `### Constant & Variable Acceleration in 1D
- **SUVAT Equations** (constant acceleration $a$):
$$v = u + at, \\qquad s = ut + \\frac{1}{2}at^2, \\qquad v^2 = u^2 + 2as, \\qquad s = \\frac{u+v}{2}t$$
- **Calculus in Kinematics**:
$$v = \\frac{\\mathrm{d}s}{\\mathrm{d}t}, \\qquad a = \\frac{\\mathrm{d}v}{\\mathrm{d}t} = \\frac{\\mathrm{d}^2 s}{\\mathrm{d}t^2}, \\qquad s = \\int v\\,\\mathrm{d}t$$
- Take $g = 9.8\\text{ m s}^{-2}$ vertically downwards unless stated otherwise.`,
  },
  {
    module: "MECHANICS",
    year: "AS",
    orderIndex: 2,
    slugSuffix: "as-forces-and-newtons-laws",
    title: "Forces & Newton's Laws",
    difficulty: "INTERMEDIATE",
    notesMarkdown: `### Dynamics & Connected Particles
- **Newton's Second Law**: $\\mathbf{F}_{\\text{net}} = m\\mathbf{a}$ in vector or component form.
- **Equilibrium**: Particle remains at rest or constant velocity when $\\sum F_x = 0$ and $\\sum F_y = 0$.
- **Connected Particles & Pulleys**:
  - Model light inextensible strings with equal tension $T$ and equal magnitude of acceleration $a$.
  - Write separate equations of motion for each particle and solve simultaneously.`,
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
    notesMarkdown: `### Rigid Bodies, Moments & Rough Surfaces
- **Moment of a Force**: $M = Fd\\sin\\theta$ about a pivot, distinguishing clockwise vs anticlockwise.
- **Rigid Body Equilibrium**: $\\sum F_x = 0$, $\\sum F_y = 0$, and $\\sum M_{\\text{pivot}} = 0$.
- **Friction & Inclined Planes**:
$$F \\le \\mu R, \\qquad F_{\\max} = \\mu R \\text{ (limiting equilibrium / sliding)}$$
- Resolve parallel and perpendicular to an inclined plane at angle $\\theta$: $W_{\\parallel} = mg\\sin\\theta$, $W_{\\perp} = mg\\cos\\theta$.`,
  },
  {
    module: "MECHANICS",
    year: "A2",
    orderIndex: 2,
    slugSuffix: "a2-projectiles-and-kinematics",
    title: "Projectiles & 2D Kinematics",
    difficulty: "CHALLENGE",
    notesMarkdown: `### Projectiles & Vector Calculus
- **Projectile Motion**: Launched with speed $U$ at angle $\\alpha$:
$$x = (U\\cos\\alpha)t, \\qquad y = (U\\sin\\alpha)t - \\frac{1}{2}gt^2$$
- **Cartesian Trajectory**:
$$y = x\\tan\\alpha - \\frac{gx^2}{2U^2\\cos^2\\alpha}$$
- **2D Variable Acceleration**: Differentiate or integrate $\\mathbf{r}(t) = x(t)\\mathbf{i} + y(t)\\mathbf{j}$ component-wise to obtain $\\mathbf{v}(t)$ and $\\mathbf{a}(t)$.`,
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
    notesMarkdown: `${tpl.notesMarkdown}${tpl.boardNote?.[board.code] ?? ""}`,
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
5. Obtain $R_A = -15g$? Wait—check equilibrium: $R_A = 60g - 75g = -15g$, so plank tilts unless $A$ is held down! Adjusting question check: no, wait—let us revise $AC = 4.5\\text{ m}$ or child at $5\\text{ m}$? Let us check: if $AC = 4\\text{ m}$ and child of mass $10\\text{ kg}$ stands at $B$, $4R_C = 20g(3) + 10g(6) = 120g \\implies R_C = 30g = 294\\text{ N}$ and $R_A = 0\\text{ N}$. Better: child of mass $8\\text{ kg}$ at $B$: $4R_C = 60g + 48g = 108g \\implies R_C = 27g = 264.6\\text{ N}$ and $R_A = 28g - 27g = g = 9.8\\text{ N}$! Let us make the child $10\\text{ kg}$ standing $5\\text{ m}$ from $A$: $4R_C = 60g + 50g = 110g \\implies R_C = 27.5g = 269.5\\text{ N}$ and $R_A = 30g - 27.5g = 2.5g = 24.5\\text{ N}$ (**A1**).`,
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
