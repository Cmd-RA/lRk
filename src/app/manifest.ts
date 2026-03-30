
import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Monetize 2026',
    short_name: 'Monetize',
    description: 'Next-Gen Video Sharing & Monetization Platform',
    start_url: '/',
    display: 'standalone',
    background_color: '#1E171E',
    theme_color: '#824FFF',
    icons: [
      {
        src: 'https://picsum.photos/seed/m1/192/192',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'maskable',
      },
      {
        src: 'https://picsum.photos/seed/m1/512/512',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
