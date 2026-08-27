export type MessageRole = "user" | "assistant";

export type MessageFeedback = "up" | "down" | null;

export type Attachment = {
  id: string;
  name: string;
  size: number;
  type: string;
};

export type Message = {
  id: string;
  role: MessageRole;
  content: string;
  createdAt: string;
  attachments?: Attachment[];
  feedback?: MessageFeedback;
};

export type Conversation = {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  messages: Message[];
  archived?: boolean;
};

export type ModelId = "smart" | "fast" | "reasoning";

export type Model = {
  id: ModelId;
  name: string;
  description: string;
};

export type ToolId =
  | "web-search"
  | "deep-research"
  | "create-image"
  | "study-learn"
  | "canvas"
  | "analyze-files";

export type Tool = {
  id: ToolId;
  label: string;
  description: string;
};

export type ThemePreference = "system" | "light" | "dark";

export type ResponseStyle = "balanced" | "concise" | "detailed" | "friendly";
