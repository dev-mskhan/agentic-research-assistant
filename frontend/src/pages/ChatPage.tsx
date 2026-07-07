import { useState, useEffect, useRef, useCallback } from "react";
import {
  useGetConversationsQuery,
  useSendMessageMutation,
} from "../api/chatApi";
import { useGetMeQuery } from "../api/authApi";
import ChatSidebar from "../components/ChatSidebar";
import ChatMessage from "../components/ChatMessage";
import ChatInput from "../components/ChatInput";
import type { Trace } from "../types";

export default function ChatPage() {
  const { data: userData } = useGetMeQuery();
  const { data: conversations, isLoading: convsLoading, error: convsError } =
    useGetConversationsQuery();
  const [sendMessage] = useSendMessageMutation();

  const [traces, setTraces] = useState<Trace[]>([]);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [chatError, setChatError] = useState<string | null>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const tracesLenRef = useRef(0);

  useEffect(() => {
    if (conversations && conversations.length > 0) {
      const all = conversations.flatMap((c) => c.traces);
      setTraces(all);
      tracesLenRef.current = all.length;
      setActiveIndex(all.length - 1);
    } else {
      setTraces([]);
      tracesLenRef.current = 0;
      setActiveIndex(null);
    }
  }, [conversations]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [traces]);

  const handleSend = useCallback(
    async (message: string) => {
      setChatError(null);

      const newTrace: Trace = {
        input: message,
        output: "",
        steps: [],
        createdAt: new Date().toISOString(),
      };
      const nextIndex = tracesLenRef.current;
      setTraces((prev) => [...prev, newTrace]);
      tracesLenRef.current = nextIndex + 1;
      setActiveIndex(nextIndex);

      try {
        const result = await sendMessage({ message }).unwrap();
        setTraces((prev) => {
          const updated = [...prev];
          updated[updated.length - 1] = {
            ...updated[updated.length - 1],
            output: result.output,
          };
          return updated;
        });
      } catch {
        setChatError(
          "I couldn't solve that one. Try rephrasing your question.",
        );
        setTraces((prev) => prev.slice(0, -1));
        tracesLenRef.current = nextIndex;
        setActiveIndex(nextIndex > 0 ? nextIndex - 1 : null);
      }
    },
    [sendMessage],
  );

  const handleNewChat = () => {
    setActiveIndex(null);
    setChatError(null);
  };

  const user = userData?.user;

  if (convsLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-page">
        <div className="font-mono text-sm text-muted animate-blink">
          Loading...
        </div>
      </div>
    );
  }

  if (convsError) {
    return (
      <div className="flex h-screen items-center justify-center bg-page">
        <p className="text-sm text-alarm">
          Can't reach the server. Check your connection and try again.
        </p>
      </div>
    );
  }

  const isWorking =
    traces.length > 0 && traces[traces.length - 1].output === "";

  return (
    <div className="flex h-screen bg-page">
      <div className="hidden w-80 shrink-0 md:block">
        <ChatSidebar
          traces={traces}
          activeIndex={activeIndex}
          onSelect={setActiveIndex}
          onNewChat={handleNewChat}
        />
      </div>

      <div className="flex flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-glass-border px-6 py-3">
          <h1 className="font-mono text-base font-bold tracking-tight text-body">
            Research Assistant
          </h1>
          {user && (
            <span className="text-xs text-muted">{user.name}</span>
          )}
        </header>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {traces.length === 0 ? (
            <div className="flex h-full items-center justify-center">
              <p className="text-center text-sm text-muted">
                Type a math question to get started.
              </p>
            </div>
          ) : (
            <div className="mx-auto max-w-3xl space-y-4">
              {traces.map((trace, i) => (
                <div key={i} className="space-y-4">
                  <ChatMessage role="user" content={trace.input} />
                  {trace.output ? (
                    <ChatMessage
                      role="assistant"
                      content={trace.output}
                      steps={trace.steps}
                      isNew={i === traces.length - 1}
                    />
                  ) : (
                    <div className="flex items-center gap-2 pl-1">
                      <span className="inline-block h-2 w-2 rounded-full bg-accent animate-blink" />
                      <span className="font-mono text-xs text-accent">
                        Working...
                      </span>
                    </div>
                  )}
                </div>
              ))}
              {chatError && (
                <p className="text-sm text-alarm">{chatError}</p>
              )}
              <div ref={endRef} />
            </div>
          )}
        </div>

        <ChatInput onSend={handleSend} disabled={isWorking} />
      </div>
    </div>
  );
}
