import { useState } from "react";
import type { Step } from "../types";

export default function ToolStep({ step }: { step: Step }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="my-2 border-l-2 border-step pl-3">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 text-xs font-mono text-muted transition-colors hover:text-body"
      >
        <span className="text-accent">{open ? "▼" : "▶"}</span>
        Tool: {step.tool}
      </button>
      {open && (
        <div className="mt-1 space-y-1 text-xs font-mono text-muted">
          <p>
            <span className="font-medium text-body">Input:</span>{" "}
            {JSON.stringify(step.toolInput)}
          </p>
          {step.observation && (
            <p>
              <span className="font-medium text-body">Result:</span>{" "}
              {step.observation.length > 200
                ? step.observation.slice(0, 200) + "..."
                : step.observation}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
