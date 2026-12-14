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

## `v26.3-4` Re-Run (After All Bridges)

| Metric | Haybale `26.3-4` (Compat Off) | Haybale `26.3-4` (Compat On) |
| :--- | ---: | ---: |
| **Wall Time (300 ticks)** | 15.056 s | 15.056 s |
| **Active-Region TPS (5s / 15s)** | 20.000 / 20.000 TPS | 19.993 / 20.002 TPS |
| **Active-Region MSPT (5s avg)** | 0.266 ms | 0.386 ms |
| **CPU Usage** | 0.78% (0.093 cores) | 0.82% (0.099 cores) |
| **GC Pauses** | 0 / 0 ms | 0 / 0 ms |

## Reproducing Locally

```powershell
.\gradlew.bat createPaperclipJar :haybale-benchmark-plugin:jar
powershell -ExecutionPolicy Bypass -File .\scripts\run-benchmarks.ps1 -ServerJar "canvas-server/build/libs/haybale-26.3-dev.jar" -Label "haybale-compat-disabled"
powershell -ExecutionPolicy Bypass -File .\scripts\run-benchmarks.ps1 -ServerJar "canvas-server/build/libs/haybale-26.3-dev.jar" -Label "haybale-compat-enabled" -EnableCompat
```
