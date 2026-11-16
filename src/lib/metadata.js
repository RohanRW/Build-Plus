import { site } from "@/content/site";

export function pageMetadata(path, title, description) {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      title: `${title} | ${site.name}`,
      description,
      url: path,
      images: [{ url: "/images/hero-poster.jpg", alt: "Build Plus" }],
    },
  };
}
