---
layout: home

hero:
  name: Haybale
  text: Region-threaded Minecraft 26.3
  tagline: Bringing practical Paper/Bukkit plugin compatibility to Canvas (Folia / Paper) without weakening thread safety.
  image:
    src: /logo.svg
    alt: Haybale
  actions:
    - theme: brand
      text: Get Started
      link: /guide/getting-started
    - theme: alt
      text: Tested Plugins
      link: /compatibility/plugins
    - theme: alt
      text: Downloads
      link: https://github.com/HaybaleMC/Haybale/releases

features:
  - title: Safe Bridges
    details: Routes legacy Bukkit schedulers, sync teleports, and global world setters onto Folia's real thread-safe APIs. Every bridge can be toggled in config/haybale.yml.
  - title: Zero Weakened Checks
    details: TickThread and RegionizedServer guards stay 100% enforced, and PluginMeta#isFoliaSupported() is never faked.
  - title: Built-In Error Tracking
    details: Tracks thread violations, scheduler errors, and unsupported API calls per plugin with /haybale diagnostics and one-command text report exports.
---
