---
title: Linux Packaging, Cross-Compiling, and Profiling
sidebar_label: Packaging & Profiling
sidebar_position: 2
description: Packaging Linux captive bundles (-target bundle vs Error #3003 on -target native), which platforms can be built from Linux, and profiling Linux AIR apps with Adobe Scout or flmserv.py.
---

## "Platform conversion failed (Error #3003)" when packaging for Linux

If `adt -package` fails on Linux with:

```text
unexpected failure: Platform conversion failed. Process exited with error 5.
Output was "[ErrorEvent ... errorID=3003]"
```

check which `-target` you passed to `adt`.

### Solution

There is no shared AIR runtime installer on Linux, so `-target native` and `.air` packages are **not supported** on Linux. Always package Linux applications as a captive runtime bundle using `-target bundle`:

```bash
adt -package -tsa none \
    -storetype pkcs12 -keystore cert.p12 -storepass <password> \
    -target bundle MyAppLinux \
    application.xml -C bin MyApp.swf -C assets .
```

- You can compile your `.swf` on Windows or macOS (for example, using Adobe Animate) and then run `adt -package -target bundle` on a Linux host (`x86_64` or `ARM64` after running `./bin/configure_linux.sh arm64`) to produce the Linux bundle.
- To distribute your bundle to Linux users, wrap the generated bundle folder using standard Linux packaging tools such as `.deb`, `.rpm`, `AppImage`, or a compressed `.tar.gz` archive.
- If `-target bundle` also fails with Error `#3003`, run `adt -license` and test launching your app with `adl` to verify that a valid commercial AIR SDK licence is active.

See [`adt -package`](/docs/building/air-developer-tool/commands/package) for complete packaging arguments.

## Which target platforms can I build from a Linux machine?

- **Linux (`x86_64` / `ARM64`)**: Supported natively (`-target bundle`) on the matching Linux architecture.
- **Android (`.apk` / `.aab`)**: Supported on Linux. Configure `AndroidPlatformSDK` (or `-platformsdk`) pointing to your Linux Android SDK and use JDK 17+.
- **iOS (`.ipa`)**: **Not supported** on Linux (attempting to build an IPA fails with `SDK is missing file MainWindow.nib` because the `lib/aot/bin` iOS toolchain binaries are only provided for macOS and Windows). Build iOS packages on macOS (recommended) or Windows (see [Packaging on Windows](/docs/tutorials/platform/ios/windows-packaging)).
- **Windows / macOS desktop bundles**: Must be packaged on their respective host operating systems.

## How do I profile AIR applications on Linux?

Adobe Scout does not ship a native Linux desktop binary, but you have three practical options for profiling Linux AIR applications:

1. **Remote profiling to Scout on Windows or macOS (recommended)**: Run Adobe Scout on a Windows or macOS machine on the same local network, configure `.telemetry.cfg` on your Linux machine with that host's IP address, and compile your SWF with advanced telemetry enabled. See [Scout FAQs](/docs/tools/development/scout/faqs) for `.telemetry.cfg` and port troubleshooting.
2. **Record `.flm` sessions natively on Linux (`flmserv.py`)**: Use [`flmserv.py` from `gpeacock/telemetry-tools`](https://github.com/gpeacock/telemetry-tools) (maintained by the author of Adobe Scout) to act as a lightweight telemetry server on Linux and capture `.flm` files that you can inspect later in Scout.
3. **Run Adobe Scout under Wine**: Recent versions of Wine resolve earlier rendering issues (such as the red UI glitch) and allow running the Windows build of Adobe Scout directly on Linux.

## Related discussions

- [`Platform conversion failed Error #3003` on Ubuntu (`-target bundle` vs `-target native`) (#3020)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/3020)
- [How to release Linux applications (#3580)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/3580)
- [Building for iOS with AIR on Linux (#3547)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/3547)
- [How to profile applications on Linux (#4188)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/4188)
