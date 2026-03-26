"use client";

import { useEffect } from "react";
import { useFormState, useFormStatus } from "react-dom";

import type { AuthState } from "@/app/actions/auth";
import { registerAction } from "@/app/actions/auth";

const initialState: AuthState = { success: false, message: "" };

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full rounded-md bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-900 disabled:opacity-60"
    >
      {pending ? "Đang tạo tài khoản..." : "Đăng ký"}
    </button>
  );
}

export default function RegisterPage() {
  const [state, formAction] = useFormState(registerAction, initialState);

  useEffect(() => {
    if (state.success) {
      window.location.href = "/dashboard";
    }
  }, [state.success]);

  return (
    <main className="min-h-screen bg-slate-950 text-slate-50">
      <div className="mx-auto flex w-full max-w-md flex-col gap-6 px-6 py-16">
        <div>
          <h1 className="text-2xl font-semibold">Đăng ký</h1>
          <p className="text-sm text-slate-300">Tạo tài khoản AuraLog để bắt đầu ghi chép.</p>
        </div>

        <form action={formAction} className="flex flex-col gap-4">
          <label className="flex flex-col gap-1 text-sm">
            Email
            <input
              name="email"
              type="email"
              required
              className="rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-slate-100"
            />
          </label>
          <label className="flex flex-col gap-1 text-sm">
            Mật khẩu
            <input
              name="password"
              type="password"
              required
              className="rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-slate-100"
            />
          </label>

          {state.message ? (
            <p className={state.success ? "text-sm text-emerald-400" : "text-sm text-rose-400"}>
              {state.message}
            </p>
          ) : null}

          <SubmitButton />
        </form>

        <p className="text-sm text-slate-300">
          Đã có tài khoản?{" "}
          <a className="font-semibold text-slate-50 underline" href="/login">
            Đăng nhập
          </a>
        </p>
      </div>
    </main>
  );
}
