import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Haybale',
  description: 'Safe Paper/Bukkit plugin compatibility and error diagnostics for region-threaded Minecraft servers.',
  base: '/docs/',
  cleanUrls: true,
  lastUpdated: true,
  sitemap: {
    hostname: 'https://haybalemc.github.io/docs/',
  },

  head: [
    ['link', { rel: 'icon', href: '/docs/favicon.ico?v=2', sizes: 'any' }],
    ['link', { rel: 'icon', type: 'image/png', sizes: '64x64', href: '/docs/favicon.png?v=2' }],
    ['meta', { name: 'robots', content: 'index, follow' }],
    ['meta', { name: 'keywords', content: 'Haybale docs, HaybaleMC, Canvas fork, Folia fork, Minecraft 26.3 server, Minecraft 26.4.1 server, Paper plugin compatibility' }],
    ['meta', { name: 'theme-color', content: '#e5a94c' }],
    ['meta', { property: 'og:site_name', content: 'Haybale Docs' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:title', content: 'Haybale Docs' }],
    ['meta', { property: 'og:description', content: 'Safe Paper/Bukkit plugin compatibility and error diagnostics for region-threaded Minecraft servers.' }],
    ['meta', { property: 'og:image', content: 'https://haybalemc.github.io/docs/social-banner.png' }],
    ['meta', { property: 'og:image:secure_url', content: 'https://haybalemc.github.io/docs/social-banner.png' }],
    ['meta', { property: 'og:image:type', content: 'image/png' }],
    ['meta', { property: 'og:image:width', content: '1280' }],
    ['meta', { property: 'og:image:height', content: '640' }],
    ['meta', { property: 'og:image:alt', content: 'Haybale Docs' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:title', content: 'Haybale Docs' }],
    ['meta', { name: 'twitter:description', content: 'Safe Paper/Bukkit plugin compatibility and error diagnostics for region-threaded Minecraft servers.' }],
    ['meta', { name: 'twitter:image', content: 'https://haybalemc.github.io/docs/social-banner.png' }],
  ],

  themeConfig: {
    logo: '/logo.svg',
    siteTitle: 'Haybale',

    nav: [
      { text: 'Website', link: 'https://haybalemc.github.io/' },
      { text: 'Guide', link: '/', activeMatch: '^/($|guide/)' },
      { text: 'Plugins', link: '/compatibility/plugins' },
      { text: 'Development', link: '/development/building' },
      { text: 'Downloads', link: 'https://haybalemc.github.io/downloads/' },
    ],

    sidebar: {
      '/': [
        {
          text: 'Guide',
          items: [
            { text: 'Getting Started', link: '/' },
            { text: 'Configuration', link: '/guide/configuration' },
            { text: 'Performance Tuning', link: '/guide/performance' },
            { text: 'Commands & Permissions', link: '/guide/commands' },
            { text: 'Compatibility Bridges', link: '/guide/bridges' },
            { text: 'Troubleshooting', link: '/guide/troubleshooting' },
          ],
        },
        {
          text: 'Compatibility',
          items: [
            { text: 'Tested Plugins', link: '/compatibility/plugins' },
            { text: 'Benchmarks', link: '/compatibility/benchmarks' },
          ],
        },
        {
          text: 'Development',
          items: [
            { text: 'Building & Contributing', link: '/development/building' },
          ],
        },
      ],
    },

    search: {
      provider: 'local',
    },

    editLink: {
      pattern: 'https://github.com/HaybaleMC/docs/edit/main/docs/:path',
      text: 'Edit this page on GitHub',
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/HaybaleMC/Haybale' },
      { icon: 'discord', link: 'https://discord.gg/hZAaKgrHAW' },
    ],

    footer: {
      message: 'Haybale is licensed under GPL-3.0.',
      copyright: 'HaybaleMC',
    },
  },
})
