---
title: Targeting Android API Levels, Edge-to-Edge, and Large Screens
sidebar_label: Target API, Edge-to-Edge & Large Screens
sidebar_position: 3
description: How to update Android targetSdkVersion (API 34, 35, 36), handle Android 15 edge-to-edge safe areas, and respond to Android 16 large-screen resizability and orientation warnings.
---

## How do I target a newer Android API level (API 34, 35, or 36)?

Google Play periodically raises the minimum `targetSdkVersion` required for new apps and updates. To target a newer API level:

1. **Check AIR SDK support**: Update to an AIR SDK release that supports your required API level. The most reliable source for the supported `targetSdkVersion` and `minSdkVersion` of any release is the bundled `Release_Notes_AIR_SDK_*.pdf` (also accessible via the AIR SDK Manager).
2. **Install matching Android SDK components**: In Android Studio's SDK Manager, install the corresponding **Android SDK Platform** (for example, Platform 35 or 36) and **Android SDK Build-Tools** (`35.x` or `36.x`).
3. **Declare `<uses-sdk>` in your Android manifest**: Set your `minSdkVersion` and `targetSdkVersion` using either `apm` or manual `<manifestAdditions>`:

   **Using the AIR Package Manager (`apm`)**

   Generate your Android configuration (if you have not already):

   ```bash
   apm generate config android
   ```

   Edit `config/android/AndroidManifest.xml`:

   ```xml
   <?xml version="1.0" encoding="utf-8"?>
   <manifest xmlns:android="http://schemas.android.com/apk/res/android"
       xmlns:tools="http://schemas.android.com/tools">

       <uses-sdk android:minSdkVersion="23" android:targetSdkVersion="36" />

       <application>
       </application>

   </manifest>
   ```

   Then regenerate your application descriptor:

   ```bash
   apm generate app-descriptor
   ```

   **Editing the application descriptor manually**

   Add `<uses-sdk>` inside [`<manifestAdditions>`](/docs/building/application-descriptor-files/elements/android#manifestadditions):

   ```xml
   <android>
       <manifestAdditions><![CDATA[
           <manifest android:installLocation="auto">
               <uses-sdk android:minSdkVersion="23" android:targetSdkVersion="36" />
           </manifest>
       ]]></manifestAdditions>
   </android>
   ```

4. **Remove stale Gradle overrides**: Unless you need a specific workaround, remove old `<gradleVersion>`, `<androidGradlePluginVersion>`, or `<androidBuildToolsVersion>` overrides from `<android>` so ADT can select versions compatible with the target API.
5. **Verify the final manifest**: Open the resulting `.aab` or `.apk` in Android Studio (**Build > Analyze APK...**) and confirm `AndroidManifest.xml` reports the expected `targetSdkVersion`.

## Why does my app draw behind the status bar or navigation bar after targeting API 35+?

Starting with Android 15 (API level 35), Android enforces **edge-to-edge** display by default for apps targeting API 35 or higher. Your stage extends behind the system status bar, display cutout (notch), and gesture/navigation bar instead of being automatically inset below them.

### Solution

- **Position UI using `Screen.mainScreen.safeArea`**: In ActionScript, use `Screen.mainScreen.safeArea` (for example, `safeArea.y`, `safeArea.height`, and `safeArea.width`) to keep interactive controls and HUD elements inside the unobstructed region, matching the approach used on iOS.
- **Configure `<displayCutoutMode>`**: Set [`<displayCutoutMode>`](/docs/building/application-descriptor-files/elements/android#displaycutoutmode) (`default`, `always`, `never`, or `shortEdges`) inside `<android>` to control how your window interacts with camera cutouts. Note that on Android 15+, `shortEdges` behaves equivalently to `always`.

## How do I handle the Play Console warning "Remove resizability and orientation restrictions in your app to support large screen devices"?

When targeting or preparing for Android 16 (API level 36), Google Play may display a recommendation flagging AIR's internal orientation methods:

```text
We detected the following resizability and orientation restrictions in your app:
com.adobe.air.OrientationManager.setAspectRatio
com.adobe.air.OrientationManager.setOrientation
```

### What this means

- Starting in Android 16 (API 36), the OS ignores fixed orientation and resizability locks (`screenOrientation`, `resizeableActivity`, `minAspectRatio`, `maxAspectRatio`, and programmatic orientation requests) on **large-screen devices** (devices with a smallest screen width of `600dp` or greater, such as tablets, foldables, and desktop windowing modes).
- **Games are exempt**: Android's large-screen orientation/resizability override excludes applications declared with `android:appCategory="game"` in the `<application>` manifest element.
- **Non-game apps**: Adapt your layout to `Event.RESIZE` on the stage so your UI responds cleanly to both portrait and landscape orientations and multi-window resizing.
- **Minimum window dimensions (`minWidth` / `minHeight`)**: Declaring `<layout android:minWidth="..." android:minHeight="..." />` on the activity is still honoured as a hard resize floor in Android 16 desktop/freeform windowing mode, though in split-screen mode the user can still drag the divider smaller (which crops the activity).

## Why do I get `error 404: Android attribute android:screenOrientation is not allowed to be overridden`?

AIR manages the main activity's orientation from its manifest template and blocks direct overrides of `android:screenOrientation` in `<manifestAdditions>`.

### Solution

Configure your app's orientation using the [`<aspectRatio>`](/docs/building/application-descriptor-files/elements/initialWindow) and `<autoOrients>` elements inside `<initialWindow>` instead:

```xml
<initialWindow>
    <aspectRatio>landscape</aspectRatio>
    <autoOrients>true</autoOrients>
</initialWindow>
```

## Fixing `android:hardwareAccelerated` manifest merger conflicts

When adding modern Android ad or mediation SDKs alongside API 35/36, Gradle's manifest merger may fail with:

```text
Attribute application@hardwareAccelerated value=(false) from AndroidManifest.xml
is also present at [...] value=(true).
```

Add `android:hardwareAccelerated="true"` to the `<application>` element:

### Option 1: Using the AIR Package Manager (`apm`)

1. Generate the Android configuration file (if you have not already):

   ```bash
   apm generate config android
   ```

2. Edit `config/android/AndroidManifest.xml` to add `android:hardwareAccelerated="true"` on `<application>`:

   ```xml
   <?xml version="1.0" encoding="utf-8"?>
   <manifest xmlns:android="http://schemas.android.com/apk/res/android"
       xmlns:tools="http://schemas.android.com/tools">

       <application android:hardwareAccelerated="true">
       </application>

   </manifest>
   ```

3. Regenerate your application descriptor:

   ```bash
   apm generate app-descriptor
   ```

### Option 2: Editing the application descriptor manually

```xml
<android>
    <manifestAdditions><![CDATA[
        <manifest android:installLocation="auto">
            <application android:hardwareAccelerated="true" />
        </manifest>
    ]]></manifestAdditions>
</android>
```

## Related discussions

- [How to target SDK 34? (#3337)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/3337)
- [Updating to Android 16 advice & `hardwareAccelerated` conflict (#4297)](https://github.com/airsdk/Adobe-Runtime-Support/issues/4297)
- [Documentation of supported Android API levels for each AIR SDK version (#4392)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/4392)
- [Android AIR SDK 51.2.2.5 app safe area problem (#4062)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/4062)
- [Remove resizability and orientation restrictions for large screen devices (#3704)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/3704)
- [Android's large-screen behaviour on API 36+ (#4406)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/4406)
- [Manifest: `android:screenOrientation`? (#3171)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/3171)
