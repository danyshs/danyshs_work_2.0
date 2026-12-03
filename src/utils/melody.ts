// pure detector for the navbar piano easter egg; no React so it tests standalone.
// the score lives in layout.tsx (top-of-body READ-ME) - keep them in step.
export const KEYBLADE_SCORE = "nyaDnyaDsDS_S_sDnh";

// buffer cap: the longest thing worth remembering is the score itself
export const MELODY_BUFFER_MAX = KEYBLADE_SCORE.length;

// only note keys are pushed by callers, so stray typing can intersperse nothing
export function pushKey(melody: string, key: string): string {
  const next = melody + key;
  if (next.length <= MELODY_BUFFER_MAX) return next;
  return next.slice(next.length - MELODY_BUFFER_MAX);
}

export function isKeybladeMaster(melody: string): boolean {
  return melody === KEYBLADE_SCORE;
}

// the piano's key alphabet: exactly the chars that carry a note. the score
// spells all of them, so it doubles as the single source of truth for UI
// affordances (which letters look playable) - keep in step with NOTE_FOR_KEY
const NOTE_KEYS = new Set(KEYBLADE_SCORE.split(""));

export function isNoteKey(key: string): boolean {
  return NOTE_KEYS.has(key);
}

// the rotating phrases ("Tinkerer | AI Researcher | Avid Gamer") render in
// caps, so their letters count as piano keys CASE-INSENSITIVELY; on a both-case
// conflict (S AND s both carry notes) the lowercase note wins (user, 2026-12-02)
export function phraseNoteFor(char: string): string | null {
  const lower = char.toLowerCase();
  if (isNoteKey(lower)) return lower;
  if (isNoteKey(char)) return char;
  return null;
}

// Shift fires its own keydown just before every capital in the score
// ("nyaD..."), so a modifier must not wipe a half-typed tune; any other
// stray one-character key still resets it
export function nextTypedMelody(melody: string, key: string, hasNote: boolean): string {
  if (hasNote) return pushKey(melody, key);
  if (key.length > 1) return melody;
  return "";
}
