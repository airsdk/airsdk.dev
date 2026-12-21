---
title: Apple Silicon (ARM64), Universal Binaries, and Rosetta
sidebar_label: Apple Silicon & Rosetta
sidebar_position: 2
description: Native Apple Silicon (ARM64) support for AIR apps and ANEs, using the air4mac target for shared runtime apps without Rosetta, fixing slow ADT builds on M-series Macs, and resolving Bad CPU type errors.
---

## Does AIR support Apple Silicon (ARM64) natively without Rosetta?

Yes. Both captive runtime macOS bundles (`.app`) and the shared AIR runtime ship as **Universal binaries** containing both `arm64` (Apple Silicon) and `x86_64` (Intel) slices. Native Apple Silicon support has been included in the AIR runtime since AIR 33.1.1.476, so properly built captive bundles do not require Rosetta 2 to run on Apple Silicon Macs.

## How do I build macOS Native Extensions (ANEs) for Apple Silicon (`arm64`)?

You do **not** need a separate `MacOS-arm64` platform tag in `extension.xml`.

Compile your macOS `.framework` as a **Universal binary** (supporting both `arm64` and `x86_64` architectures in Xcode) and declare it under the existing `MacOS-x86-64` platform in `extension.xml`:

```xml
<platform name="MacOS-x86-64">
    <applicationDeployment>
        <nativeLibrary>MyExtension.framework</nativeLibrary>
        <initializer>ExtInitializer</initializer>
        <finalizer>ExtFinalizer</finalizer>
    </applicationDeployment>
</platform>
```

:::tip[Updating third-party ANEs with `apm`]
If you use [`apm`](/docs/basics/install-apm), run `apm update` to ensure your macOS ANEs are updated to Universal binary builds.
:::

## Distributing `.air` files for the shared runtime on Apple Silicon without Rosetta (`air4mac`)

macOS enforces stricter code signing for native `arm64` binaries than under Rosetta, which prevents traditional `.air` packages from launching under the native `arm64` shared runtime.

Starting in **AIR SDK 51.3.3+**, package your `.air` file using the `-target air4mac` option alongside your macOS **Developer ID Application** signing options. This embeds the signed macOS binaries required for the `51.3.3+` shared runtime to extract and run your application natively on Apple Silicon without Rosetta.

## Why is `adt` packaging very slow on Apple Silicon (M1/M2/M3/M4) Macs?

If `adt -package` takes significantly longer on an Apple Silicon Mac than on an older Intel Mac (for example, 10 to 15 minutes instead of 2 to 3 minutes), the most common cause is running an **Intel (`x86_64`) JDK** under Rosetta translation instead of a native ARM64 JDK.

### Solution

1. Check the architecture of your active `java` binary:

   ```bash
   java -XshowSettings:properties -version 2>&1 | grep os.arch
   ```

   If it prints `x86_64`, you are running Java through Rosetta.

2. Install a native **macOS ARM64 (`aarch64`)** build of JDK 17 or JDK 21 (for example, Eclipse Temurin for Apple Silicon) and update `JAVA_HOME` (and `adt.cfg` if set).

## "compile-abc-64: Bad CPU type in executable" on Apple Silicon

When running older AIR SDK releases or x86_64 build utilities on a fresh Apple Silicon Mac without Rosetta 2 installed, packaging can fail with `Bad CPU type in executable`.

### Solution

- Update to a current AIR SDK release, and/or
- Install Rosetta 2 if your build pipeline still invokes legacy Intel-only tools:

  ```bash
  softwareupdate --install-rosetta
  ```

## Related discussions

- [ARM64 / Universal binary support for AIR apps and ANEs (#4183)](https://github.com/airsdk/Adobe-Runtime-Support/issues/4183)
- [Adobe AIR on macOS without Rosetta and `air4mac` (#4256)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/4256)
- [`adt -package` takes too long on Mac mini M4 (`aarch64` JDK) (#3901)](https://github.com/airsdk/Adobe-Runtime-Support/issues/3901)
- [`compile-abc-64: Bad CPU type in executable` (#3143)](https://github.com/airsdk/Adobe-Runtime-Support/issues/3143)
