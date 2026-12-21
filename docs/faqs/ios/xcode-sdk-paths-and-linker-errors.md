---
title: Xcode SDK Paths, Linker Errors, and Windows iOS Builds
sidebar_label: Xcode SDK & Linker Errors
sidebar_position: 3
description: Updating iOSPlatformSDK after Xcode upgrades, avoiding iPhoneSimulator path mistakes, resolving ld64 linker failures, and troubleshooting Windows iOS packaging (symlinks and LLVM).
---

## "Directory .../iPhoneOSXX.X.sdk does not exist" after upgrading Xcode

Every Xcode upgrade changes the versioned iOS SDK folder name inside Xcode (for example, from `iPhoneOS17.5.sdk` to `iPhoneOS18.4.sdk` or `iPhoneOS26.2.sdk`). If your AIR configuration or IDE still points to the previous versioned path, ADT exits immediately with a missing-directory error.

### Solution

1. Find the installed iOS SDK path on macOS:

   ```bash
   xcrun --show-sdk-path --sdk iphoneos
   ```

   This prints a path such as `/Applications/Xcode.app/Contents/Developer/Platforms/iPhoneOS.platform/Developer/SDKs/iPhoneOS18.4.sdk`.

2. Update the path in **AIR SDK Manager > Configuration > iOS Platform SDK** (or edit `iOSPlatformSDK=` in `~/.airsdk/adt.cfg`), and update any IDE field (such as Adobe Animate's **iOS SDK** field or your `-platformsdk` flag). See [macOS installation](/docs/basics/install/macos) for full setup details.

:::warning[Do not point device builds to `iPhoneSimulator`]
When using `xcrun --show-sdk-path`, be sure to pass `--sdk iphoneos` (not `--sdk iphonesimulator`) for device and App Store builds. Pointing `-platformsdk` to an `iPhoneSimulatorXX.X.sdk` folder causes linker failures or builds that cannot run on physical iOS devices.
:::

## Linker errors (`ld: Assertion failed`, `symbol(s) not found for architecture arm64`, or `Compilation failed during execution of : ld64`)

Linker failures during IPA packaging almost always come from a mismatch between the iOS Platform SDK, the AIR SDK, and the native frameworks bundled in your ANEs.

### Troubleshooting checklist

1. **Check the iOS SDK version**:
   - **Too old** (or omitting `-platformsdk` so ADT falls back to older built-in stubs): Causes `framework not found` or `symbol(s) not found for architecture arm64` errors when ANEs reference newer Apple frameworks.
   - **Too new** (a brand-new major Xcode/iOS SDK release before your AIR SDK or third-party ANEs have been updated for it): Can trigger Apple linker crashes such as `ld: Assertion failed` (`classicOrdinalForProxy`). Point `iOSPlatformSDK` to a supported iOS SDK version until your AIR SDK and ANEs support the new Xcode release.
2. **Inspect the exact `ld64 command line`**: Enable `DebugOut=true` in `~/.airsdk/adt.cfg` (or open **AIR SDK Manager > Troubleshooting**), re-run the build, and check `~/adt.log` for the line starting with `ld64 command line:`. This shows which linker binary, `-syslibroot` SDK path, and frameworks ADT actually passed.
3. **Check ANE `Frameworks` packaging paths**: If your ANEs require embedded iOS dynamic frameworks, package the parent directory (for example, `assets/ios` containing a `Frameworks` subdirectory) rather than `assets/ios/Frameworks` directly so the frameworks land inside `Payload/<App>.app/Frameworks`. If you use [`apm`](/docs/basics/install-apm), `apm update` keeps ANE frameworks and dependencies aligned automatically.

## Packaging iOS apps on Windows: `libc++.tbd: unhandled file type` and crashes with Swift-based ANEs

While packaging on macOS with Xcode is the most reliable option, two specific issues frequently affect developers packaging IPAs on Windows (see [Packaging on Windows](/docs/tutorials/platform/ios/windows-packaging) for the full setup guide):

### 1. `ld64: error: sdk/usr/lib/libc++.tbd: unhandled file type`

Inside Apple's `iPhoneOSXX.X.sdk`, files like `libc++.tbd` are macOS symbolic links. If the SDK was zipped on macOS with symlink-preserving flags (such as `zip -y` or `ditto`) and extracted on Windows, those symlinks become plain text files containing only a target filename, causing `ld64` to fail with `unhandled file type` and missing C++ symbols.

**Solution**: When zipping `iPhoneOSXX.X.sdk` on macOS to transfer to Windows, use `zip -r` **without** `-y` (so `zip` stores the real file contents instead of broken symlinks):

```bash
zip -r iPhoneOS18.4.sdk.zip /Applications/Xcode.app/Contents/Developer/Platforms/iPhoneOS.platform/Developer/SDKs/iPhoneOS18.4.sdk
```

### 2. IPA builds on Windows but crashes immediately on launch with recent Swift-based ANEs

AIR's built-in Windows linker (`lib/aot/bin/ld64/ld64.exe`) is based on an older LLVM release and can produce IPAs that crash on launch when linking recent Swift-based ANEs.

**Solution**: Install a recent [LLVM toolchain for Windows](https://github.com/llvm/llvm-project) and configure `LLVM_HOME` (alongside `iOSPlatformSDK`) in `~/.airsdk/adt.cfg` as described in [Installing the LLVM toolchain](/docs/tutorials/platform/ios/windows-packaging#installing-the-llvm-toolchain). Confirm in `adt.log` that the `ld64 command line:` invokes `ld64.lld.exe` from your LLVM installation.

## Related discussions

- [Upgraded Xcode SDK path not found (#3775)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/3775)
- [Unable to package IPA: `ld: Assertion failed` / `symbol(s) not found for architecture arm64` (#4058)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/4058)
- [Can't build project after updating to iOS SDK 26.2 (`iphonesimulator` vs `iphoneos`) (#4173)](https://github.com/airsdk/Adobe-Runtime-Support/issues/4173)
- [Compilation failed during execution of `ld64` (#3119)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/3119)
- [Cannot build iOS 26.2 on Windows: `libc++.tbd: unhandled file type` (#4207)](https://github.com/airsdk/Adobe-Runtime-Support/issues/4207)
- [Windows AIR linker produces crashing IPAs with recent Swift-based ANEs (#4362)](https://github.com/airsdk/Adobe-Runtime-Support/issues/4362)
