---
title: Linux Licensing, Setup, and Runtime Dependencies
sidebar_label: Licensing, Setup & Dependencies
sidebar_position: 1
description: Commercial licence requirements for AIR on Linux, diagnosing "Running 32-bit AIR on 64-bit systems" missing-library errors with ldd, fixing canberra-gtk-module warnings, and avoiding broken symlinks when extracting the SDK.
---

## Why do `adl` and Linux packaging require a commercial AIR SDK licence?

AIR support for Linux (`x86_64` and `ARM64`) is only included with a **commercial AIR SDK licence** (not the free tier). Without a valid commercial `adt.lic` installed, `adl` and Linux bundle packaging will fail with a licence error. See [Linux install](/docs/basics/install/linux) for installation instructions.

### Will my packaged Linux app stop working if my AIR SDK licence expires?

No. The commercial licence is required to **build and run with the AIR SDK**, and the licence state is embedded into the packaged bundle at build time. Any Linux bundle you have already created can continue to be distributed and run on user machines or embedded devices even if you do not renew your SDK licence later.

## Why does my 64-bit Linux app display "Running 32-bit AIR on 64-bit systems has not been fully tested"?

When launching a 64-bit AIR captive bundle on distributions such as Arch Linux, NixOS, ChromeOS, SteamOS, or minimal Ubuntu installs, AIR may show a legacy popup stating:

```text
Running 32-bit AIR ... on 64-bit systems has not been fully tested.
```

Despite the wording, this does **not** mean your app was packaged as 32-bit. It is AIR's generic fallback error whenever `libCore.so` cannot load because one or more required native system shared libraries are missing.

### How to diagnose missing libraries

Open a terminal inside your packaged bundle's runtime directory and run `ldd` on `libCore.so`:

```bash
cd "YourApp/Adobe AIR/Versions/1.0"
ldd libCore.so | grep "not found"
```

### Common missing libraries and fixes

- **`libgtk-x11-2.0.so.0 => not found`**: Install GTK 2 (`libgtk2.0-0` / `libgtk2.0-0t64` on Debian/Ubuntu, `gtk2` on Arch).
- **`libxml2.so.2 => not found`** (Ubuntu 26.04 LTS, Arch, and other recent rolling distros): Update to **AIR SDK 51.5.1.1 or later**, or install the `libxml2-legacy` package on Arch.
- **`libnss3.so` / `libnspr4.so => not found`** (ChromeOS / minimal distros): Install `libnss3` and `libnspr4`.
- **`Unable to locate theme engine in module_path: "adwaita"`**: Install `gnome-themes-extra`.

Core system libraries expected by the Linux AIR runtime include `libc6`, `libstdc++6`, GTK 2 (`libgtk2.0`), X11 / OpenGL (`libx11`, `libgl1`), ALSA (`libasound2`), and NSS/NSPR (`libnss3`, `libnspr4`).

## Terminal warning: `Failed to load module "canberra-gtk-module"`

Launching AIR applications from a terminal on Ubuntu and Debian derivatives often prints:

```text
Gtk-Message: Failed to load module "canberra-gtk-module"
```

This message comes from GTK 2 itself (AIR does not directly depend on `libcanberra`) and is harmless. If you want to silence the warning or include it in your `.deb` package dependencies, install `libcanberra-gtk-module`:

```bash
sudo apt-get install libcanberra-gtk-module
```

## SDK tools fail with `command not found` (for example, `aapt: line 1: aapt_linux64: command not found`)

Some Linux GUI archive managers (notably KDE **Ark**) extract symbolic links inside `.zip` archives as plain text files containing only the symlink target name instead of real symbolic links. When `adt` invokes those binaries, Linux tries to execute the text file as a shell script and fails.

### Solution

1. Extract `AIRSDK_Linux.zip` using the command-line `unzip` tool (or install the SDK via **AIR SDK Manager**) as shown in [Linux install](/docs/basics/install/linux):

   ```bash
   unzip ~/Downloads/AIRSDK_Linux.zip -d ~/sdks/air/AIRSDK_XX.X.X
   ```

2. Run `./bin/configure_linux.sh` inside the SDK directory (passing `arm64` on ARM64 Linux) to ensure architecture symlinks (including `lib/android/bin` tools in current SDK releases) are properly created.

## Related discussions

- [How to set up AIR SDK on Linux (#4239)](https://github.com/airsdk/Adobe-Runtime-Support/issues/4239)
- [Question about ARM Linux licensing and packaged bundles (#4263)](https://github.com/airsdk/Adobe-Runtime-Support/issues/4263)
- [Linux runtime dependencies (`ldd libCore.so`) (#3724)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/3724)
- ["Running 32-bit AIR on 64-bit systems" message on Arch / NixOS (#4032)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/4032)
- [Ubuntu 26.04 LTS `libxml2.so.2` missing library (#4295)](https://github.com/airsdk/Adobe-Runtime-Support/issues/4295)
- [`Failed to load module "canberra-gtk-module"` (#3451)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/3451)
- [Broken symlinks when extracting `AIRSDK_Linux.zip` with KDE Ark (#4166)](https://github.com/airsdk/Adobe-Runtime-Support/issues/4166)
