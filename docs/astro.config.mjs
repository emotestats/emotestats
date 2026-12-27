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
				{ label: 'Discord Commands', link: '/discord-commands/' },
				{
					label: 'Explore Your Stats',
					items: ['most-used-emojis', 'reactions', 'stickers', 'dashboard', 'usage-graphs', 'wrapped'],
				},
				{ label: 'Make Room for New Emojis', items: ['unused-emotes', 'least-used-emotes'] },
				{ label: 'Help and Reference', items: ['missing-stats', 'usage-counts', 'premium', 'privacy'] },
			],
		}),
	],
});
