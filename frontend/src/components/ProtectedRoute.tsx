import { type ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useGetMeQuery } from "../api/authApi";

export default function ProtectedRoute({ children }: { children: ReactNode }) {
  const { data, isLoading } = useGetMeQuery();

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-page">
        <div className="font-mono text-sm text-muted animate-blink">
          Loading...
        </div>
      </div>
    );
  }

  if (!data?.user) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}
