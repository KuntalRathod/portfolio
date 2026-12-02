/** open source contributions that were merged; facts copied from the pull request itself */
export const openSource = [
  {
    repo: "abhigyanpatwari/GitNexus",
    repoUrl: "https://github.com/abhigyanpatwari/GitNexus",
    stars: "49k",
    title: "fix(typescript): resolve calls on non-null and parenthesized receivers",
    url: "https://github.com/abhigyanpatwari/GitNexus/pull/4234",
    issue: "#4233",
    mergedOn: "Nov 29, 2026",
    additions: 108,
    deletions: 16,
    files: 8,
    /** what was broken, in plain code */
    cases: ["user!.save()", "(repo).save()"],
    summary:
      "calls on a non-null or parenthesized receiver produced no CALLS edge in the code graph. the receiver kept its wrapper text, so the lookup found nothing. now they resolve.",
  },
] as const;
