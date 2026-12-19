---
title: Removing Automatically Added Android Permissions
sidebar_label: Auto-Added Android Permissions
sidebar_position: 1
description: Why extra permissions appear in packaged Android APKs and AABs, how to inspect the merged manifest, and how to remove unwanted permissions using tools:node="remove".
---

## Why do extra permissions appear in my APK or AAB?

When packaging an Android App Bundle (AAB) or APK with Gradle, the Android manifest merger automatically combines your application descriptor's [`manifestAdditions`](/docs/building/application-descriptor-files/elements/android#manifestadditions) with the manifests bundled inside any Native Extensions (ANEs) and their transitive Android/Gradle library dependencies.

As a result, Google Play Console may list permissions that you never declared in your application descriptor. Common examples include:

- `com.google.android.gms.permission.AD_ID`
- `android.permission.ACCESS_ADSERVICES_AD_ID`, `ACCESS_ADSERVICES_ATTRIBUTION`, and `ACCESS_ADSERVICES_TOPICS`
- `android.permission.ACCESS_NETWORK_STATE`, `WAKE_LOCK`, and `FOREGROUND_SERVICE`
- `com.google.android.c2dm.permission.RECEIVE`

These are typically merged in by third-party libraries such as Google Play Services, AdMob (Google Mobile Ads), or Firebase. In most cases this is expected behaviour, though permissions such as `com.google.android.gms.permission.AD_ID` can trigger Google Play policy or Data Safety warnings if your app declares that it does not use an advertising ID.

## How to remove an unwanted permission

You can instruct the Android manifest merger to strip a specific permission using the Android `tools:node="remove"` attribute.

### Option 1: Using the AIR Package Manager (`apm`)

If you manage your project configuration with [`apm`](/docs/basics/install-apm):

1. Generate the Android manifest configuration file (if you have not already):

   ```bash
   apm generate config android
   ```

2. Open `config/android/AndroidManifest.xml`, ensure the `xmlns:tools` namespace is declared on the root `<manifest>` element, and add the permission with `tools:node="remove"`:

   ```xml
   <?xml version="1.0" encoding="utf-8"?>
   <manifest xmlns:android="http://schemas.android.com/apk/res/android"
       xmlns:tools="http://schemas.android.com/tools">

       <uses-sdk android:minSdkVersion="23" android:targetSdkVersion="35" />

       <uses-permission
           android:name="com.google.android.gms.permission.AD_ID"
           tools:node="remove" />

       <application>
       </application>

   </manifest>
   ```

3. Regenerate your application descriptor and rebuild your package:

   ```bash
   apm generate app-descriptor
   ```

### Option 2: Editing the application descriptor manually

If you maintain your application descriptor directly without `apm`, add the `xmlns:tools="http://schemas.android.com/tools"` namespace to the `<manifest>` tag inside `<manifestAdditions>` and declare the permission with `tools:node="remove"`:

```xml
<android>
    <manifestAdditions><![CDATA[
        <manifest android:installLocation="auto"
            xmlns:tools="http://schemas.android.com/tools">

            <uses-permission android:name="android.permission.INTERNET" />
            <uses-permission
                android:name="com.google.android.gms.permission.AD_ID"
                tools:node="remove" />

        </manifest>
    ]]></manifestAdditions>
</android>
```

:::warning[Check library requirements before removing permissions]
Only remove a merged permission if you are sure your app does not rely on the underlying feature. Removing a permission required by an active SDK (such as an advertising or push notification SDK) can cause runtime failures or unexpected behaviour.
:::

## How to inspect the final merged manifest

To verify which permissions are present in your packaged build (and confirm that `tools:node="remove"` took effect):

1. **Android Studio APK Analyzer**: Open Android Studio, select **Build > Analyze APK...**, choose your `.apk` or `.aab`, and inspect `AndroidManifest.xml`.
2. **Keep the generated Gradle project**: Add `KeepAndroidStudioOutput=true` to your `adt.cfg` file (see [Packaging Android App Bundles](/docs/tutorials/platform/android/packaging-android-app-bundles)) to retain the intermediate Android Studio project and inspect the Gradle manifest merger report in `app/build/outputs/logs/manifest-merger-*-report.txt`. This report shows exactly which dependency introduced each permission.

## Related discussions

- [Android permissions being automatically added during AAB build (#4181)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/4181)
- [Unexpected `com.google.android.gms.permission.AD_ID` permission in packed build (#3678)](https://github.com/airsdk/Adobe-Runtime-Support/issues/3678)