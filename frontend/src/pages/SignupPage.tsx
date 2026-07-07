import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthForm from "../components/AuthForm";
import { useSignupMutation } from "../api/authApi";
import { SignUpSchema, type SignUpInput } from "../api/auth.schema";

export default function SignupPage() {
  const [signup] = useSignupMutation();
  const navigate = useNavigate();
  const [serverError, setServerError] = useState<string | null>(null);

  const handleSubmit = async (data: SignUpInput) => {
    setServerError(null);
    try {
      await signup({
        name: data.name,
        email: data.email,
        password: data.password,
      }).unwrap();
      navigate("/");
    } catch (err: unknown) {
      const msg =
        err && typeof err === "object" && "data" in err
          ? String((err as { data: { message?: string } }).data?.message ?? "")
          : "";
      setServerError(
        msg ||
          "That email is already in use, or your password doesn't meet the rules.",
      );
    }
  };

  return (
    <AuthForm
      title="Sign up"
      submitLabel="Create account"
      schema={SignUpSchema}
      fields={[
        { name: "name", label: "Name", type: "text" },
        { name: "email", label: "Email", type: "email" },
        { name: "password", label: "Password", type: "password" },
      ]}
      onSubmit={handleSubmit}
      serverError={serverError}
      footer={
        <>
          Already have an account?{" "}
          <Link to="/login" className="text-accent hover:underline">
            Log in
          </Link>
        </>
      }
    />
  );
}
