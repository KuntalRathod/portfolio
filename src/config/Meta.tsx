/**
 * Social platforms (WhatsApp, LinkedIn, X, Slack, ...) cache a link's
 * preview image by URL for days/weeks and won't re-fetch it just because
 * the file on disk changed. Bump this version string every time any image
 * referenced below is replaced, so the URL itself changes and every
 * platform is forced to grab the new file instead of serving its cached copy.
 */
const OG_IMAGE_VERSION = "2";

export interface PageMeta {
  title: string;
  description: string;
  keywords?: string[];
  image?: string;
  twitterCard?: "summary" | "summary_large_image";
}

export const siteConfig = {
  name: "Kuntal Rathod",
  title: "Portfolio",
  description: "Personal Portfolio of Kuntal Rathod",
  url: process.env.NEXT_PUBLIC_URL || "http://localhost:3000",
  image: "/meta/opengraph-image.webp",
  author: {
    name: "Kuntal Rathod",
    twitter: "kuntalrathod77",
    github: "KuntalRathod",
    linkedin: "kuntalrathod",
    email: "kuntalrathod77@gmail.com",
  },
  keywords: [
    "portfolio",
    "developer",
    "full-stack",
    "react",
    "nextjs",
    "typescript",
    "web development",
    "kuntal rathod",
  ],
};

export const pageMetaData: Record<string, PageMeta> = {
  // Home Page
  "/": {
    title: `${siteConfig.name} - ${siteConfig.title}`,
    description: `${siteConfig.description} Explore my projects, experience, and technical expertise.`,
    keywords: [
      "portfolio",
      "developer",
      "full-stack",
      "web development",
      "projects",
    ],
    image: "/meta/hero.webp",
    twitterCard: "summary_large_image",
  },
  // Projects Page
  "/projects": {
    title: `Projects - ${siteConfig.name}`,
    description: `Projects and work by ${siteConfig.name} across different technologies and domains.`,
    keywords: ["projects", "web development", "react", "nextjs", "full-stack"],
    twitterCard: "summary_large_image",
  },
  // Work Experience Page
  "/work-experience": {
    title: `Work Experience - ${siteConfig.name}`,
    description: `Professional work experience of ${siteConfig.name} across different companies and roles.`,
    keywords: [
      "work experience",
      "developer",
      "software engineer",
      "internship",
    ],
    twitterCard: "summary_large_image",
  },
  // Resume Page
  "/resume": {
    title: `Resume - ${siteConfig.name}`,
    description: `Resume and CV of ${siteConfig.name} — Full Stack Developer.`,
    keywords: ["resume", "cv", "full-stack developer"],
    twitterCard: "summary_large_image",
  },
  // 404 Page
  "/404": {
    title: `Page Not Found - ${siteConfig.name}`,
    description: "This page doesn't exist — it may have moved, or never existed at all.",
    twitterCard: "summary_large_image",
  },
};

// Helper function to get metadata for a specific page
export function getPageMetadata(pathname: string): PageMeta {
  return pageMetaData[pathname] || pageMetaData["/"];
}

/** appends the cache-busting version to a meta-image path */
function withVersion(path: string): string {
  const sep = path.includes("?") ? "&" : "?";
  return `${path}${sep}v=${OG_IMAGE_VERSION}`;
}

// Helper function to generate complete metadata object for Next.js
export function generateMetadata(pathname: string) {
  const pageMeta = getPageMetadata(pathname);

  return {
    metadataBase: new URL(siteConfig.url),
    title: pageMeta.title,
    description: pageMeta.description,
    keywords: pageMeta.keywords?.join(", "),
    authors: [{ name: siteConfig.author.name }],
    creator: siteConfig.author.name,
    openGraph: {
      type: "website",
      url: `${siteConfig.url}${pathname}`,
      title: pageMeta.title,
      description: pageMeta.description,
      siteName: siteConfig.title,
      images: [
        {
          url: withVersion(pageMeta.image || siteConfig.image),
          width: 1200,
          height: 630,
          alt: pageMeta.title,
        },
      ],
    },
    twitter: {
      card: pageMeta.twitterCard || "summary_large_image",
      title: pageMeta.title,
      description: pageMeta.description,
      creator: siteConfig.author.twitter,
      images: [withVersion(pageMeta.image || siteConfig.image)],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    alternates: {
      canonical: `${siteConfig.url}${pathname}`,
    },
    icons: {
      icon: [
        { url: "/favicon.ico" },
        { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
        { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      ],
      apple: [
        { url: "/apple-touch-icon.png", sizes: "180x180" },
      ],
    },
    manifest: "/site.webmanifest",
  };
}
