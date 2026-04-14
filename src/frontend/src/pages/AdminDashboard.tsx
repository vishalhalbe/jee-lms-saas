import { Badge } from "@/components/ui/GlassBadge";
import { GlassButton } from "@/components/ui/GlassButton";
import { GlassCard } from "@/components/ui/GlassCard";
import { Modal } from "@/components/ui/Modal";
import {
  QuestionPreviewModal,
  type TableQuestion,
} from "@/components/ui/QuestionPreviewModal";
import { adminQuestions, pyqQuestions, subjects } from "@/data/mockData";
import { AdminLayout } from "@/layouts/AdminLayout";
import { useNavigate } from "@tanstack/react-router";
import {
  AlertCircle,
  BarChart3,
  BookOpen,
  CheckCircle,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Clock,
  Edit,
  Eye,
  FileText,
  Filter,
  Plus,
  Search,
  Trash2,
  TrendingDown,
  Upload,
  XCircle,
  Zap,
} from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";

// ── Stats ─────────────────────────────────────────────────────────────────────
const baseStats = [
  {
    icon: BookOpen,
    label: "Total Questions",
    value: "847",
    change: "+12% this week",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    icon: Clock,
    label: "Pending Review",
    value: "23",
    change: "+5 added today",
    color: "text-amber-400",
    bgColor: "bg-amber-500/10",
  },
  {
    icon: CheckCircle,
    label: "Approved",
    value: "792",
    change: "+8% this week",
    color: "text-emerald-400",
    bgColor: "bg-emerald-500/10",
  },
  {
    icon: TrendingDown,
    label: "Rejection Rate",
    value: "3.8%",
    change: "-0.5% this week",
    color: "text-red-400",
    bgColor: "bg-red-500/10",
  },
  {
    icon: Zap,
    label: "Avg AI Confidence",
    value: "87.4%",
    change: "+2.1% this week",
    color: "text-violet-400",
    bgColor: "bg-violet-500/10",
  },
];

// ── Recent uploads mock ───────────────────────────────────────────────────────
const recentUploads = [
  {
    id: 1,
    filename: "JEE_2024_Paper1.pdf",
    subject: "Physics",
    questions: 30,
    status: "complete",
  },
  {
    id: 2,
    filename: "JEE_2023_Chemistry.pdf",
    subject: "Chemistry",
    questions: 25,
    status: "complete",
  },
  {
    id: 3,
    filename: "JEE_Maths_2022.pdf",
    subject: "Mathematics",
    questions: 28,
    status: "processing",
  },
];

// ── Extended question table ───────────────────────────────────────────────────
type QStatus = "approved" | "pending" | "rejected";

// AdminQuestion and TableQuestion are structurally identical — safe cast
const tableQuestionsInit: TableQuestion[] = adminQuestions as TableQuestion[];

const PAGE_SIZE = 10;

type SortField = "subject" | "difficulty" | "status" | "year";
type SortDir = "asc" | "desc";

const DIFFICULTY_ORDER = { Easy: 0, Medium: 1, Hard: 2 };
const STATUS_ORDER = { pending: 0, approved: 1, rejected: 2 };

const statusConfig: Record<
  QStatus,
  {
    label: string;
    classes: string;
    icon: React.ComponentType<{ className?: string }>;
  }
> = {
  approved: {
    label: "Approved",
    classes: "bg-emerald-500/15 text-emerald-300 border-emerald-500/25",
    icon: CheckCircle,
  },
  pending: {
    label: "Pending",
    classes: "bg-amber-500/15 text-amber-300 border-amber-500/25",
    icon: Clock,
  },
  rejected: {
    label: "Rejected",
    classes: "bg-red-500/15 text-red-300 border-red-500/25",
    icon: XCircle,
  },
};

const difficultyClasses: Record<string, string> = {
  Easy: "bg-emerald-500/15 text-emerald-300 border-emerald-500/25",
  Medium: "bg-amber-500/15 text-amber-300 border-amber-500/25",
  Hard: "bg-red-500/15 text-red-300 border-red-500/25",
};

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [questions, setQuestions] =
    useState<TableQuestion[]>(tableQuestionsInit);
  const [dragging, setDragging] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploading, setUploading] = useState(false);
  const [uploadDone, setUploadDone] = useState(false);

  const [filterSubject, setFilterSubject] = useState("All");
  const [filterStatus, setFilterStatus] = useState<"All" | QStatus>("All");
  const [filterDifficulty, setFilterDifficulty] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [page, setPage] = useState(1);
  const [sortField, setSortField] = useState<SortField | null>(null);
  const [sortDir, setSortDir] = useState<SortDir>("asc");

  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [previewQuestion, setPreviewQuestion] = useState<TableQuestion | null>(
    null,
  );
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);
  const [bulkRejectOpen, setBulkRejectOpen] = useState(false);
  const [bulkRejectReason, setBulkRejectReason] = useState("");

  const handleUpload = () => {
    setUploading(true);
    setUploadDone(false);
    setUploadProgress(0);
    const interval = setInterval(() => {
      setUploadProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          setUploading(false);
          setUploadDone(true);
          return 100;
        }
        return p + 8;
      });
    }, 180);
  };

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDir("asc");
    }
    setPage(1);
  };

  // Filter + sort + search
  const filtered = useMemo(() => {
    let list = questions.filter((q) => {
      const subjectMatch =
        filterSubject === "All" || q.subject === filterSubject;
      const statusMatch = filterStatus === "All" || q.status === filterStatus;
      const diffMatch =
        filterDifficulty === "All" || q.difficulty === filterDifficulty;
      const search = searchQuery.toLowerCase();
      const searchMatch =
        !search ||
        q.questionText.toLowerCase().includes(search) ||
        q.topic.toLowerCase().includes(search) ||
        q.id.toLowerCase().includes(search) ||
        q.subject.toLowerCase().includes(search);
      return subjectMatch && statusMatch && diffMatch && searchMatch;
    });

    if (sortField) {
      list = [...list].sort((a, b) => {
        let cmp = 0;
        if (sortField === "subject") cmp = a.subject.localeCompare(b.subject);
        else if (sortField === "difficulty")
          cmp = DIFFICULTY_ORDER[a.difficulty] - DIFFICULTY_ORDER[b.difficulty];
        else if (sortField === "status")
          cmp = STATUS_ORDER[a.status] - STATUS_ORDER[b.status];
        else if (sortField === "year") cmp = a.year - b.year;
        return sortDir === "asc" ? cmp : -cmp;
      });
    }
    return list;
  }, [
    questions,
    filterSubject,
    filterStatus,
    filterDifficulty,
    searchQuery,
    sortField,
    sortDir,
  ]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const pendingCount = questions.filter((q) => q.status === "pending").length;

  const isAllSelected =
    paginated.length > 0 && paginated.every((q) => selectedIds.has(q.id));
  const isSomeSelected = selectedIds.size > 0;

  const toggleSelectAll = () => {
    if (isAllSelected) {
      const updated = new Set(selectedIds);
      for (const q of paginated) updated.delete(q.id);
      setSelectedIds(updated);
    } else {
      const updated = new Set(selectedIds);
      for (const q of paginated) updated.add(q.id);
      setSelectedIds(updated);
    }
  };

  const toggleSelect = (id: string) => {
    const updated = new Set(selectedIds);
    if (updated.has(id)) updated.delete(id);
    else updated.add(id);
    setSelectedIds(updated);
  };

  const handleBulkApprove = () => {
    const count = selectedIds.size;
    setQuestions((prev) =>
      prev.map((q) =>
        selectedIds.has(q.id) ? { ...q, status: "approved" as QStatus } : q,
      ),
    );
    setSelectedIds(new Set());
    toast.success(`${count} question${count !== 1 ? "s" : ""} approved`);
  };

  const handleBulkRejectConfirm = () => {
    if (!bulkRejectReason) {
      toast.error("Please select a rejection reason");
      return;
    }
    const count = selectedIds.size;
    setQuestions((prev) =>
      prev.map((q) =>
        selectedIds.has(q.id) ? { ...q, status: "rejected" as QStatus } : q,
      ),
    );
    setSelectedIds(new Set());
    setBulkRejectOpen(false);
    setBulkRejectReason("");
    toast.error(`${count} question${count !== 1 ? "s" : ""} rejected`);
  };

  const handleDeleteConfirm = () => {
    if (!deleteTargetId) return;
    setQuestions((prev) => prev.filter((q) => q.id !== deleteTargetId));
    setDeleteTargetId(null);
    toast.success("Question deleted");
  };

  const handlePreviewApprove = (id: string) => {
    setQuestions((prev) =>
      prev.map((q) =>
        q.id === id ? { ...q, status: "approved" as QStatus } : q,
      ),
    );
    setPreviewQuestion((prev) =>
      prev ? { ...prev, status: "approved" } : null,
    );
    toast.success("Question approved");
  };

  const handlePreviewReject = (id: string) => {
    setQuestions((prev) =>
      prev.map((q) =>
        q.id === id ? { ...q, status: "rejected" as QStatus } : q,
      ),
    );
    setPreviewQuestion((prev) =>
      prev ? { ...prev, status: "rejected" } : null,
    );
    toast.error("Question rejected");
  };

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field)
      return <ChevronDown className="h-3 w-3 text-muted-foreground/40" />;
    return sortDir === "asc" ? (
      <ChevronUp className="h-3 w-3 text-primary" />
    ) : (
      <ChevronDown className="h-3 w-3 text-primary" />
    );
  };

  const handleFilterSubject = (s: string) => {
    setFilterSubject(s);
    setPage(1);
  };
  const handleFilterStatus = (s: "All" | QStatus) => {
    setFilterStatus(s);
    setPage(1);
  };
  const handleFilterDifficulty = (s: string) => {
    setFilterDifficulty(s);
    setPage(1);
  };

  const labelCls =
    "block text-xs font-display font-semibold text-muted-foreground uppercase tracking-wide mb-1.5";

  return (
    <AdminLayout>
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* ── Page header ── */}
        <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="font-display font-bold text-2xl text-foreground">
                Admin Dashboard
              </h1>
              {pendingCount > 0 && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-display font-semibold bg-amber-500/15 text-amber-300 border border-amber-500/25 animate-pulse-glow">
                  <Clock className="h-3 w-3" />
                  {pendingCount} Pending
                </span>
              )}
            </div>
            <p className="text-muted-foreground text-sm mt-0.5">
              Manage questions, uploads, and analytics
            </p>
          </div>
          <GlassButton
            variant="primary"
            onClick={() => navigate({ to: "/admin/editor" })}
            data-ocid="add-question-btn"
          >
            <Plus className="h-4 w-4" />
            Create New Question
          </GlassButton>
        </div>

        {/* ── Stats row ── */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
          {baseStats.map((stat) => (
            <GlassCard
              key={stat.label}
              className="p-4"
              data-ocid={`stat-${stat.label.toLowerCase().replace(/\s+/g, "-")}`}
            >
              <div
                className={`h-9 w-9 rounded-xl ${stat.bgColor} flex items-center justify-center mb-3`}
              >
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
              </div>
              <p className="font-display font-bold text-xl text-foreground leading-none">
                {stat.value}
              </p>
              <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
              <p className={`text-xs mt-1.5 ${stat.color}`}>{stat.change}</p>
            </GlassCard>
          ))}
        </div>

        {/* ── Upload + Analytics row ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* PDF Upload */}
          <GlassCard variant="lg" className="p-6 lg:col-span-2">
            <h2 className="font-display font-semibold text-foreground mb-4 flex items-center gap-2">
              <Upload className="h-5 w-5 text-primary" />
              PDF Upload &amp; AI Extraction
            </h2>
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragging(true);
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragging(false);
                handleUpload();
              }}
              className={`relative border-2 border-dashed rounded-xl p-10 text-center transition-smooth cursor-pointer ${
                dragging
                  ? "border-primary bg-primary/10"
                  : "border-border/30 hover:border-primary/40 hover:bg-primary/5"
              }`}
              data-ocid="pdf-upload-zone"
            >
              <div className="h-14 w-14 rounded-2xl gradient-primary flex items-center justify-center shadow-glow-sm mx-auto mb-4">
                <FileText className="h-7 w-7 text-white" />
              </div>
              <p className="font-display font-semibold text-foreground mb-1">
                Drop PDF here or click to browse
              </p>
              <p className="text-sm text-muted-foreground mb-4">
                Supports JEE PYQ papers in PDF format
              </p>
              <GlassButton
                variant="secondary"
                size="sm"
                onClick={(e) => {
                  e.stopPropagation();
                  handleUpload();
                }}
                data-ocid="choose-file-btn"
              >
                Choose File
              </GlassButton>
            </div>

            {uploading && (
              <div className="mt-4 p-4 glass rounded-xl animate-slide-up">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-display font-medium text-foreground">
                    Processing PDF...
                  </p>
                  <p className="text-sm text-primary font-bold">
                    {uploadProgress}%
                  </p>
                </div>
                <div className="w-full h-2 bg-muted/50 rounded-full overflow-hidden">
                  <div
                    className="h-full gradient-primary rounded-full transition-all duration-200"
                    style={{ width: `${uploadProgress}%` }}
                  />
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  🤖 AI extracting questions, options and solutions...
                </p>
              </div>
            )}

            {uploadDone && !uploading && (
              <div className="mt-4 p-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 animate-slide-up flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-display font-semibold text-emerald-300">
                    Upload Complete!
                  </p>
                  <p className="text-xs text-emerald-300/70 mt-0.5">
                    Processing: 12 questions extracted — ready for review.
                  </p>
                </div>
              </div>
            )}

            <div className="mt-5">
              <p className="text-sm font-display font-semibold text-muted-foreground mb-3">
                Recent Uploads
              </p>
              <div className="space-y-2">
                {recentUploads.map((upload) => (
                  <div
                    key={upload.id}
                    className="flex items-center gap-3 p-3 glass-sm rounded-lg"
                    data-ocid={`upload-row-${upload.id}`}
                  >
                    <FileText className="h-4 w-4 text-muted-foreground shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">
                        {upload.filename}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {upload.subject} · {upload.questions} questions
                      </p>
                    </div>
                    {upload.status === "complete" ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-500/15 text-emerald-300 border border-emerald-500/25">
                        <CheckCircle className="h-3 w-3" /> Done
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-amber-500/15 text-amber-300 border border-amber-500/25">
                        <Clock className="h-3 w-3" /> Processing
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </GlassCard>

          {/* Subject analytics */}
          <div className="space-y-4">
            <GlassCard className="p-5">
              <h3 className="font-display font-semibold text-foreground mb-4 flex items-center gap-2">
                <BarChart3 className="h-4 w-4 text-primary" />
                Questions by Subject
              </h3>
              <div className="space-y-3">
                {subjects.map((s) => {
                  const count = pyqQuestions.filter(
                    (q) => q.subject.toLowerCase() === s.id,
                  ).length;
                  const total = pyqQuestions.length || 1;
                  return (
                    <div key={s.id}>
                      <div className="flex justify-between text-xs mb-1.5">
                        <span className="flex items-center gap-1.5 text-foreground font-display">
                          <span>{s.icon}</span> {s.name}
                        </span>
                        <span className="text-muted-foreground">
                          {count} / {total}
                        </span>
                      </div>
                      <div className="w-full h-1.5 bg-muted/40 rounded-full overflow-hidden">
                        <div
                          className="h-full gradient-primary rounded-full"
                          style={{ width: `${(count / total) * 100}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </GlassCard>

            <GlassCard className="p-5">
              <h3 className="font-display font-semibold text-foreground mb-3 flex items-center gap-2">
                <AlertCircle className="h-4 w-4 text-amber-400" />
                Pending Actions
              </h3>
              <div className="space-y-2">
                <GlassButton
                  variant="primary"
                  size="sm"
                  className="w-full"
                  onClick={() => navigate({ to: "/admin/editor" })}
                  data-ocid="create-question-btn"
                >
                  <Plus className="h-4 w-4" />
                  Create Question
                </GlassButton>
                <GlassButton
                  variant="secondary"
                  size="sm"
                  className="w-full"
                  onClick={() => handleFilterStatus("pending")}
                  data-ocid="review-pending-btn"
                >
                  <AlertCircle className="h-4 w-4" />
                  Review Pending ({pendingCount})
                </GlassButton>
              </div>
            </GlassCard>
          </div>
        </div>

        {/* ── Question management table ── */}
        <GlassCard variant="lg" className="overflow-hidden">
          {/* Table header + filters */}
          <div className="p-5 border-b border-border/20 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <h2 className="font-display font-semibold text-foreground flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-primary" />
                Question Management
                <span className="ml-1 px-2 py-0.5 rounded-full text-xs bg-primary/15 text-primary border border-primary/20 font-normal">
                  {filtered.length} total
                </span>
              </h2>
              {/* Search */}
              <div className="relative max-w-xs w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setPage(1);
                  }}
                  placeholder="Search questions, topics, IDs…"
                  className="w-full h-9 pl-9 pr-3 glass-input rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 placeholder:text-muted-foreground"
                  data-ocid="question-search"
                />
              </div>
            </div>

            {/* Filters */}
            <div
              className="flex flex-wrap items-center gap-2"
              data-ocid="question-filters"
            >
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Filter className="h-3.5 w-3.5" />
              </div>
              <div className="flex flex-wrap gap-1">
                {["All", "Physics", "Chemistry", "Mathematics"].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => handleFilterSubject(s)}
                    data-ocid={`filter-subject-${s.toLowerCase()}`}
                    className={`px-2.5 py-1 rounded-lg text-xs font-display font-medium transition-smooth ${
                      filterSubject === s
                        ? "bg-primary/20 text-primary border border-primary/30"
                        : "glass-sm text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
              <div className="h-4 w-px bg-border/30 hidden sm:block" />
              <div className="flex flex-wrap gap-1">
                {(["All", "approved", "pending", "rejected"] as const).map(
                  (s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => handleFilterStatus(s)}
                      data-ocid={`filter-status-${s}`}
                      className={`px-2.5 py-1 rounded-lg text-xs font-display font-medium transition-smooth capitalize ${
                        filterStatus === s
                          ? "bg-primary/20 text-primary border border-primary/30"
                          : "glass-sm text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {s}
                    </button>
                  ),
                )}
              </div>
              <div className="h-4 w-px bg-border/30 hidden sm:block" />
              <div className="flex flex-wrap gap-1">
                {["All", "Easy", "Medium", "Hard"].map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => handleFilterDifficulty(d)}
                    data-ocid={`filter-difficulty-${d.toLowerCase()}`}
                    className={`px-2.5 py-1 rounded-lg text-xs font-display font-medium transition-smooth ${
                      filterDifficulty === d
                        ? "bg-primary/20 text-primary border border-primary/30"
                        : "glass-sm text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Bulk actions bar */}
          {isSomeSelected && (
            <div className="px-5 py-3 bg-primary/5 border-b border-primary/15 flex items-center justify-between gap-4 animate-slide-down">
              <p className="text-sm text-primary font-display font-medium">
                {selectedIds.size} question{selectedIds.size !== 1 ? "s" : ""}{" "}
                selected
              </p>
              <div className="flex gap-2">
                <GlassButton
                  variant="cyan"
                  size="sm"
                  onClick={handleBulkApprove}
                  data-ocid="bulk-approve-btn"
                >
                  <CheckCircle className="h-3.5 w-3.5" />
                  Approve Selected
                </GlassButton>
                <GlassButton
                  variant="danger"
                  size="sm"
                  onClick={() => setBulkRejectOpen(true)}
                  data-ocid="bulk-reject-btn"
                >
                  <XCircle className="h-3.5 w-3.5" />
                  Reject Selected
                </GlassButton>
              </div>
            </div>
          )}

          {/* Scrollable table */}
          <div className="overflow-x-auto" data-ocid="questions-table">
            <table className="w-full text-sm min-w-[800px]">
              <thead>
                <tr className="border-b border-border/10">
                  <th className="px-4 py-3 w-10">
                    <input
                      type="checkbox"
                      checked={isAllSelected}
                      onChange={toggleSelectAll}
                      className="accent-primary h-4 w-4 rounded cursor-pointer"
                      aria-label="Select all"
                      data-ocid="select-all-checkbox"
                    />
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-display font-semibold text-muted-foreground whitespace-nowrap">
                    ID
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-display font-semibold text-muted-foreground whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => handleSort("subject")}
                      className="flex items-center gap-1 hover:text-foreground transition-colors"
                    >
                      Subject <SortIcon field="subject" />
                    </button>
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-display font-semibold text-muted-foreground whitespace-nowrap">
                    Topic
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-display font-semibold text-muted-foreground whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => handleSort("difficulty")}
                      className="flex items-center gap-1 hover:text-foreground transition-colors"
                    >
                      Difficulty <SortIcon field="difficulty" />
                    </button>
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-display font-semibold text-muted-foreground whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => handleSort("status")}
                      className="flex items-center gap-1 hover:text-foreground transition-colors"
                    >
                      Status <SortIcon field="status" />
                    </button>
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-display font-semibold text-muted-foreground whitespace-nowrap">
                    Submitted By
                  </th>
                  <th className="text-right px-4 py-3 text-xs font-display font-semibold text-muted-foreground whitespace-nowrap">
                    AI Score
                  </th>
                  <th className="text-right px-4 py-3 text-xs font-display font-semibold text-muted-foreground whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => handleSort("year")}
                      className="flex items-center gap-1 ml-auto hover:text-foreground transition-colors"
                    >
                      Year <SortIcon field="year" />
                    </button>
                  </th>
                  <th className="text-right px-4 py-3 text-xs font-display font-semibold text-muted-foreground whitespace-nowrap">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/10">
                {paginated.map((q) => {
                  const sc = statusConfig[q.status];
                  const StatusIcon = sc.icon;
                  const isSelected = selectedIds.has(q.id);
                  return (
                    <tr
                      key={q.id}
                      className={`transition-smooth ${isSelected ? "bg-primary/8" : "hover:bg-primary/5"}`}
                      data-ocid={`question-row-${q.id}`}
                    >
                      <td className="px-4 py-3.5 w-10">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => toggleSelect(q.id)}
                          className="accent-primary h-4 w-4 rounded cursor-pointer"
                          aria-label={`Select ${q.id}`}
                          data-ocid={`checkbox-${q.id}`}
                        />
                      </td>
                      <td className="px-4 py-3.5 font-mono text-xs text-muted-foreground whitespace-nowrap">
                        {q.id}
                      </td>
                      <td className="px-4 py-3.5 whitespace-nowrap">
                        <Badge
                          variant="subject"
                          subject={
                            q.subject.toLowerCase() as
                              | "physics"
                              | "chemistry"
                              | "mathematics"
                          }
                        >
                          {q.subject}
                        </Badge>
                      </td>
                      <td className="px-4 py-3.5 text-foreground text-xs whitespace-nowrap">
                        {q.topic}
                      </td>
                      <td className="px-4 py-3.5 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${difficultyClasses[q.difficulty]}`}
                        >
                          {q.difficulty}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border ${sc.classes}`}
                        >
                          <StatusIcon className="h-3 w-3" />
                          {sc.label}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-xs text-muted-foreground whitespace-nowrap">
                        {q.submittedBy}
                      </td>
                      <td className="px-4 py-3.5 text-right whitespace-nowrap">
                        <span
                          className={`font-display font-bold text-sm ${q.aiScore >= 85 ? "text-emerald-400" : q.aiScore >= 70 ? "text-amber-400" : "text-red-400"}`}
                        >
                          {q.aiScore}%
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-right whitespace-nowrap text-xs text-muted-foreground">
                        {q.year}
                      </td>
                      <td className="px-4 py-3.5 text-right whitespace-nowrap">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => setPreviewQuestion(q)}
                            className="p-1.5 rounded glass-sm text-muted-foreground hover:text-foreground transition-smooth"
                            aria-label="View question"
                            data-ocid={`view-btn-${q.id}`}
                          >
                            <Eye className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              navigate({ to: `/admin/editor/${q.id}` })
                            }
                            className="p-1.5 rounded glass-sm text-muted-foreground hover:text-primary transition-smooth"
                            aria-label="Edit question"
                            data-ocid={`edit-btn-${q.id}`}
                          >
                            <Edit className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteTargetId(q.id)}
                            className="p-1.5 rounded glass-sm text-muted-foreground hover:text-destructive transition-smooth"
                            aria-label="Delete question"
                            data-ocid={`delete-btn-${q.id}`}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
                {paginated.length === 0 && (
                  <tr>
                    <td
                      colSpan={10}
                      className="px-5 py-12 text-center text-muted-foreground text-sm"
                    >
                      No questions match the selected filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div
            className="px-5 py-4 border-t border-border/10 flex items-center justify-between"
            data-ocid="pagination-controls"
          >
            <p className="text-xs text-muted-foreground">
              Showing{" "}
              {filtered.length === 0
                ? 0
                : Math.min((page - 1) * PAGE_SIZE + 1, filtered.length)}
              –{Math.min(page * PAGE_SIZE, filtered.length)} of{" "}
              {filtered.length} questions
            </p>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="p-1.5 rounded glass-sm text-muted-foreground hover:text-foreground disabled:opacity-30 disabled:cursor-not-allowed transition-smooth"
                aria-label="Previous page"
                data-ocid="pagination-prev"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((pg) => (
                <button
                  key={pg}
                  type="button"
                  onClick={() => setPage(pg)}
                  data-ocid={`pagination-page-${pg}`}
                  className={`h-7 w-7 rounded text-xs font-display font-medium transition-smooth ${
                    pg === page
                      ? "bg-primary/20 text-primary border border-primary/30"
                      : "glass-sm text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {pg}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="p-1.5 rounded glass-sm text-muted-foreground hover:text-foreground disabled:opacity-30 disabled:cursor-not-allowed transition-smooth"
                aria-label="Next page"
                data-ocid="pagination-next"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </GlassCard>
      </div>

      {/* Question Preview Modal */}
      <QuestionPreviewModal
        question={previewQuestion}
        onClose={() => setPreviewQuestion(null)}
        onEdit={(id) => {
          setPreviewQuestion(null);
          navigate({ to: `/admin/editor/${id}` });
        }}
        onApprove={handlePreviewApprove}
        onReject={handlePreviewReject}
      />

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={!!deleteTargetId}
        onClose={() => setDeleteTargetId(null)}
        title="Delete Question"
        size="sm"
      >
        <div className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Are you sure you want to delete question{" "}
            <span className="font-mono text-foreground font-medium">
              {deleteTargetId}
            </span>
            ? This action cannot be undone.
          </p>
          <div className="flex gap-3 justify-end">
            <GlassButton
              variant="ghost"
              onClick={() => setDeleteTargetId(null)}
              data-ocid="delete-cancel-btn"
            >
              Cancel
            </GlassButton>
            <GlassButton
              variant="danger"
              onClick={handleDeleteConfirm}
              data-ocid="delete-confirm-btn"
            >
              <Trash2 className="h-4 w-4" />
              Delete
            </GlassButton>
          </div>
        </div>
      </Modal>

      {/* Bulk Reject Modal */}
      <Modal
        isOpen={bulkRejectOpen}
        onClose={() => setBulkRejectOpen(false)}
        title="Bulk Reject Questions"
        size="sm"
      >
        <div className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Rejecting{" "}
            <span className="font-display font-semibold text-foreground">
              {selectedIds.size}
            </span>{" "}
            selected question{selectedIds.size !== 1 ? "s" : ""}.
          </p>
          <div>
            <label htmlFor="bulk-reject-reason" className={labelCls}>
              Rejection Reason
            </label>
            <select
              id="bulk-reject-reason"
              value={bulkRejectReason}
              onChange={(e) => setBulkRejectReason(e.target.value)}
              className="w-full h-9 px-3 glass-input rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 bg-transparent"
              data-ocid="bulk-reject-reason"
            >
              <option value="">Select a reason…</option>
              <option value="duplicate">Duplicate Question</option>
              <option value="poor-quality">Poor Quality</option>
              <option value="incorrect-answer">Incorrect Answer</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div className="flex gap-3 justify-end">
            <GlassButton
              variant="ghost"
              onClick={() => setBulkRejectOpen(false)}
              data-ocid="bulk-reject-cancel-btn"
            >
              Cancel
            </GlassButton>
            <GlassButton
              variant="danger"
              onClick={handleBulkRejectConfirm}
              data-ocid="bulk-reject-confirm-btn"
            >
              <XCircle className="h-4 w-4" />
              Reject All Selected
            </GlassButton>
          </div>
        </div>
      </Modal>
    </AdminLayout>
  );
}
