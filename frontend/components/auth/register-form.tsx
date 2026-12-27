"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";

interface RegisterFieldErrors {
  fullName?: string;
  email?: string;
  password?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function RegisterForm() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<RegisterFieldErrors>({});
  const [feedback, setFeedback] = useState<string | null>(null);

  function validate(): RegisterFieldErrors {
    const errors: RegisterFieldErrors = {};
    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName) {
      errors.fullName = "Enter your full name.";
    } else if (trimmedName.length < 2) {
      errors.fullName = "Full name must be at least 2 characters.";
    }

    if (!trimmedEmail) {
      errors.email = "Enter your email address.";
    } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
      errors.email = "Enter a valid email address (e.g. you@example.com).";
    }

    if (!password) {
      errors.password = "Create a password.";
    } else if (password.length < 8) {
      errors.password = "Password must be at least 8 characters.";
    }

    return errors;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const errors = validate();
    setFieldErrors(errors);
    setFeedback(null);
    if (Object.keys(errors).length > 0) return;

    setFeedback("Your details look good. Account creation will be active once the authentication API is connected.");
  }

  return (
    <>
      <p className="auth-eyebrow">Customer account</p>
      <h1>Create an account</h1>
      <p className="auth-intro">Create a customer account to place pickup orders.</p>

      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <div className="auth-field-group">
          <label htmlFor="register-name">Full name</label>
          <input
            id="register-name"
            name="fullName"
            type="text"
            autoComplete="name"
            placeholder="e.g. Hana Tesfaye"
            value={fullName}
            onChange={(e) => {
              setFullName(e.target.value);
              if (fieldErrors.fullName) setFieldErrors((prev) => ({ ...prev, fullName: undefined }));
            }}
            aria-invalid={Boolean(fieldErrors.fullName)}
            aria-describedby={fieldErrors.fullName ? "register-name-error" : undefined}
            required
          />
          {fieldErrors.fullName && (
            <p id="register-name-error" className="field-error" role="alert">
              {fieldErrors.fullName}
            </p>
          )}
        </div>

        <div className="auth-field-group">
          <label htmlFor="register-email">Email address</label>
          <input
            id="register-email"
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
            aria-describedby={fieldErrors.email ? "register-email-error" : undefined}
            required
          />
          {fieldErrors.email && (
            <p id="register-email-error" className="field-error" role="alert">
              {fieldErrors.email}
            </p>
          )}
        </div>

        <div className="auth-field-group">
          <label htmlFor="register-password">Password</label>
          <div className={`password-field${fieldErrors.password ? " input-invalid" : ""}`}>
            <input
              id="register-password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (fieldErrors.password) setFieldErrors((prev) => ({ ...prev, password: undefined }));
              }}
              aria-invalid={Boolean(fieldErrors.password)}
              aria-describedby={
                fieldErrors.password ? "register-password-error register-password-hint" : "register-password-hint"
              }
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
          <p id="register-password-hint" className="password-hint">
            Use at least 8 characters.
          </p>
          {fieldErrors.password && (
            <p id="register-password-error" className="field-error" role="alert">
              {fieldErrors.password}
            </p>
          )}
        </div>

        {feedback && (
          <p className="auth-feedback" role="status">
            {feedback}
          </p>
        )}

        <button className="auth-submit" type="submit">
          Create customer account
        </button>
      </form>

      <p className="auth-switch">
        Already registered? <Link href="/login">Log in</Link>
      </p>
    </>
  );
}
