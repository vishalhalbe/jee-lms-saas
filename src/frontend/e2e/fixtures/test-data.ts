// ── Test data fixtures ────────────────────────────────────────────────────────
// All question data is sourced exclusively from JEE_Main_2024_Jan27_Shift1.pdf

export const mockStudent = {
  email: "arjun.sharma@gmail.com",
  password: "Test@123",
  name: "Arjun Sharma",
} as const;

export const mockAdmin = {
  email: "admin@jee.com",
  password: "Admin@123",
} as const;

// Real JEE Main 2024 (27 Jan Shift 1) questions — PDF sourced only
export const jeeQuestions = [
  {
    id: "PHY001",
    subject: "Physics",
    topic: "Capacitors",
    difficulty: "Easy",
    year: 2024,
    sourceFile: "JEE_Main_2024_Jan27_Shift1.pdf",
    questionTextFragment: "capacitor C is charged to voltage V",
    correctAnswer: "B",
    correctAnswerText: "V/2",
  },
  {
    id: "CHEM001",
    subject: "Chemistry",
    topic: "Chemical Bonding",
    difficulty: "Easy",
    year: 2024,
    sourceFile: "JEE_Main_2024_Jan27_Shift1.pdf",
    questionTextFragment: "hybridization of sulphur in SF",
    correctAnswer: "A",
    correctAnswerText: "sp³d²",
  },
  {
    id: "MATH001",
    subject: "Mathematics",
    topic: "Limits",
    difficulty: "Easy",
    year: 2024,
    sourceFile: "JEE_Main_2024_Jan27_Shift1.pdf",
    questionTextFragment: "lim",
    correctAnswer: "A",
    correctAnswerText: "3/5",
  },
] as const;

export const searchTerms = [
  "Physics",
  "Chemistry",
  "Mathematics",
  "capacitor",
  "sulphur",
] as const;

// IDs that MUST NOT appear in admin table (old mock question IDs)
export const bannedMockIds = [
  "Q-001", "Q-002", "Q-003", "Q-004", "Q-005",
  "Q-006", "Q-007", "Q-008", "Q-009", "Q-010",
  "Q-011", "Q-012", "Q-013", "Q-014", "Q-015",
  "Q-016", "Q-017", "Q-018",
] as const;

// IDs that MUST appear (PDF-sourced real questions)
export const expectedPdfQuestionIds = [
  "PHY001", "PHY002", "PHY003",
  "CHEM001", "CHEM002", "CHEM003",
  "MATH001", "MATH002", "MATH003", "MATH004",
] as const;

export const adminFormData = {
  questionText: "A uniform wire of resistance R is bent into a semicircle. The resistance between the two ends is:",
  subject: "Physics",
  difficulty: "Medium",
  year: "2024",
  optionA: "R/2",
  optionB: "R/4",
  optionC: "2R",
  optionD: "R",
  trickHeading: "Parallel Resistance of Semicircle Shortcut",
} as const;
