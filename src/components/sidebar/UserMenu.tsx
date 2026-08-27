"use client";

import { Keyboard, LogOut, Settings, Sparkles, HelpCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type UserMenuProps = {
  collapsed?: boolean;
  onOpenSettings: () => void;
  onOpenShortcuts: () => void;
};

export function UserMenu({ collapsed, onOpenSettings, onOpenShortcuts }: UserMenuProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className={cn(
            "flex items-center gap-2.5 rounded-lg px-2 py-2 text-left hover:bg-muted",
            collapsed ? "justify-center" : "w-full"
          )}
        >
          <Avatar className="size-7 shrink-0">
            <AvatarFallback className="bg-primary text-xs font-medium text-primary-foreground">
              JL
            </AvatarFallback>
          </Avatar>
          {!collapsed && (
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium leading-tight">Jordan Lee</p>
              <p className="truncate text-xs leading-tight text-muted-foreground">Free plan</p>
            </div>
          )}
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" side="top" className="w-56">
        <DropdownMenuItem onClick={onOpenSettings}>
          <Settings className="size-4" />
          Settings
        </DropdownMenuItem>
        <DropdownMenuItem onClick={onOpenSettings}>
          <Sparkles className="size-4" />
          Customize
        </DropdownMenuItem>
        <DropdownMenuItem>
          <HelpCircle className="size-4" />
          Help
        </DropdownMenuItem>
        <DropdownMenuItem onClick={onOpenShortcuts}>
          <Keyboard className="size-4" />
          Keyboard shortcuts
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">
          <LogOut className="size-4" />
          Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
