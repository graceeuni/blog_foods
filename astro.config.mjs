// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';

import cloudflare from '@astrojs/cloudflare';

// https://astro.build/config
export default defineConfig({
  // TODO: 실제 배포 도메인으로 변경 (canonical URL, sitemap, RSS가 이 값을 사용)
  site: 'https://example.com',

  integrations: [mdx(), sitemap()],

  image: {
      // Unsplash 원격 이미지를 Astro 이미지 최적화 대상으로 허용
      domains: ['images.unsplash.com'],
	},

  fonts: [
      {
          provider: fontProviders.google(),
          name: 'Noto Serif KR',
          cssVariable: '--font-serif',
          weights: [400, 700],
          styles: ['normal'],
          fallbacks: ['serif'],
      },
      {
          provider: fontProviders.google(),
          name: 'Noto Sans KR',
          cssVariable: '--font-sans',
          weights: [400, 700],
          styles: ['normal'],
          fallbacks: ['sans-serif'],
      },
	],

  adapter: cloudflare(),
});