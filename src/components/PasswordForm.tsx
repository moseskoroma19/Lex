"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { signInWithPassword, signUpWithPassword, type AuthFormState } from "@/app/signin/actions";

function Submit({ label, pending: pendingLabel }: { label: string; pending: string }) {
  const { pending } = useFormStatus();
  return (
    <button className="btn btn-primary w-full" disabled={pending}>
      {pending ? pendingLabel : label}
    </button>
  );
}

function Field(props: { label: string; name: string; type: string; autoComplete: string; required?: boolean; minLength?: number; hint?: string }) {
  return (
    <label className="block text-sm">
      <span className="eyebrow mb-1 block">{props.label}</span>
      <input name={props.name} type={props.type} autoComplete={props.autoComplete} required={props.required} minLength={props.minLength} maxLength={200} className="field" />
      {props.hint && <span className="mt-1 block text-xs text-muted">{props.hint}</span>}
    </label>
  );
}

export function PasswordForm({ mode, callbackUrl, minLength }: { mode: "signin" | "signup"; callbackUrl: string; minLength: number }) {
  const [state, action] = useActionState<AuthFormState, FormData>(mode === "signin" ? signInWithPassword : signUpWithPassword, {});
  return (
    <form action={action} className="space-y-3" noValidate={false}>
      <input type="hidden" name="callbackUrl" value={callbackUrl} />
      {mode === "signup" && <Field label="Name (optional)" name="name" type="text" autoComplete="name" />}
      <Field label="Email" name="email" type="email" autoComplete="email" required />
      <Field
        label="Password"
        name="password"
        type="password"
        autoComplete={mode === "signin" ? "current-password" : "new-password"}
        required
        minLength={mode === "signup" ? minLength : undefined}
        hint={mode === "signup" ? `At least ${minLength} characters.` : undefined}
      />
      {mode === "signup" && <Field label="Confirm password" name="confirm" type="password" autoComplete="new-password" required />}
      {state.error && (
        <p role="alert" className="rounded-lg border border-white p-3 text-sm">
          {state.error}
        </p>
      )}
      <Submit label={mode === "signin" ? "Sign in" : "Create account"} pending={mode === "signin" ? "Signing in…" : "Creating account…"} />
    </form>
  );
}
