"use client";

import { FormEvent, useState } from "react";

type Status = "idle" | "loading" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setError("");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const data = (await response.json()) as { error?: string };
        throw new Error(data.error ?? "Something went wrong.");
      }

      setStatus("success");
      form.reset();
    } catch (submitError) {
      setStatus("error");
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Something went wrong. Please try again.",
      );
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-float"
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
          Name
          <input
            required
            name="name"
            type="text"
            placeholder="Your name"
            className="rounded-2xl border border-slate-200 px-4 py-3 text-base outline-none transition focus:border-slateBlue focus:ring-2 focus:ring-blue-100"
          />
        </label>

        <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
          Email
          <input
            required
            name="email"
            type="email"
            placeholder="name@example.com"
            className="rounded-2xl border border-slate-200 px-4 py-3 text-base outline-none transition focus:border-slateBlue focus:ring-2 focus:ring-blue-100"
          />
        </label>

        <label className="flex flex-col gap-2 text-sm font-medium text-slate-700 sm:col-span-2">
          Swimmer details
          <input
            required
            name="swimmer"
            type="text"
            placeholder="Child beginner, adult refresher, squad preparation..."
            className="rounded-2xl border border-slate-200 px-4 py-3 text-base outline-none transition focus:border-slateBlue focus:ring-2 focus:ring-blue-100"
          />
        </label>

        <label className="flex flex-col gap-2 text-sm font-medium text-slate-700 sm:col-span-2">
          Message
          <textarea
            required
            name="message"
            rows={6}
            placeholder="Tell us what you need help with."
            className="rounded-2xl border border-slate-200 px-4 py-3 text-base outline-none transition focus:border-slateBlue focus:ring-2 focus:ring-blue-100"
          />
        </label>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-slate-500">
          We usually respond within one business day.
        </p>

        <button
          type="submit"
          disabled={status === "loading"}
          className="inline-flex items-center justify-center rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {status === "loading" ? "Sending..." : "Send inquiry"}
        </button>
      </div>

      {status === "success" ? (
        <p className="mt-4 text-sm font-medium text-emerald-600">
          Thanks, your inquiry has been sent.
        </p>
      ) : null}

      {status === "error" ? (
        <p className="mt-4 text-sm font-medium text-red-600">{error}</p>
      ) : null}
    </form>
  );
}
