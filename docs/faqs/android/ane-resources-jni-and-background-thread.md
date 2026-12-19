---
title: Android Native Extensions (ANEs) and Background Threading
sidebar_label: ANEs & Background Threading
sidebar_position: 5
description: Solving FREContext.getResourceId() errors under Gradle, understanding runtimeInBackgroundThread trade-offs, fixing JNI libc++_shared.so changes in AIR 51.2+, and resolving missing ANE resources.
---

## Why does `FREContext.getResourceId()` fail when building with Gradle?

In older AIR SDKs that used the legacy APK packager (`<BuildLegacyAPK>true</BuildLegacyAPK>`), ANE Java code commonly looked up Android resources using `FREContext.getResourceId("string.my_value")`. Under modern Gradle builds (used for both AAB and APK packaging), `FREContext.getResourceId()` can fail or crash at runtime because Gradle packages library resources under the library's own namespace and `R` class rather than merging them into AIR's legacy lookup table.

### Solution

Update your ANE's Java/Kotlin code to reference resources directly through your extension's generated `R` class (for example, `com.example.myane.R.string.my_value`), or resolve them dynamically via standard Android `Resources`:

```java
int resId = context.getActivity()
    .getResources()
    .getIdentifier("my_value", "string", context.getActivity().getPackageName());
```

Avoid falling back to `<BuildLegacyAPK>true</BuildLegacyAPK>`, as it does not work for AAB builds and lacks support for modern Android APIs and Gradle-based ANEs.

## Should I enable `<runtimeInBackgroundThread>true</runtimeInBackgroundThread>`?

The [`<runtimeInBackgroundThread>`](/docs/building/application-descriptor-files/elements/android#runtimeinbackgroundthread) flag (default `false`) runs the AIR runtime on a dedicated background thread instead of Android's main UI thread.

### Trade-offs to consider

- **Why it exists**: Separating the AIR execution/rendering loop from the Android UI thread allows Android to keep processing OS input events even when ActionScript work takes longer than expected, which can reduce Application Not Responding (ANR) reports.
- **Known limitations and risks**:
  - Native Android UI elements such as `StageText` and `StageWebView` must interact with Android's main UI thread. Synchronous cross-thread operations (such as text selection menus or drawing `StageText` to a bitmap) can behave unexpectedly or even introduce thread-synchronisation pauses.
  - Older ANEs that assume their native `FREFunction` calls execute on Android's main UI thread may freeze, soft-lock on startup, or crash when `runtimeInBackgroundThread` is `true`.

### Recommendation

Leave `runtimeInBackgroundThread` at its default (`false`) unless you are specifically investigating ANR rates. If you enable it, update all ANEs to current versions (for example, via `apm update` and `apm generate app-descriptor`) and test startup, `StageText`, `StageWebView`, and every ANE interaction thoroughly on physical Android devices.

## Why does my native C/C++ (JNI) ANE throw `Error #3500` starting in AIR 51.2.2.1?

If an Android ANE using native C/C++ code via JNI works on AIR 51.1.x but fails on AIR 51.2.2.1+ with:

```text
ArgumentError: Error #3500: The extension context does not have a method with the name ...
```

the most common cause is a missing `libc++_shared.so` dependency.

As part of the changes for Android 16 KB page-size compliance, AIR 51.2.2.1 switched to **statically linking `libc++`**, meaning the AIR runtime no longer bundles `libc++_shared.so` inside the APK/AAB. Any native ANE that dynamically linked against `libc++_shared.so` relying on the runtime to provide it will fail to load its native library.

### Solution

Rebuild the ANE using one of the following approaches:

- **Preferred**: Statically link the C++ standard library (`c++_static`) when building your ANE's `.so` library with Android NDK r28+ (which also ensures 16 KB page alignment).
- **Alternative**: Bundle a 16 KB-aligned `libc++_shared.so` (from your NDK's `sysroot/usr/lib/<arch>/`) inside your ANE's native library set.

## Missing resource errors (such as `google_play_services_version`) when building with ANEs

If Gradle packaging fails complaining about a missing resource such as `@integer/google_play_services_version` after updating ANEs or editing `<manifestAdditions>`:

1. **Check required dependency ANEs**: Ensure all dependency extensions (for example, `com.distriqt.playservices.Base` or AndroidX dependency ANEs) are included in your build and listed under `<extensions>` in your application descriptor.
2. **Regenerate your application descriptor**: Modern Gradle-based ANEs merge many manifest entries automatically and no longer require legacy `<meta-data>` lines manually copied from older tutorials. If you use [`apm`](/docs/basics/install-apm), run `apm generate app-descriptor` to rebuild clean manifest additions.

## Related discussions

- [`FREContext.getResourceId()` doesn't work using Android Gradle plug-in (#3617)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/3617)
- [Is it recommended to use `runtimeInBackgroundThread`? (#3609)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/3609)
- [Conflict between ANE and `runtimeInBackgroundThread` (#4211)](https://github.com/airsdk/Adobe-Runtime-Support/issues/4211)
- [Android JNI works differently since AIR 51.2.2.1 (#4128)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/4128)
- [Cannot set Android permission / missing `google_play_services_version` (#3068)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/3068)
