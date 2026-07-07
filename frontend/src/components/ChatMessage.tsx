import type { Step } from "../types";
import ToolStep from "./ToolStep";

interface ChatMessageProps {
  role: "user" | "assistant";
  content: string;
  steps?: Step[];
  isNew?: boolean;
}

export default function ChatMessage({
  role,
  content,
  steps,
  isNew,
}: ChatMessageProps) {
  const isUser = role === "user";

  return (
    <div
      className={`animate-slide-up flex ${isUser ? "justify-end" : "justify-start"}`}
    >
      <div
        className={`max-w-[80%] ${
          isUser
            ? "bg-accent text-white"
            : "border-l-4 border-accent bg-card pl-4"
        } ${isNew && !isUser ? "animate-pulse-accent" : ""}`}
        style={{
          background: isUser ? undefined : "rgba(252, 251, 249, 0.72)",
          backdropFilter: isUser ? undefined : "blur(12px)",
          WebkitBackdropFilter: isUser ? undefined : "blur(12px)",
          border: isUser ? "none" : "1px solid rgba(45, 42, 36, 0.08)",
          boxShadow: isUser
            ? "0 1px 3px rgba(45,42,36,0.06)"
            : "0 8px 32px rgba(45,42,36,0.06)",
        }}
      >
        <div className={`p-3 ${isUser ? "text-sm font-medium" : "text-sm"}`}>
          {isUser ? (
            <p className="font-sans">{content}</p>
          ) : (
            <>
              <p className="font-sans leading-relaxed">{content}</p>
              {steps && steps.length > 0 && (
                <div className="mt-3 border-t border-glass-border pt-2">
                  {steps.map((step, i) => (
                    <ToolStep key={i} step={step} />
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
