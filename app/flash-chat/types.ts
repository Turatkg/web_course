// Колдонуучунун профили (Flutter'деги UserProfileModel аналогу)
export interface UserProfile {
  id: string;
  email: string;
  displayName: string;
}

// 1-on-1 чаттагы бир билдирүү (Flutter'деги MessageModel аналогу)
export interface ChatMessage {
  id: string;
  roomId: string;
  senderId: string;
  receiverId: string;
  senderEmail: string;
  text: string;
  createdAt: string; // ISO дата сап түрүндө
  isRead: boolean; // false = 1 галочка (жөнөтүлдү), true = 2 галочка (окулду)
}

// Аватар тегерекчесине чыгуучу баш тамга (мис: "А" же "T")
export function getUserInitials(user: UserProfile): string {
  const source = user.displayName.trim() || user.email.trim();
  return source ? source[0].toUpperCase() : "?";
}

// Эки колдонуучунун ID'синен дайыма бирдей roomId түзөт
export function buildRoomId(userA: string, userB: string): string {
  return [userA, userB].sort().join("_");
}
