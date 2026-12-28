"use client";

import { useState, type FormEvent } from "react";
import { signIn, signUp } from "../services/authService";
import type { UserProfile } from "../types";
import { AnimatedFlashTitle, FlashBoltIcon } from "./AnimatedFlashTitle";

// Текст талааларынын жалпы стили (Flutter'деги chatTextFieldDecoration аналогу)
const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15";

interface WelcomeViewProps {
  currentUser: UserProfile | null;
  onGoLogin: () => void;
  onGoRegister: () => void;
  onContinueChat: () => void;
}

// Баштапкы экран (Flutter'деги FlashChatWelcomeScreen аналогу)
export function WelcomeView({
  currentUser,
  onGoLogin,
  onGoRegister,
  onContinueChat,
}: WelcomeViewProps) {
  return (
    <div className="flex flex-1 items-center justify-center px-6 py-12">
      <div className="flex w-full max-w-md flex-col items-center rounded-3xl border border-slate-200/80 bg-white p-8 text-center shadow-xl shadow-slate-200/60 sm:p-10">
        <AnimatedFlashTitle />

        <p className="mt-4 text-sm text-slate-500">
          Supabase менен туташкан реалдуу убакыттагы 1-on-1 онлайн чат.
          Мобилдик колдонмодогу аккаунтуңуз менен да кирсеңиз болот!
        </p>

        {/* Login жана Register баскычтары */}
        <div className="mt-8 flex w-full flex-col gap-3">
          <button
            type="button"
            onClick={onGoLogin}
            className="h-13 w-full cursor-pointer rounded-xl bg-sky-500 text-base font-semibold text-white shadow-sm transition hover:bg-sky-600 active:scale-[0.99]"
          >
            Login
          </button>

          <button
            type="button"
            onClick={onGoRegister}
            className="h-13 w-full cursor-pointer rounded-xl bg-blue-600 text-base font-semibold text-white shadow-sm transition hover:bg-blue-700 active:scale-[0.99]"
          >
            Register
          </button>
        </div>

        {/* Эгер колдонуучу мурун кирген болсо, дароо чатка өтүү баскычы */}
        {currentUser && (
          <button
            type="button"
            onClick={onContinueChat}
            className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold text-blue-600 transition hover:bg-blue-50"
          >
            <span>💬</span>
            <span>Чатты улантуу ({currentUser.email})</span>
          </button>
        )}
      </div>
    </div>
  );
}

interface LoginViewProps {
  onSuccess: (user: UserProfile) => void;
  onBack: () => void;
  onSwitchRegister: () => void;
}

// Кирүү экраны (Flutter'деги LoginScreen аналогу)
export function LoginView({
  onSuccess,
  onBack,
  onSwitchRegister,
}: LoginViewProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");

    if (!email.trim() || !email.includes("@")) {
      setError("Туура email дарек жазыңыз.");
      return;
    }
    if (password.length < 6) {
      setError("Сырсөз кеминде 6 белгиден турушу керек.");
      return;
    }

    setIsLoading(true);
    try {
      const result = await signIn({ email, password });
      if (result.error || !result.user) {
        setError(result.error ?? "Кирүүдө ката кетти.");
        return;
      }
      onSuccess(result.user);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="flex flex-1 items-center justify-center px-6 py-12">
      <div className="w-full max-w-md rounded-3xl border border-slate-200/80 bg-white p-8 shadow-xl shadow-slate-200/60 sm:p-10">
        <button
          type="button"
          onClick={onBack}
          className="mb-4 cursor-pointer text-sm font-semibold text-slate-500 transition hover:text-blue-600"
        >
          ← Артка
        </button>

        <div className="flex flex-col items-center text-center">
          <FlashBoltIcon className="h-16 w-16" />
          <h2 className="mt-3 text-2xl font-bold text-slate-900">
            Кош келиңиз!
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Flash Chat аккаунтуңузга кириңиз
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-7 flex flex-col gap-4">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email дарегиңизди жазыңыз"
            disabled={isLoading}
            className={inputClass}
          />

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Сырсөзүңүздү жазыңыз"
              disabled={isLoading}
              className={`${inputClass} pr-16`}
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-xs font-semibold text-slate-500 hover:text-slate-800"
            >
              {showPassword ? "Жашыруу" : "Көрүү"}
            </button>
          </div>

          {error && (
            <p className="rounded-xl bg-red-50 px-3.5 py-2.5 text-sm font-medium text-red-600">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="mt-2 h-13 w-full cursor-pointer rounded-xl bg-sky-500 text-base font-semibold text-white shadow-sm transition hover:bg-sky-600 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isLoading ? "Кирүүдө..." : "Login"}
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-slate-500">
          Аккаунтуңуз жокпу?{" "}
          <button
            type="button"
            onClick={onSwitchRegister}
            className="cursor-pointer font-semibold text-blue-600 hover:underline"
          >
            Катталуу
          </button>
        </p>
      </div>
    </div>
  );
}

interface RegisterViewProps {
  onSuccess: (user: UserProfile) => void;
  onBack: () => void;
  onSwitchLogin: () => void;
}

// Катталуу экраны (Flutter'деги RegisterScreen аналогу)
export function RegisterView({
  onSuccess,
  onBack,
  onSwitchLogin,
}: RegisterViewProps) {
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");
    setSuccessMessage("");

    if (!displayName.trim()) {
      setError("Атыңызды жазыңыз.");
      return;
    }
    if (!email.trim() || !email.includes("@")) {
      setError("Туура email дарек жазыңыз.");
      return;
    }
    if (password.length < 6) {
      setError("Сырсөз кеминде 6 белгиден турушу керек.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Сырсөздөр дал келген жок.");
      return;
    }

    setIsLoading(true);
    try {
      const result = await signUp({ displayName, email, password });

      if (result.error) {
        setError(result.error);
        return;
      }

      if (result.user) {
        onSuccess(result.user);
        return;
      }

      if (result.needsEmailConfirmation) {
        setSuccessMessage(
          "Катталуу ийгиликтүү болду! Почтаңызды тастыктап, Login аркылуу кириңиз."
        );
      }
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="flex flex-1 items-center justify-center px-6 py-12">
      <div className="w-full max-w-md rounded-3xl border border-slate-200/80 bg-white p-8 shadow-xl shadow-slate-200/60 sm:p-10">
        <button
          type="button"
          onClick={onBack}
          className="mb-4 cursor-pointer text-sm font-semibold text-slate-500 transition hover:text-blue-600"
        >
          ← Артка
        </button>

        <div className="flex flex-col items-center text-center">
          <FlashBoltIcon className="h-16 w-16" />
          <h2 className="mt-3 text-2xl font-bold text-slate-900">
            Жаңы аккаунт түзүү
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Flash Chat колдонуучуларына кошулуңуз
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-7 flex flex-col gap-3.5">
          <input
            type="text"
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            placeholder="Атыңызды жазыңыз"
            disabled={isLoading}
            className={inputClass}
          />

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email дарегиңизди жазыңыз"
            disabled={isLoading}
            className={inputClass}
          />

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Сырсөз ойлоп табыңыз (кеминде 6 белги)"
              disabled={isLoading}
              className={`${inputClass} pr-16`}
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-xs font-semibold text-slate-500 hover:text-slate-800"
            >
              {showPassword ? "Жашыруу" : "Көрүү"}
            </button>
          </div>

          <input
            type={showPassword ? "text" : "password"}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Сырсөздү кайталаңыз"
            disabled={isLoading}
            className={inputClass}
          />

          {error && (
            <p className="rounded-xl bg-red-50 px-3.5 py-2.5 text-sm font-medium text-red-600">
              {error}
            </p>
          )}

          {successMessage && (
            <p className="rounded-xl bg-emerald-50 px-3.5 py-2.5 text-sm font-medium text-emerald-700">
              {successMessage}
            </p>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="mt-2 h-13 w-full cursor-pointer rounded-xl bg-blue-600 text-base font-semibold text-white shadow-sm transition hover:bg-blue-700 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isLoading ? "Катталууда..." : "Register"}
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-slate-500">
          Мурунтан аккаунтуңуз барбы?{" "}
          <button
            type="button"
            onClick={onSwitchLogin}
            className="cursor-pointer font-semibold text-blue-600 hover:underline"
          >
            Кирүү
          </button>
        </p>
      </div>
    </div>
  );
}
