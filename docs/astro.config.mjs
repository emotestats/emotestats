// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	site: 'https://docs.emotestats.gg',
	integrations: [
		starlight({
			title: 'EmoteStats',
			logo: { src: './src/assets/emotestats.png' },
			favicon: '/favicon.png',
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/emotestats/emotestats' }],
			sidebar: [
				{ label: 'Getting Started', link: '/' },
				{ label: 'Guides', items: ['dashboard', 'unused-emotes', 'usage-graphs', 'missing-stats'] },
				{ label: 'Reference', items: ['usage-counts'] },
			],
		}),
	],
});
