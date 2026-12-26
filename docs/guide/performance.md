# Performance Tuning

Haybale ships with **SMP-safe performance defaults** enabled out of the box across `config/haybale.yml`, `config/canvas-server.yml`, `config/canvas-worlds.yml`, and `config/paper-world-defaults.yml` — including **Dynamic Activation of Brain (DAB)** and zero-tradeoff engine defaults. Existing servers can copy the defaults below, or apply the optional **SMP Tuning Preset** if they want even more headroom.

## Enabled by Default in Haybale

These ship enabled for new server installs because they preserve vanilla SMP gameplay (redstone, mob farms, villagers, PvP) while cutting CPU, stutter, and network overhead:

**`config/haybale.yml`**
```yaml
performance:
  dab:
    enabled: true
    start-distance: 12
    max-tick-freq: 20
    activation-dist-mod: 8
    blacklisted-entities: []
```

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

visuals:
  particles:
    disable-sprint-particles: true
    disable-water-splash-particles: true
    disable-death-particles: true

entities:
  item-entities:
    item-entities-wait-two-seconds-for-merge-check-always: true
  villagers:
    villager-acquire-poi-tasks-load-chunks: false
```

**`config/paper-world-defaults.yml`**
```yaml
environment:
  optimize-explosions: true

entities:
  behavior:
    inactive-mob-goal-selector-throttle-rate: 2
```

### What each default does
- **Dynamic Activation of Brain (`performance.dab`)** smoothly lowers AI tick frequency for distant idle mobs (`12+` blocks away, down to a `1 Hz` floor) while keeping nearby mobs, combat targets, injured/riding/leashed entities, and trading/sleeping/panicking/raiding villagers at full 20 Hz vanilla speed.
- **`fluid-post-processing-algorithm: "FILTERED"`** skips chunk-gen fluid post-processing ticks that cannot flow anywhere.
- **`strip-lore-from-entity-items`** skips sending unused lore on dropped items, item frames, and item displays (the item keeps its lore).
- **`alternative-player-list-tick`** spreads tab-list ping updates across ticks instead of spiking all players at once.
- **`purpur-alternative-keepalive`** sends 1s keepalives and only kicks after 30s with no response.
- **`enable-suffocation-optimization`** checks suffocation every 10 ticks, matching vanilla's suffocation cooldown.
- **`cactus-check-survival-before-growth`** pops cactus drops and break particles directly when a growing cactus cannot survive.
- **`visuals.particles.disable-{sprint,water-splash,death}-particles`** skips server-side particle RNG loops that are no-ops on dedicated servers (players see identical visuals).
- **`item-entities-wait-two-seconds-for-merge-check-always`** checks item merging every 2s instead of every 2 ticks while moving.
- **`villagers.villager-acquire-poi-tasks-load-chunks: false`** stops villagers from loading unloaded chunks just to scan for beds or job sites.
- **`environment.optimize-explosions`** uses Paper's faster explosion entity-exposure calculation with identical blast radius and drops.
- **`inactive-mob-goal-selector-throttle-rate: 2`** throttles AI goal selectors for mobs already outside activation range.

## 1. JVM Flags & SIMD (`jdk.incubator.vector`)

Canvas includes SIMD vector optimizations, but the JVM only activates them when you pass `--add-modules=jdk.incubator.vector` **before** `-jar`:

```bash
java -Xms4G -Xmx4G -XX:+UseG1GC --add-modules=jdk.incubator.vector -jar haybale-26.4.1-1.jar --nogui
```

Look for `SIMD operations detected as functional` in your startup log to confirm it is active.

If you run on Docker or Pterodactyl with 50+ players:
- **Container PID limit:** Raise `container_pid_limit` in Pterodactyl Wings (`/etc/pterodactyl/config.yml`) from `512` to `2048`–`4096`. Region threads, Netty workers, and async plugin pools can hit `pthread_create failed (EAGAIN)` under the default `512` cap.
- **Off-heap memory headroom:** Set `-Xmx` at least **1.5–2 GB lower** than your container RAM limit for native thread stacks and network buffers.

## 2. Region Scheduler & Thread Sizing (`config/paper-global.yml`)

Haybale inherits Canvas's `AFFINITY` region scheduler by default for strong region-to-thread locality:

```yaml
threaded-regions:
  scheduler: AFFINITY
  threads: -1

chunk-system:
  worker-threads: -1
  io-threads: -1
```

Folia's `-1` auto-sizing is conservative on 4–12 vCPU VPS and Pterodactyl containers (often picking only `1` region tick thread). Recommended values by container CPU count:

| Container CPUs | `threaded-regions.threads` | `chunk-system.worker-threads` | `chunk-system.io-threads` |
| :--- | :--- | :--- | :--- |
| **1–2 vCPUs** | `-1` *(auto)* | `-1` *(auto)* | `1` |
| **4 vCPUs** | `2` | `2` | `1` |
| **6–8 vCPUs** | `3`–`4` | `2`–`3` | `1`–`2` |
| **16+ vCPUs** | `-1` *(auto)* | `-1` *(auto)* | `-1` *(auto)* |

## 3. Optional SMP Tuning Preset (Mild Tradeoffs)

These stay **off by default** to preserve strict vanilla parity. Copy only the tweaks that match your SMP style:

**`config/paper-world-defaults.yml`**
```yaml
misc:
  redstone-implementation: ALTERNATE_CURRENT
```

- **`redstone-implementation: ALTERNATE_CURRENT`** makes redstone dust up to ~20× faster. Safe for nearly all survival doors, sorters, and farms; only changes update order on ultra-technical redstone contraptions.

**`config/canvas-worlds.yml`** (or per-world inside `<world>/canvas-patch.yml`)
```yaml
entities:
  fast-orbs: true
  villagers:
    reduce-job-site-poi-search-range: true
    reduce-home-poi-search-range: true
    reduce-meeting-point-poi-search-range: true

blocks:
  spawner:
    spawned-entities-have-no-collision: true
```

- **`entities.fast-orbs`** merges nearby XP orbs infinitely into one orb and removes pickup delay (great for Enderman/Guardian/Gold XP farms; makes XP pickup instant instead of vanilla trickle).
- **`villagers.reduce-*-poi-search-range`** shrinks villager POI search from 48 blocks to 16 blocks (faster ticks in trading halls, but villagers ignore beds/workstations beyond 16 blocks).
- **`blocks.spawner.spawned-entities-have-no-collision`** skips entity pushing for spawner mobs (great for spawner grinders).
- **AFK / queue hubs:** Add `visuals.dont-track-players-in-entity-tracking: true` inside that world's `canvas-patch.yml` so players don't receive movement packets from other players in the hub.

**`config/canvas-server.yml`**
```yaml
networking:
  filter-velocity-packet: true
```

- **`filter-velocity-packet`** cuts entity velocity bandwidth up to ~60% by sending motion packets only for entities that visually depend on them (may cause minor velocity jitter on niche projectiles or TNT cannons).
- **Avoid `optimize-treasure-map-locating: true` on survival SMPs** unless you don't mind treasure maps pointing to a distant structure instead of the nearest one.

## 4. Profiling

Haybale includes Canvas's built-in profiler and region bars:
- Run `/regionbar` to watch live per-region TPS, MSPT, and RAM.
- Run `/spark profiler start` during load to see which plugin or entity type is using tick time.
- Run `/haybale diagnostics` to check bridge usage and any failing plugins.
