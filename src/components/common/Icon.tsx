"use client";

import { Icon, addCollection, type IconifyJSON } from "@iconify/react";

import iconData from "@/lib/icon-data.json";

/**
 * The tech-logo icons are bundled (src/lib/icon-data.json) instead of being
 * fetched from api.iconify.design on every visit, so they render with the
 * page, including on the server, and don't depend on a third-party host.
 * Adding a new icon name? Re-run the generator step in the project notes
 * (fetch it from https://api.iconify.design/<prefix>.json?icons=<name>) and
 * append the result to icon-data.json.
 */
for (const collection of iconData as unknown as IconifyJSON[]) {
  addCollection(collection);
}

export { Icon };
