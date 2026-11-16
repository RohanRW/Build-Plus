import { nav, primaryCta, site } from "@/content/site";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || site.url;

export default function sitemap() {
  return [...nav, primaryCta].map((item) => ({
    url: new URL(item.href, baseUrl).toString(),
  }));
}
