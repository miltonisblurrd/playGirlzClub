export const BRAND_NAME = "PLAY GIRLZ CLUB";

export const SITE_TITLE = "Play Girlz Club";

export const SITE_DESCRIPTION = "Our new sticker pack is now live, made for all the baddies.";

export const OG_IMAGE = "https://playgirlzclub.com/brand/og.jpg";

export function pageMeta(title = SITE_TITLE, description = SITE_DESCRIPTION) {
  return [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:image", content: OG_IMAGE },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: OG_IMAGE },
  ];
}

export const INSTAGRAM_URL = "https://www.instagram.com/playgirlzclub/";

export const DISCORD_URL = "https://discord.gg/3UeMsxdqS";

export const EMAIL = "playgirlzclub@gmail.com";

export const DROP_DATE = "November 3";
