# Building & Contributing

## Requirements

- **Java 25** (JDK 25+)
- **Git** with `user.name` and `user.email` configured
- On Windows: `git config --global core.longpaths true`

## Build From Source

```bash
git clone https://github.com/HaybaleMC/Haybale.git
cd Haybale

# Apply Paper, Canvas, and Haybale patches
./gradlew applyAllPatches

# Build the Paperclip JAR -> canvas-server/build/libs/haybale-26.3-dev.jar
./gradlew createPaperclipJar
```

## Running Tests

Unit tests:

```bash
./gradlew :canvas-api:test
./gradlew :canvas-server:test --tests "io.haybale.haybale.HaybaleTestSuite"
```

Live 12-check multi-region integration tests:

```bash
# Linux / macOS
./gradlew createPaperclipJar :haybale-compat-test-plugin:jar :haybale-legacy-test-plugin:jar
./scripts/run-integration-tests.sh
```

```powershell
# Windows PowerShell
.\gradlew.bat createPaperclipJar :haybale-compat-test-plugin:jar :haybale-legacy-test-plugin:jar
powershell -ExecutionPolicy Bypass -File .\scripts\run-integration-tests.ps1
```

## Patch Rules

- Put new Haybale code under `canvas-server/src/main/java/io/haybale/haybale/...`.
- Keep hooks in Paper/Minecraft minimal inside `features/` patches only.
- **Never modify upstream Canvas `base/`, `files/`, or `sources/` patches.**
- Always pass `--max-workers=1` when rebuilding patches on Windows:

```powershell
.\gradlew.bat :canvas-server:rebuildAllServerFeaturePatches --max-workers=1
```

- **Never disable or weaken `TickThread` or `RegionizedServer` checks**, and never spoof `PluginMeta#isFoliaSupported()`.

See [CONTRIBUTING.md](https://github.com/HaybaleMC/Haybale/blob/main/CONTRIBUTING.md) and [DEVELOPMENT_GUIDELINES.md](https://github.com/HaybaleMC/Haybale/blob/main/docs/DEVELOPMENT_GUIDELINES.md) for the full release workflow.
