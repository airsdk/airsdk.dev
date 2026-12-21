---
title: iOS Assets.car and Launch Screens
sidebar_label: Assets.car & Launch Screens
sidebar_position: 1
description: Fixing "Packaging Error, please check your assets.car file" crashes, "Add a 1024x1024 App Icon" App Store Connect rejections, custom launch screens not appearing, and deprecated Default-*.png hangs.
---

## App crashes on launch with "Packaging Error, please check your assets.car file"

If your iOS app installs cleanly but crashes after roughly a second with a packaging error referencing `Assets.car`, the most common cause is a **missing or outdated AIR splash screen imageset** inside your custom `Assets.car`:

1. **Free-tier or expired commercial licence**: Without an active commercial AIR SDK licence, ADT injects the HARMAN splash screen, which expects AIR's splash images (found in `<AIR_SDK>/lib/aot/res`) to be compiled into `Assets.car`. If your commercial licence recently expired, this crash can appear suddenly even if your `Assets.car` did not change.
2. **AIR SDK update changed splash assets**: Certain AIR SDK updates (such as AIR 51.5.1.1) update the required splash assets in `<AIR_SDK>/lib/aot/res`, meaning an `Assets.car` compiled for an older SDK must be regenerated.

### Solution

- **Check your licence status first**: Run `adt -license` in a terminal to confirm whether your commercial licence is active. If it expired, renew it and ensure the new `adt.lic` is installed (see the licence precedence note below).
- **Regenerate `Assets.car` with the AIR assets included**:
  - **Recommended**: Use [AIR-ImageScripts](https://github.com/distriqt/AIR-ImageScripts) (which also provides a GitHub Action if you do not have a Mac) to compile both your app icons and the required AIR assets into `Assets.car`. By default it generates the AIR 51.5+ format (`air_splash.imageset`); if you are building with an earlier AIR SDK (pre-51.5), pass `--asset-version legacy` so it includes `splash_landscape.imageset` and `splash_portrait.imageset` instead.
  - **Manually with Xcode**: Open your Xcode project's `Assets.xcassets`, drag the splash imageset(s) from `<AIR_SDK>/lib/aot/res` into the asset catalogue alongside `AppIcon` (`air_splash.imageset` for AIR 51.5+, or `splash_landscape.imageset` and `splash_portrait.imageset` for earlier SDKs), then compile `Assets.car` with `xcrun actool`.

## App Store Connect says "Add a 1024x1024 App Icon in Asset Catalog" or `ITMS-90023`

Sometimes an IPA uploads cleanly through Transporter and even installs on TestFlight, yet App Store Connect refuses submission with:

- `Add a 1024 x 1024 pixel App Store icon in the asset catalog in Xcode.`
- `ITMS-90023: Missing required icon file - The bundle does not contain an app icon for iPad of exactly '167x167' pixels...`

This happens when `Assets.car` was compiled in Xcode using the single-size `1024x1024` Universal icon template (missing individual icon sizes or the `ios-marketing` metadata entry expected by App Store Connect) or when `Assets.car` was omitted from the packaged IPA root.

### Solution

1. **Generate `Assets.car` with [AIR-ImageScripts](https://github.com/distriqt/AIR-ImageScripts)** so all required icon sizes and marketing icon metadata are generated cleanly.
2. If you generate `Assets.car` manually in Xcode, select `AppIcon` in `Assets.xcassets`, open the **Attributes Inspector** on the right, change **iOS** from **Single Size** to **All Sizes**, and supply every required icon slot (including the 1024x1024 App Store / marketing slot and iPad sizes such as 152x152 and 167x167).
3. Verify the packaged IPA by renaming `.ipa` to `.zip`, extracting it, and confirming `Assets.car` sits directly inside `Payload/<YourApp>.app/`.

## Custom launch screen is not displayed (still shows the HARMAN splash screen)

If you have an active commercial licence, a valid `LaunchScreen.storyboardc`, and `<key>UILaunchStoryboardName</key><string>LaunchScreen</string>` in [`<InfoAdditions>`](/docs/building/application-descriptor-files/elements/iPhone#infoadditions), yet the app still displays the HARMAN splash screen, check for a stale `adt.lic` file in your user home directory.

ADT prioritises `~/.airsdk/adt.lic` over `<AIR_SDK>/lib/adt.lic`. If an older or expired licence file remains in `~/.airsdk/adt.lic`, ADT uses that file even after you copy a fresh `adt.lic` into the SDK's `lib/` folder.

### Solution

1. Run `adt -license` to check which licence ADT is loading and whether it is valid.
2. Replace or remove the stale `~/.airsdk/adt.lic` (or `C:\Users\<username>\.airsdk\adt.lic` on Windows) so only your current licence file is active.
3. If you use [`apm`](/docs/basics/install-apm), ensure `UILaunchStoryboardName` is configured in `config/ios/InfoAdditions.xml` rather than edited directly in the generated descriptor:

   ```bash
   apm generate config ios
   ```

   ```xml
   <plist version="1.0">
   <dict>

       <key>UILaunchStoryboardName</key>
       <string>LaunchScreen</string>

   </dict>
   </plist>
   ```

   Then regenerate your descriptor with `apm generate app-descriptor`.

## Startup crash in `isLaunchScreenPresent` or hang with `Default-*.png`

- **Crash in `-[CTStandaloneViewController isLaunchScreenPresent]`**: Your `Info.plist` references a launch storyboard (`UILaunchStoryboardName`), but `LaunchScreen.storyboardc` was not packaged into the root of the `.ipa`. Explicitly include `LaunchScreen.storyboardc` alongside `Assets.car` in your packaging command or IDE config (for example, under `airOptions.ios.files` in VS Code's `asconfig.json`).
- **Startup hang in `ipa-ad-hoc` / `ipa-app-store` on newer iOS versions**: Legacy `Default-*.png` launch images (`UILaunchImages`) have been deprecated by Apple since iOS 13 and can cause startup hangs on newer iOS releases when combined with launch storyboards. Remove all `Default-*.png` files from your ADT packaging command and rely on a compiled `LaunchScreen.storyboardc` instead.

## Related discussions

- [iOS app crashes with "Packaging Error, please check your assets.car file" (#4231)](https://github.com/airsdk/Adobe-Runtime-Support/issues/4231)
- [App Store Connect says "Add a 1024x1024 App Icon in Asset Catalog" (#4237)](https://github.com/airsdk/Adobe-Runtime-Support/issues/4237)
- [`Assets.car` missing 1024 icon on App Store Connect (#3883)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/3883)
- [`Assets.car` update with AIR SDK 51.5.1.1 (#4388)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/4388)
- [Custom launch screen not displayed despite licence and assets setup (#3741)](https://github.com/airsdk/Adobe-Runtime-Support/issues/3741)
- [Crash in `isLaunchScreenPresent` when debugging on iPad (#3052)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/3052)
- [`UILaunchImages` (`Default-*.png`) causing startup hang (#4242)](https://github.com/airsdk/Adobe-Runtime-Support/issues/4242)
