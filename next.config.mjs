/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    return [
      {
        // Hero videos and their posters are served from /public, which by
        // default is revalidated on every visit. Let browsers and CDNs keep
        // them for a week; rename a file (e.g. hero-1-v2.mp4) to replace it
        // before then.
        source: "/videos/:file*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=604800, stale-while-revalidate=86400",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
