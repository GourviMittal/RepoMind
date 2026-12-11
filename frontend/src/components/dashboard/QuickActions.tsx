import React from "react";
import {
  ChevronRight,
  CircleDot,
  FolderPlus,
  GitPullRequest,
  MessageSquare,
  Network,
  RefreshCw,
  Search,
} from "lucide-react";
import { Repository } from "../../types";

interface QuickActionsProps {
  activeRepo: Repository | null;
  isSyncing: boolean;
  onConnectRepo: () => void;
  onSyncRepo: () => void;
  onAnalyzeIssue: () => void;
  onSearchCodebase: () => void;
  onExplorePulls: () => void;
  onOpenAIChat: () => void;
  onOpenArchitecture: () => void;
}

export const QuickActions: React.FC<QuickActionsProps> = ({
  activeRepo,
  isSyncing,
  onConnectRepo,
  onSyncRepo,
  onAnalyzeIssue,
  onSearchCodebase,
  onExplorePulls,
  onOpenAIChat,
  onOpenArchitecture,
}) => {
  const actions = [
    {
      label: "Add a GitHub Project",
      hint: "Import issues, updates & files",
      icon: FolderPlus,
      onClick: onConnectRepo,
      disabled: false,
    },
    {
      label: isSyncing ? "Refreshing Project..." : "Refresh Project",
      hint: activeRepo ? `Update ${activeRepo.name}` : "Choose a project first",
      icon: RefreshCw,
      onClick: onSyncRepo,
      disabled: !activeRepo || isSyncing,
      spin: isSyncing,
    },
    {
      label: "Understand an Issue",
      hint: "Plain-English summary & fix ideas",
      icon: CircleDot,
      onClick: onAnalyzeIssue,
      disabled: !activeRepo,
    },
    {
      label: "Search Project",
      hint: "Ask by topic or keyword (⌘K)",
      icon: Search,
      onClick: onSearchCodebase,
      disabled: false,
    },
    {
      label: "View Recent Updates",
      hint: "See what changed and why",
      icon: GitPullRequest,
      onClick: onExplorePulls,
      disabled: !activeRepo,
    },
    {
      label: "Ask AI Assistant",
      hint: "Chat about how things work",
      icon: MessageSquare,
      onClick: onOpenAIChat,
      disabled: false,
    },
    {
      label: "Visual Project Map",
      hint: "Interactive system diagrams",
      icon: Network,
      onClick: onOpenArchitecture,
      disabled: false,
    },
  ];

  return (
    <div className="lisso-card">
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1rem" }}>
        <span className="lisso-card-kicker">Quick Actions</span>
        <span style={{ fontSize: "0.74rem", color: "var(--text-muted)" }}>All Workflows</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "0.55rem" }}>
        {actions.map((action) => {
          const Icon = action.icon;
          return (
            <button
              key={action.label}
              type="button"
              className="quick-action-row"
              onClick={action.onClick}
              disabled={action.disabled}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", minWidth: 0 }}>
                <div className="quick-action-icon">
                  <Icon size={16} className={action.spin ? "spin" : ""} />
                </div>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: "0.86rem", fontWeight: 600, color: "var(--text-primary)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                    {action.label}
                  </div>
                  <div style={{ fontSize: "0.73rem", color: "var(--text-muted)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                    {action.hint}
                  </div>
                </div>
              </div>
              <ChevronRight size={15} color="var(--text-muted)" style={{ flexShrink: 0 }} />
            </button>
          );
        })}
      </div>
    </div>
  );
};
