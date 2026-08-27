"use client";

import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { CodeBlock } from "@/components/chat/CodeBlock";

const components: Components = {
  pre({ children }) {
    return <>{children}</>;
  },
  code({ className, children, ...props }) {
    const match = /language-(\w+)/.exec(className || "");
    const codeString = String(children).replace(/\n$/, "");
    if (match) {
      return <CodeBlock language={match[1]} code={codeString} />;
    }
    return (
      <code
        className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em]"
        {...props}
      >
        {children}
      </code>
    );
  },
  p({ children }) {
    return <p className="leading-relaxed [&:not(:first-child)]:mt-3">{children}</p>;
  },
  ul({ children }) {
    return <ul className="my-2 ms-5 list-disc space-y-1 leading-relaxed">{children}</ul>;
  },
  ol({ children }) {
    return <ol className="my-2 ms-5 list-decimal space-y-1 leading-relaxed">{children}</ol>;
  },
  li({ children }) {
    return <li className="leading-relaxed">{children}</li>;
  },
  h1({ children }) {
    return <h1 className="mt-4 mb-2 text-xl font-semibold first:mt-0">{children}</h1>;
  },
  h2({ children }) {
    return <h2 className="mt-4 mb-2 text-lg font-semibold first:mt-0">{children}</h2>;
  },
  h3({ children }) {
    return <h3 className="mt-3 mb-1.5 text-base font-semibold first:mt-0">{children}</h3>;
  },
  a({ children, href }) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="underline underline-offset-2 hover:opacity-80"
      >
        {children}
      </a>
    );
  },
  blockquote({ children }) {
    return (
      <blockquote className="my-3 border-l-2 border-border pl-4 italic text-muted-foreground">
        {children}
      </blockquote>
    );
  },
  hr() {
    return <hr className="my-4 border-border" />;
  },
  table({ children }) {
    return (
      <div className="my-3 overflow-x-auto rounded-lg border border-border">
        <table className="w-full border-collapse text-sm">{children}</table>
      </div>
    );
  },
  thead({ children }) {
    return <thead className="bg-muted/60">{children}</thead>;
  },
  th({ children }) {
    return (
      <th className="border-b border-border px-3 py-2 text-left font-medium">{children}</th>
    );
  },
  td({ children }) {
    return <td className="border-b border-border/60 px-3 py-2 align-top">{children}</td>;
  },
  strong({ children }) {
    return <strong className="font-semibold">{children}</strong>;
  },
};

export function MarkdownContent({ content }: { content: string }) {
  return (
    <div className="max-w-none text-[0.925rem] text-foreground">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {content}
      </ReactMarkdown>
    </div>
  );
}
