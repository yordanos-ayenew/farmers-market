"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";

interface LoginFieldErrors {
  email?: string;
  password?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showForgotNote, setShowForgotNote] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<LoginFieldErrors>({});
  const [feedback, setFeedback] = useState<string | null>(null);

  function validate(): LoginFieldErrors {
    const errors: LoginFieldErrors = {};
    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      errors.email = "Enter your email address.";
    } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
      errors.email = "Enter a valid email address (e.g. you@example.com).";
    }

    if (!password) {
      errors.password = "Enter your password.";
    }
    return errors;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const errors = validate();
    setFieldErrors(errors);
    setFeedback(null);
    if (Object.keys(errors).length > 0) return;

    setFeedback("Your details look good. Sign in will be active once the authentication API is connected.");
  }

  return (
    <>
      <p className="auth-eyebrow">Customer account</p>
      <h1>Welcome back</h1>
      <p className="auth-intro">Log in to manage your pickup orders.</p>

      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <div className="auth-field-group">
          <label htmlFor="login-email">Email address</label>
          <input
            id="login-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (fieldErrors.email) setFieldErrors((prev) => ({ ...prev, email: undefined }));
            }}
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? "login-email-error" : undefined}
            required
          />
          {fieldErrors.email && (
            <p id="login-email-error" className="field-error" role="alert">
              {fieldErrors.email}
            </p>
          )}
        </div>

        <div className="auth-field-group">
          <label htmlFor="login-password">Password</label>
          <div className={`password-field${fieldErrors.password ? " input-invalid" : ""}`}>
            <input
              id="login-password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (fieldErrors.password) setFieldErrors((prev) => ({ ...prev, password: undefined }));
              }}
              aria-invalid={Boolean(fieldErrors.password)}
              aria-describedby={fieldErrors.password ? "login-password-error" : undefined}
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword((value) => !value)}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
          {fieldErrors.password && (
            <p id="login-password-error" className="field-error" role="alert">
              {fieldErrors.password}
            </p>
          )}
        </div>

        <div className="auth-forgot-row">
          <button
            type="button"
            className="auth-forgot-link"
            onClick={() => setShowForgotNote((prev) => !prev)}
          >
            Forgot password?
          </button>
        </div>

        {showForgotNote && (
          <p className="auth-feedback" role="status">
            Self-service password reset is not available yet. Please contact your market coordinator for assistance.
          </p>
        )}

        {feedback && (
          <p className="auth-feedback" role="status">
            {feedback}
          </p>
        )}

        <button className="auth-submit" type="submit">
          Log in
        </button>
      </form>

      <p className="auth-switch">
        New to Farmers Market? <Link href="/register">Create an account</Link>
      </p>
    </>
  );
}
