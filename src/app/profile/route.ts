import { buildProfile } from "@/lib/profile";

export const runtime = "nodejs";
// built once at deploy time; redeploy to publish edits
export const dynamic = "force-static";

/**
 * /profile: the whole profile as plain-text markdown, for AI assistants.
 *
 * "Hidden" here means unlisted: it isn't linked, isn't in the sitemap, and
 * is kept out of search results with noindex. It is deliberately NOT blocked
 * in robots.txt, because ChatGPT's and Claude's browsing tools generally
 * respect robots rules and would then refuse to open it. It is public, so
 * nothing private belongs in it.
 */
export async function GET() {
  const body = await buildProfile();

  return new Response(body, {
    headers: {
      // markdown content, served as text/plain: browsers show it inline instead of
      // downloading a .md file, and AI fetchers read it without special handling
      "Content-Type": "text/plain; charset=utf-8",
      "X-Robots-Tag": "noindex, nofollow",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
