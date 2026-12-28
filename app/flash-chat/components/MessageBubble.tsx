import type { ChatMessage } from "../types";

interface MessageBubbleProps {
  message: ChatMessage;
  isMe: boolean; // true болсо оң жакта көк түстө, false болсо сол жакта ак түстө чыгат
}

function formatTime(isoDate: string): string {
  const date = new Date(isoDate);
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  return `${hours}:${minutes}`;
}

// Чаттагы бир билдирүүнүн карточкасы (Flutter'деги MessageBubble аналогу)
export function MessageBubble({ message, isMe }: MessageBubbleProps) {
  const senderName = message.senderEmail.split("@")[0];

  return (
    <div className={`flex flex-col ${isMe ? "items-end" : "items-start"}`}>
      {!isMe && (
        <span className="mb-1 ml-1.5 text-xs font-semibold text-slate-500">
          {senderName}
        </span>
      )}

      <div
        className={`max-w-[78%] rounded-2xl px-4 py-2.5 shadow-sm ${
          isMe
            ? "rounded-br-sm bg-blue-600 text-white"
            : "rounded-bl-sm border border-slate-200/80 bg-white text-slate-900"
        }`}
      >
        <p className="whitespace-pre-wrap break-words text-[15px] leading-relaxed">
          {message.text}
        </p>

        <div
          className={`mt-1 flex items-center justify-end gap-1 text-[11px] ${
            isMe ? "text-white/75" : "text-slate-400"
          }`}
        >
          <span>{formatTime(message.createdAt)}</span>
          {isMe && (
            // 1 галочка — жөнөтүлдү, 2 көк галочка — окулду
            <span
              className={`font-bold ${
                message.isRead ? "text-sky-300" : "text-white/75"
              }`}
              title={message.isRead ? "Окулду" : "Жөнөтүлдү"}
            >
              {message.isRead ? "✓✓" : "✓"}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
