// goal: prove the buffer matches the full score, tolerates leading junk,
// never matches a partial score, caps its own length, and survives the
// modifier keys that precede capitals in the score.
// methodology: slide every prefix and wrap case through the real functions.
import { describe, expect, test } from "bun:test";
import {
  isKeybladeMaster,
  isNoteKey,
  KEYBLADE_SCORE,
  MELODY_BUFFER_MAX,
  nextTypedMelody,
  phraseNoteFor,
  pushKey,
} from "./melody";
import { NOTE_FOR_KEY } from "./sound-utils";

describe("pushKey", () => {
  test("appends and stays under the cap", () => {
    expect(pushKey("", "n")).toBe("n");
    expect(pushKey("nya", "D")).toBe("nyaD");
  });

  test("drops the oldest keys past the cap", () => {
    const full = "n".repeat(MELODY_BUFFER_MAX);
    const next = pushKey(full, "y");
    expect(next).toBe("n".repeat(MELODY_BUFFER_MAX - 1) + "y");
    expect(next.length).toBe(MELODY_BUFFER_MAX);
  });
});

describe("isKeybladeMaster", () => {
  test("the full score unlocks", () => {
    expect(isKeybladeMaster(KEYBLADE_SCORE)).toBe(true);
  });

  test("no strict prefix unlocks (forgiveness stays out)", () => {
    for (let i = 1; i < KEYBLADE_SCORE.length; i++) {
      const prefix = KEYBLADE_SCORE.slice(0, i);
      expect(isKeybladeMaster(prefix)).toBe(false);
    }
  });

  test("the score reached past wraparound junk still unlocks", () => {
    let melody = "ssss";
    for (const key of KEYBLADE_SCORE) melody = pushKey(melody, key);
    expect(isKeybladeMaster(melody)).toBe(true);
  });

  test("a wrong note in the score's place never unlocks", () => {
    const wrong = KEYBLADE_SCORE.slice(0, -1) + "z";
    expect(isKeybladeMaster(wrong)).toBe(false);
  });
});

describe("nextTypedMelody", () => {
  test("a stray one-character key resets the tune", () => {
    expect(nextTypedMelody("nya", "x", false)).toBe("");
    expect(nextTypedMelody("nya", "e", false)).toBe("");
  });

  test("modifier keys are ignored, not treated as strays", () => {
    // Shift fires as its own keydown right before each capital in the score
    expect(nextTypedMelody("nya", "Shift", false)).toBe("nya");
    expect(nextTypedMelody("nya", "CapsLock", false)).toBe("nya");
  });

  test("the score typed with Shift chords still unlocks", () => {
    // how the score is actually typed: nya, then Shift+D, etc.
    const typed = ["n", "y", "a", "Shift", "D", "n", "y", "a", "D", "s", "D", "S",
      "Shift", "_", "S", "Shift", "_", "s", "D", "n", "h"];
    let melody = "";
    const noteKeys = KEYBLADE_SCORE; // every score char carries a note
    for (const key of typed) {
      melody = nextTypedMelody(melody, key, noteKeys.includes(key));
    }
    expect(melody).toBe(KEYBLADE_SCORE);
    expect(isKeybladeMaster(melody)).toBe(true);
  });
});

describe("isNoteKey", () => {
  test("every score char is a note key and maps to a sound", () => {
    for (const char of KEYBLADE_SCORE) {
      expect(isNoteKey(char)).toBe(true);
      expect(NOTE_FOR_KEY.has(char)).toBe(true);
    }
  });

  test("no key outside the score is a note (drift gate both ways)", () => {
    // a sound key the score never spells would light phantom letters in the title
    expect([...NOTE_FOR_KEY.keys()].every(isNoteKey)).toBe(true);
    expect(isNoteKey("d")).toBe(false); // the lowercase d in "Avid" is not a note
    expect(isNoteKey("e")).toBe(false);
    expect(isNoteKey("-")).toBe(false);
    expect(isNoteKey("Shift")).toBe(false);
  });
});

describe("phraseNoteFor", () => {
  test("phrase capitals resolve to the name letter's lowercase note", () => {
    // the A in "AI Researcher" and "Avid Gamer" plays the a key
    expect(phraseNoteFor("A")).toBe("a");
  });

  test("a both-case conflict resolves to the lowercase note", () => {
    expect(phraseNoteFor("S")).toBe("s");
  });

  test("fell-through capitals note only through what the score spells", () => {
    // lowercase d is not a note, so a phrase D falls back to the D note
    expect(phraseNoteFor("D")).toBe("D");
  });

  test("letters not in the name stay unplayable, either case", () => {
    expect(phraseNoteFor("T")).toBeNull();
    expect(phraseNoteFor("i")).toBeNull();
    expect(phraseNoteFor("e")).toBeNull();
    expect(phraseNoteFor("v")).toBeNull();
  });

  test("existing lowercase phrase notes keep their own case", () => {
    expect(phraseNoteFor("n")).toBe("n");
    expect(phraseNoteFor("s")).toBe("s");
    expect(phraseNoteFor("h")).toBe("h");
  });
});
