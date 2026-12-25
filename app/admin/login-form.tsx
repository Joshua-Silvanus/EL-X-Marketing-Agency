"use client";
import { useActionState } from "react";
import { login } from "./actions";

export function LoginForm() {
  const [error, action, pending] = useActionState(login, null);
  return (
    <form action={action} className="stack" style={{ maxWidth: "24rem" }}>
      <div className="field" style={{ width: "100%" }}>
        <label htmlFor="password">Password</label>
        <input id="password" name="password" type="password" autoComplete="current-password" required />
      </div>
      {error && <p className="notice bad" role="alert">{error}</p>}
      <button className="btn solid" disabled={pending}>{pending ? "Signing in…" : "Sign in"}</button>
    </form>
  );
}
