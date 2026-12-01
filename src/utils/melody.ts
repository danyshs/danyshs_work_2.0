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
