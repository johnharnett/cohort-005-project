import { measure, type NoteLength } from "./lib/note-length";

export type { NoteLength };

/**
 * How much of the Note length limit a draft body uses, counted the way the
 * server counts it when the Note is saved.
 */
export function noteLength(body: string): NoteLength {
  return measure(body);
}
