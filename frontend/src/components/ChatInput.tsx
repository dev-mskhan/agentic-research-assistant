import { type FormEvent, useRef } from "react";

interface ChatInputProps {
  onSend: (message: string) => void;
  disabled: boolean;
}

export default function ChatInput({ onSend, disabled }: ChatInputProps) {
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const val = inputRef.current?.value.trim();
    if (!val || disabled) return;
    onSend(val);
    if (inputRef.current) inputRef.current.value = "";
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div
      className="border-t border-glass-border px-6 py-4"
      style={{
        background: "rgba(252, 251, 249, 0.72)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
      }}
    >
      <form onSubmit={handleSubmit} className="mx-auto flex max-w-3xl gap-3">
        <textarea
          ref={inputRef}
          onKeyDown={handleKeyDown}
          placeholder="Ask a math question..."
          disabled={disabled}
          rows={1}
          className="min-h-[44px] flex-1 resize-none border border-glass-border bg-card px-4 py-2.5 text-sm text-body outline-none transition-colors placeholder:text-muted focus:border-accent focus:ring-1 focus:ring-accent disabled:opacity-50"
          style={{ borderRadius: 0 }}
        />
        <button
          type="submit"
          disabled={disabled}
          className="bg-accent px-5 text-sm font-medium text-white transition-colors hover:bg-accent-dark disabled:opacity-50"
          style={{ borderRadius: 0 }}
        >
          Send
        </button>
      </form>
    </div>
  );
}
