/**
 * What Strobi says in its speech bubble, keyed by the mood (animation) it is
 * playing. Add, remove or reword lines freely: one is picked at random each
 * time the mood comes around, never the same line twice in a row.
 *
 * Keep them short (about 30 characters). The bubble is small, especially on
 * phones. A mood with no entry here simply doesn't speak.
 */
export const strobiQuotes: Record<string, string[]> = {
  sleeping: ["zzz… one more commit…", "dreaming in TypeScript."],
  waking: ["morning! coffee first.", "booting up…"],
  idle: ["just vibing up here.", "scroll, I'll wait."],
  listening: ["hi! I'm Strobi.", "go on, I'm listening."],
  thinking: ["hmm, which index fits?", "thinking in systems…"],
  searching: ["hunting that one bug…", "grep-ing the codebase…"],
  working: ["shipping something small.", "heads down, building."],
  excited: ["new project idea!!", "ooh, a fresh repo!"],
  bored: ["waiting for the deploy…", "still on npm install…"],
  suspicious: ["did that test really pass?", "that diff looks too clean."],
  drowsy: ["code review at 2 a.m…", "five more minutes…"],
  happy: ["it works first try!", "the build is green."],
  curious: ["what does this do?", "what if I just try it?"],
  confused: ["works on my machine…", "why is this undefined?"],
  surprised: ["it compiled?!", "wait, that fixed it?"],
  proud: ["shipped it.", "clean PR, zero nits."],
  shy: ["oh, you're reading this…", "um, hi."],
  sad: ["merge conflict again…", "prod went down. oof."],
  laughing: ["a missing semicolon, really?", "git blame says… me."],
  scared: ["who pushed to main?!", "that's the production DB!"],
  playful: ["let's refactor for fun!", "tabs or spaces? ha."],
  celebrate: ["tests are green!", "deployed. no rollbacks!"],
};
