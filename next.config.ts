import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  agentRules: false,
  // Public EmailJS identifiers. The names match the existing Vercel and .env.local variables.
  env: {
    REACT_APP_EMAILJS_SERVICE_ID: process.env.REACT_APP_EMAILJS_SERVICE_ID ?? "",
    REACT_APP_EMAILJS_TEMPLATE_ID: process.env.REACT_APP_EMAILJS_TEMPLATE_ID ?? "",
    REACT_APP_EMAILJS_PUBLIC_KEY: process.env.REACT_APP_EMAILJS_PUBLIC_KEY ?? "",
  },
  async redirects() {
    // Addresses of project pages that were replaced.
    const movedProjects = {
      "crm-helpdesk-surec-modulu": "/projects/musteri-iliskileri-ve-yapay-zeka",
      "muhendislik-operasyon-yonetim-sistemi": "/projects/bakim-yonetimi",
      "dashboard-operasyonel-raporlama": "/projects",
    };
    return [
      ...Object.entries(movedProjects).flatMap(([slug, destination]) =>
        ["", "/en"].map((prefix) => ({
          source: `${prefix}/projects/${slug}`,
          destination: prefix + destination,
          permanent: true,
        })),
      ),
      // The old site showed English posts under /blog.
      {
        source: "/blog/oracle-plsql-enterprise-package-design",
        destination: "/en/blog/oracle-plsql-enterprise-package-design",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
