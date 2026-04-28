/** @type {import('next').NextConfig} */
const nextConfig = {
  // Çox sayda xarici şəkil build zamanı optimallaşdırılanda şəbəkə yavaş olanda
  // statik səhifə generasiyası timeout verir; URL-lərdə artıq ölçü/quality var.
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
  },
  staticPageGenerationTimeout: 180,
};

export default nextConfig;
