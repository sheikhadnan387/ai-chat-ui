"use client";

import { Wrench } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ToolId } from "@/types/chat";
import { TOOLS } from "@/lib/mockResponses";
import { TOOL_ICONS } from "@/components/chat/ToolChip";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type ToolsMenuProps = {
  activeTool: ToolId | null;
  onSelectTool: (id: ToolId | null) => void;
};

export function ToolsMenu({ activeTool, onSelectTool }: ToolsMenuProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className={cn(
            "flex h-8 shrink-0 items-center gap-1.5 rounded-full border px-3 text-sm hover:bg-muted",
            activeTool ? "border-primary/30 text-primary" : "border-border text-muted-foreground"
          )}
        >
          <Wrench className="size-3.5" />
          Tools
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" side="top">
        {TOOLS.map((tool) => {
          const Icon = TOOL_ICONS[tool.id];
          return (
            <DropdownMenuItem
              key={tool.id}
              onClick={() => onSelectTool(activeTool === tool.id ? null : tool.id)}
              className={cn(activeTool === tool.id && "bg-accent text-accent-foreground")}
            >
              <Icon className="size-4" />
              <div className="flex flex-col">
                <span>{tool.label}</span>
                <span className="text-xs text-muted-foreground">{tool.description}</span>
              </div>
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
