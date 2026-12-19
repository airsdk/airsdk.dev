---
title: Android Gradle, JDK, and SDK Setup
sidebar_label: Gradle, JDK & SDK Setup
sidebar_position: 2
description: Resolving Android Gradle Plugin and Java version errors, configuring Android Studio SDK packages, understanding adt.cfg precedence, and upgrading KeepAndroidStudioOutput projects.
---

## "Android Gradle plugin requires Java 17 to run"

When targeting Android API 34 or higher, ADT automatically selects Android Gradle Plugin (AGP) 8.x or later, which requires **JDK 17 or newer**. If your environment still points to Java 8 or Java 11, packaging fails with:

```text
Failed to apply plugin 'com.android.internal.application'.
> Android Gradle plugin requires Java 17 to run. You are currently using Java 11.
```

### Solution

1. Install **JDK 17 or JDK 21** (for example, Eclipse Temurin / OpenJDK, or use Android Studio's bundled JetBrains Runtime at `<Android Studio>/jbr`).
2. Point `JAVA_HOME` (and your system `PATH`) to the new JDK, or configure `JAVA_HOME` in `adt.cfg`.
3. Verify the active Java version in a new terminal:

   ```bash
   java -version
   ```

:::tip[Using Windows paths in `adt.cfg`]
`adt.cfg` is parsed as a Java `.properties` file. On Windows, always write paths with forward slashes or escaped double backslashes so ADT does not misread them:

```properties
JAVA_HOME=C:/Program Files/Java/jdk-17
# or
JAVA_HOME=C:\\Program Files\\Java\\jdk-17
```

AIR SDK 51.1.2.1+ automatically rewrites single backslashes for existing Windows paths, but using `/` or `\\` avoids silent parsing issues across all SDK versions.
:::

## "UnsupportedClassVersionError: BouncyCastleProvider: Unsupported major.minor version 52.0"

If `adt` fails with `Unsupported major.minor version 52.0` even though `JAVA_HOME` points to a modern JDK, the `adt` launch script is invoking an older `java` executable (older than Java 8) found earlier on your system `PATH`.

### Solution

Check which `java` binary runs by default (`java -version`), then prepend your JDK's `bin` directory to `PATH` before invoking `adt`:

```bash
export JAVA_HOME="/path/to/jdk-17"
export PATH="$JAVA_HOME/bin:$PATH"
```

## What packages do I need to install from Android Studio?

You do not need every package in the Android Studio SDK Manager. For AIR packaging, install:

1. **Android SDK Platform-Tools** (under **SDK Tools**).
2. **Android SDK Build-Tools** matching your target Android API level (for example, `35.0.x` or `36.0.x` under **SDK Tools**).
3. **Android SDK Platform** matching your target API level (for example, **Android SDK Platform 35** or **36** under **SDK Platforms**).

See [Packaging Android App Bundles](/docs/tutorials/platform/android/packaging-android-app-bundles) for instructions on configuring the Android SDK path via AIR SDK Manager, `adt.cfg` (`AndroidPlatformSDK`), `AIR_ANDROID_SDK_HOME`, or `-platformsdk`.

## Why are my `adt.cfg` settings (such as `CreateAndroidAppBundle`) being ignored?

ADT checks configuration settings in a specific priority order. A setting in a higher-priority location overrides lower-priority files:

1. **Application descriptor** (highest priority), for example `<createAppBundle>true</createAppBundle>` inside the [`<android>`](/docs/building/application-descriptor-files/elements/android#createappbundle) element.
2. **User global `adt.cfg`**: `~/.airsdk/adt.cfg` on macOS/Linux, or `C:\Users\<username>\.airsdk\adt.cfg` on Windows.
3. **SDK-local `adt.cfg`** (lowest priority): `<AIR_SDK>/lib/adt.cfg`.

If `CreateAndroidAppBundle=true` in `<AIR_SDK>/lib/adt.cfg` appears to have no effect, check whether `~/.airsdk/adt.cfg` or your application descriptor overrides it, or enable `DebugOut=true` (or AIR SDK Manager's **Troubleshooting** panel) to inspect the exact ADT command and active overrides.

:::warning[Debugging on device with IntelliJ IDEA]
If `CreateAndroidAppBundle=true` is enabled globally, ADT converts debug APK requests into AAB builds. Because IntelliJ IDEA's Flash plugin installs debug builds via `adb` (which only accepts `.apk` files), on-device debugging will fail. Keep `CreateAndroidAppBundle=false` during development and enable it (or use `-target aab`) only for release packaging.
:::

## Should I hardcode `<gradleVersion>` and `<androidGradlePluginVersion>`?

In most cases, **no**. Recent AIR SDK releases automatically select compatible Gradle and Android Gradle Plugin (AGP) versions based on your `targetSdkVersion` and installed Android SDK tools. Leaving outdated overrides in your `<android>` descriptor block frequently causes Gradle build failures when you update the AIR SDK or target a newer Android API level.

Only specify [`<gradleVersion>`](/docs/building/application-descriptor-files/elements/android#gradleversion), [`<androidGradlePluginVersion>`](/docs/building/application-descriptor-files/elements/android#androidgradlepluginversion), or [`<androidCompileSdkVersion>`](/docs/building/application-descriptor-files/elements/android#androidcompilesdkversion) temporarily if you need to work around a specific toolchain mismatch (for example, pinning Gradle `8.13` / AGP `8.9.1` if a newer Gradle 9+ environment rejects `jcenter()` in an older AIR SDK build):

```xml
<android>
    <gradleVersion>8.13</gradleVersion>
    <androidGradlePluginVersion>8.9.1</androidGradlePluginVersion>
    <androidCompileSdkVersion>36</androidCompileSdkVersion>
</android>
```

## How do I upgrade the AIR SDK when using `KeepAndroidStudioOutput=true`?

If you rely on a generated `AndroidStudioProject` directory (via `KeepAndroidStudioOutput=true` in `adt.cfg`) to build custom Android packages, do **not** try to upgrade by manually replacing `runtimeClasses.jar` inside the old project. This commonly leads to runtime crashes due to mismatched native libraries, Gradle configuration, or bootstrap classes.

Instead:

1. Package a fresh `AndroidStudioProject` using the new AIR SDK with `KeepAndroidStudioOutput=true`.
2. Copy your custom files and Gradle edits into the newly generated project.

:::tip[Consider a Native Extension instead]
If you are using `KeepAndroidStudioOutput=true` solely to add custom Java/Kotlin code or Android resources, packaging that functionality as an [AIR Native Extension (ANE)](/docs/building/using-native-extensions) or using [custom Android resources](/docs/tutorials/platform/android/custom-resources) avoids needing to maintain a separate Android Studio project across SDK upgrades.
:::

## Related discussions

- [Android: Gradle Plugin versions and Java version error (#3285)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/3285)
- [Understanding what to install from Android Studio (#3004)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/3004)
- [Building AAB using IntelliJ IDEA (#3790)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/3790)
- [Flash Builder ADT building Android API 34: Unsupported major.minor version 52.0 (#3409)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/3409)
- [Updated Android Studio, can no longer run on mobile device (#3472)](https://github.com/airsdk/Adobe-Runtime-Support/issues/3472)
- [Upgrading AIR SDK with `KeepAndroidStudioOutput=true` (#3784)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/3784)
- [ADT packaging fails with `Could not find method jcenter()` (#4422)](https://github.com/airsdk/Adobe-Runtime-Support/issues/4422)
