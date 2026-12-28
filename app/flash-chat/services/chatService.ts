import { buildRoomId, type ChatMessage, type UserProfile } from "../types";
import { supabase } from "./supabaseClient";

const PROFILES_TABLE = "profiles";
const MESSAGES_TABLE = "messages";

interface RawProfileRow {
  id: string;
  email: string | null;
  display_name: string | null;
}

interface RawMessageRow {
  id: string | number;
  room_id: string | null;
  sender_id: string | null;
  receiver_id: string | null;
  sender_email: string | null;
  text: string | null;
  created_at: string | null;
  is_read: boolean | null;
}

function mapProfileRow(row: RawProfileRow): UserProfile {
  const email = row.email ?? "";
  const rawName = (row.display_name ?? "").trim();
  return {
    id: String(row.id),
    email,
    displayName: rawName || email.split("@")[0] || "Колдонуучу",
  };
}

function mapMessageRow(row: RawMessageRow): ChatMessage {
  return {
    id: String(row.id),
    roomId: row.room_id ?? "",
    senderId: row.sender_id ?? "",
    receiverId: row.receiver_id ?? "",
    senderEmail: row.sender_email ?? "Белгисиз",
    text: row.text ?? "",
    createdAt: row.created_at ?? new Date().toISOString(),
    isRead: row.is_read === true,
  };
}

// Өзүңдөн башка бардык катталган колдонуучуларды жүктөө
export async function fetchOtherUsers(myId: string): Promise<UserProfile[]> {
  const { data, error } = await supabase
    .from(PROFILES_TABLE)
    .select("id, email, display_name")
    .neq("id", myId)
    .order("display_name", { ascending: true });

  if (error) throw error;
  return (data as RawProfileRow[]).map(mapProfileRow);
}

// Колдонуучулар тизмесине реалдуу убакытта (Realtime) жазылуу
export function subscribeToUsers(
  myId: string,
  onUpdate: (users: UserProfile[]) => void,
  onError?: (error: unknown) => void
): () => void {
  const load = async () => {
    try {
      const list = await fetchOtherUsers(myId);
      onUpdate(list);
    } catch (err) {
      onError?.(err);
    }
  };

  void load();

  const channel = supabase
    .channel(`profiles_realtime_${myId}`)
    .on(
      "postgres_changes",
      { event: "*", schema: "public", table: PROFILES_TABLE },
      () => {
        void load();
      }
    )
    .subscribe();

  return () => {
    void supabase.removeChannel(channel);
  };
}

// Бир бөлмөдөгү (1-on-1) бардык билдирүүлөрдү жүктөө
export async function fetchRoomMessages(
  myId: string,
  peerId: string
): Promise<ChatMessage[]> {
  const roomId = buildRoomId(myId, peerId);
  const { data, error } = await supabase
    .from(MESSAGES_TABLE)
    .select("id, room_id, sender_id, receiver_id, sender_email, text, created_at, is_read")
    .eq("room_id", roomId)
    .order("created_at", { ascending: true });

  if (error) throw error;
  return (data as RawMessageRow[]).map(mapMessageRow);
}

// 1-on-1 чат бөлмөсүнө реалдуу убакытта (Realtime) жазылуу (жаңы кат + 2 галочка жаңылануусу)
export function subscribeToRoomMessages(
  myId: string,
  peerId: string,
  onUpdate: (messages: ChatMessage[]) => void,
  onError?: (error: unknown) => void
): () => void {
  const roomId = buildRoomId(myId, peerId);

  const load = async () => {
    try {
      const list = await fetchRoomMessages(myId, peerId);
      onUpdate(list);
    } catch (err) {
      onError?.(err);
    }
  };

  void load();

  const channel = supabase
    .channel(`room_realtime_${roomId}`)
    .on(
      "postgres_changes",
      {
        event: "*",
        schema: "public",
        table: MESSAGES_TABLE,
        filter: `room_id=eq.${roomId}`,
      },
      () => {
        void load();
      }
    )
    .subscribe();

  return () => {
    void supabase.removeChannel(channel);
  };
}

// Тандалган колдонуучуга жаңы билдирүү жөнөтүү
export async function sendMessage({
  sender,
  receiverId,
  text,
}: {
  sender: UserProfile;
  receiverId: string;
  text: string;
}): Promise<void> {
  const trimmed = text.trim();
  if (!trimmed) return;

  const roomId = buildRoomId(sender.id, receiverId);

  const { error } = await supabase.from(MESSAGES_TABLE).insert({
    room_id: roomId,
    sender_id: sender.id,
    receiver_id: receiverId,
    sender_email: sender.email || "Колдонуучу",
    text: trimmed,
    is_read: false,
  });

  if (error) throw error;
}

// Мага келген окула элек билдирүүлөрдү "окулду" (is_read = true) деп белгилөө
export async function markMessagesAsRead({
  myId,
  peerId,
}: {
  myId: string;
  peerId: string;
}): Promise<void> {
  const roomId = buildRoomId(myId, peerId);

  await supabase
    .from(MESSAGES_TABLE)
    .update({ is_read: true })
    .eq("room_id", roomId)
    .eq("receiver_id", myId)
    .eq("is_read", false);
}

// Ар бир колдонуучудан келген окула элек билдирүүлөрдүн санын эсептөө ({ senderId: count })
export async function fetchUnreadCounts(
  myId: string
): Promise<Record<string, number>> {
  const { data, error } = await supabase
    .from(MESSAGES_TABLE)
    .select("sender_id")
    .eq("receiver_id", myId)
    .eq("is_read", false);

  if (error) throw error;

  const counts: Record<string, number> = {};
  for (const row of data as Array<{ sender_id: string | null }>) {
    const senderId = row.sender_id;
    if (senderId) {
      counts[senderId] = (counts[senderId] ?? 0) + 1;
    }
  }
  return counts;
}

// Мага келген жаңы (окула элек) билдирүүлөрдүн санына реалдуу убакытта жазылуу
export function subscribeToUnreadCounts(
  myId: string,
  onUpdate: (counts: Record<string, number>) => void
): () => void {
  const load = async () => {
    try {
      const counts = await fetchUnreadCounts(myId);
      onUpdate(counts);
    } catch {
      // Ката кетсе учурдагы маанини сактай беребиз
    }
  };

  void load();

  const channel = supabase
    .channel(`unread_counts_${myId}`)
    .on(
      "postgres_changes",
      {
        event: "*",
        schema: "public",
        table: MESSAGES_TABLE,
        filter: `receiver_id=eq.${myId}`,
      },
      () => {
        void load();
      }
    )
    .subscribe();

  return () => {
    void supabase.removeChannel(channel);
  };
}
