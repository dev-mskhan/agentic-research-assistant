import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthForm from "../components/AuthForm";
import { useLoginMutation } from "../api/authApi";
import { LoginSchema, type LoginInput } from "../api/auth.schema";

export default function LoginPage() {
  const [login] = useLoginMutation();
  const navigate = useNavigate();
  const [serverError, setServerError] = useState<string | null>(null);

  const handleSubmit = async (data: LoginInput) => {
    setServerError(null);
    try {
      await login({ email: data.email, password: data.password }).unwrap();
      navigate("/");
    } catch (err: unknown) {
      const msg =
        err && typeof err === "object" && "data" in err
          ? String((err as { data: { message?: string } }).data?.message ?? "")
          : "";
      setServerError(msg || "Check your email and password and try again.");
    }
  };

  return (
    <AuthForm
      title="Log in"
      submitLabel="Log in"
      schema={LoginSchema}
      fields={[
        { name: "email", label: "Email", type: "email" },
        { name: "password", label: "Password", type: "password" },
      ]}
      onSubmit={handleSubmit}
      serverError={serverError}
      footer={
        <>
          Don't have an account?{" "}
          <Link to="/signup" className="text-accent hover:underline">
            Sign up
          </Link>
        </>
      }
    />
  );
}
