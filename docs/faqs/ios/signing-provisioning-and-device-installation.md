---
title: iOS Code Signing, Provisioning Profiles, and Device Installation
sidebar_label: Signing, Profiles & Devices
sidebar_position: 4
description: Resolving "The signing certificate is not from the expected issuer", ApplicationVerificationFailed (0xe8008015), silent IntelliJ IPA build exits, and wireless IPA installation.
---

## "The signing certificate is not from the expected issuer"

When packaging an `.ipa`, ADT validates the certificate chain of your `.p12` file and throws:

```text
General security error: The signing certificate is not from the expected issuer
```

(or App Store Connect rejects the build with `Validation failed (409): The bundle is not signed using an Apple submission certificate`).

### Cause

The `.p12` file contains the wrong type of Apple certificate, most commonly an **Apple Push Services (APNS)** certificate (issued under CA-G4) rather than an **Apple Development** or **Apple Distribution** signing certificate. Push notification certificates are only used by your push server to talk to APNS and must not be used to sign `.ipa` packages.

### Solution

1. In the Apple Developer portal (**Certificates, Identifiers & Profiles > Certificates**), create an **Apple Development** certificate (for testing/debugging) or **Apple Distribution** certificate (for Ad-Hoc / TestFlight / App Store).
2. Download and double-click the `.cer` file to install it into macOS **Keychain Access**.
3. In Keychain Access, expand the disclosure arrow next to the certificate, select **both the certificate and its private key**, right-click, and export them together as a `.p12` file.
4. If you enabled a capability such as Push Notifications on your App ID, regenerate your `.mobileprovision` profile so it links to your Development/Distribution certificate and update [`<Entitlements>`](/docs/building/application-descriptor-files/elements/iPhone#entitlements) in your application descriptor. If you use [`apm`](/docs/basics/install-apm), run `apm generate config ios`, add your custom entitlements inside `config/ios/Entitlements.xml` (wrapped in `<plist version="1.0"><dict>...</dict></plist>`), and run `apm generate app-descriptor`.

## "ApplicationVerificationFailed" with code `0xe8008015` when installing to a device

Installing a development or ad-hoc `.ipa` via `adt -installApp` or your IDE can fail with:

```text
ERROR: Install failed. Got error "ApplicationVerificationFailed" with code 0xe8008015:
A valid provisioning profile for this executable was not found.
```

### Common causes and fixes

1. **Certificate created after the provisioning profile**: The most frequent cause is downloading a `.mobileprovision` file and *then* creating a new signing certificate. Every provisioning profile embeds an explicit list of authorised certificates. Edit and re-download the provisioning profile in the Apple Developer portal so it includes the certificate you are signing with.
2. **Certificate type mismatch**: Ensure a Development profile is paired with an Apple Development certificate, and an Ad-Hoc profile is paired with an Apple Distribution certificate (App Store profiles cannot be sideloaded directly via USB; use TestFlight instead).
3. **Device UDID not included**: Confirm the target iPhone or iPad UDID is registered in the Apple Developer portal and checked inside the provisioning profile.
4. **App ID or entitlements mismatch**: Confirm `<id>` in your application descriptor matches the profile's App ID and that every entitlement in `<Entitlements>` is enabled on that App ID.

## Packaging an `.ipa` in IntelliJ IDEA quits silently without producing an `.ipa`

If IntelliJ IDEA runs through compilation (creating `.swf` and `.dSYM` files) and finishes without displaying an error, yet no `.ipa` file is produced, ADT is typically failing during code signing or linking and the IDE is not surfacing the output.

### Solution

Enable ADT debug logging to see the exact error:

1. Open **AIR SDK Manager > Troubleshooting** (or add `DebugOut=true` to `~/.airsdk/adt.cfg`).
2. Re-run the `.ipa` build in IntelliJ IDEA.
3. Inspect the Troubleshooting log or `~/adt.log` for the underlying certificate, provisioning profile, or linker error.

## How can I install an `.ipa` on an iOS device wirelessly (without a USB cable)?

If you cannot connect your iPhone or iPad over USB:

1. **Xcode over Wi-Fi (recommended if you have a Mac)**: Put your Mac and iOS device on the same Wi-Fi network, open **Xcode > Window > Devices and Simulators**, select your device, and click the **`+`** button under **Installed Apps** to browse for and install your `.ipa`.
2. **TestFlight**: Upload an `ipa-app-store` build via Transporter and install it wirelessly through Apple's TestFlight app.
3. **Ad-Hoc over-the-air (OTA)**: Sign an `ipa-ad-hoc` build with an Ad-Hoc provisioning profile containing the device's UDID and distribute it via an HTTPS manifest link or an OTA distribution service.

See [Packaging an IPA](/docs/tutorials/platform/ios/packaging-ipa) for the available `-target` options (`ipa-debug`, `ipa-test`, `ipa-ad-hoc`, and `ipa-app-store`).

## Related discussions

- [Failing to package IPA with `unexpected issuer` from Animate (#3697)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/3697)
- [Cannot create right certificate for Adobe Animate AIR (#3112)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/3112)
- [`ApplicationVerificationFailed` with code `0xe8008015` when installing to device (#3829)](https://github.com/airsdk/Adobe-Runtime-Support/issues/3829)
- [Building `.ipa` in IntelliJ quits without error before finishing (#3585)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/3585)
- [Installing IPAs over-the-air (#3449)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/3449)
