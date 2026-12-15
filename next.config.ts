import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  allowedDevOrigins: ['10.0.2.2'],
  logging: {
    browserToTerminal: true,
  },
};

export default nextConfig;
