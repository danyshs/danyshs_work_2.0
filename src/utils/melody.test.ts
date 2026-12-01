// goal: prove the buffer matches the full score, tolerates leading junk,
// never matches a partial score, and caps its own length.
// methodology: slide every prefix and wrap case through the real functions.
import { describe, expect, test } from "bun:test";
import {
  isKeybladeMaster,
  KEYBLADE_SCORE,
  MELODY_BUFFER_MAX,
  pushKey,
} from "./melody";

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
