export type Subject = {
  id: string;
  name: string;
  icon: string;
  color: string;
  glowColor: string;
  completion: number;
  topicCount: number;
  completedTopics: number;
};

export type Topic = {
  id: string;
  subject: string;
  name: string;
  completion: number;
  isHighYield: boolean;
  description: string;
  questionCount: number;
};

export type TrickSolution = {
  heading: string;
  concept: string;
  steps: string[];
  keyInsight: string;
  commonMistakes: string;
};

export type PYQQuestion = {
  id: string;
  subject: string;
  topic: string;
  year: number;
  difficulty: "Easy" | "Medium" | "Hard";
  questionText: string;
  options: { A: string; B: string; C: string; D: string };
  correctAnswer: "A" | "B" | "C" | "D";
  trickSolution: TrickSolution;
  status: "Approved" | "Pending" | "Rejected";
  rejectionReason?: string;
  submittedBy: string;
  submittedDate: string;
  extractionConfidence: number;
  sourceFile: string;
};

export type LeaderboardEntry = {
  rank: number;
  name: string;
  score: number;
  streak: number;
  lastActive: string;
  isCurrentUser: boolean;
  avatar: string;
};

export type MockUser = {
  name: string;
  email: string;
  tier: "free" | "pro";
  streak: number;
  modulesCompleted: number;
  totalModules: number;
  mockTestsTaken: number;
  subjectsProgress: { subject: string; completion: number }[];
};

export const mockUser: MockUser = {
  name: "Arjun Sharma",
  email: "arjun.sharma@gmail.com",
  tier: "free",
  streak: 14,
  modulesCompleted: 125,
  totalModules: 200,
  mockTestsTaken: 15,
  subjectsProgress: [
    { subject: "Physics", completion: 78 },
    { subject: "Chemistry", completion: 50 },
    { subject: "Mathematics", completion: 25 },
  ],
};

export const subjects: Subject[] = [
  {
    id: "physics",
    name: "Physics",
    icon: "⚡",
    color: "from-violet-500 to-purple-600",
    glowColor: "oklch(0.65 0.25 280 / 0.4)",
    completion: 78,
    topicCount: 42,
    completedTopics: 33,
  },
  {
    id: "chemistry",
    name: "Chemistry",
    icon: "🧪",
    color: "from-cyan-500 to-teal-600",
    glowColor: "oklch(0.72 0.2 180 / 0.4)",
    completion: 50,
    topicCount: 38,
    completedTopics: 19,
  },
  {
    id: "mathematics",
    name: "Mathematics",
    icon: "∑",
    color: "from-indigo-500 to-blue-600",
    glowColor: "oklch(0.60 0.2 250 / 0.4)",
    completion: 25,
    topicCount: 45,
    completedTopics: 11,
  },
];

export const topics: Topic[] = [
  // Physics topics
  {
    id: "p1",
    subject: "physics",
    name: "Mechanics",
    completion: 95,
    isHighYield: true,
    description: "Newton's laws, projectile motion, and rotational dynamics",
    questionCount: 48,
  },
  {
    id: "p2",
    subject: "physics",
    name: "Electrostatics",
    completion: 88,
    isHighYield: true,
    description: "Coulomb's law, electric field, and potential",
    questionCount: 42,
  },
  {
    id: "p3",
    subject: "physics",
    name: "Magnetism",
    completion: 70,
    isHighYield: true,
    description: "Magnetic field, Faraday's law, electromagnetic induction",
    questionCount: 35,
  },
  {
    id: "p4",
    subject: "physics",
    name: "Optics",
    completion: 65,
    isHighYield: false,
    description: "Ray optics, wave optics, interference and diffraction",
    questionCount: 30,
  },
  {
    id: "p5",
    subject: "physics",
    name: "Modern Physics",
    completion: 55,
    isHighYield: true,
    description: "Photoelectric effect, atomic structure, nuclear physics",
    questionCount: 40,
  },
  {
    id: "p6",
    subject: "physics",
    name: "Thermodynamics",
    completion: 72,
    isHighYield: false,
    description: "Laws of thermodynamics, heat engines, entropy",
    questionCount: 28,
  },
  // Chemistry topics
  {
    id: "c1",
    subject: "chemistry",
    name: "Organic Chemistry",
    completion: 60,
    isHighYield: true,
    description: "Reaction mechanisms, named reactions, stereochemistry",
    questionCount: 55,
  },
  {
    id: "c2",
    subject: "chemistry",
    name: "Chemical Bonding",
    completion: 80,
    isHighYield: true,
    description: "VSEPR theory, molecular orbital theory, hybridization",
    questionCount: 32,
  },
  {
    id: "c3",
    subject: "chemistry",
    name: "Electrochemistry",
    completion: 45,
    isHighYield: true,
    description: "Electrochemical cells, Nernst equation, electrolysis",
    questionCount: 38,
  },
  {
    id: "c4",
    subject: "chemistry",
    name: "Coordination Compounds",
    completion: 35,
    isHighYield: false,
    description: "Crystal field theory, ligands, isomerism",
    questionCount: 25,
  },
  {
    id: "c5",
    subject: "chemistry",
    name: "p-Block Elements",
    completion: 50,
    isHighYield: false,
    description: "Properties and reactions of group 13-18 elements",
    questionCount: 30,
  },
  // Mathematics topics
  {
    id: "m1",
    subject: "mathematics",
    name: "Calculus",
    completion: 40,
    isHighYield: true,
    description: "Differentiation, integration, differential equations",
    questionCount: 60,
  },
  {
    id: "m2",
    subject: "mathematics",
    name: "Coordinate Geometry",
    completion: 55,
    isHighYield: true,
    description: "Circles, parabola, ellipse, hyperbola",
    questionCount: 45,
  },
  {
    id: "m3",
    subject: "mathematics",
    name: "Trigonometry",
    completion: 70,
    isHighYield: true,
    description: "Trigonometric identities, equations, inverse functions",
    questionCount: 38,
  },
  {
    id: "m4",
    subject: "mathematics",
    name: "Algebra",
    completion: 30,
    isHighYield: true,
    description: "Complex numbers, matrices, permutations & combinations",
    questionCount: 52,
  },
  {
    id: "m5",
    subject: "mathematics",
    name: "Vectors & 3D",
    completion: 20,
    isHighYield: false,
    description: "Vector algebra, 3D geometry, planes and lines",
    questionCount: 35,
  },
  // Additional topics for question coverage
  {
    id: "p7",
    subject: "physics",
    name: "Capacitors",
    completion: 62,
    isHighYield: true,
    description: "Capacitance, energy stored, dielectrics, circuits",
    questionCount: 22,
  },
  {
    id: "p8",
    subject: "physics",
    name: "Rotational Motion",
    completion: 58,
    isHighYield: true,
    description: "Moment of inertia, torque, angular momentum, rolling",
    questionCount: 34,
  },
  {
    id: "p9",
    subject: "physics",
    name: "Wave Optics",
    completion: 48,
    isHighYield: true,
    description: "Young's double slit, diffraction, polarization",
    questionCount: 26,
  },
  {
    id: "c6",
    subject: "chemistry",
    name: "Organic Reactions",
    completion: 55,
    isHighYield: true,
    description: "Aldehydes, ketones, named reactions, functional group tests",
    questionCount: 44,
  },
  {
    id: "m6",
    subject: "mathematics",
    name: "Limits",
    completion: 72,
    isHighYield: true,
    description: "Standard limits, L'Hôpital's rule, continuity",
    questionCount: 28,
  },
  {
    id: "m7",
    subject: "mathematics",
    name: "Integration",
    completion: 45,
    isHighYield: true,
    description:
      "Definite and indefinite integrals, integration by parts, substitution",
    questionCount: 50,
  },
  {
    id: "m8",
    subject: "mathematics",
    name: "Matrices",
    completion: 38,
    isHighYield: true,
    description: "Matrix operations, determinants, eigenvalues",
    questionCount: 32,
  },
  {
    id: "m9",
    subject: "mathematics",
    name: "Area Under Curves",
    completion: 42,
    isHighYield: false,
    description: "Area between curves, definite integrals, applications",
    questionCount: 24,
  },
];

export const pyqQuestions: PYQQuestion[] = [
  // ── Physics ──────────────────────────────────────────────────────────────
  {
    id: "PHY001",
    subject: "Physics",
    topic: "Capacitors",
    year: 2024,
    difficulty: "Easy",
    questionText:
      "A capacitor C is charged to voltage V and then connected to another identical uncharged capacitor. What is the final voltage across each capacitor?",
    options: { A: "V", B: "V/2", C: "2V", D: "V/4" },
    correctAnswer: "B",
    status: "Approved",
    submittedBy: "AI Extractor v2",
    submittedDate: "2024-01-27",
    extractionConfidence: 97,
    sourceFile: "JEE_Main_2024_Jan27_Shift1.pdf",
    trickSolution: {
      heading: "Charge Conservation Shortcut",
      concept:
        "When two identical capacitors are connected, total charge is conserved. Initial charge Q = CV divides equally between two equal capacitors.",
      steps: [
        "Initial charge: Q = CV",
        "After connection, both capacitors share the total charge equally (same capacitance)",
        "Each gets Q/2 = CV/2 on the plates",
        "Voltage = Q/2 / C = V/2",
      ],
      keyInsight:
        "Charge conserves, not energy! Always use Q_total / C_total = V_final",
      commonMistakes:
        "Students often try to add voltages instead of charges — voltage HALVES when identical capacitors share charge",
    },
  },
  {
    id: "PHY002",
    subject: "Physics",
    topic: "Rotational Motion",
    year: 2024,
    difficulty: "Hard",
    questionText:
      "A uniform rod of length L and mass M is pivoted at one end and released from horizontal position. What is its angular acceleration at the moment of release?",
    options: { A: "g/2L", B: "3g/2L", C: "g/L", D: "2g/L" },
    correctAnswer: "B",
    status: "Approved",
    submittedBy: "AI Extractor v2",
    submittedDate: "2024-01-27",
    extractionConfidence: 95,
    sourceFile: "JEE_Main_2024_Jan27_Shift1.pdf",
    trickSolution: {
      heading: "Torque–Inertia Direct Formula",
      concept:
        "For a rod pivoted at one end: torque = Mg(L/2), moment of inertia = ML²/3. Angular acceleration α = τ/I.",
      steps: [
        "Torque about pivot = Mg × (L/2) [center of mass is at L/2]",
        "Moment of inertia of rod about end = ML²/3",
        "α = τ/I = Mg(L/2) / (ML²/3)",
        "Simplify: α = 3g/(2L)",
      ],
      keyInsight:
        "Memorize: for uniform rod pivoted at end released from horizontal, α = 3g/2L — this exact value appears every year!",
      commonMistakes:
        "Using I = ML²/12 (about center) instead of I = ML²/3 (about end pivot)",
    },
  },
  {
    id: "PHY003",
    subject: "Physics",
    topic: "Wave Optics",
    year: 2024,
    difficulty: "Medium",
    questionText:
      "In Young's double slit experiment, fringe width is β. When the apparatus is immersed in a liquid of refractive index μ, the new fringe width becomes:",
    options: { A: "β/μ", B: "βμ", C: "β√μ", D: "β/√μ" },
    correctAnswer: "A",
    status: "Pending",
    submittedBy: "AI Extractor v2",
    submittedDate: "2024-01-27",
    extractionConfidence: 88,
    sourceFile: "JEE_Main_2024_Jan27_Shift1.pdf",
    trickSolution: {
      heading: "Wavelength-in-Medium Trick",
      concept:
        "Fringe width β = λD/d. In medium of refractive index μ, effective wavelength becomes λ/μ, so fringe width scales by 1/μ.",
      steps: [
        "β = λD/d (in air)",
        "In liquid, light wavelength changes: λ_liquid = λ/μ",
        "New fringe width β' = (λ/μ)D/d",
        "β' = β/μ",
      ],
      keyInsight:
        "μ > 1 always, so fringe width always DECREASES in denser medium. Just divide by μ!",
      commonMistakes:
        "Multiplying by μ instead of dividing — remember fringes get closer in a denser medium",
    },
  },
  // ── Chemistry ────────────────────────────────────────────────────────────
  {
    id: "CHEM001",
    subject: "Chemistry",
    topic: "Chemical Bonding",
    year: 2024,
    difficulty: "Easy",
    questionText: "What is the hybridization of sulphur in SF₆?",
    options: { A: "sp³d²", B: "sp³", C: "sp²d", D: "sp³d" },
    correctAnswer: "A",
    status: "Approved",
    submittedBy: "AI Extractor v2",
    submittedDate: "2024-01-27",
    extractionConfidence: 99,
    sourceFile: "JEE_Main_2024_Jan27_Shift1.pdf",
    trickSolution: {
      heading: "Steric Number Formula",
      concept:
        "Hybridization is determined by the steric number = (number of sigma bonds) + (number of lone pairs). SF₆ has 6 bonds and 0 lone pairs.",
      steps: [
        "Count bonding pairs: SF₆ has 6 S–F bonds = 6 sigma bonds",
        "Count lone pairs on central S: S has 6 bonding pairs, no lone pairs remain",
        "Steric number = 6 + 0 = 6",
        "Hybridization for steric number 6 = sp³d²",
      ],
      keyInsight:
        "sp³d² = 6 groups, sp³d = 5 groups — just count sigma bonds + lone pairs on central atom",
      commonMistakes:
        "Confusing sp³d (5 groups, like PCl₅) with sp³d² (6 groups, like SF₆)",
    },
  },
  {
    id: "CHEM002",
    subject: "Chemistry",
    topic: "Organic Reactions",
    year: 2024,
    difficulty: "Medium",
    questionText:
      "Which reagent is used to distinguish between an aldehyde and a ketone?",
    options: {
      A: "Fehling's solution",
      B: "Bromine water",
      C: "KMnO₄",
      D: "Tollens' reagent only",
    },
    correctAnswer: "A",
    status: "Approved",
    submittedBy: "AI Extractor v2",
    submittedDate: "2024-01-27",
    extractionConfidence: 96,
    sourceFile: "JEE_Main_2024_Jan27_Shift1.pdf",
    trickSolution: {
      heading: "Aldehyde Distinguishing Tests",
      concept:
        "Aldehydes are easily oxidized; ketones resist mild oxidation. Fehling's solution (Cu²⁺) is reduced to Cu₂O (brick red ppt) only by aldehydes.",
      steps: [
        "Aldehydes have –CHO group (H on carbonyl carbon) → easily oxidized",
        "Ketones have –CO– group (no H on carbonyl) → NOT oxidized by mild agents",
        "Fehling's solution: Cu²⁺ (blue) + aldehyde → Cu₂O (brick red precipitate)",
        "Ketones give NO precipitate with Fehling's",
      ],
      keyInsight:
        "Aldehyde = H on carbonyl = reduces Fehling's/Tollens'. Ketone = NO H on carbonyl = no reaction. Both Fehling's AND Tollens' work.",
      commonMistakes:
        "Choosing Tollens' reagent 'only' — both Fehling's and Tollens' distinguish aldehydes from ketones",
    },
  },
  {
    id: "CHEM003",
    subject: "Chemistry",
    topic: "Coordination Compounds",
    year: 2024,
    difficulty: "Hard",
    questionText:
      "What is the Crystal Field Stabilization Energy (CFSE) for a d⁸ configuration in an octahedral field?",
    options: { A: "-1.2Δo", B: "-0.4Δo", C: "-0.6Δo", D: "0" },
    correctAnswer: "A",
    status: "Rejected",
    rejectionReason: "Poor image quality in PDF extraction",
    submittedBy: "AI Extractor v2",
    submittedDate: "2024-01-27",
    extractionConfidence: 61,
    sourceFile: "JEE_Main_2024_Jan27_Shift1.pdf",
    trickSolution: {
      heading: "d-orbital Filling Grid Method",
      concept:
        "In octahedral field, t₂g orbitals are at -0.4Δo each and eg orbitals are at +0.6Δo each. Fill 8 electrons with Hund's rule first, then pair.",
      steps: [
        "t₂g has 3 orbitals (−0.4Δo each), eg has 2 orbitals (+0.6Δo each)",
        "d⁸: fill t₂g with 6 electrons (2 per orbital), remaining 2 go to eg",
        "t₂g: 6 electrons × (−0.4Δo) = −2.4Δo",
        "eg: 2 electrons × (+0.6Δo) = +1.2Δo",
        "CFSE = −2.4 + 1.2 = −1.2Δo",
      ],
      keyInsight:
        "Draw the crystal field diagram. Each t₂g electron gives −0.4Δo, each eg electron gives +0.6Δo. Net = sum all.",
      commonMistakes:
        "Forgetting to include eg electrons in the calculation — they ADD positive energy, reducing stability",
    },
  },
  // ── Mathematics ──────────────────────────────────────────────────────────
  {
    id: "MATH001",
    subject: "Mathematics",
    topic: "Limits",
    year: 2024,
    difficulty: "Easy",
    questionText: "Find the value of lim(x→0) [sin(3x)/sin(5x)]",
    options: { A: "3/5", B: "5/3", C: "1", D: "0" },
    correctAnswer: "A",
    status: "Approved",
    submittedBy: "AI Extractor v2",
    submittedDate: "2024-01-27",
    extractionConfidence: 98,
    sourceFile: "JEE_Main_2024_Jan27_Shift1.pdf",
    trickSolution: {
      heading: "lim(x→0) sin(kx)/kx = 1 Shortcut",
      concept:
        "Near x=0, sin(kx) ≈ kx. So ratio of two sin expressions is just ratio of their coefficients.",
      steps: [
        "Use the standard limit: lim(x→0) sin(kx)/(kx) = 1",
        "Rewrite: sin(3x)/sin(5x) = [sin(3x)/3x] × [5x/sin(5x)] × (3x/5x)",
        "First two factors → 1 as x→0",
        "Remaining factor: 3x/5x = 3/5",
        "Answer: 1 × 1 × (3/5) = 3/5",
      ],
      keyInsight:
        "FASTEST: replace sin(ax) with ax near zero. Ratio = ratio of coefficients = 3/5",
      commonMistakes:
        "Applying L'Hôpital unnecessarily — this is a 0/0 form but the coefficient trick is 10× faster",
    },
  },
  {
    id: "MATH002",
    subject: "Mathematics",
    topic: "Integration",
    year: 2024,
    difficulty: "Medium",
    questionText: "Evaluate ∫₀¹ x·eˣ dx",
    options: { A: "1", B: "e-1", C: "e", D: "e+1" },
    correctAnswer: "A",
    status: "Approved",
    submittedBy: "AI Extractor v2",
    submittedDate: "2024-01-27",
    extractionConfidence: 94,
    sourceFile: "JEE_Main_2024_Jan27_Shift1.pdf",
    trickSolution: {
      heading: "Integration by Parts (ILATE)",
      concept:
        "Use IBP: ∫u·dv = uv − ∫v·du. Choose u=x (algebraic, first in ILATE), dv=eˣdx.",
      steps: [
        "Choose u=x → du=dx; dv=eˣdx → v=eˣ",
        "∫₀¹ x·eˣ dx = [x·eˣ]₀¹ − ∫₀¹ eˣ dx",
        "= [1·e¹ − 0·e⁰] − [eˣ]₀¹",
        "= e − (e¹ − e⁰) = e − e + 1 = 1",
      ],
      keyInsight:
        "ILATE order: Inverse trig > Log > Algebraic > Trig > Exponential. x is Algebraic, eˣ is Exponential → x goes first as u",
      commonMistakes:
        "Choosing u=eˣ and dv=x·dx — this makes the integral harder, not simpler. Always follow ILATE.",
    },
  },
  {
    id: "MATH003",
    subject: "Mathematics",
    topic: "Matrices",
    year: 2024,
    difficulty: "Hard",
    questionText:
      "If A and B are square matrices of the same order, then (A+B)² equals:",
    options: {
      A: "A² + 2AB + B²",
      B: "A² + AB + BA + B²",
      C: "A² + B²",
      D: "A² - B²",
    },
    correctAnswer: "B",
    status: "Pending",
    submittedBy: "AI Extractor v2",
    submittedDate: "2024-01-27",
    extractionConfidence: 91,
    sourceFile: "JEE_Main_2024_Jan27_Shift1.pdf",
    trickSolution: {
      heading: "Matrix vs Algebra: AB ≠ BA",
      concept:
        "Unlike real numbers, matrix multiplication is NOT commutative. So (A+B)² expands fully but AB ≠ BA — they stay as separate terms.",
      steps: [
        "Expand: (A+B)² = (A+B)(A+B)",
        "Distribute: = A·A + A·B + B·A + B·B",
        "= A² + AB + BA + B²",
        "Cannot simplify AB + BA to 2AB unless AB = BA (commutative case)",
      ],
      keyInsight:
        "This is the #1 matrix trap in JEE! (A+B)² ≠ A² + 2AB + B² unless matrices commute. Always check if AB=BA before simplifying.",
      commonMistakes:
        "Writing 2AB instead of AB+BA — valid for numbers and polynomials, NOT for general matrices",
    },
  },
  {
    id: "MATH004",
    subject: "Mathematics",
    topic: "Area Under Curves",
    year: 2024,
    difficulty: "Medium",
    questionText:
      "Find the area bounded by the curves y = x² and y = x (in the first quadrant)",
    options: {
      A: "1/6 sq units",
      B: "1/2 sq units",
      C: "1/3 sq units",
      D: "2/3 sq units",
    },
    correctAnswer: "A",
    status: "Pending",
    submittedBy: "AI Extractor v2",
    submittedDate: "2024-01-27",
    extractionConfidence: 93,
    sourceFile: "JEE_Main_2024_Jan27_Shift1.pdf",
    trickSolution: {
      heading: "Upper Minus Lower Curve Integration",
      concept:
        "Find intersection points, then integrate (upper curve − lower curve) between them. Between x=0 and x=1, y=x is above y=x².",
      steps: [
        "Find intersections: x = x² → x(x−1)=0 → x=0 and x=1",
        "Between 0 and 1: check x=0.5: y=x gives 0.5, y=x² gives 0.25 → y=x is upper",
        "Area = ∫₀¹ (x − x²) dx",
        "= [x²/2 − x³/3]₀¹ = (1/2 − 1/3) = 1/6",
      ],
      keyInsight:
        "Area between two curves = ∫(upper − lower) from left intersection to right intersection. Always verify which curve is on top by testing a point!",
      commonMistakes:
        "Subtracting in wrong order (x² − x) gives negative answer — always check which curve is above using a test point",
    },
  },
];

export const leaderboard: LeaderboardEntry[] = [
  {
    rank: 1,
    name: "Priya Patel",
    score: 9840,
    streak: 45,
    lastActive: "2h ago",
    isCurrentUser: false,
    avatar: "PP",
  },
  {
    rank: 2,
    name: "Rahul Singh",
    score: 9650,
    streak: 38,
    lastActive: "5h ago",
    isCurrentUser: false,
    avatar: "RS",
  },
  {
    rank: 3,
    name: "Kavya Reddy",
    score: 9420,
    streak: 32,
    lastActive: "1d ago",
    isCurrentUser: false,
    avatar: "KR",
  },
  {
    rank: 4,
    name: "Arjun Sharma",
    score: 8960,
    streak: 14,
    lastActive: "Just now",
    isCurrentUser: true,
    avatar: "AS",
  },
  {
    rank: 5,
    name: "Nikhil Gupta",
    score: 8750,
    streak: 21,
    lastActive: "3h ago",
    isCurrentUser: false,
    avatar: "NG",
  },
  {
    rank: 6,
    name: "Sneha Joshi",
    score: 8520,
    streak: 18,
    lastActive: "6h ago",
    isCurrentUser: false,
    avatar: "SJ",
  },
  {
    rank: 7,
    name: "Amit Kumar",
    score: 8310,
    streak: 11,
    lastActive: "1d ago",
    isCurrentUser: false,
    avatar: "AK",
  },
  {
    rank: 8,
    name: "Tanvi Mehta",
    score: 8120,
    streak: 28,
    lastActive: "4h ago",
    isCurrentUser: false,
    avatar: "TM",
  },
  {
    rank: 9,
    name: "Rohan Verma",
    score: 7950,
    streak: 7,
    lastActive: "2d ago",
    isCurrentUser: false,
    avatar: "RV",
  },
  {
    rank: 10,
    name: "Ishaan Kapoor",
    score: 7800,
    streak: 15,
    lastActive: "8h ago",
    isCurrentUser: false,
    avatar: "IK",
  },
];

// ── Admin question type (matches TableQuestion in QuestionPreviewModal) ───────
export type AdminQuestion = {
  id: string;
  subject: string;
  topic: string;
  difficulty: "Easy" | "Medium" | "Hard";
  status: "approved" | "pending" | "rejected";
  aiScore: number;
  year: number;
  submittedBy: string;
  questionText: string;
  options: { A: string; B: string; C: string; D: string };
  correctAnswer: "A" | "B" | "C" | "D";
  sourceFile: string;
  trickSolutionHeading: string;
  trickSolutionConcept: string;
  trickSolutionSteps: string[];
  trickSolutionKeyInsight: string;
  trickSolutionCommonMistakes: string;
};

// adminQuestions is derived exclusively from pyqQuestions (the real PDF source)
// No mock questions from other sources are used.
export const adminQuestions: AdminQuestion[] = pyqQuestions.map((q) => ({
  id: q.id,
  subject: q.subject,
  topic: q.topic,
  difficulty: q.difficulty,
  status:
    q.status === "Approved"
      ? "approved"
      : q.status === "Rejected"
        ? "rejected"
        : "pending",
  aiScore: q.extractionConfidence,
  year: q.year,
  submittedBy: q.submittedBy,
  questionText: q.questionText,
  options: q.options,
  correctAnswer: q.correctAnswer,
  sourceFile: q.sourceFile,
  trickSolutionHeading: q.trickSolution.heading,
  trickSolutionConcept: q.trickSolution.concept,
  trickSolutionSteps: q.trickSolution.steps,
  trickSolutionKeyInsight: q.trickSolution.keyInsight,
  trickSolutionCommonMistakes: q.trickSolution.commonMistakes,
}));

export const pricingPlans = [
  {
    id: "free",
    name: "Free",
    price: "₹0",
    period: "forever",
    description: "Perfect to get started",
    features: [
      "Access to 100 PYQs",
      "Basic progress tracking",
      "3 subjects overview",
      "Leaderboard access",
      "Daily streak tracking",
    ],
    limitations: [
      "No AI trick solutions",
      "No full PYQ archive",
      "No mock tests",
      "Limited analytics",
    ],
    cta: "Current Plan",
    highlighted: false,
  },
  {
    id: "pro",
    name: "Pro",
    price: "₹499",
    period: "per month",
    description: "Unlock your full potential",
    features: [
      "Full 20-year PYQ archive (2000+)",
      "AI trick solutions for every question",
      "Unlimited mock tests",
      "Advanced analytics & weak areas",
      "Personalized study plan",
      "Priority doubt resolution",
      "Offline access",
    ],
    limitations: [],
    cta: "Upgrade to Pro",
    highlighted: true,
  },
];
