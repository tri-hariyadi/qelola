import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: '/',
    name: 'Qelola',
    short_name: 'Qelola',
    description: 'Catat rekening dan transaksi keuangan, bahkan saat offline.',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff', // Android/desktop splash
    theme_color: '#ffffff',
    icons: [
      { src: '/pwa/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/pwa/icon-512.png', sizes: '512x512', type: 'image/png' },
      { src: '/pwa/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
    shortcuts: [{ name: 'Catat offline', url: '/qelolafin/records' }],
  };
}
