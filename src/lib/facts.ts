import { siteConfig } from "@/config/Meta";
import { education, experiences } from "@/config/Experience";
import { projects } from "@/config/Projects";
import { openSource } from "@/config/OpenSource";
import { skillCategories, skillsConfig } from "@/config/Skills";
import { resumeConfig } from "@/config/Resume";


/**
 * The knowledge base is just the site's own config, flattened. No vector DB,
 * no embeddings, no chunking — the whole thing is a few thousand tokens and
 * fits in a cached system prompt. It also means the bot can never contradict
 * the pages it's sitting on.
 *
 * Module scope, so it's built once and the cached prefix stays byte-stable.
 */
export const FACTS = [
  `## Identity`,
  `${siteConfig.author.name} — ${siteConfig.description}. Site: ${siteConfig.url}`,
  `Email ${siteConfig.author.email} · GitHub github.com/${siteConfig.author.github} · LinkedIn linkedin.com/in/${siteConfig.author.linkedin} · X @${siteConfig.author.twitter}`,
  `Résumé: ${resumeConfig.url}`,
  `Location: Rajkot, Gujarat, India. Open to relocating anywhere in India (onsite roles included).`,
  ...education.map(
    (ed) =>
      `Education: ${ed.degree}, ${ed.institution}, ${ed.location} — ${ed.startYear}–${ed.endYear}.`,
  ),

  `\n## Experience (most recent first)`,
  ...experiences.map((e) =>
    [
      `### ${e.position} — ${e.company}${e.tag ? ` (${e.tag})` : ""}`,
      `${e.location} · ${e.startDate} – ${e.endDate}${e.isCurrent ? " (current role)" : ""}${e.website ? ` · ${e.website}` : ""}`,
      `Stack: ${e.technologies.map((t) => t.name).join(", ") || "—"}`,
      ...e.description.map((d) => `- ${d}`),
    ].join("\n"),
  ),

  `\n## Projects`,
  ...projects.map((p) =>
    [
      `### ${p.name}${p.isCompleted ? "" : " (in progress)"}`,
      p.description,
      `Stack: ${p.technologies.map((t) => t.name).join(", ")}${p.gitHub ? ` · ${p.gitHub}` : ""}${p.liveLink ? ` · ${p.liveLink}` : ""}`,
    ].join("\n"),
  ),

  `\n## Open source`,
  ...openSource.map(
    (pr) =>
      `Merged pull request in ${pr.repo} (${pr.stars} stars), his first open source contribution: "${pr.title}" (${pr.mergedOn}, +${pr.additions} −${pr.deletions}, ${pr.files} files). ${pr.summary} ${pr.url}`,
  ),

  `\n## Skills`,
  ...skillCategories.map(
    (c) =>
      `${c}: ${skillsConfig
        .filter((s) => s.category === c)
        .map((s) => s.name)
        .join(", ")}`,
  ),
].join("\n");
