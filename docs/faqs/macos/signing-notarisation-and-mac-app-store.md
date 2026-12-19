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

Yes. Desktop AIR applications can be signed, sandboxed, and published on the Mac App Store (including macOS TestFlight).

### Key requirements

1. **Sign with your Mac App Store certificate**: Signing the `.app` bundle via `adt -sign` with your `3rd Party Mac Developer Application` certificate automatically includes the four AIR runtime entitlements (`com.apple.security.cs.allow-jit`, `com.apple.security.cs.allow-dyld-environment-variables`, `com.apple.security.cs.allow-unsigned-executable-memory`, and `com.apple.security.cs.disable-library-validation`) and merges any additional entries from `<macOS><Entitlements>`. If you sign manually with `codesign` instead of `adt -sign`, you must explicitly include those runtime entitlements in your entitlements `.plist` alongside your sandbox entitlements.
2. **Configure App Category and Sandbox Entitlements** in your application descriptor under [`<macOS>`](/docs/building/application-descriptor-files/elements/macOS) (`<InfoAdditions>` and `<Entitlements>`):

   ```xml
   <macOS>
       <InfoAdditions><![CDATA[
           <key>LSApplicationCategoryType</key>
           <string>public.app-category.utilities</string>
       ]]></InfoAdditions>
       <Entitlements><![CDATA[
           <key>com.apple.application-identifier</key>
           <string>TEAMID.com.example.myapp</string>
           <key>com.apple.developer.team-identifier</key>
           <string>TEAMID</string>
           <key>com.apple.security.app-sandbox</key>
           <true/>
           <key>com.apple.security.files.user-selected.read-write</key>
           <true/>
       ]]></Entitlements>
   </macOS>
   ```

   Add additional sandbox entitlements (such as `com.apple.security.network.client` or `com.apple.security.files.bookmarks.app-scope`) according to the capabilities your app requires.

3. **Include a macOS provisioning profile** (just as on iOS), package the signed `.app` into a `.pkg` using `productbuild` with your `3rd Party Mac Developer Installer` certificate, and upload the `.pkg` to App Store Connect via Apple's **Transporter** app.

## Related discussions

- [Using certificates directly in the macOS Keychain (#3599)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/3599)
- [How to notarise on macOS with `notarytool` (#3075)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/3075)
- [How to open a `.app` on macOS without Gatekeeper errors (#3299)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/3299)
- [Can a macOS desktop AIR app be distributed through the Mac App Store? (#4143)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/4143)
- [AIR on the Mac App Store and TestFlight (#4258)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/4258)
