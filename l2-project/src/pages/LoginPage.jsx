import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import appleIcon from "../assets/apple_icon.png";
import { useAuth } from "../contexts/AuthContext";

const LoginPage = () => {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const redirectTo = location.state?.from?.pathname || "/dashboard/users";

  if (isAuthenticated) {
    navigate(redirectTo, { replace: true });
    return null;
  }

  const onSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await login({ email: email.trim(), password });
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(err.message || "Unable to sign in");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-theme-background px-4">
      <div className="w-full max-w-sm rounded-2xl bg-theme-surface p-6 md:p-8 shadow">
        <div className="mb-6 flex flex-col items-center gap-2">
          <img src={appleIcon} className="h-8" alt="Logo" />
          <h1 className="text-xl md:text-2xl text-theme-primary">
            Dashboard sign in
          </h1>
        </div>
        <form onSubmit={onSubmit} className="flex flex-col gap-3">
          <input
            type="email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              if (error) setError("");
            }}
            placeholder="Email"
            autoComplete="username"
            className="input-base w-full"
          />
          <input
            type="password"
            value={password}
            onChange={(event) => {
              setPassword(event.target.value);
              if (error) setError("");
            }}
            placeholder="Password"
            autoComplete="current-password"
            className="input-base w-full"
          />
          {error && <span className="text-error text-sm">{error}</span>}
          <button
            type="submit"
            disabled={submitting}
            className="btn-primary mt-2 w-full rounded-2xl text-base md:text-lg disabled:opacity-60"
          >
            {submitting ? "Signing in..." : "Sign in"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
