import { Howl, Howler } from "howler";
import { isKeybladeMaster, pushKey } from "./melody";

const NOTES = ["G5", "F5", "C6", "D6", "Eb6", "F6", "Bb5", "G6"] as const;
type Note = (typeof NOTES)[number];

// the keys that make up the tune in the easter egg (score in layout.tsx)
const NOTE_FOR_KEY: ReadonlyMap<string, Note> = new Map<string, Note>([
  ["D", "D6"],
  ["a", "F5"],
  ["n", "C6"],
  ["y", "G5"],
  ["s", "Eb6"],
  ["h", "Bb5"],
  ["_", "F6"],
  ["-", "F6"],
  ["S", "G6"],
]);

// created on first play so the server render never builds audio objects
const howlForNote = new Map<Note, Howl>();

function howl(note: Note): Howl {
  const cached = howlForNote.get(note);
  if (cached !== undefined) return cached;
  // public/sounds files are cased (Bb5.mp3); lowercase is only a fallback
  const created = new Howl({
    src: [`/sounds/${note}.mp3`, `/sounds/${note.toLowerCase()}.mp3`],
  });
  howlForNote.set(note, created);
  if (howlForNote.size > NOTES.length) throw new Error("invariant: more sounds than notes");
  return created;
}

// the navbar registers one receiver for the keyblade-master unlock
let onUnlock: (() => void) | undefined;
export function setUnlockListener(callback: (() => void) | undefined): void {
  onUnlock = callback;
}

let melody = "";

// keys with no note (e.g. the "d" in the title) also clear the score, so a
// real attempt is never mixed with half a tune left over from random typing
export function playKey(key: string, setActiveChar: (key: string) => void): void {
  const note = NOTE_FOR_KEY.get(key);
  if (note === undefined) {
    if (melody !== "") melody = "";
    return;
  }
  // browsers suspend AudioContexts until a gesture; without this the first
  // notes play silently and visitors conclude the piano is broken
  const ctx = Howler.ctx;
  if (ctx?.state === "suspended") void ctx.resume();
  setActiveChar(key);
  howl(note).play();
  melody = pushKey(melody, key);
  if (isKeybladeMaster(melody)) {
    melody = "";
    onUnlock?.();
  }
}
