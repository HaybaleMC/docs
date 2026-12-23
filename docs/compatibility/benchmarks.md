# Benchmarks

Haybale is benchmarked against upstream Canvas with 4 active Overworld regions (3,200 blocks apart), 120 entities, 100 warmup ticks + 300 measured ticks per region, and 1,000-op scheduler loops on Java 25 (`-Xms2G -Xmx2G -XX:+UseG1GC`).

## 3-Way Baseline (vs Upstream Canvas)

| Metric | Upstream Canvas | Haybale (Compat Off) | Haybale (Compat On) |
| :--- | ---: | ---: | ---: |
| **Wall Time (300 ticks)** | 15.054 s | 15.052 s | 15.053 s |
| **Effective TPS** | 19.93 TPS | 19.93 TPS | 19.93 TPS |
| **Region Tick Mean** | 49.992 ms | 49.998 ms | 49.989 ms |
| **Region Tick p50 / p99** | 49.974 / 51.602 ms | 50.006 / 51.787 ms | 49.981 / 51.694 ms |
| **CPU Usage** | 0.93% (0.111 cores) | 0.79% (0.094 cores) | 1.04% (0.125 cores) |
| **GC Pauses** | 0 / 0 ms | 0 / 0 ms | 0 / 0 ms |
| **Legacy Async Bridge** | Throws | Rejected | 5.3 µs/op |
| **Legacy Sync Bridge (On-Region)** | Throws | Rejected | 6.1 µs/op |

## `v26.3-10` Re-Run (All Bridges + Default Performance Optimizations)

Measured after adding entity/console command dispatch, gamerule/force-load/world-settings bridges, read-only `ServerTickManager`, per-plugin bridge attribution, and the 7 vanilla-safe Canvas performance defaults:

| Metric | Haybale `26.3-10` (Compat Off) | Haybale `26.3-10` (Compat On) |
| :--- | ---: | ---: |
| **Wall Time (300 ticks)** | 15.055 s | 15.058 s |
| **Active-Region TPS (5s / 15s)** | 20.005 / 20.003 TPS | 20.005 / 20.002 TPS |
| **Active-Region MSPT (5s avg)** | 0.282 ms | 0.257 ms |
| **Region Tick Mean** | 49.987 ms | 49.992 ms |
| **Heap Avg / Peak** | 685.7 / 693.5 MB | 635.1 / 642.5 MB |
| **GC Pauses** | 0 / 0 ms | 0 / 0 ms |
| **Legacy Async Bridge** | Rejected | 4.7 µs/op |
| **Legacy Sync Bridge (On-Region)** | Rejected | 10.3 µs/op |

## Live Production Snapshot

Observed on a live `26.3` UHC server running 20 plugins (`Worlds`, `SimpleUHC`, `Void`, `FAWE` Folia, `WorldGuard`, `Essentials`, `Skript`, `SkinsRestorer`, `TAB`, `LuckPerms`, `Simple Voice Chat`, etc.) on Ryzen 9 9950X (5 vCPUs, AVX-512 SIMD, 3 AFFINITY region threads, 2 chunk workers): **20.00 TPS**, **1.64 ms MSPT**, **0 compatibility failures**.

## Reproducing Locally

```powershell
.\gradlew.bat createPaperclipJar :haybale-benchmark-plugin:jar
powershell -ExecutionPolicy Bypass -File .\scripts\run-benchmarks.ps1 -ServerJar "canvas-server/build/libs/haybale-26.3-dev.jar" -Label "haybale-compat-disabled"
powershell -ExecutionPolicy Bypass -File .\scripts\run-benchmarks.ps1 -ServerJar "canvas-server/build/libs/haybale-26.3-dev.jar" -Label "haybale-compat-enabled" -EnableCompat
```
