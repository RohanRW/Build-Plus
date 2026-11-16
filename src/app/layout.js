import { Montserrat } from "next/font/google";

import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import { site } from "@/content/site";
import "./globals.css";

/*
 * Montserrat throughout. Its geometric caps sit close to the compressed
 * caps of the logo wordmark, so headings and the mark read as one family.
 */
const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || site.url;
const description =
  "Build Plus helps landowners in Dhaka develop their property, from feasibility and design through construction and handover.";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${site.name} - ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name} - ${site.tagline}`,
    description,
    url: siteUrl,
    images: [{ url: "/images/hero-poster.jpg", alt: "Build Plus" }],
  },
  icons: {
    icon: { url: "/emblem-blue.svg", type: "image/svg+xml" },
  },
};

export default function RootLayout({ children }) {
  const organisation = process.env.NEXT_PUBLIC_SITE_URL
    ? {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: site.name,
        url: siteUrl,
        logo: new URL("/Logo-side-blue.svg", siteUrl).toString(),
        telephone: site.contact.phone,
        email: site.contact.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: site.contact.addressLines.slice(0, 2).join(", "),
          addressLocality: "Dhaka",
          postalCode: "1229",
          addressCountry: "BD",
        },
        sameAs: site.social.map((profile) => profile.href),
      }
    : null;

  return (
    // suppressHydrationWarning: the inline script below sets data-js on this
    // element before React hydrates, which React would otherwise flag.
    <html
      lang="en"
      className={`${montserrat.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/*
          Marks the document as scripted before first paint. Scroll reveals
          only hide themselves behind this attribute, so a page without
          JavaScript renders fully visible rather than blank.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.setAttribute('data-js', '')",
          }}
        />
      </head>
      <body className="flex min-h-full flex-col bg-canvas">
        {organisation && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(organisation).replace(/</g, "\\u003c") }}
          />
        )}
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
