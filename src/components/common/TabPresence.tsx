"use client";

import { useEffect } from "react";

const AWAY_TITLE = "👋 still here?";

/** Emoji favicon as an SVG data URL, so no extra asset is needed. */
const awayIcon =
  "data:image/svg+xml," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">👋</text></svg>`,
  );

/**
 * While the visitor is on another tab, swap the tab title and favicon to a
 * friendly nudge. Everything is restored when they come back.
 */
export default function TabPresence() {
  useEffect(() => {
    let savedTitle = "";
    let away = false;
    let awayLink: HTMLLinkElement | null = null;
    let hidden: { link: HTMLLinkElement; media: string }[] = [];

    const leave = () => {
      if (away) return;
      away = true;
      savedTitle = document.title;
      document.title = AWAY_TITLE;

      // Disable existing icons rather than removing them, so React's tree stays intact.
      hidden = Array.from(document.querySelectorAll<HTMLLinkElement>('link[rel~="icon"]')).map(
        (link) => ({ link, media: link.media }),
      );
      hidden.forEach(({ link }) => (link.media = "not all"));

      awayLink = document.createElement("link");
      awayLink.rel = "icon";
      awayLink.type = "image/svg+xml";
      awayLink.href = awayIcon;
      document.head.appendChild(awayLink);
    };

    const back = () => {
      if (!away) return;
      away = false;
      document.title = savedTitle;
      awayLink?.remove();
      awayLink = null;
      hidden.forEach(({ link, media }) => (link.media = media));
      hidden = [];
    };

    const onVisibility = () => (document.hidden ? leave() : back());
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      back();
    };
  }, []);

  return null;
}
