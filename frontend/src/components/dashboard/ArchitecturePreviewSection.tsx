import React, { useState } from "react";
import {
  ArrowRight,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Layers,
  Network,
  Sparkles,
} from "lucide-react";
import { ArchitectureDiagram, ArchitectureSnapshot, Repository } from "../../types";
import { MermaidViewer } from "../architecture/MermaidViewer";

interface ArchitecturePreviewSectionProps {
  activeRepo: Repository | null;
  latestSnapshot: ArchitectureSnapshot | null;
  latestDiagram: ArchitectureDiagram | null;
  onNavigateView: (view: "repositories" | "issues" | "pulls" | "ai", aiSubTab?: "chat" | "architecture" | "search") => void;
  onOpenSearch: () => void;
}

const PIPELINE_STAGES = [
  {
    id: "ingest",
    step: "01",
    title: "Add Project",
    badge: "Import & Updates",
    icon: GitBranch,
    summary: "Brings in your GitHub project details, open/closed issues, labels, and recent code updates automatically.",
    details: [
      "Duplicate-safe background importing of issues and updates",
      "Links reported issues directly to recent project changes",
      "Live progress tracker with clear step-by-step status",
    ],
    ctaLabel: "Open Projects",
    targetView: "repositories" as const,
  },
  {
    id: "index",
    step: "02",
    title: "Smart Code Scan",
    badge: "Meaning + Keywords",
    icon: Database,
    summary: "Reads your project files and organizes them by topic so anyone can ask questions or look up features fast.",
    details: [
      "Pinpoints exact files and sections behind every answer",
      "Understands both plain questions and specific keywords",
      "Instant Ctrl+K / Cmd+K search across the entire project",
    ],
    ctaLabel: "Search Project",
    targetView: "search" as const,
  },
  {
    id: "arch",
    step: "03",
    title: "Visual Project Map",
    badge: "Interactive Diagrams",
    icon: Network,
    summary: "Turns complex folders and files into easy-to-read visual diagrams showing how parts of the app connect.",
    details: [
      "Multiple clear views covering overview, APIs, flows, and data",
      "Click any box to see what it does and where it lives",
      "Compare snapshots over time to spot major changes",
    ],
    ctaLabel: "Explore Maps",
    targetView: "architecture" as const,
  },
  {
    id: "triage",
    step: "04",
    title: "Plain-English Fixes",
    badge: "Summary & Solutions",
    icon: Sparkles,
    summary: "Explains what an issue actually means, checks real project files to verify the cause, and proposes next steps.",
    details: [
      "Clear breakdown separating user reports from verified facts",
      "Ready-to-review code solutions and checks when applicable",
      "Duplicate detection and pre-written helpful reply drafts",
    ],
    ctaLabel: "Inspect Issues",
    targetView: "issues" as const,
  },
];

export const ArchitecturePreviewSection: React.FC<ArchitecturePreviewSectionProps> = ({
  activeRepo,
  latestSnapshot,
  latestDiagram,
  onNavigateView,
  onOpenSearch,
}) => {
  const [activeStageId, setActiveStageId] = useState<string>("ingest");
  const activeStage = PIPELINE_STAGES.find((s) => s.id === activeStageId) || PIPELINE_STAGES[0];

  return (
    <section className="reveal-stagger-2">
      <div className="dashboard-section-header">
        <div>
          <h2 className="dashboard-section-title">How RepoMind Helps Your Team</h2>
          <p className="dashboard-section-subtitle">
            See how RepoMind turns technical GitHub projects into visual maps, plain-English insights, and clear solutions.
          </p>
        </div>

        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={() => onNavigateView("ai", "architecture")}
        >
          <Network size={14} />
          <span>Open Full Architecture Studio</span>
        </button>
      </div>

      {/* Interactive Animated 4-Stage Pipeline Diagram */}
      <div className="lisso-card" style={{ marginBottom: latestDiagram ? "1.5rem" : 0 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "0.75rem", marginBottom: "1.15rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.55rem" }}>
            <span className="ambient-pulse-dot" />
            <span className="lisso-card-kicker">Interactive Data-Flow Architecture</span>
          </div>
          <span style={{ fontSize: "0.76rem", color: "var(--text-muted)" }}>
            Select any stage to inspect capabilities
          </span>
        </div>

        {/* Animated SVG Flow Connector */}
        <div className="desktop-only" style={{ marginBottom: "-0.35rem", padding: "0 10%" }}>
          <svg width="100%" height="26" viewBox="0 0 800 26" preserveAspectRatio="none" aria-hidden="true">
            <line
              x1="0"
              y1="13"
              x2="800"
              y2="13"
              stroke="var(--accent-primary)"
              strokeWidth="2"
              className="pipeline-flow-line"
            />
            <circle cx="0" cy="13" r="4" fill="#2A1C17" />
            <circle cx="266" cy="13" r="4" fill="#5C443B" />
            <circle cx="533" cy="13" r="4" fill="#847772" />
            <circle cx="800" cy="13" r="4" fill="#2A1C17" />
          </svg>
        </div>

        <div className="pipeline-grid">
          {PIPELINE_STAGES.map((stage) => {
            const Icon = stage.icon;
            const isActive = stage.id === activeStageId;
            return (
              <button
                key={stage.id}
                type="button"
                className={`pipeline-stage-card ${isActive ? "active" : ""}`}
                onClick={() => setActiveStageId(stage.id)}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
                  <div
                    style={{
                      width: "36px",
                      height: "36px",
                      borderRadius: "11px",
                      background: isActive ? "var(--dark-pill)" : "#FFFFFF",
                      color: isActive ? "#FFFFFF" : "var(--text-primary)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      border: "1px solid var(--border-subtle)",
                    }}
                  >
                    <Icon size={17} />
                  </div>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", fontWeight: 700, color: "var(--text-muted)" }}>
                    STAGE {stage.step}
                  </span>
                </div>

                <div>
                  <strong style={{ fontSize: "0.94rem", color: "var(--text-primary)", display: "block" }}>
                    {stage.title}
                  </strong>
                  <span className="badge badge-amber" style={{ marginTop: "0.35rem", fontSize: "0.68rem" }}>
                    {stage.badge}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Stage Details Panel */}
        <div
          style={{
            marginTop: "1.25rem",
            padding: "1.25rem 1.4rem",
            borderRadius: "var(--radius-md)",
            background: "#FAF6F4",
            border: "1px solid var(--border-subtle)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "1.25rem",
            flexWrap: "wrap",
          }}
        >
          <div style={{ flex: 1, minWidth: "260px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.35rem" }}>
              <Cpu size={15} color="var(--accent-primary-hover)" />
              <strong style={{ fontSize: "0.96rem", color: "var(--text-primary)" }}>
                {activeStage.title}
              </strong>
            </div>
            <p style={{ fontSize: "0.84rem", color: "var(--text-secondary)", lineHeight: 1.55, marginBottom: "0.7rem" }}>
              {activeStage.summary}
            </p>
            <div style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap" }}>
              {activeStage.details.map((d) => (
                <span key={d} className="badge badge-label" style={{ background: "#FFFFFF", fontSize: "0.72rem" }}>
                  {d}
                </span>
              ))}
            </div>
          </div>

          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              if (activeStage.targetView === "search") {
                onOpenSearch();
              } else if (activeStage.targetView === "architecture") {
                onNavigateView("ai", "architecture");
              } else {
                onNavigateView(activeStage.targetView);
              }
            }}
          >
            <span>{activeStage.ctaLabel}</span>
            <ArrowRight size={15} />
          </button>
        </div>
      </div>

      {/* Live Repository Mermaid Diagram Preview (if snapshot already exists) */}
      {activeRepo && latestDiagram && (
        <div className="lisso-card" style={{ padding: "1.5rem" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "0.75rem", marginBottom: "1rem" }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <Layers size={15} color="var(--accent-primary-hover)" />
                <span className="lisso-card-kicker">
                  Live Architecture Diagram — {activeRepo.full_name}
                </span>
              </div>
              {latestSnapshot && (
                <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)", marginTop: "0.25rem" }}>
                  Snapshot v{latestSnapshot.version} • {latestSnapshot.files_analyzed} files analyzed
                </p>
              )}
            </div>

            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => onNavigateView("ai", "architecture")}
            >
              <FileCode2 size={13} />
              <span>Inspect Components</span>
            </button>
          </div>

          <div style={{ maxHeight: "460px", overflow: "hidden", borderRadius: "var(--radius-md)", border: "1px solid var(--border-subtle)" }}>
            <MermaidViewer
              diagram={latestDiagram}
              selectedNodeId={null}
              onSelectNode={() => onNavigateView("ai", "architecture")}
            />
          </div>
        </div>
      )}
    </section>
  );
};
