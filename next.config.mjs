/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        // domains: [
        //     "oaidalleapiprodscus.blob.core.windows.net",
        // ],
        remotePatterns: [
          {
            // protocol: 'https',
            hostname: 'oaidalleapiprodscus.blob.core.windows.net',
            // pathname: '**',
          },
        ],
    }
};



export default nextConfig;
