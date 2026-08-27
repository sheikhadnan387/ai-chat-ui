import type { Conversation, Message } from "@/types/chat";
import { generateId } from "@/lib/utils";
import { getMockResponse } from "@/lib/mockResponses";

function hoursAgo(h: number): string {
  return new Date(Date.now() - h * 60 * 60 * 1000).toISOString();
}

function daysAgo(d: number): string {
  return new Date(Date.now() - d * 24 * 60 * 60 * 1000).toISOString();
}

function pair(userText: string, assistantText: string, at: string): Message[] {
  return [
    { id: generateId(), role: "user", content: userText, createdAt: at },
    { id: generateId(), role: "assistant", content: assistantText, createdAt: at },
  ];
}

function simpleConversation(
  title: string,
  userText: string,
  at: string,
  variantSeed = 0
): Conversation {
  const messages = pair(userText, getMockResponse(userText, variantSeed), at);
  return {
    id: generateId(),
    title,
    createdAt: at,
    updatedAt: at,
    messages,
  };
}

const LET_CONST_QUESTION = "Explain the difference between let and const in JavaScript.";

export function seedConversations(): Conversation[] {
  const demoAt = hoursAgo(2);
  const demoMessages = pair(LET_CONST_QUESTION, getMockResponse(LET_CONST_QUESTION), demoAt);

  const demo: Conversation = {
    id: generateId(),
    title: "let vs const in JavaScript",
    createdAt: demoAt,
    updatedAt: demoAt,
    messages: demoMessages,
  };

  return [
    simpleConversation("Create a landing page", "Help me create a landing page for a SaaS product", hoursAgo(1), 2),
    demo,
    simpleConversation("Fix Next.js authentication", "My Next.js auth session keeps expiring too early", hoursAgo(4), 1),
    simpleConversation("Build a React Native app", "I want to build a React Native app for bookings", hoursAgo(6), 0),
    simpleConversation("Supabase database design", "Design a Supabase schema for a multi-tenant app", daysAgo(1), 1),
    simpleConversation("AI SaaS ideas", "Brainstorm some AI SaaS product ideas", daysAgo(1), 2),
    simpleConversation("Upwork proposal generator", "Write an Upwork proposal for a React Native job", daysAgo(4), 0),
    simpleConversation("Mobile app architecture", "What's a good architecture for a mobile app with offline sync?", daysAgo(5), 1),
    simpleConversation("Marketing website", "Plan the pages for a marketing website", daysAgo(6), 2),
  ];
}
