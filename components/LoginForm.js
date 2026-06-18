"use client";

import { useActionState } from "react";
import { loginAction } from "@/app/(auth)/login/actions";

const initialState = {
  error: ""
};

export default function LoginForm({ callbackUrl }) {
  const [state, formAction, isPending] = useActionState(loginAction, initialState);

  return (
    <form className="form" action={formAction}>
      <input type="hidden" name="callbackUrl" value={callbackUrl} />

      {state?.error ? <div className="error-box">{state.error}</div> : null}

      <div className="field">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="student@example.com"
          autoComplete="email"
          required
        />
      </div>

      <div className="field">
        <label htmlFor="password">Password</label>
        <input
          id="password"
          name="password"
          type="password"
          placeholder="student123"
          autoComplete="current-password"
          required
        />
      </div>

      <button className="form-button" type="submit" disabled={isPending}>
        {isPending ? "Signing in..." : "Sign in"}
      </button>
    </form>
  );
}
