---
title: iOS Runtime, iPad Multitasking, and Diagnostics
sidebar_label: Runtime, iPad & Diagnostics
sidebar_position: 5
description: Checking which AIR SDK version built an IPA, what Capabilities.os returns on iPad, supporting iPad Split Screen multitasking, and preserving EncryptedLocalStore data across iOS updates.
---

## How can I check which AIR SDK version was used to build an existing `.ipa`?

Every `.ipa` built by ADT records the AIR SDK version inside its `Info.plist`:

1. Rename `YourApp.ipa` to `YourApp.zip` and extract it.
2. Open `Payload/<YourApp>.app/Info.plist` (on macOS, you can convert or read binary plists with `plutil -p Payload/<YourApp>.app/Info.plist`).
3. Look for the `CTAirSdkVersion` key:

   ```xml
   <key>CTAirSdkVersion</key>
   <string>51.5.1.1</string>
   ```

## What does `Capabilities.os` return on an iPad?

On modern iPadOS devices, `Capabilities.os` returns a string in the format:

```text
iPadOS <os_version> <iPad_model_identifier>
```

For example: `iPadOS 17.6 iPad8,6` (whereas iPhones report `iPhone OS <os_version> <iPhone_model_identifier>`).

When detecting iOS/iPadOS in ActionScript, check for both prefixes or use `Capabilities.version` (which begins with `IOS` on both iPhone and iPad) rather than checking only for `"iPhone"`:

```actionscript
var isIOS:Boolean = Capabilities.version.toUpperCase().indexOf("IOS") == 0;
```

## How do I enable Split Screen (Multitasking) on iPadOS?

By default, iOS AIR applications run full-screen and iPadOS displays `"Split Screen is not supported"` if a user tries to open the app alongside another window.

To enable iPad Split View and Slide Over:

1. Add `<multitasking>true</multitasking>`, `<launchScreen>`, and `<assetsCar>` inside the `<iPhone>` element of your application descriptor:

   ```xml
   <iPhone>
       <launchScreen>LaunchScreen.storyboardc</launchScreen>
       <assetsCar>Assets.car</assetsCar>
       <multitasking>true</multitasking>
   </iPhone>
   ```

2. Ensure your app supports all orientations (`<autoOrients>true</autoOrients>` and `<aspectRatio>any</aspectRatio>` in `<initialWindow>`), packages `LaunchScreen.storyboardc` and `Assets.car` at the bundle root, and sets `UILaunchStoryboardName` in `<InfoAdditions>`, all of which Apple and ADT require for iPad multitasking.
3. Listen for `Event.RESIZE` on `stage` and adapt your layout dynamically to `stage.stageWidth`, `stage.stageHeight`, and `Screen.mainScreen.safeArea`.

## Preserving `EncryptedLocalStore` data across iOS app updates

On iOS, `EncryptedLocalStore` relies on Apple Keychain / application identity protection tied to your app's identifier (`application-identifier`), publisher/signing identity, and your [`<encryptedLocalStorage>`](/docs/building/application-descriptor-files/elements/encryptedLocalStorage) settings.

If existing users lose access to stored `EncryptedLocalStore` values after an update:

1. **Keep the App ID and Team ID consistent**: Confirm the `application-identifier` entitlement (`<TeamID>.<BundleID>`) in the new provisioning profile matches the previous release.
2. **Do not change `<encryptedLocalStorage>` modes mid-flight**: Changing `storageMode` or `fallbackMode` between releases can prevent previously stored items from being read.
3. **Test upgrade paths with the same signing profile type**: Upgrading a TestFlight/App Store install with a Development-signed build (or vice versa) uses a different signing identity and can reproduce Keychain access errors that do not occur on a genuine App Store update. Always test upgrades between builds signed with matching distribution profiles (for example, TestFlight to TestFlight).

## Related discussions

- [Is `encryptedLocalStorage` on iOS related to Apple Developer Certificates? (and checking `CTAirSdkVersion`) (#4324)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/4324)
- [`Capabilities.os` and iPad (#3424)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/3424)
- [How to support Screen Split on iOS? (#3502)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/3502)
- [iOS app descriptor `multitasking` configuration (#3736)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/3736)
