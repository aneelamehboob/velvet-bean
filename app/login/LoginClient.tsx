"use client";

import Link from "next/link";
import { useMemo, useState, useSyncExternalStore, type FormEvent } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Coffee,
  Eye,
  EyeOff,
  Leaf,
  LogOut,
  Mail,
  ShieldCheck,
  Sparkles,
  User,
} from "lucide-react";

type AuthMode = "signin" | "signup";

interface StoredUser {
  name: string;
  email: string;
}

interface SignInValues {
  email: string;
  password: string;
  remember: boolean;
}

interface SignUpValues {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

type FieldErrors<T extends string> = Partial<Record<T, string>>;

const STORAGE_KEY = "velvet-bean-user-v1";
const AUTH_EVENT = "velvet-bean-auth";

const emptySignIn: SignInValues = {
  email: "",
  password: "",
  remember: false,
};

const emptySignUp: SignUpValues = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
};

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

function parseStoredUser(raw: string | null): StoredUser | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (
      parsed &&
      typeof parsed === "object" &&
      "name" in parsed &&
      "email" in parsed &&
      typeof (parsed as { name: unknown }).name === "string" &&
      typeof (parsed as { email: unknown }).email === "string"
    ) {
      const name = (parsed as { name: string }).name.trim();
      const email = (parsed as { email: string }).email.trim();
      if (name && email) return { name, email };
    }
  } catch {
    return null;
  }
  return null;
}

function subscribeToAuth(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const handler = () => callback();
  window.addEventListener("storage", handler);
  window.addEventListener(AUTH_EVENT, handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(AUTH_EVENT, handler);
  };
}

function getAuthSnapshot() {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem(STORAGE_KEY);
}

function getAuthServerSnapshot() {
  return null;
}

function writeSession(user: StoredUser) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  window.dispatchEvent(new Event(AUTH_EVENT));
}

function clearSession() {
  window.localStorage.removeItem(STORAGE_KEY);
  window.dispatchEvent(new Event(AUTH_EVENT));
}

const perks = [
  {
    icon: Sparkles,
    title: "Early access to small-batch roasts",
    copy: "Be first in line for limited releases before they sell out.",
  },
  {
    icon: Coffee,
    title: "Saved brewing preferences",
    copy: "Keep your favourite grind, roast, and brew notes in one place.",
  },
  {
    icon: ShieldCheck,
    title: "Faster, calmer checkout",
    copy: "Your details are ready when the morning calls for coffee now.",
  },
];

const inputBase =
  "w-full rounded-xl border bg-cream px-4 py-3.5 text-sm text-charcoal placeholder:text-espresso/35 transition-colors focus:border-gold focus:outline-none";
const labelBase =
  "mb-1.5 block text-xs font-semibold uppercase tracking-[0.16em] text-espresso/55";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-1.5 text-xs font-medium text-red-700">
      {message}
    </p>
  );
}

export default function LoginClient() {
  const storedRaw = useSyncExternalStore(
    subscribeToAuth,
    getAuthSnapshot,
    getAuthServerSnapshot,
  );
  const session = useMemo(() => parseStoredUser(storedRaw), [storedRaw]);

  const [mode, setMode] = useState<AuthMode>("signin");
  const [signIn, setSignIn] = useState<SignInValues>(emptySignIn);
  const [signUp, setSignUp] = useState<SignUpValues>(emptySignUp);
  const [signInErrors, setSignInErrors] = useState<
    FieldErrors<keyof SignInValues>
  >({});
  const [signUpErrors, setSignUpErrors] = useState<
    FieldErrors<keyof SignUpValues>
  >({});
  const [showSignInPassword, setShowSignInPassword] = useState(false);
  const [showSignUpPassword, setShowSignUpPassword] = useState(false);
  const [showSignUpConfirm, setShowSignUpConfirm] = useState(false);
  const [forgotMessage, setForgotMessage] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const switchMode = (nextMode: AuthMode) => {
    setMode(nextMode);
    setSignInErrors({});
    setSignUpErrors({});
    setForgotMessage(null);
    setNotice(null);
  };

  const validateSignIn = (values: SignInValues) => {
    const errors: FieldErrors<keyof SignInValues> = {};
    if (!values.email.trim()) {
      errors.email = "Email address is required.";
    } else if (!isValidEmail(values.email)) {
      errors.email = "Please enter a valid email address.";
    }
    if (!values.password) {
      errors.password = "Password is required.";
    } else if (values.password.length < 6) {
      errors.password = "Password must be at least 6 characters.";
    }
    return errors;
  };

  const validateSignUp = (values: SignUpValues) => {
    const errors: FieldErrors<keyof SignUpValues> = {};
    if (values.name.trim().length < 2) {
      errors.name = "Please enter your full name (at least 2 characters).";
    }
    if (!values.email.trim()) {
      errors.email = "Email address is required.";
    } else if (!isValidEmail(values.email)) {
      errors.email = "Please enter a valid email address.";
    }
    if (!values.password) {
      errors.password = "Password is required.";
    } else if (values.password.length < 6) {
      errors.password = "Password must be at least 6 characters.";
    }
    if (!values.confirmPassword) {
      errors.confirmPassword = "Please confirm your password.";
    } else if (values.password !== values.confirmPassword) {
      errors.confirmPassword = "Passwords do not match.";
    }
    return errors;
  };

  const handleSignIn = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setForgotMessage(null);
    const errors = validateSignIn(signIn);
    if (Object.keys(errors).length > 0) {
      setSignInErrors(errors);
      return;
    }
    const email = signIn.email.trim().toLowerCase();
    const nameFromEmail = email.split("@")[0] || "Coffee Friend";
    const name = nameFromEmail
      .split(/[._-]+/)
      .filter(Boolean)
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(" ");
    writeSession({ name: name || "Coffee Friend", email });
    setSignInErrors({});
    setNotice(
      signIn.remember
        ? "Welcome back. Your morning seat is ready."
        : "Welcome back. You're signed in for this session.",
    );
    setSignIn(emptySignIn);
  };

  const handleSignUp = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setForgotMessage(null);
    const errors = validateSignUp(signUp);
    if (Object.keys(errors).length > 0) {
      setSignUpErrors(errors);
      return;
    }
    const user = {
      name: signUp.name.trim(),
      email: signUp.email.trim().toLowerCase(),
    };
    writeSession(user);
    setSignUpErrors({});
    setNotice("Your Velvet Bean account is ready. Slow mornings await.");
    setSignUp(emptySignUp);
  };

  const handleSignOut = () => {
    clearSession();
    setNotice("You've been signed out. Come back when the kettle calls.");
    setForgotMessage(null);
    setSignInErrors({});
    setSignUpErrors({});
  };

  const handleForgotPassword = () => {
    if (!signIn.email.trim()) {
      setForgotMessage("Enter your email above and we'll send a reset link.");
      return;
    }
    if (!isValidEmail(signIn.email)) {
      setForgotMessage("Enter a valid email address so we can send a reset link.");
      return;
    }
    setForgotMessage(
      `If an account exists for ${signIn.email.trim().toLowerCase()}, a reset link is on its way.`,
    );
  };

  return (
    <section className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:py-16">
      <div className="overflow-hidden rounded-[2rem] border border-sand bg-white/50 shadow-[0_30px_80px_-45px_rgba(35,23,18,0.45)] lg:grid lg:min-h-[720px] lg:grid-cols-[1.05fr_0.95fr]">
        <div className="relative flex flex-col justify-between overflow-hidden bg-espresso px-7 py-10 text-cream sm:px-10 lg:px-12 lg:py-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(circle at 18% 18%, rgba(200,138,85,0.28), transparent 34%), radial-gradient(circle at 82% 78%, rgba(248,244,238,0.08), transparent 30%)",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full border border-gold/20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-10 left-10 h-32 w-32 rounded-full border border-cream/10"
          />

          <div className="relative">
            <p className="inline-flex items-center gap-2 rounded-full border border-cream/15 bg-cream/5 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-gold">
              <Leaf className="h-3.5 w-3.5" aria-hidden="true" />
              The Velvet Bean Roasters Club
            </p>
            <h1 className="mt-6 font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-cream sm:text-5xl lg:text-[3.5rem]">
              Welcome Back to
              <span className="block text-gold">Slow Mornings.</span>
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-cream/70">
              Sign in to your Velvet Bean account to keep your rituals close —
              from your favourite roast to the cup you reach for every morning.
            </p>

            <ul className="mt-10 space-y-6">
              {perks.map((perk) => {
                const Icon = perk.icon;
                return (
                  <li key={perk.title} className="flex gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-gold/25 bg-gold/10 text-gold">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h2 className="font-serif text-lg font-semibold text-cream">
                        {perk.title}
                      </h2>
                      <p className="mt-1 text-sm leading-relaxed text-cream/60">
                        {perk.copy}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="relative mt-12 border-t border-cream/10 pt-6">
            <p className="font-serif text-xl italic text-cream/85">
              &ldquo;Good coffee is a small promise you keep to yourself.&rdquo;
            </p>
            <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-cream/40">
              Velvet Bean · Roasted with care
            </p>
          </div>
        </div>

        <div className="flex items-center bg-cream px-6 py-10 sm:px-10 lg:px-12">
          <div className="w-full max-w-md mx-auto">
            {notice && (
              <div
                role="status"
                aria-live="polite"
                className="mb-6 flex items-start gap-3 rounded-2xl border border-gold/30 bg-gold/10 px-4 py-3.5 text-sm text-espresso"
              >
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark"
                  aria-hidden="true"
                />
                <p>{notice}</p>
              </div>
            )}

            {session ? (
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-dark">
                  Your Account
                </p>
                <h2 className="mt-3 font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
                  Good to see you, {session.name.split(" ")[0]}.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-espresso/65">
                  You&rsquo;re signed in. Your next slow morning is just a brew
                  away.
                </p>

                <div className="mt-8 rounded-2xl border border-sand bg-white/70 p-5">
                  <dl className="space-y-4">
                    <div>
                      <dt className="text-[10px] font-semibold uppercase tracking-[0.2em] text-espresso/45">
                        Name
                      </dt>
                      <dd className="mt-1 font-serif text-xl text-charcoal">
                        {session.name}
                      </dd>
                    </div>
                    <div className="border-t border-sand pt-4">
                      <dt className="text-[10px] font-semibold uppercase tracking-[0.2em] text-espresso/45">
                        Email
                      </dt>
                      <dd className="mt-1 text-sm text-charcoal">
                        {session.email}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <Link
                    href="/shop"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-3.5 text-sm font-bold uppercase tracking-wide text-espresso transition-all hover:-translate-y-0.5 hover:bg-gold-dark hover:text-cream"
                  >
                    Shop Roasts
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/about"
                    className="inline-flex items-center justify-center rounded-full border border-espresso/20 px-6 py-3.5 text-sm font-semibold text-espresso transition-colors hover:border-espresso hover:bg-espresso hover:text-cream"
                  >
                    Our Story
                  </Link>
                </div>

                <button
                  type="button"
                  onClick={handleSignOut}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-espresso/60 transition-colors hover:text-gold-dark"
                >
                  <LogOut className="h-4 w-4" aria-hidden="true" />
                  Sign out
                </button>
              </div>
            ) : (
              <>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-dark">
                    {mode === "signin" ? "Member Access" : "Join the Club"}
                  </p>
                  <h2 className="mt-3 font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
                    {mode === "signin" ? "Sign in" : "Create your account"}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-espresso/60">
                    {mode === "signin"
                      ? "Use your email to return to your Velvet Bean account."
                      : "A few details and you'll be part of the slow morning club."}
                  </p>
                </div>

                <div
                  className="mt-7 grid grid-cols-2 gap-1 rounded-full border border-sand bg-white/70 p-1"
                  role="tablist"
                  aria-label="Authentication mode"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mode === "signin"}
                    onClick={() => switchMode("signin")}
                    className={`rounded-full px-4 py-2.5 text-sm font-semibold transition-all ${
                      mode === "signin"
                        ? "bg-espresso text-cream shadow-sm"
                        : "text-espresso/60 hover:text-espresso"
                    }`}
                  >
                    Sign In
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mode === "signup"}
                    onClick={() => switchMode("signup")}
                    className={`rounded-full px-4 py-2.5 text-sm font-semibold transition-all ${
                      mode === "signup"
                        ? "bg-espresso text-cream shadow-sm"
                        : "text-espresso/60 hover:text-espresso"
                    }`}
                  >
                    Create Account
                  </button>
                </div>

                {mode === "signin" ? (
                  <form onSubmit={handleSignIn} noValidate className="mt-7 space-y-5">
                    <div>
                      <label htmlFor="signin-email" className={labelBase}>
                        Email address
                      </label>
                      <div className="relative">
                        <Mail
                          className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-espresso/35"
                          aria-hidden="true"
                        />
                        <input
                          id="signin-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          value={signIn.email}
                          onChange={(e) => {
                            setSignIn((v) => ({ ...v, email: e.target.value }));
                            setSignInErrors((v) => ({ ...v, email: undefined }));
                            setForgotMessage(null);
                          }}
                          placeholder="you@slowmorning.com"
                          aria-invalid={Boolean(signInErrors.email)}
                          aria-describedby={signInErrors.email ? "signin-email-error" : undefined}
                          className={`${inputBase} pl-11 ${signInErrors.email ? "border-red-400 bg-red-50/30" : "border-sand"}`}
                        />
                      </div>
                      <FieldError id="signin-email-error" message={signInErrors.email} />
                    </div>

                    <div>
                      <div className="mb-1.5 flex items-center justify-between gap-3">
                        <label htmlFor="signin-password" className="text-xs font-semibold uppercase tracking-[0.16em] text-espresso/55">
                          Password
                        </label>
                        <button
                          type="button"
                          onClick={handleForgotPassword}
                          className="text-xs font-semibold text-gold-dark underline decoration-gold/40 underline-offset-4 transition-colors hover:text-espresso"
                        >
                          Forgot password?
                        </button>
                      </div>
                      <div className="relative">
                        <input
                          id="signin-password"
                          name="password"
                          type={showSignInPassword ? "text" : "password"}
                          autoComplete="current-password"
                          value={signIn.password}
                          onChange={(e) => {
                            setSignIn((v) => ({ ...v, password: e.target.value }));
                            setSignInErrors((v) => ({ ...v, password: undefined }));
                          }}
                          placeholder="Enter your password"
                          aria-invalid={Boolean(signInErrors.password)}
                          aria-describedby={signInErrors.password ? "signin-password-error" : undefined}
                          className={`${inputBase} pr-12 ${signInErrors.password ? "border-red-400 bg-red-50/30" : "border-sand"}`}
                        />
                        <button
                          type="button"
                          onClick={() => setShowSignInPassword((v) => !v)}
                          className="absolute right-3 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full text-espresso/45 transition-colors hover:bg-espresso/5 hover:text-espresso"
                          aria-label={showSignInPassword ? "Hide password" : "Show password"}
                          aria-pressed={showSignInPassword}
                        >
                          {showSignInPassword ? <EyeOff className="h-4 w-4" aria-hidden="true" /> : <Eye className="h-4 w-4" aria-hidden="true" />}
                        </button>
                      </div>
                      <FieldError id="signin-password-error" message={signInErrors.password} />
                    </div>

                    <div className="flex items-center justify-between gap-4">
                      <label className="inline-flex items-center gap-2.5 text-sm text-espresso/70">
                        <input
                          type="checkbox"
                          checked={signIn.remember}
                          onChange={(e) => setSignIn((v) => ({ ...v, remember: e.target.checked }))}
                          className="h-4 w-4 rounded border-sand text-gold accent-[#C88A55]"
                        />
                        Remember me
                      </label>
                    </div>

                    {forgotMessage && (
                      <p role="status" aria-live="polite" className="rounded-xl border border-sand bg-white/70 px-4 py-3 text-xs leading-relaxed text-espresso/70">
                        {forgotMessage}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-6 py-4 text-sm font-bold uppercase tracking-wide text-espresso transition-all hover:-translate-y-0.5 hover:bg-gold-dark hover:text-cream"
                    >
                      Sign In
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>

                    <p className="text-center text-sm text-espresso/55">
                      New here?{" "}
                      <button
                        type="button"
                        onClick={() => switchMode("signup")}
                        className="font-semibold text-gold-dark underline decoration-gold/40 underline-offset-4 transition-colors hover:text-espresso"
                      >
                        Create an account
                      </button>
                    </p>
                  </form>
                ) : (
                  <form onSubmit={handleSignUp} noValidate className="mt-7 space-y-5">
                    <div>
                      <label htmlFor="signup-name" className={labelBase}>
                        Full name
                      </label>
                      <div className="relative">
                        <User
                          className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-espresso/35"
                          aria-hidden="true"
                        />
                        <input
                          id="signup-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          value={signUp.name}
                          onChange={(e) => {
                            setSignUp((v) => ({ ...v, name: e.target.value }));
                            setSignUpErrors((v) => ({ ...v, name: undefined }));
                          }}
                          placeholder="Your full name"
                          aria-invalid={Boolean(signUpErrors.name)}
                          aria-describedby={signUpErrors.name ? "signup-name-error" : undefined}
                          className={`${inputBase} pl-11 ${signUpErrors.name ? "border-red-400 bg-red-50/30" : "border-sand"}`}
                        />
                      </div>
                      <FieldError id="signup-name-error" message={signUpErrors.name} />
                    </div>

                    <div>
                      <label htmlFor="signup-email" className={labelBase}>
                        Email address
                      </label>
                      <div className="relative">
                        <Mail
                          className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-espresso/35"
                          aria-hidden="true"
                        />
                        <input
                          id="signup-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          value={signUp.email}
                          onChange={(e) => {
                            setSignUp((v) => ({ ...v, email: e.target.value }));
                            setSignUpErrors((v) => ({ ...v, email: undefined }));
                          }}
                          placeholder="you@slowmorning.com"
                          aria-invalid={Boolean(signUpErrors.email)}
                          aria-describedby={signUpErrors.email ? "signup-email-error" : undefined}
                          className={`${inputBase} pl-11 ${signUpErrors.email ? "border-red-400 bg-red-50/30" : "border-sand"}`}
                        />
                      </div>
                      <FieldError id="signup-email-error" message={signUpErrors.email} />
                    </div>

                    <div>
                      <label htmlFor="signup-password" className={labelBase}>
                        Password
                      </label>
                      <div className="relative">
                        <input
                          id="signup-password"
                          name="new-password"
                          type={showSignUpPassword ? "text" : "password"}
                          autoComplete="new-password"
                          value={signUp.password}
                          onChange={(e) => {
                            setSignUp((v) => ({ ...v, password: e.target.value }));
                            setSignUpErrors((v) => ({ ...v, password: undefined }));
                          }}
                          placeholder="At least 6 characters"
                          aria-invalid={Boolean(signUpErrors.password)}
                          aria-describedby={signUpErrors.password ? "signup-password-error" : undefined}
                          className={`${inputBase} pr-12 ${signUpErrors.password ? "border-red-400 bg-red-50/30" : "border-sand"}`}
                        />
                        <button
                          type="button"
                          onClick={() => setShowSignUpPassword((v) => !v)}
                          className="absolute right-3 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full text-espresso/45 transition-colors hover:bg-espresso/5 hover:text-espresso"
                          aria-label={showSignUpPassword ? "Hide password" : "Show password"}
                          aria-pressed={showSignUpPassword}
                        >
                          {showSignUpPassword ? <EyeOff className="h-4 w-4" aria-hidden="true" /> : <Eye className="h-4 w-4" aria-hidden="true" />}
                        </button>
                      </div>
                      <FieldError id="signup-password-error" message={signUpErrors.password} />
                    </div>

                    <div>
                      <label htmlFor="signup-confirm" className={labelBase}>
                        Confirm password
                      </label>
                      <div className="relative">
                        <input
                          id="signup-confirm"
                          name="confirm-password"
                          type={showSignUpConfirm ? "text" : "password"}
                          autoComplete="new-password"
                          value={signUp.confirmPassword}
                          onChange={(e) => {
                            setSignUp((v) => ({ ...v, confirmPassword: e.target.value }));
                            setSignUpErrors((v) => ({ ...v, confirmPassword: undefined }));
                          }}
                          placeholder="Re-enter your password"
                          aria-invalid={Boolean(signUpErrors.confirmPassword)}
                          aria-describedby={signUpErrors.confirmPassword ? "signup-confirm-error" : undefined}
                          className={`${inputBase} pr-12 ${signUpErrors.confirmPassword ? "border-red-400 bg-red-50/30" : "border-sand"}`}
                        />
                        <button
                          type="button"
                          onClick={() => setShowSignUpConfirm((v) => !v)}
                          className="absolute right-3 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full text-espresso/45 transition-colors hover:bg-espresso/5 hover:text-espresso"
                          aria-label={showSignUpConfirm ? "Hide confirm password" : "Show confirm password"}
                          aria-pressed={showSignUpConfirm}
                        >
                          {showSignUpConfirm ? <EyeOff className="h-4 w-4" aria-hidden="true" /> : <Eye className="h-4 w-4" aria-hidden="true" />}
                        </button>
                      </div>
                      <FieldError id="signup-confirm-error" message={signUpErrors.confirmPassword} />
                    </div>

                    <p className="text-xs leading-relaxed text-espresso/50">
                      By creating an account, you agree to slow mornings and good coffee. No real payment or personal data is collected in this demo.
                    </p>

                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-6 py-4 text-sm font-bold uppercase tracking-wide text-espresso transition-all hover:-translate-y-0.5 hover:bg-gold-dark hover:text-cream"
                    >
                      Create Account
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>

                    <p className="text-center text-sm text-espresso/55">
                      Already a member?{" "}
                      <button
                        type="button"
                        onClick={() => switchMode("signin")}
                        className="font-semibold text-gold-dark underline decoration-gold/40 underline-offset-4 transition-colors hover:text-espresso"
                      >
                        Sign in
                      </button>
                    </p>
                  </form>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
