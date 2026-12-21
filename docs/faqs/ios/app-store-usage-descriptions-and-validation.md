---
title: App Store Usage Descriptions and Submission Validation
sidebar_label: App Store Validation & Usage Strings
sidebar_position: 2
description: Resolving Apple App Store rejections for auto-generated Camera, Photo Library, and Location purpose strings, MinimumOSVersion errors (ITMS-90068), and Invalid Signature (90035) errors from hidden macOS files.
---

## App Store rejection: "purpose strings include placeholder text or are otherwise insufficient"

When submitting an AIR application to the App Store, Apple's automated review may reject the build with a message referencing placeholder `"Required by Apple"` strings:

```text
An automated analysis of the submission indicates the following purpose strings,
also called usage description strings, include placeholder text or are otherwise insufficient:
- NSCameraUsageDescription, NSPhotoLibraryUsageDescription,
  NSLocationWhenInUseUsageDescription, NSLocationAlwaysUsageDescription,
  NSLocationAlwaysAndWhenInUseUsageDescription: "Required by Apple"
```

### Why this happens

Because the AIR runtime links against iOS Camera, Photo Library, and Location frameworks internally, Apple requires matching usage description keys in `Info.plist` even if your ActionScript code does not call those APIs. If you do not supply your own strings in [`<InfoAdditions>`](/docs/building/application-descriptor-files/elements/iPhone#infoadditions), ADT automatically inserts default entries (historically `"Required by Apple"`).

### Solution

1. **Supply clear usage descriptions in `InfoAdditions`**: Override each key with a complete, clear explanation of how your app handles (or does not use) the resource. If your app **does** use any of these features (for example, taking photos or saving screenshots), describe the exact feature and give a concrete example of how the data is used.

#### Option 1: Using the AIR Package Manager (`apm`)

If you manage your project configuration with [`apm`](/docs/basics/install-apm):

1. Generate the iOS configuration files (if you have not already):

   ```bash
   apm generate config ios
   ```

2. Edit `config/ios/InfoAdditions.xml` to include the usage description strings:

   ```xml
   <plist version="1.0">
   <dict>

       <key>NSCameraUsageDescription</key>
       <string>This app does not use the camera. If access is not granted, the app will continue to function normally.</string>
       <key>NSPhotoLibraryUsageDescription</key>
       <string>This app does not access your photo library. If access is not granted, the app will continue to function normally.</string>
       <key>NSLocationWhenInUseUsageDescription</key>
       <string>This app does not use your location. If access is not granted, the app will continue to function normally.</string>
       <key>NSLocationAlwaysUsageDescription</key>
       <string>This app does not use your location. If access is not granted, the app will continue to function normally.</string>
       <key>NSLocationAlwaysAndWhenInUseUsageDescription</key>
       <string>This app does not use your location. If access is not granted, the app will continue to function normally.</string>

   </dict>
   </plist>
   ```

3. Regenerate your application descriptor:

   ```bash
   apm generate app-descriptor
   ```

#### Option 2: Editing the application descriptor manually

Add the keys directly inside [`<InfoAdditions>`](/docs/building/application-descriptor-files/elements/iPhone#infoadditions):

```xml
<iPhone>
    <InfoAdditions><![CDATA[
        <key>NSCameraUsageDescription</key>
        <string>This app does not use the camera. If access is not granted, the app will continue to function normally.</string>
        <key>NSPhotoLibraryUsageDescription</key>
        <string>This app does not access your photo library. If access is not granted, the app will continue to function normally.</string>
        <key>NSLocationWhenInUseUsageDescription</key>
        <string>This app does not use your location. If access is not granted, the app will continue to function normally.</string>
        <key>NSLocationAlwaysUsageDescription</key>
        <string>This app does not use your location. If access is not granted, the app will continue to function normally.</string>
        <key>NSLocationAlwaysAndWhenInUseUsageDescription</key>
        <string>This app does not use your location. If access is not granted, the app will continue to function normally.</string>
    ]]></InfoAdditions>
</iPhone>
```

2. **Update your AIR SDK**: AIR SDK 51.4.1.1+ updated the built-in fallback strings to be less generic, though defining your own explicit descriptions in `InfoAdditions` remains the safest way to avoid automated rejections.

:::note[About `<excludeDefaultUsageDescriptions>`]
Setting [`<excludeDefaultUsageDescriptions>true</excludeDefaultUsageDescriptions>`](/docs/building/application-descriptor-files/elements/iPhone#excludedefaultusagedescriptions) prevents ADT from injecting default strings, but because the AIR runtime still links against those system frameworks, you must still provide valid purpose strings in `<InfoAdditions>` for App Store submission.
:::

## "ITMS-90068: The value provided for the key MinimumOSVersion '12.0' is not acceptable"

When Apple raises the minimum iOS version accepted by App Store Connect, builds packaged with an older AIR SDK default (`12.0`) will fail upload validation with `ITMS-90068`.

### Solution

Explicitly set `MinimumOSVersion` (for example, `15.0` or higher to match your ANEs and Apple's current requirement).

#### Option 1: Using the AIR Package Manager (`apm`)

1. Generate the iOS configuration files (if you have not already):

   ```bash
   apm generate config ios
   ```

2. Edit `config/ios/InfoAdditions.xml`:

   ```xml
   <plist version="1.0">
   <dict>

       <key>MinimumOSVersion</key>
       <string>15.0</string>

   </dict>
   </plist>
   ```

3. Regenerate your application descriptor:

   ```bash
   apm generate app-descriptor
   ```

#### Option 2: Editing the application descriptor manually

Add `MinimumOSVersion` inside [`<InfoAdditions>`](/docs/building/application-descriptor-files/elements/iPhone#infoadditions):

```xml
<iPhone>
    <InfoAdditions><![CDATA[
        <key>MinimumOSVersion</key>
        <string>15.0</string>
    ]]></InfoAdditions>
</iPhone>
```

Updating to AIR SDK 51.4.1.1 or later also raises the SDK's default `MinimumOSVersion`.

## "Asset validation failed (90035) Invalid Signature" when packaging with custom ANEs or macOS assets

If an `.ipa` builds cleanly and runs in development, yet TestFlight or App Store Connect rejects it with `Asset validation failed (90035) Invalid Signature`, check for hidden macOS metadata files such as `.DS_Store` or `._.DS_Store` inside your project assets or custom ANE folders.

When folders created on macOS are copied to Windows and packaged into an ANE or IPA, ADT on Windows may include `._.DS_Store` inside the app bundle and signature, causing Apple's signature verification to reject the upload.

### Solution

1. Search your project and ANE build directories for hidden `.DS_Store` and `._*` files and delete them before packaging.
2. On macOS, you can verify the signature of an extracted `.ipa` (including nested frameworks and sealed resources) to pinpoint broken files:

   ```bash
   codesign --verify --deep --strict --verbose=2 Payload/YourApp.app
   ```

## Related discussions

- [Automatically created descriptions for iOS Camera and Location usage cause rejection (#4317)](https://github.com/airsdk/Adobe-Runtime-Support/issues/4317)
- [Purpose strings must clearly and completely describe your use of data (#4290)](https://github.com/airsdk/Adobe-Runtime-Support/issues/4290)
- [App rejected for unused symbols referencing features that are not used (#4371)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/4371)
- [`MinimumOSVersion '12.0'` is not acceptable (#4329)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/4329)
- [Asset validation failed (90035) Invalid Signature from `._.DS_Store` (#3542)](https://github.com/airsdk/Adobe-Runtime-Support/issues/3542)
