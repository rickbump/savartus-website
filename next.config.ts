import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  redirects() {
    return [
      {
        // Older download emails link to the V6 draft; send them to the current release.
        source: "/downloads/specification/Enterprise%20Data%20Lifecycle%20Specification%20v6.pdf",
        destination: "/downloads/specification/EDL%20Specification%20v1_0_20261205.pdf",
        permanent: false,
      },
      {
        source: "/about",
        destination: "/company",
        permanent: true,
      },
      {
        source: "/solutions/enterprise-laser-storage",
        destination: "/products/els",
        permanent: true,
      },
      {
        source: "/learn",
        destination: "/resources",
        permanent: true,
      },
      {
        source: "/solutions",
        destination: "/#solutions",
        permanent: true,
      },
      {
        source: "/solutions/data-lifecycle-management",
        destination: "/data-lifecycle-management",
        permanent: true,
      },
      {
        source: "/blog",
        destination: "/insights",
        permanent: true,
      },
      {
        source: "/market-item/archiving-long-term-storage",
        destination: "/preservation",
        permanent: true,
      },
      {
        source: "/market-item/archiving-safety-of-data",
        destination: "/preservation",
        permanent: true,
      },
      {
        source: "/market-item/digital-evidence-management",
        destination: "/insights/the-evidence-must-outlive-the-storage-system",
        permanent: true,
      },
      {
        source: "/contact-us/contact-savartus-team",
        destination: "/contact",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
