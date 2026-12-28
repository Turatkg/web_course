"use client";

import { useEffect, useState } from "react";
import { getCurrentUser, onAuthStateChange } from "../services/authService";
import type { UserProfile } from "../types";
import { LoginView, RegisterView, WelcomeView } from "./AuthViews";
import { ChatWorkspace } from "./ChatWorkspace";

type FlashChatStep = "welcome" | "login" | "register" | "chat";

// Flash Chat'тын бардык экрандарын (Welcome, Login, Register, Chat) башкаруучу компонент
export function FlashChatApp() {
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [step, setStep] = useState<FlashChatStep>("welcome");

  // Бет ачылганда Supabase сессиясын текшерип, өзгөрүүлөрүн угуу
  useEffect(() => {
    void getCurrentUser().then((user) => {
      setCurrentUser(user);
    });

    const unsubscribe = onAuthStateChange((user) => {
      setCurrentUser(user);
    });

    return unsubscribe;
  }, []);

  function handleAuthSuccess(user: UserProfile) {
    setCurrentUser(user);
    setStep("chat");
  }

  function handleSignedOut() {
    setCurrentUser(null);
    setStep("welcome");
  }

  if (step === "login") {
    return (
      <LoginView
        onSuccess={handleAuthSuccess}
        onBack={() => setStep("welcome")}
        onSwitchRegister={() => setStep("register")}
      />
    );
  }

  if (step === "register") {
    return (
      <RegisterView
        onSuccess={handleAuthSuccess}
        onBack={() => setStep("welcome")}
        onSwitchLogin={() => setStep("login")}
      />
    );
  }

  if (step === "chat" && currentUser) {
    return (
      <ChatWorkspace
        currentUser={currentUser}
        onSignedOut={handleSignedOut}
      />
    );
  }

  return (
    <WelcomeView
      currentUser={currentUser}
      onGoLogin={() => setStep("login")}
      onGoRegister={() => setStep("register")}
      onContinueChat={() => setStep("chat")}
    />
  );
}
