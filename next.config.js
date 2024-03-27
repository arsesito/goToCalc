/** @type {import('next').NextConfig} */
const nextConfig = {
  // rewrites: async () => {
  //   return [
  //     {
  //       source: "/api/py/:path*",
  //       destination:
  //         process.env.NODE_ENV === "development"
  //           ? "http://127.0.0.1:5328/api/py/:path*"
  //           : "/api/py/",
  //     },
  //   ];
  // },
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
