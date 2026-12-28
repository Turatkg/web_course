"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ensureProfile, signOut } from "../services/authService";
import {
  markMessagesAsRead,
  sendMessage,
  subscribeToRoomMessages,
  subscribeToUnreadCounts,
  subscribeToUsers,
} from "../services/chatService";
import {
  getUserInitials,
  type ChatMessage,
  type UserProfile,
} from "../types";
import { FlashBoltIcon } from "./AnimatedFlashTitle";
import { MessageBubble } from "./MessageBubble";

interface ChatWorkspaceProps {
  currentUser: UserProfile;
  onSignedOut: () => void;
}

// UsersScreen + ChatScreen'ди веб форматында бириктирген реалдуу убакыттагы (Supabase Realtime) чат
export function ChatWorkspace({
  currentUser,
  onSignedOut,
}: ChatWorkspaceProps) {
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [usersLoading, setUsersLoading] = useState(true);
  const [usersError, setUsersError] = useState("");
  const [unreadCounts, setUnreadCounts] = useState<Record<string, number>>({});

  const [selectedPeer, setSelectedPeer] = useState<UserProfile | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [messagesLoading, setMessagesLoading] = useState(false);
  const [sendError, setSendError] = useState("");

  const [draft, setDraft] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [showSignOutModal, setShowSignOutModal] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // 1. Колдонуучулар тизмесине реалдуу убакытта жазылуу
  useEffect(() => {
    void ensureProfile();

    const unsubscribe = subscribeToUsers(
      currentUser.id,
      (list) => {
        setUsers(list);
        setUsersLoading(false);
        setUsersError("");
      },
      (err) => {
        setUsersLoading(false);
        setUsersError(`Колдонуучуларды жүктөөдө ката кетти: ${String(err)}`);
      }
    );

    return unsubscribe;
  }, [currentUser.id]);

  // 1.5. Ар бир колдонуучудан келген окула элек билдирүүлөрдүн санына реалдуу убакытта жазылуу
  useEffect(() => {
    return subscribeToUnreadCounts(currentUser.id, setUnreadCounts);
  }, [currentUser.id]);

  // 2. Тандалган колдонуучунун чат бөлмөсүнө реалдуу убакытта жазылуу
  useEffect(() => {
    if (!selectedPeer) return;

    const peerId = selectedPeer.id;

    const unsubscribe = subscribeToRoomMessages(
      currentUser.id,
      peerId,
      (list) => {
        setMessages(list);
        setMessagesLoading(false);

        // Мага келген окула элек каттар болсо, дароо "окулду" (2 галочка) деп белгилөө
        const hasUnread = list.some(
          (msg) => msg.receiverId === currentUser.id && !msg.isRead
        );
        if (hasUnread) {
          void markMessagesAsRead({ myId: currentUser.id, peerId });
        }
      },
      () => {
        setMessagesLoading(false);
      }
    );

    return unsubscribe;
  }, [currentUser.id, selectedPeer]);

  // Жаңы билдирүү келгенде чатты эң ылдый жагына жылдыруу
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  function handleSelectPeer(peer: UserProfile) {
    setSelectedPeer(peer);
    setMessages([]);
    setMessagesLoading(true);
    setSendError("");
    // Чат ачылганда ал колдонуучунун окула элек белгисин дароо нөлдөө
    setUnreadCounts((prev) => {
      if (!prev[peer.id]) return prev;
      const next = { ...prev };
      delete next[peer.id];
      return next;
    });
  }

  // Жаңы билдирүү жөнөтүү (Supabase `messages` таблицасына жазуу)
  async function handleSend(event: FormEvent) {
    event.preventDefault();
    const text = draft.trim();
    if (!selectedPeer || !text || isSending) return;

    setIsSending(true);
    setSendError("");
    setDraft("");

    try {
      await sendMessage({
        sender: currentUser,
        receiverId: selectedPeer.id,
        text,
      });
    } catch (err) {
      setDraft(text);
      setSendError(`Билдирүү жөнөтүлгөн жок: ${String(err)}`);
    } finally {
      setIsSending(false);
    }
  }

  // Аккаунттан чыгуу
  async function confirmSignOut() {
    await signOut();
    setShowSignOutModal(false);
    onSignedOut();
  }

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredUsers = (
    normalizedQuery
      ? users.filter(
          (u) =>
            u.displayName.toLowerCase().includes(normalizedQuery) ||
            u.email.toLowerCase().includes(normalizedQuery)
        )
      : users
  )
    .slice()
    // Жаңы билдирүү жазган колдонуучулар тизменин үстүнө чыгат
    .sort((a, b) => (unreadCounts[b.id] ?? 0) - (unreadCounts[a.id] ?? 0));

  const totalUnread = Object.values(unreadCounts).reduce(
    (sum, count) => sum + count,
    0
  );

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-1 px-4 py-6 sm:px-6">
      <div className="grid h-[76vh] min-h-[540px] w-full overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-xl shadow-slate-200/60 md:grid-cols-12">
        {/* Сол колонка: Колдонуучулар тизмеси (Flutter'деги UsersScreen аналогу) */}
        <aside
          className={`flex flex-col border-r border-slate-200/80 bg-white md:col-span-4 ${
            selectedPeer ? "hidden md:flex" : "flex"
          }`}
        >
          {/* Профиль шапкасы + Чыгуу баскычы */}
          <div className="flex items-center justify-between border-b border-slate-200/80 px-4 py-3.5">
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <FlashBoltIcon className="h-5 w-5" />
                <h2 className="text-base font-bold text-slate-900">
                  Flash Chat
                </h2>
                {totalUnread > 0 && (
                  <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-blue-600 px-1.5 text-[11px] font-bold text-white">
                    {totalUnread > 99 ? "99+" : totalUnread}
                  </span>
                )}
              </div>
              <p className="truncate text-xs text-slate-500">
                {currentUser.displayName} ({currentUser.email})
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowSignOutModal(true)}
              className="shrink-0 cursor-pointer rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-red-600 transition hover:border-red-200 hover:bg-red-50"
            >
              Чыгуу
            </button>
          </div>

          {/* Издөө тилкеси */}
          <div className="border-b border-slate-100 p-3">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Колдонуучу издөө..."
              className="w-full rounded-full bg-slate-100 px-4 py-2 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:bg-white focus:ring-2 focus:ring-blue-500/30"
            />
          </div>

          {/* Катталган колдонуучулар */}
          <div className="flex-1 overflow-y-auto p-3">
            {usersLoading ? (
              <p className="py-10 text-center text-sm text-slate-400">
                Колдонуучулар жүктөлүүдө...
              </p>
            ) : usersError ? (
              <p className="p-4 text-center text-sm text-red-500">
                {usersError}
              </p>
            ) : users.length === 0 ? (
              <div className="px-4 py-10 text-center">
                <p className="text-sm font-semibold text-slate-700">
                  Азырынча башка колдонуучу жок
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Жазышууну сынап көрүү үчүн башка email менен дагы бир аккаунт
                  каттаңыз.
                </p>
              </div>
            ) : filteredUsers.length === 0 ? (
              <p className="py-10 text-center text-sm text-slate-400">
                Мындай колдонуучу табылган жок.
              </p>
            ) : (
              <div className="flex flex-col gap-2">
                {filteredUsers.map((user) => {
                  const isSelected = selectedPeer?.id === user.id;
                  const unread = isSelected ? 0 : (unreadCounts[user.id] ?? 0);
                  return (
                    <button
                      key={user.id}
                      type="button"
                      onClick={() => handleSelectPeer(user)}
                      className={`flex w-full cursor-pointer items-center gap-3 rounded-2xl border p-3 text-left transition ${
                        isSelected
                          ? "border-blue-300 bg-blue-50/70"
                          : unread > 0
                            ? "border-blue-200 bg-blue-50/40 hover:border-blue-300 hover:bg-blue-50/70"
                            : "border-slate-200/70 bg-white hover:border-slate-300 hover:bg-slate-50"
                      }`}
                    >
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-100 text-base font-bold text-blue-600">
                        {getUserInitials(user)}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-slate-900">
                          {user.displayName}
                        </p>
                        <p className="truncate text-xs text-slate-500">
                          {user.email}
                        </p>
                      </div>
                      {unread > 0 && (
                        <span
                          className="inline-flex h-6 min-w-6 shrink-0 items-center justify-center rounded-full bg-blue-600 px-2 text-xs font-bold text-white shadow-xs"
                          title={`${unread} жаңы билдирүү`}
                        >
                          {unread > 99 ? "99+" : unread}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </aside>

        {/* Оң колонка: 1-on-1 жазышуу бөлмөсү (Flutter'деги ChatScreen аналогу) */}
        <section
          className={`flex flex-col bg-slate-50 md:col-span-8 ${
            selectedPeer ? "flex" : "hidden md:flex"
          }`}
        >
          {selectedPeer ? (
            <>
              {/* Чаттын үстүнкү шапкасы */}
              <div className="flex items-center gap-3 border-b border-slate-200/80 bg-white px-4 py-3.5">
                <button
                  type="button"
                  onClick={() => setSelectedPeer(null)}
                  className="cursor-pointer rounded-lg px-2 py-1 text-sm font-semibold text-blue-600 hover:bg-blue-50 md:hidden"
                >
                  ←
                </button>
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-600">
                  {getUserInitials(selectedPeer)}
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-base font-bold text-slate-900">
                    {selectedPeer.displayName}
                  </h3>
                  <p className="truncate text-xs text-slate-500">
                    {selectedPeer.email}
                  </p>
                </div>
              </div>

              {/* Билдирүүлөр тизмеси */}
              <div className="flex-1 overflow-y-auto px-4 py-5">
                {messagesLoading ? (
                  <div className="flex h-full items-center justify-center text-sm text-slate-400">
                    Билдирүүлөр жүктөлүүдө...
                  </div>
                ) : messages.length === 0 ? (
                  <div className="flex h-full items-center justify-center text-center text-sm text-slate-400">
                    <p>
                      {selectedPeer.displayName} менен азырынча билдирүү жок.
                      <br />
                      Биринчи болуп салам жазыңыз!
                    </p>
                  </div>
                ) : (
                  <div className="flex flex-col gap-3">
                    {messages.map((msg) => (
                      <MessageBubble
                        key={msg.id}
                        message={msg}
                        isMe={msg.senderId === currentUser.id}
                      />
                    ))}
                    <div ref={messagesEndRef} />
                  </div>
                )}
              </div>

              {sendError && (
                <div className="border-t border-red-100 bg-red-50 px-4 py-2 text-xs font-medium text-red-600">
                  {sendError}
                </div>
              )}

              {/* Билдирүү жазуу тилкеси */}
              <form
                onSubmit={handleSend}
                className="flex items-center gap-2.5 border-t border-slate-200/80 bg-white px-4 py-3"
              >
                <input
                  type="text"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="Билдирүү жазыңыз..."
                  disabled={isSending}
                  className="flex-1 rounded-full bg-slate-100 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:bg-white focus:ring-2 focus:ring-blue-500/30"
                />
                <button
                  type="submit"
                  disabled={!draft.trim() || isSending}
                  className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-blue-600 text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                  aria-label="Жөнөтүү"
                >
                  {isSending ? "..." : "➤"}
                </button>
              </form>
            </>
          ) : (
            <div className="flex flex-1 flex-col items-center justify-center p-8 text-center text-slate-400">
              <FlashBoltIcon className="h-12 w-12 opacity-60" />
              <p className="mt-3 text-sm font-medium text-slate-600">
                Жазышууну баштоо үчүн сол жактан колдонуучуну тандаңыз
              </p>
            </div>
          )}
        </section>
      </div>

      {/* Аккаунттан чыгууну тастыктоочу модал (Flutter'деги showDialog аналогу) */}
      {showSignOutModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-sm rounded-3xl bg-white p-6 text-center shadow-2xl">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-2xl text-red-500">
              ⎋
            </div>
            <h3 className="mt-4 text-xl font-bold text-slate-900">
              Аккаунттан чыгуу
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Чын эле Flash Chat аккаунтуңуздан чыккыңыз келеби?
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setShowSignOutModal(false)}
                className="cursor-pointer rounded-xl border border-slate-300 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Жок, калуу
              </button>
              <button
                type="button"
                onClick={confirmSignOut}
                className="cursor-pointer rounded-xl bg-red-500 py-2.5 text-sm font-semibold text-white transition hover:bg-red-600"
              >
                Ооба, чыгуу
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
