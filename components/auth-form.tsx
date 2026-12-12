"use client";

import Link from "next/link";
import { useActionState } from "react";
import { login, register } from "@/app/auth/actions";
import Card from "./card";

const input =
  "pebble-alt w-full border-2 border-primary/25 bg-bg-offwhite px-4 py-2.5 text-sm outline-none transition-colors placeholder:text-text-dark/40 focus:border-primary focus:bg-white";

export default function AuthForm({ mode, notice }: { mode: "login" | "register"; notice?: string }) {
  const isLogin = mode === "login";
  const [state, action, pending] = useActionState(isLogin ? login : register, undefined);

  return (
    <div className="mx-auto flex max-w-md px-4 py-10">
      <Card texture className="w-full">
        <h1 className="text-groovy mb-1 text-3xl">{isLogin ? "Log In" : "Create Account"}</h1>
        <p className="mb-6 text-sm text-text-dark/55">
          {isLogin ? "Welcome back! Your progress is waiting." : "Free forever. Save your progress and track your missions."}
        </p>

        {state?.message ? (
          <p role="status" className="rounded-2xl border-2 border-accent-yellowgreen bg-accent-yellow/60 p-4 text-sm font-semibold text-text-dark">
            {state.message}
          </p>
        ) : (
          <form action={action} className="flex flex-col gap-4">
            {!isLogin && (
              <label className="flex flex-col gap-1.5 text-sm font-bold text-text-dark">
                Your name
                <input name="name" autoComplete="name" required placeholder="e.g. Rina" className={input} />
              </label>
            )}
            <label className="flex flex-col gap-1.5 text-sm font-bold text-text-dark">
              Email
              <input name="email" type="email" autoComplete="email" required placeholder="you@example.com" className={input} />
            </label>
            <label className="flex flex-col gap-1.5 text-sm font-bold text-text-dark">
              Password
              <input
                name="password"
                type="password"
                autoComplete={isLogin ? "current-password" : "new-password"}
                required
                minLength={isLogin ? undefined : 6}
                placeholder={isLogin ? "Your password" : "At least 6 characters"}
                className={input}
              />
            </label>

            {(state?.error || notice) && (
              <p role="alert" className="rounded-xl bg-bg-light px-4 py-2 text-sm font-semibold text-primary-deep">
                {state?.error ?? notice}
              </p>
            )}

            <button
              type="submit"
              disabled={pending}
              className="retro-3d mt-1 inline-flex w-full cursor-pointer items-center justify-center rounded-full border-2 border-primary bg-primary px-6 py-2.5 text-sm font-bold text-white disabled:cursor-wait disabled:opacity-60"
            >
              {pending ? "Please wait…" : isLogin ? "Log in" : "Create my account"}
            </button>
          </form>
        )}

        <p className="mt-5 text-center text-sm text-text-dark/55">
          {isLogin ? "New here? " : "Already have an account? "}
          <Link href={isLogin ? "/auth/register" : "/auth/login"} className="font-bold text-primary">
            {isLogin ? "Create an account" : "Log in"}
          </Link>
        </p>
        <p className="mt-2 text-center text-xs text-text-dark/45">
          You can also <Link href="/modules" className="underline">explore lessons without an account</Link>.
        </p>
      </Card>
    </div>
  );
}
