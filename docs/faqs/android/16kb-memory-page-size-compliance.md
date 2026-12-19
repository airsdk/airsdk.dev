---
title: Android 16 KB Memory Page Size Compliance
sidebar_label: 16 KB Page Size Compliance
sidebar_position: 4
description: How to meet Google Play's 16 KB memory page size requirement with the AIR SDK, diagnose which native .so libraries are unaligned, and resolve legacy libysshared.so warnings.
---

## Why does Google Play warn that my app does not support 16 KB memory page sizes?

Google Play requires apps targeting Android 15 (API level 35) and above to support devices configured with 16 KB memory pages. If any bundled native library (`.so`) is compiled with 4 KB ELF segment alignment, or if `.so` libraries are stored compressed/misaligned inside the APK or AAB, Google Play Console or Android Studio's APK Analyzer reports warnings such as:

- `Your app does not support 16 KB memory page sizes`
- `Your application may crash on a 16KB device`

## Compliance checklist for AIR apps

1. **Use AIR SDK 51.3.3.1 or later (recommended)**:
   - AIR SDK 51.2.2.3+ introduced 16 KB alignment for the Android runtime, and 51.2.2.5+ enabled uncompressed non-legacy JNI packaging automatically for API 35+ targets.
   - AIR SDK **51.3.3.1+** removed the unused legacy `libysshared.so` binary, whose `GNU_RELRO` segment triggered 16 KB warnings in newer Android Studio and Google Play checks.
2. **Target API 35+ with matching Android SDK tools**:
   - Set `<uses-sdk android:minSdkVersion="23" android:targetSdkVersion="35" />` (or `36`) in `config/android/AndroidManifest.xml` (using `apm generate config android` followed by `apm generate app-descriptor`) or directly in [`<manifestAdditions>`](/docs/building/application-descriptor-files/elements/android#manifestadditions). See [Targeting Android API Levels](/docs/faqs/android/targeting-android-api-levels-and-large-screens#how-do-i-target-a-newer-android-api-level-api-34-35-or-36) for full examples.
   - Install **Android SDK Platform 35** (or 36) and **Android SDK Build-Tools 35.0.x** (or 36.0.x) in Android Studio.
   - Remove hardcoded old `<gradleVersion>` or `<androidGradlePluginVersion>` entries from `<android>` so ADT configures a compatible Gradle/AGP toolchain.
3. **Update all Native Extensions (ANEs)**: Even when the AIR runtime itself is compliant, a single outdated ANE containing a 4 KB-aligned `.so` file will cause the entire app bundle to fail 16 KB checks. If you use [`apm`](/docs/basics/install-apm), run `apm update` and `apm generate app-descriptor` to pull in updated 16 KB-compliant ANEs.

## How to identify which `.so` library is failing 16 KB alignment

If Google Play still flags your build after updating the AIR SDK, inspect your `.apk` or `.aab` to find the exact offending library:

### 1. Android Studio APK Analyzer

Open Android Studio, choose **Build > Analyze APK...**, select your `.aab` or `.apk`, and inspect the `lib/arm64-v8a/` and `lib/x86_64/` folders. Android Studio highlights individual `.so` files that fail 16 KB ELF or zip alignment checks.

### 2. Check zip alignment (`zipalign`)

Run `zipalign` from your Android SDK Build-Tools folder (`<ANDROID_SDK>/build-tools/<version>/zipalign`):

```bash
zipalign -c -P 16 -v 4 your-app.apk
```

Every `.so` entry under `lib/` should report `OK` and be stored uncompressed.

### 3. Check ELF `LOAD` alignment (`llvm-objdump`)

Extract the `.so` files from your APK/AAB and inspect their `LOAD` segments with `llvm-objdump` from the Android NDK (`<NDK>/toolchains/llvm/prebuilt/<host>/bin/llvm-objdump`):

```bash
llvm-objdump -p libExample.so | grep LOAD
```

- **Compliant (16 KB aligned)**: `align 2**14`
- **Non-compliant (4 KB aligned)**: `align 2**12`

You can also run Google's official [`check_elf_alignment.sh` script](https://developer.android.com/guide/practices/page-sizes#alignment-use-script) against your APK to check both zip alignment and ELF alignment in one pass.

### 4. Rebuilding custom native ANEs

If the unaligned `.so` belongs to your own C/C++ ANE, recompile it with **Android NDK r28 or later** (which produces 16 KB-aligned binaries by default), or pass `-Wl,-z,max-page-size=16384` to the linker when building with NDK r27.

## Workaround if you cannot upgrade past AIR 51.3.2.x and see a `libysshared.so` warning

In AIR SDK versions prior to `51.3.3.1`, `libysshared.so` (an unused legacy RTMPE binary) may be flagged with:

```text
PT_GNU_RELRO ... RELRO is not a suffix and its end is not 16 KB aligned
```

If you are temporarily locked to an older 51.2.2.x or 51.3.2.x SDK, you can safely delete `libysshared.so` from the SDK's `Runtime.apk` archives (run from your AIR SDK root directory on macOS/Linux, or remove the files with a zip tool on Windows):

```bash
zip -d runtimes/air/android/device/Runtime.apk lib/armeabi-v7a/libysshared.so
zip -d runtimes/air/android/emulator/Runtime.apk lib/armeabi-v7a/libysshared.so
zip -d runtimes/air/android/device/arm8/Runtime.apk lib/arm64-v8a/libysshared.so
```

Verify that no `libysshared.so` entries remain:

```bash
find runtimes/air/android -name "Runtime.apk" -exec unzip -l {} \; | grep ysshared
```

:::note[Uncompressed JNI libs on AIR 51.2.2.3–51.2.2.4]
If you are using AIR 51.2.2.3 or 51.2.2.4 and `zipalign` reports compressed `.so` files, upgrade to AIR 51.2.2.5+ (which sets `useLegacyPackaging = false` automatically), or add `so` to `<uncompressedExtensions>` in `<android>`.
:::

## Related discussions

- [Android 16 KB page requirement (#3800)](https://github.com/airsdk/Adobe-Runtime-Support/issues/3800)
- [16 KB issue warning from Google despite using AIR 51.2.2.3 (#3980)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/3980)
- [16 KB alignment troubles with `libysshared.so` (#4216)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/4216)
- [AIR 51.3.2.2: `libysshared.so` does not support 16 KB (#4235)](https://github.com/airsdk/Adobe-Runtime-Support/issues/4235)
- [Your application may crash on a 16 KB device (#4306)](https://github.com/airsdk/Adobe-Runtime-Support/issues/4306)
- [Google Play Store: Your app does not support 16 KB memory page sizes (#4314)](https://github.com/airsdk/Adobe-Runtime-Support/issues/4314)
