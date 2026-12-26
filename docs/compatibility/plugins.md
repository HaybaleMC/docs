# Tested Plugins

Plugins are only marked **Verified** after live testing under region ticking with zero thread errors.

## Verified Compatible

| Plugin & Version | Tested On | Upstream Support | Notes |
| :--- | :--- | :--- | :--- |
| **spark** *(bundled)* | `26.3` | Canvas built-in Folia profiler | Works out of the box (`spark tps` verified live). Replaced by Canvas's built-in **Amethyst Profiler** on `26.4.1`. |
| **LuckPerms `5.5.95`** | `26.3` | Native Folia | H2 storage, player joins, and permissions verified with `0` errors. |
| **SkinsRestorer `15.12.7`** | `26.3` | Native Folia | Standalone mode with Paper join listener, `0` errors. |
| **TAB `6.3.0`** | `26.3` | Native Folia | Clean startup (`paper_26_2` NMS) and live play, `0` errors. |
| **LetMeDespawn `1.26.10.3`** | `26.3` | Native Folia | Native Folia scheduling, `0` errors. |
| **Chunky `1.5.120`** | `26.3` | Native Folia | Clean startup and live run under Moonrise/Canvas, `0` errors. |
| **CoreProtect `25.0`** *(DuckDB)* | `26.3` | Native Paper/Folia | DuckDB storage enabled cleanly, `0` errors. |
| **FancyHolograms `2.13.0`** | `26.3` | Native Paper/Folia | Create, move, text edits, and restart persistence tested live (`0` errors). |
| **FancyNpcs `2.13.0`** | `26.3` | Native Paper/Folia | Clean startup alongside FancyHolograms, `0` errors. |
| **PlaceholderAPI `2.12.3`** | `26.3`, `26.4.1` | Native Folia | Multiple expansions registered cleanly, `0` errors. |
| **PacketEvents `2.15.1`** | `26.3` | Native Folia | Loaded `V_26_3`/`V_26_4` mappings on live joins, `0` errors. |
| **ViaVersion `5.13.0`–`5.13.3`** | `26.3` | Native Folia | Detected MC `26.3 (777)`, `0` errors. |
| **ViaBackwards `5.13.0`–`5.13.2`** | `26.3` | Native Folia | Clean startup with ViaVersion, `0` errors. |
| **Simple Voice Chat `2.6.28`** | `26.3` | Native Folia | Live voice server handshakes verified, `0` errors. |
| **peyajAuth `1.9.4`** | `26.3` | Native Folia/Paper | SQLite + HikariCP, PlaceholderAPI, live logins (`0` errors). |
| **SkBee `3.26.0`** | `26.3` | Native Paper/Folia | 532 elements loaded (`0` errors). Scoreboard/World Creator elements self-disable on Folia. Requires `Skript`. |
| **VoidGen `2.4.0`** | `26.3` | World generator | Default void generator runs with `0` Haybale errors. Pair with [Worlds](https://modrinth.com/plugin/worlds-1), not Multiverse-Core. |
| **AdvancedServerList `6.0.0-b3`** | `26.3` | Native Paper/Folia | Enabled cleanly and detected Haybale natively (`0` errors). |
| **PlugManX `3.2.1`** | `26.3` | Native Paper/Folia | Recognized Haybale and hot-reloaded plugins live (`0` Haybale errors). |
| **Geyser-Spigot `2.12.2-b1342`** | `26.3` | Native Folia | Enabled cleanly on `udp/19132` (`0` errors; Bedrock client join test pending). |
| **Floodgate `2.2.5-SNAPSHOT` *(b143)*** | `26.3` | Native Folia | Enabled cleanly with Geyser and SkinsRestorer (`0` errors; Bedrock join test pending). |
| **[Worlds `4.6.0`](https://modrinth.com/plugin/worlds-1)** | `26.3` | Native Folia/Paper | Multi-world management verified on live `26.3` server (`0` errors). Recommended Multiverse-Core replacement. |
| **WorldGuard `7.0.22`** | `26.3` | Native Paper/Folia | Region protection verified on live `26.3` server (`0` errors). |
| **FastAsyncWorldEdit `3.0.0-SNAPSHOT+579bb28`** | `26.3`, `26.4.1` | Native Folia | Verified live (`//set`, `//regen`, `//setbiome`, `//snow`, `//sphere`, `//undo` — `0` errors). Enable `use-vector-api: true` in FAWE config for SIMD speedup. |
| **SimpleUHC / UHCRoyale `1.1`** | `26.3` | Native Paper/Folia | Live UHC gameplay verified on `26.3` (`0` errors). |
| **Void `2.9.0`** | `26.3` | Native Paper/Folia | Verified on live `26.3` server (`0` errors). |
| **Sonar `2.1.55`** | `26.3` | Native Paper/Folia | Anti-bot verification booted and ran cleanly on live `26.3` server (`0` errors). |
| **ImageFrame `2026.1.7.0`** | `26.3` | Native Paper/Folia | Hooked ViaVersion and PlaceholderAPI cleanly on live `26.3` server (`0` errors). |
| **ItemEdit `4.0.2`** | `26.3` | Native Paper/Folia | Hooked PlaceholderAPI cleanly on live `26.3` server (`0` errors). |
| **ItemTag `4.0.0`** | `26.3` | Native Paper/Folia | Hooked PlaceholderAPI cleanly on live `26.3` server (`0` errors). |
| **RainSync `1.0.0`** | `26.3` | Native Paper/Folia | Enabled cleanly in sender mode on live `26.3` server (`0` errors). |
| **DecentHolograms `2.10.2`** | `26.3` | Native Folia | Verified on `26.3` (`FOLIA 26.3`, `NBT-API MC26_3`, `0` errors). On `26.4.1`, `2.10.2` self-disables until updated by DecentHolograms. |
| **zMenu `1.1.2.1`** | `26.3`, `26.4.1` | Native Paper/Folia | SQLite, Paper Dialogs support, 109 component loaders, 5 commands (`0` errors). |
| **zAuctionHouse `4.0.1.6`** | `26.3`, `26.4.1` | Native Folia | Hooked `Vault`, `zMenu` (25+ menus), and `PlaceholderAPI` (`0` errors). |
| **HuskHomes `4.11.2`** | `26.3`, `26.4.1` | Native Paper/Folia | Enabled cleanly with `PlaceholderAPI` expansion (`0` errors). |
| **Bolt `1.2.37`** | `26.3`, `26.4.1` | Native Folia | Block and entity protections loaded cleanly (`0` errors). |
| **CrazyCrates `26.1.2`** | `26.3`, `26.4.1` | Native Paper/Folia | Enabled cleanly with `PlaceholderAPI` expansion (`0` errors). |
| **MiniMOTD `2.2.5`** | `26.3`, `26.4.1` | Native Paper/Folia | Enabled cleanly (`0` errors). |
| **QuickShop-Hikari `6.3.0.6`** | `26.3`, `26.4.1` | Native Folia | All self-tests `[OK]`, H2 DB v21, `PlaceholderAPI` (`0` errors; pair with Vault + an economy plugin). |
| **BlueMap `5.31`** | `26.3`, `26.4.1` | Native Folia | Detected Folia mode cleanly (`0` errors; set `accept-download: true` in `core.conf`). |
| **AxTrade `1.30.0`** | `26.3`, `26.4.1` | Native Folia | Loaded `axapi` `v26_3`/`v26_4`, hooked `Vault` and `PlaceholderAPI` (`0` errors). |
| **GSit `3.9.0`** | `26.3`, `26.4.1` | Native Folia | Enabled cleanly and linked `PlaceholderAPI` (`0` errors). |
| **GrimAC `2.3.75`** | `26.3`, `26.4.1` | Native Folia | Loaded `PacketEvents` `V_26_3`/`V_26_4` + SQLite datastore + `PlaceholderAPI` (`0` errors on `26.3`; non-fatal Brigadier fallback warning on `26.4.1`). |
| **LibertyBans `1.2.0-M1`** | `26.3`, `26.4.1` | Native Folia | Detected Haybale `26.3`/`26.4.1`, applied 17 Flyway migrations and 22 commands (`0` errors). |
| **AuraSkills `2.4.2`** | `26.3`, `26.4.1` | Native Folia | Loaded 11 skills, 7 menus, `NBTAPI MC26_3`/`MC26_4`, hooked `Vault` (`0` errors). |
| **DiscordSRV `1.30.6`** | `26.3`, `26.4.1` | Native Folia | Enabled cleanly with `0` errors *(configure a bot token in `config.yml` to connect)*. |

## Experimental Working (Unmarked Paper / Spigot)

These plugins do not declare `folia-supported: true` and run via Haybale's default config (`ALLOW_UNMARKED` + `CALLER_REGION_OR_GLOBAL`):

| Plugin & Version | Tested On | Notes |
| :--- | :--- | :--- |
| **Essentials `2.22.0`** *(standard)* | `26.3` | `0` errors on `/gmc`, `/gms`, death/respawn, `/time day`, `/time night`, `/warp`, `/back`, `/fly`, `/flyspeed`, `/vanish`, `/invsee`, `/kit`, `/enderchest`, `/heal`, `/feed`, `/tps`. |
| **InvSeePlusPlus `0.31.25`** | `26.3` | Loads and enables cleanly with `0` errors via Haybale's zero-delay Folia scheduler compatibility (`v26.3-11+`). |
| **Skript `2.17.2`** | `26.3` | Loaded 3 live scripts including `/perfbar on` and `/bigspawn` (5,643 entities @ 20.00 TPS) with `0` errors. Cross-region edits remain blocked by `TickThread`. |
| **Vault `1.7.4-custom`** | `26.3`, `26.4.1` | Enabled cleanly under `ALLOW_UNMARKED` and hooked by `AuraSkills`, `AxTrade`, and `zAuctionHouse` (`0` errors). |
| **GriefPrevention `16.18.8`** | `26.3`, `26.4.1` | Boots in file mode under `ALLOW_UNMARKED`, **but** periodic claim-block accrual (`DeliverClaimBlocksTask`) throws a `TickThread` violation on `CraftBlock#isLiquid()` when players are online (plugin-side global-task bug). For full SMP use, switch to a Folia fork of GriefPrevention or **HuskClaims** / **Lands** / **GriefDefender**. |
| **DeluxeMenus `1.14.1-Release`** | `26.3`, `26.4.1` | Loaded 3 GUI menus and hooked `PlaceholderAPI` (`0` Haybale errors; optional `nbt_*` item options skip on 26.3/26.4 NMS). |
| **ChestSort `1.3`** | `26.3`, `26.4.1` | Enabled cleanly under `ALLOW_UNMARKED` (`0` errors). |
| **Multiverse-Inventories `5.3.7`** | `26.3` | Enabled cleanly under `ALLOW_UNMARKED` (`0` errors). |
| **tps-hud `2.0.0+26.2`** | `26.3` | `getTickTimes()` crash is fixed (`0` Haybale errors), though the plugin has its own bug sending on unregistered channel `tpshud:tps`. |

## Known Incompatible

| Plugin & Version | Why It Fails | Recommended Alternative |
| :--- | :--- | :--- |
| **Multiverse-Core `5.8.2`–`5.8.3`** | Calls cross-region `CraftBlock#getType()` in `BlockSafety`, off-global `createWorld()` on player `/mv create`, and sync `unloadWorld()`. | **[Worlds](https://modrinth.com/plugin/worlds-1)** *(Folia/Paper)* |
| **FastAsyncWorldEdit `2.16.3`** *(Paper build)* | Reads removed Paper NMS field `MinecraftServer.currentTick` on `//wand`. | **FastAsyncWorldEdit `3.0.0-SNAPSHOT+579bb28`** or newer |
| **Veinminer `2.14.1`** | Calls removed MC `26.3` NMS method `BlockPredicateArgument.blockPredicate()` on command registration (not a Folia bug). | Wait for a Veinminer MC `26.3+` update |

Have a plugin test result to add? Share `/haybale diagnostics report` on [Discord](https://discord.gg/hZAaKgrHAW) or open a PR to [docs/COMPATIBILITY_MATRIX.md](https://github.com/HaybaleMC/Haybale/blob/main/docs/COMPATIBILITY_MATRIX.md).
