---
title: Play Console Warnings, Diagnostics, and Common Packaging Issues
sidebar_label: Play Console & Diagnostics
sidebar_position: 6
description: Fixing Google Play AIDL billing rejections, R8/ProGuard obfuscation warnings, Slow Start metrics, BundleConfig.pb errors, checking which AIR SDK built an APK/AAB, and captive runtime packaging on Android.
---

## Google Play rejects my app for using deprecated AIDL Play Billing

If you manually add `<uses-permission android:name="com.android.vending.BILLING" />` to `<manifestAdditions>` without integrating a current Google Play Billing Library (for example, to configure pre-registration before adding in-app purchases), Google Play rejects the upload with:

```text
We've detected that one or more of the app bundles included in this release
are using the following Play Billing Library versions: AIDL
```

### Solution

Google Play no longer permits declaring the `BILLING` permission without a supported Play Billing Library version. Integrate an up-to-date In-App Billing ANE (which bundles the Play Billing Library and adds the required `com.google.android.play.billingclient.version` `<meta-data>` entry to your manifest; if using [`apm`](/docs/basics/install-apm), install or update the extension and run `apm generate app-descriptor`), or remove the `com.android.vending.BILLING` permission until in-app purchases are implemented.

## Google Play warnings about R8/ProGuard obfuscation and native debug symbols

When uploading an AAB, Google Play Console may warn about low R8 obfuscation percentages (`App optimization is below our threshold`) or missing deobfuscation/debug symbol files.

### Solution

- **Update your AIR SDK**: AIR SDK 51.4.1.1+ and 51.5.1.1+ include updated R8 configuration and optimisation support for AAB builds.
- **If you obfuscate custom ANE JARs with R8/ProGuard**: Add keep rules to preserve the AIR Flash Runtime Extensions (FRE) entry points so obfuscation does not break the ActionScript-to-Java bridge:

  ```proguard
  # Keep the Adobe AIR native interface so it does not break ANEs
  -keep class com.adobe.fre.** { *; }
  -keep class * implements com.adobe.fre.FREExtension { *; }
  ```

## How can I improve Google Play Console "Slow Start" metrics?

Android measures Time to Initial Display (TTID) from process launch until the first frame is drawn. Because the AIR runtime must load its native library, initialise the ActionScript VM, load ANEs, and parse the SWF before ActionScript code runs, older AIR builds can show elevated "Slow Start" percentages (> 5 seconds) on lower-end devices.

### Solution

Update to **AIR SDK 51.2.2.4 or later** (or 51.3.1.1+ for explicit configuration control). Newer AIR builds use asynchronous startup (`<asyncStartup>true</asyncStartup>` by default) to present an initial frame promptly before completing runtime bootstrap, significantly reducing Play Console Slow Start rates.

If your application requires synchronous bootstrap during Android's `onCreate` lifecycle (for example, due to specific ANE or Scout startup dependencies), you can opt out via [`<asyncStartup>false</asyncStartup>`](/docs/building/application-descriptor-files/elements/android#asyncstartup).

## "Error: File 'BundleConfig.pb' was not found" when uploading to Google Play

Renaming a `.apk` file to `.aab` does **not** create an Android App Bundle. Google Play requires a genuine AAB package built with Gradle.

### Solution

- **Command line (`adt`)**: Package with `-target aab` (see [Packaging Android App Bundles](/docs/tutorials/platform/android/packaging-android-app-bundles)).
- **IDEs without an AAB target (such as Adobe Animate or IntelliJ IDEA)**: Add `<createAppBundle>true</createAppBundle>` inside the [`<android>`](/docs/building/application-descriptor-files/elements/android#createappbundle) section of your application descriptor, or set `CreateAndroidAppBundle=true` in `adt.cfg`. Note that if your IDE requests an `.apk` output filename, ADT will still write AAB contents into that file, so rename the output to `.aab` only after confirming ADT actually built an AAB.

## How can I tell which AIR SDK version was used to build an existing APK or AAB?

You can check the AIR runtime version of any packaged `.apk` or `.aab` in three ways:

1. **Inspect `libCore.so` (no device needed)**: Unzip the `.apk` or `.aab`, locate `libCore.so` (under `lib/arm64-v8a/` in an APK, or `base/lib/arm64-v8a/` in an AAB), and run:

   ```bash
   grep -Eao '[0-9]{2}\.[0-9]+\.[0-9]+\.[0-9]+' libCore.so
   ```

2. **Check `adb logcat` on launch**: Install and launch the app with USB debugging connected; AIR logs its version and ABI at startup:

   ```text
   I AIR VERSION: :51.5.1.1
   I DEVICE ARCH: :arm64-v8a
   ```

3. **Inspect DEX classes**: In Android Studio's **Build > Analyze APK...**, open the `.dex` file and check `air.com.adobe.appentry.GetVersionCode.AIR_BUILD_VERSION`.

## Can I run `.air` files directly on Android (or install `Runtime.apk`)?

No. Shared AIR runtime support on Android was discontinued years ago, and `Runtime.apk` inside the SDK is only a packaging template used by ADT (not a standalone app launcher).

Every Android AIR application must be packaged with a **captive runtime** as an `.apk` (for testing/sideloading) or `.aab` (for Google Play) using [`adt -package`](/docs/building/air-developer-tool/commands/package) or your IDE.

## Related discussions

- [Google Play rejects apps/APKs with the Billing permission (#3292)](https://github.com/airsdk/Adobe-Runtime-Support/issues/3292)
- [Google Play: Obfuscation 1% - R8/ProGuard & Debug Symbols (#4323)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/4323)
- [Optimising Google Play Console Slow Start metrics (#4030)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/4030)
- [Building AAB using IntelliJ IDEA / `BundleConfig.pb` error (#3790)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/3790)
- [Is it possible to know with which version of AIR an AAB/APK was built? (#3170)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/3170)
- [Cannot open `.air` file or `Runtime.apk` on Android (#3411)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/3411)
