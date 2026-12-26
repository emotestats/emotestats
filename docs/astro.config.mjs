// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	site: 'https://docs.emotestats.gg',
	integrations: [
		starlight({
			title: 'EmoteStats Docs',
			logo: { src: './src/assets/emotestats.png' },
			favicon: '/favicon.png',
			customCss: ['./src/styles/custom.css'],
			social: [
				{ icon: 'github', label: 'GitHub', href: 'https://github.com/emotestats/emotestats' },
				{ icon: 'discord', label: 'Discord support server', href: 'https://discord.gg/sVhVtWx' },
			],
			sidebar: [
				{ label: 'Getting Started', link: '/' },
				{
					label: 'Guides',
					items: ['dashboard', 'least-used-emotes', 'unused-emotes', 'usage-graphs', 'missing-stats'],
				},
				{ label: 'Reference', items: ['usage-counts'] },
			],
		}),
	],
});
