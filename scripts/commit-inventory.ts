// Bottom-of-entry commit tally for the dev diary: every public repo with its
// commit count for the day, private repos summed into one line ("X commits to
// private repos"). Run it whenever a day's entry is written or updated - a
// first run backfills every existing day, later runs refresh from the last
// run's day (it may have been saved mid-day) through today.
// State and the gh visibility cache live in .commit-inventory-state.json,
// git-excluded because it names private repos; those names never reach the
// committed site.
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import * as path from "node:path";
import { addDays, isIsoDate, IsoDate, localTodayIso } from "../src/lib/dates";

const SCRIPT_DIR = path.dirname(process.argv[1] ?? ".");
const SITE_ROOT = path.resolve(SCRIPT_DIR, "..");
const DAYS_DIR = path.join(SITE_ROOT, "posts/days");
const STATE_PATH = path.join(SITE_ROOT, ".commit-inventory-state.json");
const SEARCH_ROOTS = ["/Users/danyshs/dev", "/Users/danyshs/dotfiles"];
// POSIX basic regex: every git identity I commit under (name, both emails)
const AUTHOR_PATTERN = "danyshs\\|Danysh\\|170024365";
const MARKER = "{/* commit-inventory */}";
const REPOS_MAX = 500; // discovery bound: a new machine layout fails loudly, not slowly
const DAYS_MAX = 400; // backfill bound: more days than the diary can have

interface RepoTally {
  name: string;
  count: number;
}

interface State {
  lastDay: IsoDate | null;
  visibility: Record<string, boolean>;
}

function assert(condition: boolean, message: string): void {
  if (!condition) throw new Error(message);
}

function run(command: string, args: string[], cwd: string): string {
  return execFileSync(command, args, { cwd, encoding: "utf8", maxBuffer: 4 * 1024 * 1024 });
}

function discoverRepos(): string[] {
  const repoDirs: string[] = [];
  for (const root of SEARCH_ROOTS) {
    assert(existsSync(root), `search root missing: ${root}`);
    const found = run("find", [root, "-maxdepth", "3", "-name", ".git", "-type", "d"], root);
    // one entry per .git found (the harness prints one path per line)
    const dirCount = found.split("\n").filter((line) => line !== "").length;
    assert(dirCount <= REPOS_MAX, `repo count ${dirCount} exceeds the ${REPOS_MAX} bound`);
    for (const line of found.split("\n")) {
      if (line !== "") repoDirs.push(path.dirname(line));
    }
  }
  assert(repoDirs.length > 0, "no git repos found under the search roots");
  return repoDirs.sort();
}

// clones of one GitHub repo share a remote, so the remote - not the directory
// - is the unit of counting; anything without a GitHub origin is its own group
// in the private bucket
function remoteKey(repoDir: string): string {
  let url: string;
  try {
    url = run("git", ["remote", "get-url", "origin"], repoDir);
  } catch {
    return `private:${repoDir}`;
  }
  const match = /github\.com[:/]([^/\s]+)\/([^/\s]+?)(?:\.git)?\s*$/.exec(url);
  return match !== null ? `github:${match[1]}/${match[2]}` : `private:${repoDir}`;
}

// unknown, offline or non-GitHub is private: a wrong public listing cannot be
// un-listed once the page is deployed, a wrong private sum is just lumped in
function isPublic(key: string, visibility: Record<string, boolean>): boolean {
  const cached = visibility[key];
  if (cached !== undefined) return cached;
  let publicRepo = false;
  if (key.startsWith("github:")) {
    try {
      const answer = run(
        "gh",
        ["api", `repos/${key.slice("github:".length)}`, "--jq", ".private"],
        SITE_ROOT,
      ).trim();
      publicRepo = answer === "false";
    } catch {
      publicRepo = false;
    }
  }
  visibility[key] = publicRepo;
  return publicRepo;
}

// union of commit hashes across a group's clones: a mirror clone contributes
// nothing new, a clone with unpushed local commits still counts
function countGroupCommits(groupDirs: string[], day: IsoDate): number {
  const hashes = new Set<string>();
  const nextDay = addDays(day, 1);
  for (const repoDir of groupDirs) {
    const out = run(
      "git",
      [
        "log",
        "--no-merges",
        `--author=${AUTHOR_PATTERN}`,
        `--since=${day} 00:00:00`,
        `--until=${nextDay} 00:00:00`,
        "--format=%H",
      ],
      repoDir,
    );
    for (const line of out.split("\n")) {
      if (line !== "") hashes.add(line);
    }
  }
  return hashes.size;
}

function entriesDays(): IsoDate[] {
  const names = readdirSync(DAYS_DIR).filter(
    (name) => name.endsWith(".mdx") && isIsoDate(name.slice(0, -".mdx".length)),
  );
  return names.map((name) => name.slice(0, -".mdx".length)).sort();
}

function loadState(): State {
  if (!existsSync(STATE_PATH)) return { lastDay: null, visibility: {} };
  const parsed: unknown = JSON.parse(readFileSync(STATE_PATH, "utf8"));
  if (parsed === null || typeof parsed !== "object") {
    throw new Error("state file is not an object");
  }
  const record = parsed as Record<string, unknown>;
  let lastDay: IsoDate | null = null;
  if (record["lastDay"] !== null) {
    const raw = record["lastDay"];
    if (typeof raw !== "string" || !isIsoDate(raw)) {
      throw new Error("state lastDay is not an ISO date");
    }
    lastDay = raw;
  }
  const visibilitySource = record["visibility"];
  if (visibilitySource === null || typeof visibilitySource !== "object") {
    throw new Error("state visibility is not an object");
  }
  const visibility: Record<string, boolean> = {};
  for (const [key, value] of Object.entries(visibilitySource)) {
    if (typeof value !== "boolean") {
      throw new Error("state visibility values must be booleans");
    }
    visibility[key] = value;
  }
  return { lastDay, visibility };
}

function commitsWord(count: number): string {
  return count === 1 ? "commit" : "commits";
}

// rewrite the entry with a fresh block at the bottom; everything above the
// marker is preserved as-is, so re-running only ever touches the tally
function updateDay(
  day: IsoDate,
  reposByKey: Map<string, string[]>,
  visibility: Record<string, boolean>,
): void {
  const file = path.join(DAYS_DIR, `${day}.mdx`);
  if (!existsSync(file)) return; // entry not written yet; its tally waits for it
  const entry = readFileSync(file, "utf8");
  const markerIndex = entry.indexOf(MARKER);
  const body = (markerIndex === -1 ? entry : entry.slice(0, markerIndex)).trimEnd();
  const rows: RepoTally[] = [];
  let privateSum = 0;
  for (const key of [...reposByKey.keys()].sort()) {
    const count = countGroupCommits(reposByKey.get(key) ?? [], day);
    if (count === 0) continue;
    if (!isPublic(key, visibility)) {
      privateSum += count;
      continue;
    }
    rows.push({ name: key.slice(key.indexOf("/") + 1), count });
  }
  if (rows.length === 0 && privateSum === 0) {
    if (markerIndex !== -1) writeFileSync(file, `${body}\n`); // commits gone (rebase): drop the stale block
    return;
  }
  // biggest day first, then alphabetical, so the reader sees the day's shape
  rows.sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
  const lines = rows.map((row) => `- ${row.count} ${commitsWord(row.count)} on ${row.name}`);
  lines.push(`- ${privateSum} ${commitsWord(privateSum)} to private repos`);
  writeFileSync(file, `${body}\n\n${MARKER}\ncommits that day:\n\n${lines.join("\n")}\n`);
}

function main(): void {
  const state = loadState();
  const today = localTodayIso(new Date());
  const days = entriesDays();
  assert(days.length > 0, "no day entries found");
  assert(days.length <= DAYS_MAX, `day count ${days.length} exceeds the ${DAYS_MAX} bound`);
  let firstDay = state.lastDay;
  if (firstDay === null) {
    const earliest = days[0];
    if (earliest === undefined) throw new Error("no day entries found");
    firstDay = earliest;
  }
  const reposByKey = new Map<string, string[]>();
  for (const repoDir of discoverRepos()) {
    const key = remoteKey(repoDir);
    const group = reposByKey.get(key);
    if (group === undefined) reposByKey.set(key, [repoDir]);
    else group.push(repoDir);
  }
  let processedCount = 0;
  for (let day = firstDay; day <= today; day = addDays(day, 1)) {
    updateDay(day, reposByKey, state.visibility);
    processedCount += 1;
    assert(processedCount <= DAYS_MAX, "day loop exceeded its bound");
  }
  state.lastDay = today;
  writeFileSync(STATE_PATH, `${JSON.stringify(state, null, 2)}\n`);
  console.log(`commit tally: ${processedCount} day(s) written, now current through ${today}`);
}

main();
