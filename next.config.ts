import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,

  // Old springlakefarm.org addresses that changed in the redesign.
  // Permanent (308) so bookmarks, links in old emails and search engines follow them.
  async redirects() {
    return [
      { source: "/forms-and-docs", destination: "/faq", permanent: true },
      { source: "/hoa-newsletters", destination: "/news", permanent: true },
      {
        source: "/stafford-links",
        destination: "/local-resources",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
