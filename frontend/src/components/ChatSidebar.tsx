import type { Trace } from "../types";

interface ChatSidebarProps {
  traces: Trace[];
  activeIndex: number | null;
  onSelect: (index: number) => void;
  onNewChat: () => void;
}

function formatDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function truncate(text: string, len: number) {
  return text.length > len ? text.slice(0, len) + "..." : text;
}

export default function ChatSidebar({
  traces,
  activeIndex,
  onSelect,
  onNewChat,
}: ChatSidebarProps) {
  return (
    <aside
      className="flex h-full flex-col border-r border-glass-border"
      style={{
        background: "rgba(252, 251, 249, 0.72)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
      }}
    >
      <div className="border-b border-glass-border p-4">
        <button
          onClick={onNewChat}
          className="w-full border border-accent py-2 text-sm font-medium text-accent transition-colors hover:bg-accent hover:text-white"
          style={{ borderRadius: 0 }}
        >
          New question
        </button>
      </div>

      <div className="flex-1 overflow-y-auto">
        {traces.length === 0 ? (
          <p className="p-4 text-center text-sm text-muted">
            No questions yet. Ask your first math question below.
          </p>
        ) : (
          <ul className="divide-y divide-glass-border">
            {traces.map((trace, i) => (
              <li key={i}>
                <button
                  onClick={() => onSelect(i)}
                  className={`w-full px-4 py-3 text-left transition-all hover:shadow-[0_4px_12px_rgba(45,42,36,0.10)] ${
                    activeIndex === i
                      ? "border-l-4 border-accent bg-card"
                      : "border-l-4 border-transparent"
                  }`}
                  style={{ borderRadius: 0 }}
                >
                  <p className="truncate text-sm font-medium text-body">
                    {truncate(trace.input, 50)}
                  </p>
                  <p className="mt-0.5 text-xs text-muted">
                    {formatDate(trace.createdAt)}
                  </p>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </aside>
  );
}
