---
title: Releasing to the Mac App Store
sidebar_position: 2
description: Step-by-step guide to configuring Mac App Store certificates, App Sandbox entitlements, embedding a macOS provisioning profile after AIR packaging, inside-out code signing, and uploading a .pkg to App Store Connect and TestFlight.
---

This tutorial walks through packaging, sandboxing, signing, and submitting a desktop macOS AIR application to the **Mac App Store** and **macOS TestFlight**.

:::info[Distributing outside the Mac App Store?]
If you are distributing your `.dmg` or `.pkg` directly from your website using **Developer ID** certificates and Apple notarisation (`xcrun notarytool`), see [Creating macOS PKG installers](/docs/tutorials/platform/macos/creating-macos-pkg-files) instead.
:::

---

## 1. Apple Developer Portal Setup

All Mac App Store signing assets are managed in the [Apple Developer Portal](https://developer.apple.com/account/resources/certificates/list) under **Certificates, Identifiers & Profiles**.

### Register an Explicit macOS App ID

1. Go to **Identifiers** and click **`+`** to register a new **App ID** (type **App**).
2. Select **Explicit** and enter your reverse-domain Bundle ID (for example, `com.example.AppName`). This must match the `<id>` in your AIR application descriptor.
3. Enable any capabilities your app uses on macOS (such as Push Notifications, Sign in with Apple, iCloud, or In-App Purchase) and click **Register**.

### Create Mac App Store Certificates

Create and install two certificates into your macOS **login** Keychain:

- **`Apple Distribution`** (or legacy `3rd Party Mac Developer Application`): Used to sign your `.app` bundle and embedded frameworks.
- **`Mac Installer Distribution`** (or legacy `3rd Party Mac Developer Installer`): Used by `productbuild` to sign the `.pkg` installer uploaded to App Store Connect.

### Create a Mac App Store Provisioning Profile (`.provisionprofile`)

1. Go to **Profiles** and click **`+`**.
2. Under **Distribution**, select **Mac App Store Connect** and click **Continue**.
3. Select your macOS **App ID** and your **`Apple Distribution`** certificate.
4. Name the profile, generate it, and download the `.provisionprofile` file.

:::note[Why a macOS provisioning profile is required]
Although a basic sandboxed Mac App Store app without restricted capabilities can sometimes ship without a profile, **macOS TestFlight always requires an embedded provisioning profile** (omitting it fails App Store Connect validation with `ITMS-90889`). Restricted capabilities (such as APNs Push Notifications, Sign in with Apple, iCloud, and data-protection `keychain-access-groups`) also require a matching profile. Note that macOS uses `.provisionprofile` rather than iOS's `.mobileprovision`, and you must regenerate it whenever you change capabilities on your App ID.
:::

---

## 2. Configure the Application Descriptor (`-app.xml`)

Configure your Mac App Store category, usage descriptions, and App Sandbox entitlements inside [`<macOS>`](/docs/building/application-descriptor-files/elements/macOS) in your application descriptor:

```xml
<macOS>
    <InfoAdditions><![CDATA[
        <key>LSApplicationCategoryType</key>
        <string>public.app-category.utilities</string>
        <key>LSMinimumSystemVersion</key>
        <string>12.0</string>
        <key>ITSAppUsesNonExemptEncryption</key>
        <false/>
    ]]></InfoAdditions>
    <Entitlements><![CDATA[
        <key>com.apple.application-identifier</key>
        <string>TEAMID.com.example.AppName</string>
        <key>com.apple.developer.team-identifier</key>
        <string>TEAMID</string>
        <key>com.apple.security.app-sandbox</key>
        <true/>
        <key>com.apple.security.files.user-selected.read-write</key>
        <true/>
    ]]></Entitlements>
</macOS>
```

Keep these macOS-specific details in mind:

- **macOS vs. iOS entitlement keys**: macOS uses `com.apple.application-identifier` and `com.apple.developer.aps-environment` (unlike iOS's `application-identifier` and `aps-environment`).
- **Additional sandbox capabilities**: Add keys only for capabilities your app actually uses, such as `com.apple.security.network.client`, `com.apple.security.files.bookmarks.app-scope`, `com.apple.security.device.camera`, or `com.apple.security.device.microphone`.
- **Microphone entitlement nuance**: `com.apple.security.device.microphone` is the **App Sandbox** entitlement. If you also enable Hardened Runtime (`--options runtime`) during signing, include `com.apple.security.device.audio-input` as well.
- **Usage descriptions**: If your app accesses the camera, microphone, or other protected resources, include the corresponding `NS*UsageDescription` keys in `<InfoAdditions>`.
- **Export compliance**: Only set `ITSAppUsesNonExemptEncryption` to `<false/>` if your app genuinely uses exempt standard encryption.

---

## 3. Package the macOS Application Bundle

First, build your macOS captive runtime bundle (`.app`) using `adt -package -target bundle`:

```bash
adt -package \
    -storetype pkcs12 \
    -keystore ../certs/air_cert.p12 \
    -target bundle \
    AppName.app \
    AppName-app.xml \
    -extdir ane/ \
    -C bin AppName.swf \
    -C assets .
```

:::info[Native ADT support]
ADT does not currently embed a macOS provisioning profile directly during packaging or `adt -sign`. Work is underway to make this possible directly through ADT; in the meantime, embed the profile and sign the `.app` bundle using the steps below.
:::

### 1. Clean permissions and extended attributes

AIR outputs some read-only files inside the `.app`, and macOS extended attributes (such as quarantine metadata) can cause `codesign` to fail:

```bash
xattr -cr AppName.app
chmod -R u+rwX AppName.app
```

*(If you are using an older AIR SDK that still includes legacy files such as `WebKit.dylib` inside `Adobe AIR.framework`, removing `WebKit.dylib` avoids Mac App Store private-API rejections, though it disables legacy `HTMLLoader` support.)*

### 2. Embed the provisioning profile before signing

Copy your Mac App Store `.provisionprofile` into the bundle at `Contents/embedded.provisionprofile`:

```bash
cp AppName.provisionprofile AppName.app/Contents/embedded.provisionprofile
```

:::warning[Order matters: embed after AIR packaging and before signing]
Always copy `embedded.provisionprofile` into `AppName.app/Contents/` **after** `adt -package -target bundle` finishes and **before** running `codesign`. Adding or modifying `embedded.provisionprofile` after signing invalidates the bundle signature.
:::

### 3. Prepare `entitlements.plist`

Create an `entitlements.plist` file matching your App ID, Team ID, and App Sandbox capabilities:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
    <key>com.apple.application-identifier</key>
    <string>TEAMID.com.example.AppName</string>
    <key>com.apple.developer.team-identifier</key>
    <string>TEAMID</string>
    <key>com.apple.security.app-sandbox</key>
    <true/>
    <key>com.apple.security.files.user-selected.read-write</key>
    <true/>
</dict>
</plist>
```

:::note[Hardened Runtime (`com.apple.security.cs.*`) entitlements]
Keys such as `com.apple.security.cs.allow-jit`, `com.apple.security.cs.allow-unsigned-executable-memory`, and `com.apple.security.cs.disable-library-validation` are **Hardened Runtime** exception entitlements. Only include `cs.*` exceptions if you pass `--options runtime` to `codesign` and your AIR SDK version requires them. Because every bundled framework is signed with your own Team ID below, `com.apple.security.cs.disable-library-validation` should not be needed and can invite extra Mac App Store review scrutiny.
:::

### 4. Sign inside-out in a single pass

Sign all nested binaries and frameworks from the inside out, finishing with the outer `.app` bundle. Modern AIR SDKs (50.2.3.6+) place `Adobe AIR.framework` and macOS ANE frameworks inside `Contents/Frameworks/` (older AIR SDKs placed ANE frameworks under `Contents/Resources/META-INF/AIR/extensions/`).

:::warning[Never use `codesign --deep` when signing]
`--deep` has been deprecated for signing since macOS 13.0. Passing `--deep` with `--entitlements` overwrites your clean inner framework signatures and stamps app-level entitlements (such as `app-sandbox` and `application-identifier`) onto nested frameworks. A single clean inside-out pass without `--deep` is deterministic and sufficient.
:::

```bash
CERT="Apple Distribution: Your Company (TEAMID)"
AIR="AppName.app/Contents/Frameworks/Adobe AIR.framework"

# 1. Sign innermost binaries inside Adobe AIR.framework (only those that exist)
for BIN in \
  "$AIR/Versions/1.0/Adobe AIR_64 Helper" \
  "$AIR/Versions/1.0/Adobe AIR_64" \
  "$AIR/Versions/1.0/Adobe AIR"; do
  [ -e "$BIN" ] && codesign -f --timestamp -s "$CERT" "$BIN"
done
codesign -f --timestamp -s "$CERT" "$AIR"

# 2. Sign each ANE framework (sign any inner dylibs/helpers before their enclosing framework)
for FW in AppName.app/Contents/Frameworks/*.framework; do
  [ "$(basename "$FW")" = "Adobe AIR.framework" ] && continue
  codesign -f --timestamp -s "$CERT" "$FW"
done

# 3. Sign the main .app bundle once, with entitlements and WITHOUT --deep
codesign -f --timestamp --strict --entitlements entitlements.plist -s "$CERT" AppName.app
```

*(Add `--options runtime` consistently across the commands above if you are enabling Hardened Runtime alongside App Sandbox.)*

---

## 4. Verify the Signed Bundle

Before building the `.pkg`, verify the code signature, app entitlements, nested framework cleanliness, and embedded provisioning profile:

```bash
# Verify the entire bundle signature (--deep is valid for --verify)
codesign --verify --deep --strict --verbose=2 AppName.app

# Inspect app entitlements
codesign -d --entitlements - --xml AppName.app

# Confirm nested frameworks do NOT carry app-level entitlements (output should be empty)
codesign -d --entitlements - --xml "AppName.app/Contents/Frameworks/Adobe AIR.framework"

# Inspect the embedded provisioning profile (check App ID, Team ID, and entitlements)
security cms -D -i AppName.app/Contents/embedded.provisionprofile
```

---

## 5. Build the `.pkg` and Upload to App Store Connect

Package the signed `.app` into a signed `.pkg` installer using `productbuild` with your **`Mac Installer Distribution`** certificate:

```bash
productbuild --component AppName.app /Applications \
    --sign "Mac Installer Distribution: Your Company (TEAMID)" \
    AppName.pkg
```

Upload `AppName.pkg` to App Store Connect using either:

- **Apple Transporter**: Download **Transporter** from the Mac App Store, sign in with your Apple Developer account, drag `AppName.pkg` into the window, and click **Deliver**.
- **Command line (`iTMSTransporter`)**: Use Transporter's `iTMSTransporter` CLI with an App Store Connect API key (with `AuthKey_<KEY_ID>.p8` placed in `~/.appstoreconnect/private_keys/`):

  ```bash
  iTMSTransporter \
      -m upload \
      -assetFile AppName.pkg \
      -apiKey YOUR_KEY_ID \
      -apiIssuer YOUR_ISSUER_UUID
  ```

:::note[Notarisation is not needed for Mac App Store builds]
Unlike direct distribution outside the Mac App Store, builds uploaded to App Store Connect are processed and signed by Apple automatically. Do not run `xcrun notarytool` or `xcrun stapler` on a Mac App Store `.pkg`.
:::

Once processing completes in App Store Connect, assign the build to testers in **TestFlight** or submit it for **App Store Review**.

---

## 6. Testing and Common Pitfalls

- **Double-clicking `AppName.app` locally fails to launch**: This is expected once a Mac App Store distribution `.provisionprofile` is embedded, because App Store distribution profiles contain no `ProvisionedDevices` list and macOS blocks local execution. For local testing, embed a **Mac Development** provisioning profile (or use a development build without restricted entitlements), and test the release build through **TestFlight**.
- **SDK or deployment target rejections (`ITMS-90725`, `ITMS-90208`, `ITMS-90899`)**: Keep your AIR SDK current so binaries are built against Apple's required macOS SDK version, ensure `LSMinimumSystemVersion` in `Info.plist` matches your minimum macOS target (macOS 12.0+ for TestFlight), and recompile native ANE frameworks with `-mmacosx-version-min=12.0` rather than binary-patching Mach-O load commands.
- **Xcode Organizer profile cache**: Xcode 16+ stores cached provisioning profiles in `~/Library/Developer/Xcode/UserData/Provisioning Profiles`.
- **TestFlight In-App Purchase "Account Not In This Store"**: On macOS TestFlight, storefront mismatches between the Mac App Store app and TestFlight can trigger this error. Sign out of the Mac App Store app, restart, sign back in with the matching region Apple Account, and confirm your app's territory availability in App Store Connect to verify purchase and receipt flows end-to-end.
