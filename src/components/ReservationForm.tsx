"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  CalendarDays,
  CheckCircle2,
  Mail,
  MessageSquare,
  Send,
  User,
  Users,
  X,
} from "lucide-react";

interface FormState {
  name: string;
  email: string;
  date: string;
  guests: string;
  message: string;
}

const emptyForm: FormState = {
  name: "",
  email: "",
  date: "",
  guests: "2",
  message: "",
};

const fieldClass =
  "w-full rounded-xl border border-sand bg-cream px-4 py-3 text-sm text-charcoal placeholder:text-espresso/35 transition-colors focus:border-gold focus:outline-none";

const labelClass =
  "mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-espresso/55";

const errorClass = "mt-1.5 text-xs font-medium text-red-700";

function getTodayString() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

export default function ReservationForm() {
  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<
    Partial<Record<keyof FormState, string>>
  >({});
  const [toast, setToast] = useState<{
    name: string;
    date: string;
    guests: string;
  } | null>(null);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 7000);
    return () => clearTimeout(timer);
  }, [toast]);

  const update = (key: keyof FormState, value: string) => {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  };

  const validate = (values: FormState) => {
    const next: Partial<Record<keyof FormState, string>> = {};

    if (values.name.trim().length < 2) {
      next.name = "Please tell us your name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!values.date) {
      next.date = "Choose a date for your visit.";
    } else if (values.date < getTodayString()) {
      next.date = "Please choose today or a future date.";
    }
    const guests = Number(values.guests);
    if (!Number.isInteger(guests) || guests < 1 || guests > 12) {
      next.guests = "Parties of 1–12, please. Larger groups can call us.";
    }
    if (values.message.length > 500) {
      next.message = "Please keep your note under 500 characters.";
    }

    return next;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(form);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    setToast({
      name: form.name.trim(),
      date: form.date,
      guests: form.guests,
    });
    setForm(emptyForm);
    setErrors({});
  };

  return (
    <>
      <form
        onSubmit={handleSubmit}
        noValidate
        className="rounded-3xl border border-sand bg-white/70 p-6 shadow-[0_28px_60px_-40px_rgba(35,23,18,0.5)] sm:p-8"
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="reserve-name" className={labelClass}>
              <User className="h-3.5 w-3.5" aria-hidden="true" />
              Name
            </label>
            <input
              id="reserve-name"
              type="text"
              value={form.name}
              onChange={(event) => update("name", event.target.value)}
              placeholder="Your name"
              autoComplete="name"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "reserve-name-error" : undefined}
              className={fieldClass}
            />
            {errors.name && (
              <p id="reserve-name-error" role="alert" className={errorClass}>
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="reserve-email" className={labelClass}>
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              Email
            </label>
            <input
              id="reserve-email"
              type="email"
              value={form.email}
              onChange={(event) => update("email", event.target.value)}
              placeholder="you@slowmorning.com"
              autoComplete="email"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={
                errors.email ? "reserve-email-error" : undefined
              }
              className={fieldClass}
            />
            {errors.email && (
              <p id="reserve-email-error" role="alert" className={errorClass}>
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="reserve-date" className={labelClass}>
              <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
              Date
            </label>
            <input
              id="reserve-date"
              type="date"
              value={form.date}
              onFocus={(event) => {
                event.currentTarget.min = getTodayString();
              }}
              onChange={(event) => update("date", event.target.value)}
              aria-invalid={Boolean(errors.date)}
              aria-describedby={errors.date ? "reserve-date-error" : undefined}
              className={fieldClass}
            />
            {errors.date && (
              <p id="reserve-date-error" role="alert" className={errorClass}>
                {errors.date}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="reserve-guests" className={labelClass}>
              <Users className="h-3.5 w-3.5" aria-hidden="true" />
              Guests
            </label>
            <select
              id="reserve-guests"
              value={form.guests}
              onChange={(event) => update("guests", event.target.value)}
              aria-invalid={Boolean(errors.guests)}
              aria-describedby={
                errors.guests ? "reserve-guests-error" : undefined
              }
              className={fieldClass}
            >
              {Array.from({ length: 12 }, (_, index) => index + 1).map(
                (count) => (
                  <option key={count} value={count}>
                    {count} {count === 1 ? "guest" : "guests"}
                  </option>
                ),
              )}
            </select>
            {errors.guests && (
              <p id="reserve-guests-error" role="alert" className={errorClass}>
                {errors.guests}
              </p>
            )}
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="reserve-message" className={labelClass}>
              <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
              Message
            </label>
            <textarea
              id="reserve-message"
              value={form.message}
              onChange={(event) => update("message", event.target.value)}
              rows={4}
              maxLength={500}
              placeholder="Birthday, dietary notes, favourite corner…"
              aria-invalid={Boolean(errors.message)}
              aria-describedby={
                errors.message ? "reserve-message-error" : undefined
              }
              className={`${fieldClass} resize-none`}
            />
            {errors.message && (
              <p id="reserve-message-error" role="alert" className={errorClass}>
                {errors.message}
              </p>
            )}
          </div>
        </div>

        <button
          type="submit"
          className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-6 py-4 text-sm font-bold uppercase tracking-wide text-espresso transition-all hover:-translate-y-0.5 hover:bg-gold-dark hover:text-cream sm:w-auto"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          Request a Table
        </button>
      </form>

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="animate-fade-up fixed bottom-5 left-1/2 z-[70] w-[calc(100%-2.5rem)] max-w-sm -translate-x-1/2 rounded-2xl border border-gold/40 bg-espresso p-4 text-cream shadow-2xl sm:left-auto sm:right-6 sm:translate-x-0"
        >
          <div className="flex items-start gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gold/15 text-gold">
              <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-cream">Table request received</p>
              <p className="mt-1 text-xs leading-relaxed text-cream/65">
                Thanks, {toast.name.split(" ")[0] || "friend"}. We&rsquo;ll
                email you shortly to confirm {toast.guests}{" "}
                {toast.guests === "1" ? "guest" : "guests"} on {toast.date}.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setToast(null)}
              className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-cream/50 transition-colors hover:bg-cream/10 hover:text-cream"
              aria-label="Dismiss confirmation"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
