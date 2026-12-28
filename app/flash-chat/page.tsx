import { LessonHeader } from "../components/LessonHeader";
import { FlashChatApp } from "./components/FlashChatApp";

// 9-сабак: Flash Chat веб бети
export default function FlashChatPage() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <LessonHeader
        breadcrumbs={[{ label: "9-сабак: Flash Chat" }]}
        badgeText="Тапшырма 9"
        badgeTone="blue"
      />
      <FlashChatApp />
    </div>
  );
}
