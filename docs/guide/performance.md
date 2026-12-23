# Performance Tuning

Haybale enables **7 vanilla-safe Canvas optimizations by default** for new server installs. Existing servers can copy the same values into `config/canvas-server.yml` and `config/canvas-worlds.yml`, and optionally tune the extra settings below.

## Enabled by Default in Haybale

These ship enabled out of the box because they keep vanilla gameplay intact while cutting CPU and network overhead:

**`config/canvas-server.yml`**
```yaml
chunk-system:
  fluid-post-processing-algorithm: "FILTERED"

networking:
  strip-lore-from-entity-items: true
  alternative-player-list-tick: true
  purpur-alternative-keepalive: true
```

**`config/canvas-worlds.yml`**
```yaml
enable-suffocation-optimization: true
cactus-check-survival-before-growth: true

entities:
  item-entities:
    item-entities-wait-two-seconds-for-merge-check-always: true
```

- **`fluid-post-processing-algorithm: "FILTERED"`** skips fluid post-processing ticks during chunk generation that cannot flow anywhere.
- **`strip-lore-from-entity-items`** skips sending unused lore on dropped items, item frames, and item displays (the item keeps its lore).
- **`alternative-player-list-tick`** spreads tab-list ping updates across ticks instead of spiking all players at once.
- **`purpur-alternative-keepalive`** sends 1s keepalives and only kicks after 30s with no response.
- **`enable-suffocation-optimization`** checks suffocation every 10 ticks, matching vanilla's suffocation cooldown.
- **`cactus-check-survival-before-growth`** pops cactus drops and break particles directly when a growing cactus cannot survive.
- **`item-entities-wait-two-seconds-for-merge-check-always`** checks item merging every 2s instead of every 2 ticks while moving.

## 1. JVM Flags & Container Limits

Add `--add-modules=jdk.incubator.vector` **before** `-jar` to enable SIMD operations:

```bash
java -Xms4G -Xmx4G -XX:+UseG1GC --add-modules=jdk.incubator.vector -jar haybale-26.3-10.jar --nogui
```

If you run on Docker or Pterodactyl with 50+ players:
- **Container PID limit:** Raise `container_pid_limit` in Pterodactyl Wings (`/etc/pterodactyl/config.yml`) from `512` to `2048`–`4096`. Region threads, Netty workers, and async plugin pools can hit `pthread_create failed (EAGAIN)` under the default `512` cap.
- **Off-heap memory headroom:** Set `-Xmx` at least **1.5–2 GB lower** than your container RAM limit for native thread stacks and network buffers.

## 2. Region Scheduler (`config/paper-global.yml`)

Switch to Canvas's `AFFINITY` scheduler for better region-to-thread locality:

```yaml
threaded-regions:
  scheduler: AFFINITY
```

## 3. Optional Tweaks (Mild Gameplay Tradeoffs)

These stay **off by default** because they slightly change vanilla behavior. Enable only what fits your server:

**`config/canvas-server.yml`**
```yaml
networking:
  filter-velocity-packet: true

chunk-system:
  optimize-treasure-map-locating: true
```

- **`filter-velocity-packet`** cuts entity velocity bandwidth significantly by only sending motion packets for entities that visually depend on them (may affect modded clients or custom entity motion).
- **`optimize-treasure-map-locating`** jumps straight to `maxSearchRadius` instead of scanning outward, avoiding lag spikes at the cost of picking a farther structure instead of the closest one.

**`config/canvas-worlds.yml`** (or per-world inside `<world>/canvas-patch.yml`)
```yaml
entities:
  fast-orbs: true
  villagers:
    villager-acquire-poi-tasks-load-chunks: false
    reduce-job-site-poi-search-range: true
    reduce-home-poi-search-range: true
    reduce-meeting-point-poi-search-range: true

blocks:
  spawner:
    spawned-entities-have-no-collision: true
```

- **`villagers.reduce-*-poi-search-range`** shrinks villager POI search from 48 blocks to 16 blocks (faster ticks, but villagers ignore beds/workstations beyond 16 blocks).
- **`entities.fast-orbs`** merges nearby XP orbs into a single orb and removes pickup delay (great for heavy XP farms).
- **`blocks.spawner.spawned-entities-have-no-collision`** skips entity pushing for spawner mobs.
- **AFK / queue hubs:** Add `visuals.dont-track-players-in-entity-tracking: true` inside that world's `canvas-patch.yml` so players don't receive movement packets from other players in the hub.

## 4. Profiling

Haybale includes Canvas's built-in profiler and region bars:
- Run `/regionbar` to watch live per-region TPS, MSPT, and RAM.
- Run `/spark profiler start` during load to see which plugin or entity type is using tick time.
- Run `/haybale diagnostics` to check bridge usage and any failing plugins.
