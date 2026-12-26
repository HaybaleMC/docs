# Getting Started

Haybale is a Minecraft **26.4.1** / **26.3** server fork of [Canvas](https://github.com/CraftCanvasMC/Canvas).

## Requirements

- **Java 25** (JDK/JRE 25 or newer)
- A dedicated machine, VPS, or Pterodactyl host with multiple CPU cores

::: warning Experimental software
Back up your worlds before migrating an existing Paper server. Haybale does not disable Folia thread checks, so plugins that edit blocks or entities across regions will still fail safely.
:::

## Option 1: Manual Setup

1. Download the latest `haybale-<mcVersion>-<build>.jar` from [Haybale Downloads](https://haybalemc.github.io/downloads/).
2. Place it in your server folder and start it with Java 25:

```bash
java -Xms2G -Xmx4G -XX:+UseG1GC --add-modules=jdk.incubator.vector -jar haybale-26.4.1-1.jar --nogui
```

3. Accept `eula.txt` (`eula=true`) and start the server again.
4. On first boot, Haybale creates `config/haybale.yml` with zero-config defaults (`ALLOW_UNMARKED` + all safe bridges enabled).

## Option 2: Pterodactyl / Pelican Panel

Haybale ships an official `PTDL_v2` egg that pulls directly from GitHub Releases and verifies the `.sha256` checksum automatically:

1. Download the raw egg JSON:
   `https://raw.githubusercontent.com/HaybaleMC/Haybale/main/docs/pterodactyl/egg-haybale.json`
2. In your panel go to **Admin → Nests → Minecraft → Import Egg** and upload `egg-haybale.json`.
3. Create a server using the **Haybale** egg (`Java 25` image: `ghcr.io/pterodactyl/yolks:java_25`).
4. Set `HAYBALE_VERSION` to:
   - `latest` — newest stable build
   - `dev` — newest development/pre-release build
   - `26.3` / `26.4.1` — newest build for that Minecraft version
   - `v26.4.1-1` — exact release tag

## Verifying Startup

Once the server finishes booting, run:

```text
/haybale version
/haybale compatibility
```

You should also see a single startup summary line in your console right after plugins finish enabling:

```text
[Haybale-Compat] Startup compatibility summary: mode=ENABLED, pluginLoading=ALLOW_UNMARKED, evaluated=..., startupFailures=0; run '/haybale compatibility' for details.
```
