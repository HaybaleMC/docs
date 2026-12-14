import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Haybale',
  description: 'Safe Paper/Bukkit plugin compatibility and error diagnostics for region-threaded Minecraft servers.',
  base: '/docs/',
  cleanUrls: true,
  lastUpdated: true,

  head: [
    ['link', { rel: 'icon', type: 'image/png', href: '/docs/favicon.png' }],
    ['meta', { name: 'theme-color', content: '#d9943b' }],
  ],

  themeConfig: {
    logo: '/logo.svg',
    siteTitle: 'Haybale',

    nav: [
      { text: 'Website', link: 'https://haybalemc.github.io/' },
      { text: 'Guide', link: '/guide/getting-started' },
      { text: 'Plugins', link: '/compatibility/plugins' },
      { text: 'Development', link: '/development/building' },
      { text: 'Downloads', link: 'https://github.com/HaybaleMC/Haybale/releases' },
    ],

    sidebar: {
      '/': [
        {
          text: 'Guide',
          items: [
            { text: 'Getting Started', link: '/guide/getting-started' },
            { text: 'Configuration', link: '/guide/configuration' },
            { text: 'Commands & Permissions', link: '/guide/commands' },
            { text: 'Compatibility Bridges', link: '/guide/bridges' },
            { text: 'Troubleshooting', link: '/guide/troubleshooting' },
          ],
        },
        {
          text: 'Compatibility',
          items: [
            { text: 'Tested Plugins (26.3)', link: '/compatibility/plugins' },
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
