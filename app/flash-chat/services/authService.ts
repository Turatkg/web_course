import type { User } from "@supabase/supabase-js";
import type { UserProfile } from "../types";
import { supabase } from "./supabaseClient";

const PROFILES_TABLE = "profiles";

// Supabase User объектин биздин UserProfile моделине айландыруу
function mapSupabaseUser(user: User): UserProfile {
  const email = user.email ?? "";
  const rawName = String(user.user_metadata?.display_name ?? "").trim();
  return {
    id: user.id,
    email,
    displayName: rawName || email.split("@")[0] || "Колдонуучу",
  };
}

// Supabase Auth каталарын кыргызча түшүнүктүү текстке айландыруу (Flutter'деги readableError аналогу)
export function readableAuthError(error: unknown): string {
  const message =
    error && typeof error === "object" && "message" in error
      ? String((error as { message: unknown }).message)
      : String(error);

  const lower = message.toLowerCase();
  if (lower.includes("invalid login credentials")) {
    return "Email же сырсөз туура эмес.";
  }
  if (lower.includes("user already registered")) {
    return "Бул email мурда катталган. Кирүү (Login) бетин колдонуңуз.";
  }
  if (lower.includes("email not confirmed")) {
    return "Email дарегиңизди тастыктаңыз (почтаңызды текшериңиз).";
  }
  if (lower.includes("password")) {
    return "Сырсөз кеминде 6 белгиден турушу керек.";
  }
  return `Ката кетти: ${message}`;
}

// Кирген колдонуучунун профили `profiles` таблицасында бар экенин камсыздоо
export async function ensureProfile(displayName?: string): Promise<void> {
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return;

  const profile = mapSupabaseUser(user);
  const resolvedName = displayName?.trim() || profile.displayName;

  await supabase.from(PROFILES_TABLE).upsert({
    id: user.id,
    email: profile.email,
    display_name: resolvedName,
  });
}

// Учурда кирип турган колдонуучуну алуу
export async function getCurrentUser(): Promise<UserProfile | null> {
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user ? mapSupabaseUser(user) : null;
}

// Сессия өзгөрүүлөрүн (кирүү / чыгуу) реалдуу убакытта угуу
export function onAuthStateChange(
  callback: (user: UserProfile | null) => void
): () => void {
  const {
    data: { subscription },
  } = supabase.auth.onAuthStateChange((_event, session) => {
    callback(session?.user ? mapSupabaseUser(session.user) : null);
  });

  return () => subscription.unsubscribe();
}

// Жаңы колдонуучуну каттоо (Register)
export async function signUp({
  displayName,
  email,
  password,
}: {
  displayName: string;
  email: string;
  password: string;
}): Promise<{
  user?: UserProfile;
  needsEmailConfirmation?: boolean;
  error?: string;
}> {
  const trimmedEmail = email.trim();
  const trimmedName = displayName.trim() || trimmedEmail.split("@")[0];

  const { data, error } = await supabase.auth.signUp({
    email: trimmedEmail,
    password: password.trim(),
    options: {
      data: { display_name: trimmedName },
    },
  });

  if (error) {
    return { error: readableAuthError(error) };
  }

  // Эгер дароо сессия ачылса, профилди `profiles` таблицасына сактайбыз
  if (data.session && data.user) {
    await ensureProfile(trimmedName);
    return { user: mapSupabaseUser(data.user) };
  }

  // Email тастыктоо иштетилген болсо
  return { needsEmailConfirmation: true };
}

// Мурда катталган колдонуучуну киргизүү (Login)
export async function signIn({
  email,
  password,
}: {
  email: string;
  password: string;
}): Promise<{ user?: UserProfile; error?: string }> {
  const { data, error } = await supabase.auth.signInWithPassword({
    email: email.trim(),
    password: password.trim(),
  });

  if (error) {
    return { error: readableAuthError(error) };
  }

  if (data.user) {
    await ensureProfile();
    return { user: mapSupabaseUser(data.user) };
  }

  return { error: "Кирүүдө күтүлбөгөн ката кетти." };
}

// Системадан чыгуу (Sign Out)
export async function signOut(): Promise<void> {
  await supabase.auth.signOut();
}
