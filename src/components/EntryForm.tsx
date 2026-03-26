"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFormState, useFormStatus } from "react-dom";

import type { CreateEntryResult } from "@/app/actions/entries";
import { createEntryAction } from "@/app/actions/entries";
import { WEATHER_TYPES, type WeatherKey } from "@/lib/colors";

const initialState: CreateEntryResult = { success: false, message: "" };

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded-md bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-900 disabled:opacity-60"
    >
      {pending ? "Đang lưu..." : "Lưu nhật ký"}
    </button>
  );
}

export default function EntryForm() {
  const [state, formAction] = useFormState(createEntryAction, initialState);
  const formRef = useRef<HTMLFormElement | null>(null);

  const weatherOptions = useMemo(() => {
    return Object.entries(WEATHER_TYPES) as Array<[WeatherKey, (typeof WEATHER_TYPES)[WeatherKey]]>;
  }, []);

  useEffect(() => {
    if (state.success) {
      formRef.current?.reset();
    }
  }, [state.success]);

  return (
    <form ref={formRef} action={formAction} className="flex flex-col gap-4 rounded-xl bg-slate-900/60 p-5">
      <div className="flex flex-col gap-1">
        <label htmlFor="content" className="text-sm font-medium text-slate-100">
          Hôm nay bạn cảm thấy thế nào?
        </label>
        <textarea
          id="content"
          name="content"
          required
          rows={4}
          className="resize-none rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100"
          placeholder="Viết vài dòng về cảm xúc hôm nay..."
        />
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="weather" className="text-sm font-medium text-slate-100">
          Thời tiết hôm nay
        </label>
        <select
          id="weather"
          name="weather"
          defaultValue={weatherOptions[0]?.[0]}
          className="rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100"
        >
          {weatherOptions.map(([key, value]) => (
            <option key={key} value={key}>
              {value.label}
            </option>
          ))}
        </select>
      </div>

      {state.message ? (
        <p className={state.success ? "text-sm text-emerald-400" : "text-sm text-rose-400"}>
          {state.message}
        </p>
      ) : null}

      <SubmitButton />
    </form>
  );
}
