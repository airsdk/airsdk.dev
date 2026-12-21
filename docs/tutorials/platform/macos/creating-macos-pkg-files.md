---
title: Creating macOS PKG installers
sidebar_position: 1
description: Step-by-step guide to creating, signing, notarising, and stapling a macOS .pkg installer for an AIR application distributed outside the Mac App Store.
---

This tutorial walks through packaging a desktop macOS AIR application as a `.app` bundle, signing it with **Developer ID** certificates, building a signed `.pkg` installer, and notarising it with Apple's `xcrun notarytool` for distribution outside the Mac App Store.

:::info[Releasing to the Mac App Store or TestFlight?]
Mac App Store and macOS TestFlight releases use different certificates (`Apple Distribution` / `Mac Installer Distribution`), App Sandbox entitlements, and an embedded `.provisionprofile` without `notarytool`. See [Releasing to the Mac App Store](/docs/tutorials/platform/macos/mac-app-store-release) instead.
:::

---

## 1. Prepare Certificates in Keychain Access

To distribute outside the Mac App Store without Gatekeeper blocking your app, you need an active [Apple Developer Program](https://developer.apple.com/programs/) membership and two certificates installed in your macOS **login** Keychain:

- **`Developer ID Application`**: Signs your `.app` bundle and its embedded frameworks.
- **`Developer ID Installer`**: Signs the `.pkg` installer created by `productbuild`.

### Create and install both certificates

1. Open **Keychain Access** on your Mac and generate a Certificate Signing Request via **Keychain Access > Certificate Assistant > Request a Certificate From a Certificate Authority...** (select **Saved to disk**).
2. In the [Apple Developer Portal](https://developer.apple.com/account/resources/certificates/list), go to **Certificates, Identifiers & Profiles > Certificates** and click **`+`**.
3. Create a **Developer ID Application** certificate using your CSR, download the `.cer` file, and double-click it to install into your **login** keychain.
4. Repeat the process to create and install a **Developer ID Installer** certificate into your **login** keychain.

:::warning[Avoid duplicate certificates across keychains]
Install your signing certificates in your **login** keychain only. Installing the same certificate into both the `login` and `System` keychains can cause `codesign` and `productbuild` to fail with an ambiguous identity error. Also avoid editing the certificate's trust settings to **Always Trust** (leave trust at **Use System Defaults**).
:::

### Verify your signing identities and certificate chain

Run the following command in Terminal to confirm macOS sees both certificates as valid code-signing identities:

```bash
security find-identity -v -p codesigning
security find-identity -v -p basic | grep "Developer ID Installer"
```

You should see entries similar to:

```text
"Developer ID Application: Your Company (TEAMID)"
"Developer ID Installer: Your Company (TEAMID)"
```

If Keychain Access reports an incomplete chain or missing issuer, download and install the **Developer ID - G2** intermediate certificate from [Apple PKI](https://www.apple.com/certificateauthority/) into your **login** keychain.

---

## 2. Package the macOS Application Bundle (`.app`)

First, build an unsigned macOS captive runtime bundle using `adt -package -target bundle` with a standard PKCS12 (`.p12`) AIR signing certificate (for this initial packaging step, use PKCS12 rather than `KeychainStore`, as `KeychainStore` may not work reliably on the `-package` step):

```bash
adt -package \
    -storetype PKCS12 \
    -keystore ../certs/air_cert.p12 \
    -tsa http://zeitstempel.dfn.de \
    -target bundle \
    AppName.unsigned.app \
    AppName-app.xml \
    -C bin AppName.swf \
    -C bin assets \
    -C bin icons \
    -extdir ane
```

*(Omit `-storepass` to enter the keystore password interactively, or pass it securely in CI.)*

:::tip[Encrypting the SWF (optional)]
If you use AIR's `swfencrypt` tool, run it **after** `adt -package` and **before** signing the `.app` bundle (modifying the SWF after signing invalidates the code signature):

```bash
"$AIR_HOME/bin/swfencrypt" \
    -in bin/AppName.swf \
    -out AppName.unsigned.app/Contents/Resources/AppName.swf
```
:::

:::tip[Finding your existing IDE `adt` command]
If you already package for another platform in an IDE (such as IntelliJ IDEA), you can inspect the exact `adt` arguments it uses by enabling **Enable debug log output** under **AIR SDK Manager > Configuration** (which sets `DebugOut=true` in `~/.airsdk/adt.cfg`), running a build, and checking `~/adt.log`.
:::

If your app requires specific macOS capabilities or privacy prompts (such as camera or microphone access), add your keys under [`<macOS>`](/docs/building/application-descriptor-files/elements/macOS) (`<InfoAdditions>` and `<Entitlements>`) in your application descriptor before packaging.

---

## 3. Sign the `.app` Bundle

Apple requires all Developer ID macOS apps submitted for notarisation to be signed with **Hardened Runtime** (`--options runtime`) and a secure **timestamp** (`--timestamp`).

You can either let **ADT sign the bundle natively** (recommended on AIR SDK 51.1.2.2+) or **sign manually from the inside out with `codesign`** (useful when you want full control in custom build scripts).

### Option A: Native Signing with ADT (Recommended for AIR 51.1.2.2+)

Modern AIR SDKs (51.1.2.2+ include fixes that avoid attaching app entitlements to nested libraries and handle Keychain certificate lookup cleanly) can sign `AppName.unsigned.app` directly against your macOS Keychain via [`adt -sign`](/docs/building/air-developer-tool/commands/sign):

```bash
adt -sign \
    -storetype KeychainStore \
    -alias "Developer ID Application: Your Company (TEAMID)" \
    -target bundle \
    AppName.unsigned.app \
    AppName.app

rm -rf AppName.unsigned.app
```

ADT native signing copies the bundle to `AppName.app`, applies Hardened Runtime with the AIR runtime entitlements, signs the embedded frameworks, and merges any additional entries defined in `<macOS><Entitlements>`.

### Option B: Manual Inside-Out Signing with `codesign`

If you prefer to control signing directly (for example, to strip unused legacy files, sign custom helper binaries, or omit unnecessary entitlements), rename `AppName.unsigned.app` to `AppName.app` and run the steps below:

#### 1. Clean extended attributes and permissions

AIR outputs some read-only files inside the bundle, and macOS extended attributes (such as quarantine metadata) can cause `codesign` to fail:

```bash
xattr -cr AppName.app
chmod -R u+rwX AppName.app
```

#### 2. Create `app.entitlements`

Because Developer ID notarisation requires **Hardened Runtime** (`--options runtime`), create an `app.entitlements` file with the Hardened Runtime exceptions required by the AIR runtime:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
    <key>com.apple.security.cs.allow-dyld-environment-variables</key>
    <true/>
    <key>com.apple.security.cs.allow-jit</key>
    <true/>
    <key>com.apple.security.cs.allow-unsigned-executable-memory</key>
    <true/>
</dict>
</plist>
```

:::note[Entitlements hygiene]
- When every bundled framework (including `Adobe AIR.framework` and all ANE frameworks) is signed with your own Team ID, `com.apple.security.cs.disable-library-validation` is generally not required and can be omitted. Only add it if your app must load third-party plugins signed by another team.
- If your app accesses the camera or microphone under Hardened Runtime, also add `<key>com.apple.security.device.camera</key><true/>` and/or `<key>com.apple.security.device.audio-input</key><true/>` (along with the matching `NSCameraUsageDescription` / `NSMicrophoneUsageDescription` keys in `<macOS><InfoAdditions>`).
:::

#### 3. Sign inside-out in a single pass

Sign nested binaries and frameworks from the inside out, always including `--options runtime` and `--timestamp`. Do **not** pass `--deep` when signing (it has been deprecated by Apple since macOS 13.0 and stamps app-level entitlements onto nested frameworks).

Modern AIR SDKs (50.2.3.6+) place `Adobe AIR.framework` and macOS ANE frameworks inside `Contents/Frameworks/` (older AIR SDKs placed ANE frameworks under `Contents/Resources/META-INF/AIR/extensions/<extension-name>/META-INF/ANE/MacOS-x86-64/`).

```bash
CERT="Developer ID Application: Your Company (TEAMID)"
AIR="AppName.app/Contents/Frameworks/Adobe AIR.framework"

# 1. Sign innermost executables inside Adobe AIR.framework, then the framework itself
for BIN in \
  "$AIR/Versions/1.0/Adobe AIR_64 Helper" \
  "$AIR/Versions/1.0/Adobe AIR_64" \
  "$AIR/Versions/1.0/Adobe AIR"; do
  [ -e "$BIN" ] && codesign -f --options runtime --timestamp -s "$CERT" "$BIN"
done
codesign -f --options runtime --timestamp -s "$CERT" "$AIR"

# 2. Sign each ANE framework (sign any nested .dylib or helper binaries before their framework)
for FW in AppName.app/Contents/Frameworks/*.framework; do
  [ "$(basename "$FW")" = "Adobe AIR.framework" ] && continue
  codesign -f --options runtime --timestamp -s "$CERT" "$FW"
done

# 3. Sign the main .app bundle last with your entitlements (WITHOUT --deep)
codesign -f --options runtime --strict --timestamp --entitlements app.entitlements -s "$CERT" AppName.app
```

### Verify the Signed `.app` Bundle

Before building the installer, verify the signature, entitlements, and local execution of `AppName.app`:

```bash
# Verify the bundle signature (--deep is valid for --verify)
codesign --verify --deep --strict --verbose=2 AppName.app

# Inspect app entitlements
codesign -d --entitlements - --xml AppName.app

# Confirm nested frameworks do not carry app-level entitlements (output should be empty)
codesign -d --entitlements - --xml "AppName.app/Contents/Frameworks/Adobe AIR.framework"
```

Launch `AppName.app` locally to confirm it starts and behaves normally before creating the installer.

---

## 4. Create and Sign the `.pkg` Installer

Package the signed `AppName.app` bundle into a signed `.pkg` installer using `productbuild` with your **`Developer ID Installer`** certificate:

```bash
productbuild \
    --component AppName.app /Applications \
    --sign "Developer ID Installer: Your Company (TEAMID)" \
    AppName.pkg
```

:::tip[Adding a license agreement screen]
If you want the macOS Installer wizard to display a license agreement (`.rtf`) or custom installer metadata, see [Appendix: Adding a License Agreement to the Installer](#appendix-adding-a-license-agreement-to-the-installer) at the end of this guide.
:::

*(If you prefer a drag-to-Applications `.dmg` instead of a wizard-style `.pkg`, create the `.dmg` containing your signed `AppName.app` using `hdiutil`, sign the `.dmg` with your `Developer ID Application` certificate, and follow the same `notarytool` and `stapler` steps below.)*

---

## 5. Notarise and Staple the `.pkg`

Apple requires all Developer ID software distributed outside the Mac App Store to be notarised. Apple retired `xcrun altool --notarize-app`, so notarisation must use **`xcrun notarytool`**.

### 1. Store credentials once in Keychain

You can authenticate with either an **Apple ID + app-specific password** (created at [account.apple.com](https://account.apple.com)) or an **App Store Connect API key** (recommended for CI):

```bash
# Option 1: Apple ID + app-specific password
xcrun notarytool store-credentials "NOTARY_PROFILE" \
    --apple-id "you@example.com" \
    --team-id "YOUR_TEAM_ID" \
    --password "your-app-specific-password"

# Option 2: App Store Connect API key (recommended for CI)
xcrun notarytool store-credentials "NOTARY_PROFILE" \
    --key ~/.appstoreconnect/private_keys/AuthKey_YOUR_KEY_ID.p8 \
    --key-id "YOUR_KEY_ID" \
    --issuer "YOUR_ISSUER_UUID"
```

### 2. Submit the `.pkg` and wait for Apple's result

```bash
xcrun notarytool submit AppName.pkg \
    --keychain-profile "NOTARY_PROFILE" \
    --wait
```

If notarisation returns **`Invalid`**, inspect the detailed log using the submission ID printed above:

```bash
xcrun notarytool log <SUBMISSION_ID> --keychain-profile "NOTARY_PROFILE"
```

The log pinpoints the exact binary, ANE framework, or `.dylib` that failed signature, timestamp, or Hardened Runtime checks. Fix any flagged items, re-sign the `.app`, rebuild the `.pkg`, and submit again.

### 3. Staple the notarisation ticket and verify Gatekeeper

Once notarisation returns **`Accepted`**, staple the ticket to your `.pkg` so macOS Gatekeeper can verify it offline:

```bash
xcrun stapler staple -v AppName.pkg
```

Run a final validation check to confirm both the stapled ticket and Gatekeeper assessment pass:

```bash
xcrun stapler validate AppName.pkg
spctl --assess -vvv --type install AppName.pkg
```

`spctl` should report `accepted` with `source=Notarized Developer ID`. Your `.pkg` is now ready for distribution.

---

## Appendix: Adding a License Agreement to the Installer

To show a license agreement (`.rtf`) or custom title and description in the macOS Installer wizard, replace the single `productbuild --component` command in Step 4 with a two-step `pkgbuild` + `productbuild` flow:

1. Create a `config/macdist.xml` distribution file referencing your component package and license file:

   ```xml
   <?xml version="1.0" encoding="utf-8"?>
   <installer-gui-script minSpecVersion="1">
       <title>AppName</title>

       <license file="license.rtf" />

       <options customize="never" />
       <choices-outline>
           <line choice="install"/>
       </choices-outline>
       <choice id="install" visible="true" title="Install" description="Install AppName">
           <pkg-ref id="AppName-component.pkg">AppName-component.pkg</pkg-ref>
       </choice>
   </installer-gui-script>
   ```

2. Build the signed component `.pkg` with `pkgbuild` and wrap it into the final distribution `.pkg` with `productbuild`:

   ```bash
   # 1. Build the signed component package
   pkgbuild \
       --sign "Developer ID Installer: Your Company (TEAMID)" \
       --component AppName.app \
       --install-location /Applications \
       AppName-component.pkg

   # 2. Wrap into the final distribution installer with your license file
   productbuild \
       --sign "Developer ID Installer: Your Company (TEAMID)" \
       --package-path . \
       --distribution config/macdist.xml \
       --resources . \
       AppName.pkg

   rm -f AppName-component.pkg
   ```

Then notarise and staple `AppName.pkg` using Step 5 as usual.

---

## Related Guides

- [Releasing to the Mac App Store](/docs/tutorials/platform/macos/mac-app-store-release)
- [macOS Signing, Notarisation, and Mac App Store Distribution FAQ](/docs/faqs/macos/signing-notarisation-and-mac-app-store)
- [Apple: Notarizing macOS Software Before Distribution](https://developer.apple.com/documentation/security/notarizing-macos-software-before-distribution)
