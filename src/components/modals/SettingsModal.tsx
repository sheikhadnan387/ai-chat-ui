"use client";

import { useState } from "react";
import { useTheme } from "next-themes";
import {
  Check,
  Database,
  Download,
  Info,
  Monitor,
  Moon,
  Palette,
  Sliders,
  Sparkles,
  Sun,
  Trash2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useChat } from "@/hooks/useChat";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import type { ResponseStyle } from "@/types/chat";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

type SettingsModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const TABS = [
  { id: "general", label: "General", icon: Sliders },
  { id: "appearance", label: "Appearance", icon: Palette },
  { id: "personalization", label: "Personalization", icon: Sparkles },
  { id: "data", label: "Data Controls", icon: Database },
  { id: "about", label: "About", icon: Info },
] as const;

export function SettingsModal({ open, onOpenChange }: SettingsModalProps) {
  const { theme, setTheme } = useTheme();
  const { conversations, deleteAllConversations } = useChat();
  const [confirmDeleteAllOpen, setConfirmDeleteAllOpen] = useState(false);

  const [language, setLanguage] = useLocalStorage("aichat:pref:language", "en-US");
  const [voice, setVoice] = useLocalStorage("aichat:pref:voice", "breeze");
  const [region, setRegion] = useLocalStorage("aichat:pref:region", "us");
  const [customInstructions, setCustomInstructions] = useLocalStorage(
    "aichat:pref:customInstructions",
    ""
  );
  const [responseStyle, setResponseStyle] = useLocalStorage<ResponseStyle>(
    "aichat:pref:responseStyle",
    "balanced"
  );
  const [memoryEnabled, setMemoryEnabled] = useLocalStorage("aichat:pref:memory", true);
  const [historyEnabled, setHistoryEnabled] = useLocalStorage("aichat:pref:history", true);

  const handleExport = () => {
    const data = JSON.stringify(conversations, null, 2);
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "ai-assistant-chats.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[85vh] overflow-hidden p-0 sm:max-w-2xl">
        <Tabs
          defaultValue="general"
          orientation="vertical"
          className="flex h-[min(600px,80vh)] w-full gap-0"
        >
          <div className="flex w-44 shrink-0 flex-col gap-1 border-r border-border p-3">
            <DialogHeader className="px-1 pb-2 text-left">
              <DialogTitle className="text-base">Settings</DialogTitle>
            </DialogHeader>
            <TabsList variant="line" className="h-fit w-full flex-col items-stretch gap-0.5 bg-transparent p-0">
              {TABS.map(({ id, label, icon: Icon }) => (
                <TabsTrigger
                  key={id}
                  value={id}
                  className="justify-start gap-2 rounded-md px-2.5 py-1.5 data-active:bg-muted data-active:after:opacity-0"
                >
                  <Icon className="size-4" />
                  {label}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          <div className="flex-1 overflow-y-auto p-5">
            <DialogDescription className="sr-only">
              Manage your general, appearance, personalization, and data settings.
            </DialogDescription>

            <TabsContent value="general" className="mt-0 flex flex-col gap-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <Label className="text-sm font-medium">Language</Label>
                  <p className="text-xs text-muted-foreground">Interface display language</p>
                </div>
                <Select value={language} onValueChange={setLanguage}>
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="en-US">English (US)</SelectItem>
                    <SelectItem value="es-ES">Spanish</SelectItem>
                    <SelectItem value="fr-FR">French</SelectItem>
                    <SelectItem value="de-DE">German</SelectItem>
                    <SelectItem value="ja-JP">Japanese</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Separator />
              <div className="flex items-center justify-between gap-4">
                <div>
                  <Label className="text-sm font-medium">Voice</Label>
                  <p className="text-xs text-muted-foreground">Used for voice mode replies</p>
                </div>
                <Select value={voice} onValueChange={setVoice}>
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="breeze">Breeze</SelectItem>
                    <SelectItem value="ember">Ember</SelectItem>
                    <SelectItem value="juniper">Juniper</SelectItem>
                    <SelectItem value="sky">Sky</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Separator />
              <div className="flex items-center justify-between gap-4">
                <div>
                  <Label className="text-sm font-medium">Region</Label>
                  <p className="text-xs text-muted-foreground">Used for localized results</p>
                </div>
                <Select value={region} onValueChange={setRegion}>
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="us">United States</SelectItem>
                    <SelectItem value="uk">United Kingdom</SelectItem>
                    <SelectItem value="eu">European Union</SelectItem>
                    <SelectItem value="apac">Asia Pacific</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </TabsContent>

            <TabsContent value="appearance" className="mt-0 flex flex-col gap-4">
              <div>
                <Label className="text-sm font-medium">Theme</Label>
                <p className="mb-3 text-xs text-muted-foreground">
                  Choose how AI Assistant looks to you
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: "system", label: "System", icon: Monitor },
                    { id: "light", label: "Light", icon: Sun },
                    { id: "dark", label: "Dark", icon: Moon },
                  ].map(({ id, label, icon: Icon }) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setTheme(id)}
                      className={cn(
                        "flex flex-col items-center gap-2 rounded-lg border px-3 py-3 text-sm transition-colors",
                        theme === id
                          ? "border-foreground/40 bg-muted"
                          : "border-border hover:bg-muted/60"
                      )}
                    >
                      <Icon className="size-4" />
                      {label}
                      {theme === id && <Check className="size-3.5" />}
                    </button>
                  ))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="personalization" className="mt-0 flex flex-col gap-5">
              <div>
                <Label htmlFor="custom-instructions" className="text-sm font-medium">
                  Custom instructions
                </Label>
                <p className="mb-2 text-xs text-muted-foreground">
                  What would you like the assistant to know about you?
                </p>
                <Textarea
                  id="custom-instructions"
                  value={customInstructions}
                  onChange={(e) => setCustomInstructions(e.target.value)}
                  placeholder="I'm a frontend developer working mostly in TypeScript..."
                  rows={4}
                  className="resize-none"
                />
              </div>
              <Separator />
              <div className="flex items-center justify-between gap-4">
                <div>
                  <Label className="text-sm font-medium">Response style</Label>
                  <p className="text-xs text-muted-foreground">Default tone for replies</p>
                </div>
                <Select
                  value={responseStyle}
                  onValueChange={(v) => setResponseStyle(v as ResponseStyle)}
                >
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="balanced">Balanced</SelectItem>
                    <SelectItem value="concise">Concise</SelectItem>
                    <SelectItem value="detailed">Detailed</SelectItem>
                    <SelectItem value="friendly">Friendly</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Separator />
              <div className="flex items-center justify-between gap-4">
                <div>
                  <Label className="text-sm font-medium">Memory</Label>
                  <p className="text-xs text-muted-foreground">
                    Reference saved memories in new chats
                  </p>
                </div>
                <Switch checked={memoryEnabled} onCheckedChange={setMemoryEnabled} />
              </div>
            </TabsContent>

            <TabsContent value="data" className="mt-0 flex flex-col gap-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <Label className="text-sm font-medium">Chat history</Label>
                  <p className="text-xs text-muted-foreground">
                    Save new conversations to your history
                  </p>
                </div>
                <Switch checked={historyEnabled} onCheckedChange={setHistoryEnabled} />
              </div>
              <Separator />
              <div className="flex items-center justify-between gap-4">
                <div>
                  <Label className="text-sm font-medium">Export data</Label>
                  <p className="text-xs text-muted-foreground">
                    Download all your conversations as JSON
                  </p>
                </div>
                <Button variant="outline" size="sm" onClick={handleExport} className="gap-1.5">
                  <Download className="size-3.5" />
                  Export
                </Button>
              </div>
              <Separator />
              <div className="flex items-center justify-between gap-4">
                <div>
                  <Label className="text-sm font-medium text-destructive">Delete all chats</Label>
                  <p className="text-xs text-muted-foreground">This cannot be undone</p>
                </div>
                <Button
                  variant="destructive"
                  size="sm"
                  className="gap-1.5"
                  onClick={() => setConfirmDeleteAllOpen(true)}
                >
                  <Trash2 className="size-3.5" />
                  Delete all
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="about" className="mt-0 flex flex-col gap-3 text-sm">
              <p className="font-medium">AI Assistant</p>
              <p className="text-muted-foreground">Version 0.1.0 — UI demonstration build</p>
              <p className="text-muted-foreground">
                This interface is a frontend-only demonstration. No real AI model, database, or
                authentication is connected. All data is stored locally in your browser.
              </p>
            </TabsContent>
          </div>
        </Tabs>
      </DialogContent>

      <AlertDialog open={confirmDeleteAllOpen} onOpenChange={setConfirmDeleteAllOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete all chats?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete all {conversations.length} conversations from your
              local history. This cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={() => {
                deleteAllConversations();
                setConfirmDeleteAllOpen(false);
              }}
            >
              Delete all
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Dialog>
  );
}
