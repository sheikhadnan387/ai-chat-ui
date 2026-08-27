import {
  BarChart3,
  BookOpen,
  Code2,
  GraduationCap,
  Lightbulb,
  Rocket,
  type LucideIcon,
} from "lucide-react";

type Suggestion = {
  icon: LucideIcon;
  label: string;
  prompt: string;
};

const SUGGESTIONS: Suggestion[] = [
  {
    icon: Rocket,
    label: "Create an app",
    prompt: "Help me plan the architecture for a new mobile app",
  },
  {
    icon: Code2,
    label: "Write some code",
    prompt: "Write a function that debounces a search input",
  },
  {
    icon: BarChart3,
    label: "Analyze data",
    prompt: "Help me analyze a CSV of monthly sales figures",
  },
  {
    icon: Lightbulb,
    label: "Brainstorm ideas",
    prompt: "Brainstorm names for a new productivity app",
  },
  {
    icon: BookOpen,
    label: "Explain a concept",
    prompt: "Explain how JWT authentication works",
  },
  {
    icon: GraduationCap,
    label: "Help me learn",
    prompt: "Create a 7-day study plan for learning TypeScript",
  },
];

type PromptSuggestionsProps = {
  onPick: (prompt: string) => void;
};

export function PromptSuggestions({ onPick }: PromptSuggestionsProps) {
  return (
    <div className="grid w-full grid-cols-2 gap-2.5 sm:grid-cols-3">
      {SUGGESTIONS.map(({ icon: Icon, label, prompt }) => (
        <button
          key={label}
          type="button"
          onClick={() => onPick(prompt)}
          className="flex flex-col items-start gap-2 rounded-xl border border-border px-3.5 py-3 text-left transition-colors hover:border-foreground/20 hover:bg-muted/60"
        >
          <Icon className="size-4 text-muted-foreground" />
          <span className="text-sm font-medium">{label}</span>
        </button>
      ))}
    </div>
  );
}
