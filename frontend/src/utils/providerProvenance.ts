import type { IssueAnalysis } from "../types";

export interface ArtifactProviderBadge {
  key: "diagnosis" | "solution" | "patch";
  label: string;
  provider: string;
  model?: string | null;
  isFallback: boolean;
}

export interface FallbackBadgeInfo {
  label: string;
  title: string;
  isExternal: boolean;
}

export function formatCleanRationale(rawText?: string | null): string {
  if (!rawText) return "";
  const cleaned = rawText.trim();
  const designMatch = cleaned.match(/###\s*(?:Design & Rationale|Summary|Rationale|Overview|Solution)[:\n]\s*([\s\S]*?)(?:###|$)/i);
  if (designMatch && designMatch[1].trim()) {
    return designMatch[1].trim();
  }
  return cleaned.replace(/^###\s*[^\n]+\n*/gim, "").trim();
}

export function formatPriorityLabel(priority?: string | null): string {
  switch (priority) {
    case "P0_CRITICAL":
      return "Urgent";
    case "P1_HIGH":
      return "High Priority";
    case "P2_MEDIUM":
      return "Medium Priority";
    case "P3_LOW":
      return "Low Priority";
    default:
      return priority ? priority.replace(/_/g, " ") : "Reviewed";
  }
}

export function formatCategoryLabel(category?: string | null): string {
  switch (category) {
    case "bug":
      return "Bug / Error";
    case "feature_request":
      return "Feature Idea";
    case "documentation":
      return "Guide / Docs";
    case "question":
      return "Question";
    case "enhancement":
      return "Improvement";
    case "security":
      return "Safety & Security";
    default:
      return category ? category.replace(/_/g, " ") : "General";
  }
}

/**
 * Normalizes internal engine identifiers into clean, plain-English labels.
 */
export function sanitizeEngineLabel(raw?: string | null): string {
  if (!raw) return "AI Assistant";
  const lower = raw.toLowerCase().trim();
  if (lower === "mixed") return "Smart Blend";
  if (lower.includes("ollama")) return "Built-in Assistant";
  if (lower.includes("gemini")) return "Smart AI";
  if (lower.includes("deterministic") || lower.includes("rule")) return "Auto Check";
  return "AI Assistant";
}

export function formatProviderSummary(
  analysis: Pick<IssueAnalysis, "llm_provider" | "llm_model" | "provider_info">
): string | null {
  if (!analysis.llm_provider) {
    return null;
  }
  const providersUsed = analysis.provider_info?.summary?.providers_used;
  if (analysis.llm_provider === "mixed" && providersUsed && providersUsed.length > 0) {
    const cleanLabels = Array.from(new Set(providersUsed.map((p) => sanitizeEngineLabel(p))));
    return `Combined (${cleanLabels.join(" + ")})`;
  }
  return sanitizeEngineLabel(analysis.llm_provider);
}

export function getFallbackBadgeInfo(
  analysis: Pick<
    IssueAnalysis,
    "llm_provider" | "provider_failover" | "fallback_used" | "execution_status" | "provider_info"
  >
): FallbackBadgeInfo | null {
  const failover = Boolean(analysis.provider_failover || analysis.provider_info?.summary?.provider_failover);
  const fallbackUsed = Boolean(analysis.fallback_used || analysis.provider_info?.summary?.fallback_used);
  if (!failover && !fallbackUsed) {
    return null;
  }

  if (failover) {
    return {
      label: "Backup Mode",
      title: "Automatically switched to backup mode so your answer stays available.",
      isExternal: false,
    };
  }

  return {
    label: analysis.execution_status === "partial_fallback" ? "Guided Summary" : "Auto Check",
    title: "Used automated project checks alongside AI reasoning.",
    isExternal: false,
  };
}

export function getArtifactProviderBadges(
  analysis: Pick<IssueAnalysis, "provider_info">
): ArtifactProviderBadge[] {
  const artifactProviders = analysis.provider_info?.summary?.artifact_providers;
  if (!artifactProviders) {
    return [];
  }

  const ordered: Array<{ key: "diagnosis" | "solution" | "patch"; label: string }> = [
    { key: "diagnosis", label: "Summary" },
    { key: "solution", label: "Plan" },
    { key: "patch", label: "Code Fix" },
  ];

  const badges: ArtifactProviderBadge[] = [];
  for (const item of ordered) {
    const entry = artifactProviders[item.key];
    if (entry?.provider) {
      badges.push({
        key: item.key,
        label: item.label,
        provider: sanitizeEngineLabel(entry.provider),
        model: entry.model,
        isFallback: Boolean(entry.provider_failover || entry.fallback_used),
      });
    }
  }
  return badges;
}
