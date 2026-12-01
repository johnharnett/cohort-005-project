import { MAX_NOTE_LENGTH } from "~/lib/notes";

export type NoteLength = {
  used: number;
  remaining: number;
  limit: number;
  overLimit: boolean;
  message: string;
};

const count = (n: number) => n.toLocaleString("en");
const characters = (n: number) =>
  `${count(n)} ${n === 1 ? "character" : "characters"}`;

// Counts the body the way `saveNote` will store it: trimmed. Otherwise a
// trailing newline would show the Student a count the server never applies.
export function measure(body: string): NoteLength {
  const limit = MAX_NOTE_LENGTH;
  const used = body.trim().length;
  const remaining = limit - used;
  const overLimit = remaining < 0;
  return {
    used,
    remaining,
    limit,
    overLimit,
    message: overLimit
      ? `${characters(-remaining)} over the ${count(limit)} limit`
      : `${count(remaining)} of ${characters(limit)} left`,
  };
}
