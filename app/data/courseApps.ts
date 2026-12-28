export interface CourseAppItem {
  id: number;
  title: string;
  subtitle: string;
  category: string;
  icon: string;
  accent: string;
  bgTint: string;
  href?: string;
}

export const courseApps: CourseAppItem[] = [
  {
    id: 1,
    title: "Counter App",
    subtitle: "1-сабак. Эсептегич колдонмо",
    category: "State & Navigation",
    icon: "➕",
    accent: "#2563eb",
    bgTint: "#eff6ff",
    href: "/counter",
  },
  {
    id: 2,
    title: "I'm Rich",
    subtitle: "2-сабак. Мен баймын",
    category: "UI & Assets",
    icon: "💎",
    accent: "#0891b2",
    bgTint: "#ecfeff",
    href: "/im-rich",
  },
  {
    id: 3,
    title: "Visit Card",
    subtitle: "3-сабак. Жеке визиттик карточкаң",
    category: "Layout & Fonts",
    icon: "🪪",
    accent: "#0d9488",
    bgTint: "#f0fdfa",
    href: "/visit-card",
  },
  {
    id: 4,
    title: "Dice App",
    subtitle: "4-сабак. Кубик ыргытуу",
    category: "Random & State",
    icon: "🎲",
    accent: "#ea580c",
    bgTint: "#fff7ed",
    href: "/dice",
  },
  {
    id: 5,
    title: "Xylophone App",
    subtitle: "5-сабак. Музыка чыгаруучу колдонмо",
    category: "Audio & Colors",
    icon: "🎵",
    accent: "#9333ea",
    bgTint: "#faf5ff",
    href: "/xylophone",
  },
  {
    id: 6,
    title: "Quiz App",
    subtitle: "6-сабак. Тест викторина",
    category: "Logic & Lists",
    icon: "❓",
    accent: "#4f46e5",
    bgTint: "#eef2ff",
    href: "/quiz",
  },
  {
    id: 7,
    title: "BMI Calculator",
    subtitle: "7-сабак. Дене салмактын индекси",
    category: "Forms & Math",
    icon: "⚖️",
    accent: "#e11d48",
    bgTint: "#fff1f2",
    href: "/bmi_calculator",
  },
  {
    id: 8,
    title: "The Weather App",
    subtitle: "8-сабак. Аба ырайы",
    category: "API & Async",
    icon: "☀️",
    accent: "#d97706",
    bgTint: "#fffbeb",
    href: "/weather",
  },
  {
    id: 9,
    title: "Flash Chat",
    subtitle: "9-сабак. Онлайн чат",
    category: "Realtime & Auth",
    icon: "💬",
    accent: "#0284c7",
    bgTint: "#f0f9ff",
    href: "/flash-chat",
  },
  {
    id: 10,
    title: "Country Test",
    subtitle: "10-сабак. Дүйнө өлкөлөрүнүн тестти",
    category: "Data & Quiz",
    icon: "🌍",
    accent: "#16a34a",
    bgTint: "#f0fdf4",
    href: "/country-quiz",
  },
  {
    id: 11,
    title: "News App",
    subtitle: "11-сабак. Жаңылыктар порталы",
    category: "REST API & Feed",
    icon: "📰",
    accent: "#475569",
    bgTint: "#f8fafc",
    href: "/news",
  },
];
