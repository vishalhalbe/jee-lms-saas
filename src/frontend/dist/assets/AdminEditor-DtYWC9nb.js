import { u as useNavigate, a as useParams, r as reactExports, j as jsxRuntimeExports } from "./index-C6iiAZEo.js";
import { B as Badge } from "./GlassBadge-9RB1RzOl.js";
import { G as GlassButton } from "./GlassButton-DW7bq_sp.js";
import { c as createLucideIcon, G as GlassCard } from "./zap-BDUlQSAU.js";
import { M as Modal } from "./Modal-5XfACCFr.js";
import { a as pyqQuestions, b as adminQuestions, t as topics } from "./mockData-k-CkYqYS.js";
import { A as AdminLayout } from "./AdminLayout-B9_JjjAD.js";
import { u as ue } from "./index-uxkik2sl.js";
import { C as ChevronRight } from "./chevron-right-t3avDfQM.js";
import { A as ArrowLeft } from "./arrow-left-DErncgUW.js";
import { P as Plus, C as ChevronUp } from "./plus-BVoG7m4k.js";
import { X } from "./x-Cd_hVXcq.js";
import { L as Lightbulb } from "./lightbulb-Dm2RcoAS.js";
import { E as Eye } from "./eye-l1_RgrOn.js";
import { C as ChevronDown } from "./chevron-down-CQYuUCqk.js";
import { B as Brain } from "./brain-CAucqhY_.js";
import { T as TriangleAlert } from "./triangle-alert-DGYnGI8_.js";
import "./shield-DdjGsxD3.js";
import "./book-open-B9Jp0giu.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
];
const RefreshCw = createLucideIcon("refresh-cw", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
      key: "1c8476"
    }
  ],
  ["path", { d: "M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7", key: "1ydtos" }],
  ["path", { d: "M7 3v4a1 1 0 0 0 1 1h7", key: "t51u73" }]
];
const Save = createLucideIcon("save", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",
      key: "vktsd0"
    }
  ],
  ["circle", { cx: "7.5", cy: "7.5", r: ".5", fill: "currentColor", key: "kqv944" }]
];
const Tag = createLucideIcon("tag", __iconNode);
const DIFFICULTY_OPTIONS = ["Easy", "Medium", "Hard"];
const SUBJECT_OPTIONS = ["Physics", "Chemistry", "Mathematics"];
const buildForm = (seed) => {
  if (!seed) {
    return {
      questionText: "",
      subject: "Physics",
      topic: "",
      year: "2024",
      difficulty: "Medium",
      source: "",
      optionA: "",
      optionB: "",
      optionC: "",
      optionD: "",
      correctAnswer: "A",
      trickHeading: "",
      trickConcept: "",
      trickSteps: "",
      trickKeyInsight: "",
      trickCommonMistakes: "",
      tags: []
    };
  }
  const isPYQ = "trickSolution" in seed;
  const trickHeading = isPYQ ? seed.trickSolution.heading : seed.trickSolutionHeading;
  const trickConcept = isPYQ ? seed.trickSolution.concept : seed.trickSolutionConcept;
  const trickSteps = isPYQ ? seed.trickSolution.steps.join("\n") : seed.trickSolutionSteps.join("\n");
  const trickKeyInsight = isPYQ ? seed.trickSolution.keyInsight : seed.trickSolutionKeyInsight;
  const trickCommonMistakes = isPYQ ? seed.trickSolution.commonMistakes : seed.trickSolutionCommonMistakes;
  return {
    questionText: seed.questionText,
    subject: seed.subject,
    topic: seed.topic,
    year: String(seed.year),
    difficulty: seed.difficulty,
    source: seed.sourceFile,
    optionA: seed.options.A,
    optionB: seed.options.B,
    optionC: seed.options.C,
    optionD: seed.options.D,
    correctAnswer: seed.correctAnswer,
    trickHeading,
    trickConcept,
    trickSteps,
    trickKeyInsight,
    trickCommonMistakes,
    tags: [
      seed.topic.toLowerCase().replace(/\s+/g, "-"),
      seed.subject.toLowerCase()
    ]
  };
};
const labelCls = "block text-xs font-display font-semibold text-muted-foreground uppercase tracking-wide mb-1.5";
const inputCls = "w-full h-9 px-3 glass-input rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 placeholder:text-muted-foreground";
const selectCls = "w-full h-9 px-3 glass-input rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 bg-transparent";
function AdminEditor() {
  const navigate = useNavigate();
  const params = useParams({ strict: false });
  const questionId = params == null ? void 0 : params.questionId;
  const seed = questionId ? pyqQuestions.find((q) => q.id === questionId) ?? adminQuestions.find((q) => q.id === questionId) ?? null : null;
  const isEditMode = !!questionId;
  const [form, setForm] = reactExports.useState(() => buildForm(seed));
  const [initialForm] = reactExports.useState(() => buildForm(seed));
  const [rejectModalOpen, setRejectModalOpen] = reactExports.useState(false);
  const [rejectReason, setRejectReason] = reactExports.useState("");
  const [tagInput, setTagInput] = reactExports.useState("");
  const [aiRegenerating, setAiRegenerating] = reactExports.useState(false);
  const [solutionEditMode, setSolutionEditMode] = reactExports.useState(false);
  const [previewSolutionOpen, setPreviewSolutionOpen] = reactExports.useState(false);
  const [unsavedModalOpen, setUnsavedModalOpen] = reactExports.useState(false);
  const isDirty = JSON.stringify(form) !== JSON.stringify(initialForm);
  const filteredTopics = topics.filter(
    (t) => t.subject === form.subject.toLowerCase()
  );
  const setField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };
  const addTag = () => {
    const tag = tagInput.trim().toLowerCase();
    if (tag && !form.tags.includes(tag)) {
      setField("tags", [...form.tags, tag]);
    }
    setTagInput("");
  };
  const removeTag = (tag) => {
    setField(
      "tags",
      form.tags.filter((t) => t !== tag)
    );
  };
  const handleTagKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addTag();
    }
  };
  const handleApprove = () => {
    ue.success("✅ Question approved and published!");
    setTimeout(() => navigate({ to: "/admin" }), 1200);
  };
  const handleSaveDraft = () => {
    ue.info("💾 Draft saved successfully.");
  };
  const handleSubmitForReview = () => {
    ue.success("📤 Submitted for review!");
    setTimeout(() => navigate({ to: "/admin" }), 1200);
  };
  const handleConfirmReject = () => {
    if (!rejectReason.trim()) {
      ue.warning("Please provide a rejection reason.");
      return;
    }
    setRejectModalOpen(false);
    ue.error("❌ Question rejected.");
    setTimeout(() => navigate({ to: "/admin" }), 1200);
  };
  const handleBack = () => {
    if (isDirty) {
      setUnsavedModalOpen(true);
    } else {
      navigate({ to: "/admin" });
    }
  };
  const handleRegenerateAI = () => {
    setAiRegenerating(true);
    setTimeout(() => {
      setField(
        "trickKeyInsight",
        `${form.trickKeyInsight} [Updated: Alternative approach verified — consistent result.]`
      );
      setAiRegenerating(false);
      ue.success("AI solution regenerated.");
    }, 1400);
  };
  const trickStepsArray = form.trickSteps.split("\n").filter(Boolean);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(AdminLayout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 py-8 space-y-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "flex items-center gap-2 text-xs text-muted-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => navigate({ to: "/admin" }),
            className: "hover:text-foreground transition-colors",
            children: "Admin"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-3 w-3" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => navigate({ to: "/admin" }),
            className: "hover:text-foreground transition-colors",
            children: "Dashboard"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-3 w-3" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium", children: isEditMode ? `Edit Question #${questionId}` : "Create Question" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 flex-wrap", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          GlassButton,
          {
            variant: "ghost",
            size: "sm",
            onClick: handleBack,
            "data-ocid": "editor-back-btn",
            "aria-label": "Back to admin dashboard",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-4 w-4" }),
              "Back"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-foreground", children: isEditMode ? `Edit Question ${questionId}` : "Create New Question" }),
          isEditMode && seed && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-0.5", children: [
            "Submitted by Admin · ",
            seed.year,
            " · Editing existing question"
          ] }),
          !isEditMode && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: "Fill in all fields to create a new question for review" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Badge,
            {
              variant: "subject",
              subject: form.subject.toLowerCase(),
              children: form.subject
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Badge,
            {
              variant: "difficulty",
              difficulty: form.difficulty,
              children: form.difficulty
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "year", children: form.year })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(GlassCard, { variant: "lg", className: "p-6 space-y-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-semibold text-foreground flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-6 w-6 rounded-md gradient-primary flex items-center justify-center text-white text-xs font-bold", children: "Q" }),
              "Question Details"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "q-text", className: labelCls, children: "Question Text" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "textarea",
                {
                  id: "q-text",
                  rows: 5,
                  value: form.questionText,
                  onChange: (e) => setField("questionText", e.target.value),
                  className: "w-full p-3 glass-input rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 resize-none leading-relaxed",
                  "data-ocid": "editor-question-text"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "q-subject", className: labelCls, children: "Subject" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "select",
                  {
                    id: "q-subject",
                    value: form.subject,
                    onChange: (e) => {
                      setField("subject", e.target.value);
                      setField("topic", "");
                    },
                    className: selectCls,
                    "data-ocid": "editor-subject",
                    children: SUBJECT_OPTIONS.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: s, children: s }, s))
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "q-topic", className: labelCls, children: "Topic" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "select",
                  {
                    id: "q-topic",
                    value: form.topic,
                    onChange: (e) => setField("topic", e.target.value),
                    className: selectCls,
                    "data-ocid": "editor-topic",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "Select topic…" }),
                      filteredTopics.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: t.name, children: t.name }, t.id))
                    ]
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "q-year", className: labelCls, children: "Year" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    id: "q-year",
                    type: "number",
                    min: 2e3,
                    max: 2025,
                    value: form.year,
                    onChange: (e) => setField("year", e.target.value),
                    className: inputCls,
                    "data-ocid": "editor-year"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "q-difficulty", className: labelCls, children: "Difficulty" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "select",
                  {
                    id: "q-difficulty",
                    value: form.difficulty,
                    onChange: (e) => setField("difficulty", e.target.value),
                    className: selectCls,
                    "data-ocid": "editor-difficulty",
                    children: DIFFICULTY_OPTIONS.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: d, children: d }, d))
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "q-source", className: labelCls, children: "Source PDF" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    id: "q-source",
                    type: "text",
                    value: form.source,
                    onChange: (e) => setField("source", e.target.value),
                    placeholder: "e.g. JEE Mains 2023 Paper 1.pdf",
                    className: inputCls,
                    "data-ocid": "editor-source"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  GlassButton,
                  {
                    variant: "secondary",
                    size: "sm",
                    "aria-label": "Upload PDF",
                    "data-ocid": "editor-upload-pdf-btn",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" })
                  }
                )
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(GlassCard, { className: "p-5 space-y-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-display font-semibold text-sm text-foreground flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Tag, { className: "h-4 w-4 text-primary" }),
              "Tags"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2 min-h-[2rem]", children: form.tags.map((tag) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "span",
              {
                className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-full glass text-xs font-display text-muted-foreground border-primary/20",
                "data-ocid": `editor-tag-${tag}`,
                children: [
                  tag,
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => removeTag(tag),
                      "aria-label": `Remove tag ${tag}`,
                      className: "text-muted-foreground/60 hover:text-foreground transition-colors",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-3 w-3" })
                    }
                  )
                ]
              },
              tag
            )) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  type: "text",
                  value: tagInput,
                  onChange: (e) => setTagInput(e.target.value),
                  onKeyDown: handleTagKeyDown,
                  placeholder: "Type a tag and press Enter…",
                  className: `${inputCls} flex-1`,
                  "data-ocid": "editor-tag-input"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                GlassButton,
                {
                  variant: "secondary",
                  size: "sm",
                  onClick: addTag,
                  "data-ocid": "editor-add-tag-btn",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
                    "Add"
                  ]
                }
              )
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(GlassCard, { variant: "lg", className: "p-6 space-y-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-semibold text-foreground flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-6 w-6 rounded-md gradient-primary flex items-center justify-center text-white text-xs font-bold", children: "4" }),
              "MCQ Options"
            ] }),
            ["A", "B", "C", "D"].map((key) => {
              const fieldKey = `option${key}`;
              const isCorrect = form.correctAnswer === key;
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: `flex items-start gap-3 p-3.5 rounded-xl border transition-smooth ${isCorrect ? "bg-green-500/10 border-green-500/30" : "glass border-border/20"}`,
                  "data-ocid": `editor-option-row-${key.toLowerCase()}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-2 shrink-0 cursor-pointer mt-1", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "input",
                        {
                          type: "radio",
                          name: "correct-answer",
                          value: key,
                          checked: isCorrect,
                          onChange: () => setField("correctAnswer", key),
                          className: "accent-primary h-4 w-4",
                          "aria-label": `Option ${key} is correct`,
                          "data-ocid": `editor-correct-radio-${key.toLowerCase()}`
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: `font-display font-bold text-sm w-5 text-center ${isCorrect ? "text-green-300" : "text-muted-foreground"}`,
                          children: key
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "input",
                      {
                        type: "text",
                        value: form[fieldKey],
                        onChange: (e) => setField(fieldKey, e.target.value),
                        placeholder: `Option ${key}…`,
                        className: "flex-1 h-8 px-2 bg-transparent text-sm text-foreground focus:outline-none placeholder:text-muted-foreground/50 border-b border-border/20 focus:border-primary/40 transition-colors",
                        "data-ocid": `editor-option-input-${key.toLowerCase()}`
                      }
                    )
                  ]
                },
                key
              );
            }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-1.5 w-1.5 rounded-full bg-green-400" }),
              "Select the radio button next to the correct answer"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(GlassCard, { className: "p-5 space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between flex-wrap gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-display font-semibold text-foreground flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-7 w-7 rounded-lg gradient-primary flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Lightbulb, { className: "h-3.5 w-3.5 text-white" }) }),
                "AI Trick Solution"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  GlassButton,
                  {
                    variant: "ghost",
                    size: "sm",
                    onClick: () => setPreviewSolutionOpen(true),
                    "data-ocid": "editor-preview-solution-btn",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "h-3.5 w-3.5" }),
                      "Preview"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  GlassButton,
                  {
                    variant: "secondary",
                    size: "sm",
                    onClick: () => setSolutionEditMode((e) => !e),
                    "data-ocid": "editor-toggle-solution-edit-btn",
                    children: [
                      solutionEditMode ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "h-3.5 w-3.5" }),
                      solutionEditMode ? "Collapse" : "Edit Solution"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  GlassButton,
                  {
                    variant: "cyan",
                    size: "sm",
                    onClick: handleRegenerateAI,
                    loading: aiRegenerating,
                    "data-ocid": "editor-regenerate-ai-btn",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "h-3.5 w-3.5" }),
                      "Regenerate"
                    ]
                  }
                )
              ] })
            ] }),
            !solutionEditMode && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 animate-slide-down", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3 rounded-xl bg-primary/10 border border-primary/20", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-sm text-primary", children: form.trickHeading || "No heading yet" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: form.trickConcept || "No concept summary yet" })
              ] }),
              trickStepsArray.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1.5", children: trickStepsArray.map((step, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex items-start gap-2.5 p-2.5 rounded-lg glass-sm",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-5 w-5 rounded-full gradient-primary flex items-center justify-center text-xs font-bold text-white shrink-0 mt-0.5", children: i + 1 }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-foreground/90 leading-snug", children: step })
                  ]
                },
                `preview-step-${i + 1}`
              )) }),
              form.trickKeyInsight && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-start gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Brain, { className: "h-4 w-4 text-amber-400 shrink-0 mt-0.5" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-amber-200/80", children: form.trickKeyInsight })
              ] }),
              form.trickCommonMistakes && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3 rounded-xl bg-red-500/10 border border-red-500/20 flex items-start gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "h-4 w-4 text-red-400 shrink-0 mt-0.5" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-red-200/80", children: form.trickCommonMistakes })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground italic", children: 'Click "Edit Solution" to modify fields' })
            ] }),
            solutionEditMode && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 animate-slide-down", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "trick-heading", className: labelCls, children: "Heading" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    id: "trick-heading",
                    type: "text",
                    value: form.trickHeading,
                    onChange: (e) => setField("trickHeading", e.target.value),
                    className: inputCls,
                    "data-ocid": "editor-trick-heading"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "trick-concept", className: labelCls, children: "Concept Summary" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    id: "trick-concept",
                    type: "text",
                    value: form.trickConcept,
                    onChange: (e) => setField("trickConcept", e.target.value),
                    className: inputCls,
                    "data-ocid": "editor-trick-concept"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "trick-steps", className: labelCls, children: "Steps (one per line)" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "textarea",
                  {
                    id: "trick-steps",
                    rows: 4,
                    value: form.trickSteps,
                    onChange: (e) => setField("trickSteps", e.target.value),
                    className: "w-full p-3 glass-input rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 resize-none font-mono",
                    placeholder: "Step 1 → Formula identification\nStep 2 → Apply values",
                    "data-ocid": "editor-trick-steps"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "trick-key-insight", className: labelCls, children: "Key Insight" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "textarea",
                  {
                    id: "trick-key-insight",
                    rows: 2,
                    value: form.trickKeyInsight,
                    onChange: (e) => setField("trickKeyInsight", e.target.value),
                    className: "w-full p-3 glass-input rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 resize-none",
                    "data-ocid": "editor-trick-key-insight"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "trick-mistakes", className: labelCls, children: "Common Mistakes" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "textarea",
                  {
                    id: "trick-mistakes",
                    rows: 2,
                    value: form.trickCommonMistakes,
                    onChange: (e) => setField("trickCommonMistakes", e.target.value),
                    className: "w-full p-3 glass-input rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 resize-none",
                    "data-ocid": "editor-trick-mistakes"
                  }
                )
              ] })
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(GlassCard, { variant: "lg", className: "p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row items-stretch sm:items-center gap-3 justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground hidden sm:block", children: "Review all fields before approving. Approved questions are immediately visible to students." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-3 sm:shrink-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            GlassButton,
            {
              variant: "secondary",
              size: "md",
              onClick: handleSaveDraft,
              "data-ocid": "editor-save-draft-btn",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { className: "h-4 w-4" }),
                "Save Draft"
              ]
            }
          ),
          !isEditMode && /* @__PURE__ */ jsxRuntimeExports.jsx(
            GlassButton,
            {
              variant: "secondary",
              size: "md",
              onClick: handleSubmitForReview,
              "data-ocid": "editor-submit-review-btn",
              children: "📤 Submit for Review"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            GlassButton,
            {
              variant: "danger",
              size: "md",
              onClick: () => setRejectModalOpen(true),
              "data-ocid": "editor-reject-btn",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-4 w-4" }),
                "Reject"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            GlassButton,
            {
              variant: "cyan",
              size: "md",
              onClick: handleApprove,
              "data-ocid": "editor-approve-btn",
              className: "glow-cyan",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-4 w-4 flex items-center justify-center text-base", children: "✓" }),
                "Approve"
              ]
            }
          )
        ] })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Modal,
      {
        isOpen: rejectModalOpen,
        onClose: () => setRejectModalOpen(false),
        title: "Reject Question",
        size: "md",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Please provide a reason for rejecting this question. This helps content creators improve future submissions." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "reject-reason", className: labelCls, children: "Rejection Reason" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "select",
              {
                id: "reject-reason",
                value: rejectReason,
                onChange: (e) => setRejectReason(e.target.value),
                className: selectCls,
                "data-ocid": "editor-reject-reason",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "Select a reason…" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "duplicate", children: "Duplicate Question" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "poor-quality", children: "Poor Quality" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "incorrect-answer", children: "Incorrect Answer" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "other", children: "Other" })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 justify-end", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              GlassButton,
              {
                variant: "ghost",
                onClick: () => setRejectModalOpen(false),
                "data-ocid": "editor-reject-cancel-btn",
                children: "Cancel"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              GlassButton,
              {
                variant: "danger",
                onClick: handleConfirmReject,
                "data-ocid": "editor-confirm-reject-btn",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-4 w-4" }),
                  "Confirm Reject"
                ]
              }
            )
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Modal,
      {
        isOpen: unsavedModalOpen,
        onClose: () => setUnsavedModalOpen(false),
        title: "Unsaved Changes",
        size: "sm",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "You have unsaved changes. Are you sure you want to leave without saving?" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 justify-end", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              GlassButton,
              {
                variant: "ghost",
                onClick: () => setUnsavedModalOpen(false),
                "data-ocid": "unsaved-stay-btn",
                children: "Stay"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              GlassButton,
              {
                variant: "danger",
                onClick: () => navigate({ to: "/admin" }),
                "data-ocid": "unsaved-leave-btn",
                children: "Leave Without Saving"
              }
            )
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Modal,
      {
        isOpen: previewSolutionOpen,
        onClose: () => setPreviewSolutionOpen(false),
        title: "Preview — AI Trick Solution (Student View)",
        size: "lg",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 rounded-xl bg-primary/10 border border-primary/20", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-6 w-6 rounded-md gradient-primary flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Lightbulb, { className: "h-3 w-3 text-white" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-sm text-primary", children: form.trickHeading || "Trick Heading" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: form.trickConcept })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: trickStepsArray.map((step, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-start gap-3 p-3 rounded-xl glass",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-6 w-6 rounded-full gradient-primary flex items-center justify-center text-xs font-bold text-white shrink-0", children: i + 1 }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground leading-relaxed", children: step })
              ]
            },
            `modal-step-${i + 1}`
          )) }),
          form.trickKeyInsight && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 rounded-xl bg-amber-500/10 border border-amber-500/20", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Brain, { className: "h-4 w-4 text-amber-400" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-sm text-amber-300", children: "Key Insight" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-amber-200/80", children: form.trickKeyInsight })
          ] }),
          form.trickCommonMistakes && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 rounded-xl bg-red-500/10 border border-red-500/20", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "h-4 w-4 text-red-400" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-sm text-red-300", children: "Common Mistakes" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-red-200/80", children: form.trickCommonMistakes })
          ] })
        ] })
      }
    )
  ] });
}
export {
  AdminEditor as default
};
