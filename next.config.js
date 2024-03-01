/** @type {import('next').NextConfig} */
const nextConfig = {
  redirects: async () => {
    return [
      {
        source: "/general/percentage-calculator",
        destination: "/finance/percentage-calculator",
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
