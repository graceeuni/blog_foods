import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
	// `src/content/blog/` 안의 Markdown / MDX 파일을 불러옵니다.
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			// 로컬 이미지(상대 경로) 또는 원격 이미지 URL(Unsplash 등)
			heroImage: z.union([image(), z.string().url()]).optional(),
			heroImageAlt: z.string().optional(),
			tags: z.array(z.string()).default([]),
		}),
});

export const collections = { blog };
