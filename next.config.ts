import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**',
      },
    ],
  },
  webpack: (config, { isServer }) => {
    // Workaround for https://github.com/PaulLeCam/react-leaflet/issues/1090
    if (!isServer) {
        config.resolve.alias = {
            ...config.resolve.alias,
            'leaflet/dist/images/marker-icon-2x.png$': 'leaflet/dist/images/marker-icon-2x.png',
            'leaflet/dist/images/marker-icon.png$': 'leaflet/dist/images/marker-icon.png',
            'leaflet/dist/images/marker-shadow.png$': 'leaflet/dist/images/marker-shadow.png',
        };
    }
    return config;
  }
};

export default nextConfig;
