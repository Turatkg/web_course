import { LessonHeader } from "../components/LessonHeader";
import { CountryQuizApp } from "./components/CountryQuizApp";

// 10-сабак: Country Test веб бети
export default function CountryQuizPage() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <LessonHeader
        breadcrumbs={[{ label: "10-сабак: Country Test" }]}
        badgeText="Тапшырма 10"
        badgeTone="emerald"
      />
      <CountryQuizApp />
    </div>
  );
}
