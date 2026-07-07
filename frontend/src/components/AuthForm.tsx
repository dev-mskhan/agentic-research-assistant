import { type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { ZodType } from "zod";

interface FieldConfig {
  name: string;
  label: string;
  type: string;
}

interface AuthFormProps {
  title: string;
  submitLabel: string;
  schema: ZodType;
  fields: FieldConfig[];
  onSubmit: (data: any) => Promise<void>;
  serverError: string | null;
  footer: ReactNode;
}

export default function AuthForm({
  title,
  submitLabel,
  schema,
  fields,
  onSubmit,
  serverError,
  footer,
}: AuthFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema as any),
    mode: "onBlur",
  });

  return (
    <div className="flex min-h-screen items-center justify-center bg-page px-4">
      <div
        className="w-full max-w-md"
        style={{
          background: "rgba(252, 251, 249, 0.72)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          border: "1px solid rgba(45, 42, 36, 0.08)",
          boxShadow: "0 8px 32px rgba(45, 42, 36, 0.06)",
        }}
      >
        <div className="p-8">
          <h1 className="font-mono text-xl font-bold tracking-tight text-body">
            {title}
          </h1>

          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="mt-6 space-y-5"
          >
            {fields.map((f) => {
              const fieldError = errors[f.name];
              return (
                <div key={f.name}>
                  <label
                    htmlFor={f.name}
                    className="block text-sm font-medium text-body"
                  >
                    {f.label}
                  </label>
                  <input
                    id={f.name}
                    type={f.type}
                    {...register(f.name)}
                    className="mt-1 block w-full border bg-card px-3 py-2 text-sm text-body outline-none transition-colors focus:ring-1 disabled:opacity-50"
                    style={{
                      borderRadius: 0,
                      borderColor: fieldError
                        ? "var(--color-alarm)"
                        : "var(--color-glass-border)",
                      boxShadow: fieldError
                        ? "0 0 0 1px var(--color-alarm)"
                        : "none",
                    }}
                  />
                  {fieldError && (
                    <p className="mt-1 text-xs text-alarm">
                      {fieldError.message as string}
                    </p>
                  )}
                </div>
              );
            })}

            {serverError && (
              <p className="text-sm font-medium text-alarm">{serverError}</p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-accent px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-dark disabled:opacity-50"
              style={{ borderRadius: 0 }}
            >
              {isSubmitting ? "Working..." : submitLabel}
            </button>
          </form>

          <div className="mt-6 text-center text-sm text-muted">{footer}</div>
        </div>
      </div>
    </div>
  );
}
