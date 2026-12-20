---
title: macOS Signing, Notarisation, and Mac App Store Distribution
sidebar_label: Signing, Notarisation & App Store
sidebar_position: 1
description: Signing macOS AIR apps directly from macOS Keychain, notarising with xcrun notarytool, and distributing desktop AIR apps on the Mac App Store.
---

## Can I sign macOS apps directly from the macOS Keychain without exporting a `.p12` file?

Yes. On macOS, `adt` supports signing directly against certificates installed in Keychain Access using `-storetype KeychainStore`:

```bash
adt -sign -storetype KeychainStore \
    -alias "Developer ID Application: Your Company (TEAMID)" \
    -target bundle Unsigned.app Signed.app
```

If you have multiple certificates in your Keychain with similar prefixes, pass the full certificate common name (including your Team ID) in `-alias` so `adt` matches the exact certificate unambiguously. See [`adt -sign`](/docs/building/air-developer-tool/commands/sign) for full options.

## Why does macOS Gatekeeper block my `.app`, `.dmg`, or `.pkg`? (Notarising with `notarytool`)

macOS blocks downloaded applications that are unsigned or not notarised by Apple. For distribution outside the Mac App Store:

1. **Sign the `.app` bundle** with your **Developer ID Application** certificate (using `adt -sign -storetype KeychainStore ... -target bundle` or `codesign` with `--options runtime --timestamp`, as covered in [Creating macOS PKG installers](/docs/tutorials/platform/macos/creating-macos-pkg-files)).
2. **Verify the local signature** before creating a `.dmg` or `.pkg`:

   ```bash
   codesign -v -vvv Signed.app
   ```

3. **Create and sign your `.dmg` or `.pkg`** (for `.pkg`, sign with your **Developer ID Installer** certificate using `productbuild`).
4. **Notarise with `xcrun notarytool`** (Apple retired the older `xcrun altool --notarize-app` workflow):

   Store your credentials once in your Keychain:

   ```bash
   xcrun notarytool store-credentials "AC_PASSWORD" \
       --apple-id "you@example.com" \
       --team-id "YOUR_TEAM_ID" \
       --password "your-app-specific-password"
   ```

   Submit the `.dmg` or `.pkg` and wait for Apple's result (replace `MyApp.dmg` with `MyApp.pkg` if submitting a package installer):

   ```bash
   xcrun notarytool submit MyApp.dmg \
       --keychain-profile "AC_PASSWORD" \
       --wait
   ```

   If notarisation returns `Invalid`, inspect the detailed log (which identifies any unsigned ANE frameworks, `.dylib` files, or missing hardened runtime flags):

   ```bash
   xcrun notarytool log <SUBMISSION_ID> --keychain-profile "AC_PASSWORD"
   ```

5. **Staple the notarisation ticket** to the same `.dmg` or `.pkg` artifact you submitted so Gatekeeper can verify the app offline:

   ```bash
   xcrun stapler staple MyApp.dmg
   # or, if you submitted a package installer:
   xcrun stapler staple MyApp.pkg
   ```

## Can a desktop macOS AIR app be distributed through the Mac App Store?

Yes. Desktop AIR applications can be sandboxed, signed, and published on the Mac App Store and macOS TestFlight.

In summary, you will need:

1. **Mac App Store certificates**: `Apple Distribution` (or legacy `3rd Party Mac Developer Application`) for signing the `.app` bundle, and `Mac Installer Distribution` (or legacy `3rd Party Mac Developer Installer`) for signing the `.pkg` with `productbuild`.
2. **App Sandbox & Category configuration**: Configure `LSApplicationCategoryType` and App Sandbox entitlements (including `com.apple.application-identifier`, `com.apple.developer.team-identifier`, and `com.apple.security.app-sandbox`) under [`<macOS>`](/docs/building/application-descriptor-files/elements/macOS) (or in your `entitlements.plist` when signing manually with `codesign`).
3. **Embedded macOS provisioning profile**: Required for macOS TestFlight (`ITMS-90889`) and restricted capabilities (Push Notifications, Sign in with Apple, iCloud, keychain access groups). Copy your `.provisionprofile` to `Contents/embedded.provisionprofile` **after** `adt -package -target bundle` and **before** single-pass inside-out signing with `codesign` (never use `codesign --deep` for signing). Work is underway to support embedding macOS provisioning profiles directly through ADT.
4. **Package and upload**: Build the `.pkg` with `productbuild` and upload via **Transporter** or `iTMSTransporter` (no `notarytool` notarisation required). Note that double-clicking a bundle with an embedded App Store distribution profile will not launch locally; test release builds via TestFlight.

See [Releasing to the Mac App Store](/docs/tutorials/platform/macos/mac-app-store-release) for the full step-by-step walkthrough.

## Related discussions

- [Using certificates directly in the macOS Keychain (#3599)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/3599)
- [How to notarise on macOS with `notarytool` (#3075)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/3075)
- [How to open a `.app` on macOS without Gatekeeper errors (#3299)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/3299)
- [Can a macOS desktop AIR app be distributed through the Mac App Store? (#4143)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/4143)
- [AIR on the Mac App Store and TestFlight (#4258)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/4258)
