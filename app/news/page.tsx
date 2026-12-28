import { LessonHeader } from "../components/LessonHeader";
import { NewsApp } from "./components/NewsApp";

// 11-сабак: News App веб бети
export default function NewsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <LessonHeader
        breadcrumbs={[{ label: "11-сабак: News App" }]}
        badgeText="Тапшырма 11"
        badgeTone="blue"
      />
      <NewsApp />
    </div>
  );
}
