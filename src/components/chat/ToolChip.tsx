import {
  FileSearch,
  Globe,
  GraduationCap,
  ImagePlus,
  LayoutPanelLeft,
  Telescope,
  X,
  type LucideIcon,
} from "lucide-react";
import type { ToolId } from "@/types/chat";
import { TOOLS } from "@/lib/mockResponses";

export const TOOL_ICONS: Record<ToolId, LucideIcon> = {
  "web-search": Globe,
  "deep-research": Telescope,
  "create-image": ImagePlus,
  "study-learn": GraduationCap,
  canvas: LayoutPanelLeft,
  "analyze-files": FileSearch,
};

type ToolChipProps = {
  toolId: ToolId;
  onRemove: () => void;
};

export function ToolChip({ toolId, onRemove }: ToolChipProps) {
  const tool = TOOLS.find((t) => t.id === toolId);
  const Icon = TOOL_ICONS[toolId];
  if (!tool) return null;

  return (
    <div className="flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/10 py-1 pl-2.5 pr-1.5 text-xs font-medium text-primary">
      <Icon className="size-3.5" />
      {tool.label}
      <button
        type="button"
        onClick={onRemove}
        aria-label={`Remove ${tool.label}`}
        className="rounded-full p-0.5 hover:bg-primary/20"
      >
        <X className="size-3.5" />
      </button>
    </div>
  );
}
