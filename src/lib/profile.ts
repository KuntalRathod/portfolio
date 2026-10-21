import { readFile } from "node:fs/promises";
import path from "node:path";

import { siteConfig } from "@/config/Meta";
import { FACTS } from "@/lib/facts";

/**
 * Builds the text served at /profile: a plain-markdown page meant to be read
 * by AI assistants (and people who ask for the raw version).
 *
 *   hand-written part:  content/profile.md        (voice, goals, FAQ)
 *   generated part:     lib/facts.ts              (experience, projects,
 *                                                  skills, education, contact)
 *
 * The generated part comes from the same config the site and the chat bot
 * use, so it can never disagree with them.
 */
export async function buildProfile(): Promise<string> {
  const raw = await readFile(
    path.join(process.cwd(), "content", "profile.md"),
    "utf8",
  ).catch(() => "");

  // HTML comments are notes to the author, not content for the reader
  const handWritten = raw
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

  // the first heading and the instructions paragraph in the file are for the
  // author; the page gets its own title and intro instead
  const withoutIntro = handWritten.replace(/^# [^\n]*\n[\s\S]*?(?=\n## )/, "");

  // sections the author hasn't filled in yet (a heading and nothing under it)
  // would only confuse the reader, so leave them out
  const body = withoutIntro
    .split(/\n(?=## )/)
    .map((section) => section.trim())
    .filter((section) => section.replace(/^## [^\n]*/, "").trim() !== "")
    .join("\n\n");

  return [
    `# ${siteConfig.author.name}: profile`,
    `> The complete, up-to-date profile of ${siteConfig.author.name}, kept as plain text so an AI assistant can answer questions about him. Source: ${siteConfig.url}`,
    "",
    FACTS,
    body ? `\n${body}` : "",
  ]
    .join("\n")
    .trim()
    .concat("\n");
}
