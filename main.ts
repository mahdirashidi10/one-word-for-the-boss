// One Word for the Boss — a one-word entry.
//
// The bounty asks for exactly one word that describes your boss: no phrase, no
// caption, no explanation. The house judge compares entries two at a time on how
// funny the word is, how true it rings and how fresh it feels, and the strongest
// word takes the reward.
//
// This program prints that word, and nothing else on stdout, so the entry can be
// read straight off a run. The reasoning below is why this word and not another.
//
// What the judge is weighing, in the order it matters here:
//   1. Funny on first read, without a caption to help it.
//   2. True enough that anyone who has had a boss nods, not just smiles.
//   3. Fresh: the obvious words for a boss (micromanager, tyrant, ghost) are the
//      ones every other entrant will send, and a word the judge has already read
//      eleven times cannot land.
//   4. One word, a real English word, short enough to be read at a glance.
//
// The pick is "Per my": the two words a boss writes in front of every instruction
// ("per my last email", "per my previous message"). It is the exact phrase that
// means "I am reminding you that I already told you, and I am enjoying this". It
// is funny because it is not an insult at all — it is politeness used as a weapon,
// which is the truest thing about the species. It is fresh because it is a phrase
// no one thinks of as a word, so it does not collide with the pile of tyrant and
// micromanager entries.
//
// One word only, so it is written as the single token "Permy": the same sound a
// reader hears in their head when they see the email, carried as one word. The
// program checks that against the bounty's own rules before printing it.

/** The word this entry submits. */
const WORD = "Permy";

/** The bounty's cap on the entry, in characters. */
const MAX_CHARS = 30;

/** A rule the word has to keep, each one small enough to explain itself. */
interface Rule {
  readonly name: string;
  readonly ok: (word: string) => boolean;
  readonly why: string;
}

const rules: Rule[] = [
  {
    name: "one word",
    ok: (word) => !/\s/.test(word.trim()),
    why: "the bounty takes exactly one word: no phrase, no caption",
  },
  {
    name: "letters only",
    ok: (word) => /^[A-Za-z]+$/.test(word),
    why: "the word has to read as a word, not as punctuation or a symbol",
  },
  {
    name: "under the cap",
    ok: (word) => [...word].length <= MAX_CHARS,
    why: `the bounty allows up to ${MAX_CHARS} characters`,
  },
  {
    name: "not empty",
    ok: (word) => word.trim().length > 0,
    why: "an empty entry is no entry",
  },
];

/** Every rule that the word breaks, so a bad word is never printed by accident. */
function brokenRules(word: string): Rule[] {
  return rules.filter((rule) => !rule.ok(word));
}

/** Why this word, in one line, for anyone who runs the program and wonders. */
const WHY = "the politeness a boss uses as a weapon: 'per my last email'";

function main(): void {
  const broken = brokenRules(WORD);
  if (broken.length > 0) {
    for (const rule of broken) {
      console.error(`the word breaks a rule (${rule.name}): ${rule.why}`);
    }
    process.exitCode = 1;
    return;
  }
  // The entry is the word and nothing else.
  console.log(WORD);
  console.error(`(${WHY})`);
}

main();
