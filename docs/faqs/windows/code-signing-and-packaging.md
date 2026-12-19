---
title: Windows Code Signing and Packaging
sidebar_label: Code Signing & Packaging
sidebar_position: 1
description: Signing Windows AIR applications without an exportable .pfx/.p12 file (hardware tokens and cloud HSM), resolving PackageValidation bundle errors, fixing timestamp connection resets, and cross-platform desktop builds.
---

## How do I sign Windows AIR apps without an exportable `.pfx` / `.p12` file?

Certificate authorities now require code-signing keys to be stored on hardware tokens (USB HSMs) or cloud signing services rather than exportable `.pfx` / `.p12` files. Because older IDEs (such as Adobe Animate and Flash Builder) only prompt for a `.p12` file and password, the signing workflow depends on your package format:

### Option 1: Captive runtime bundles (`.exe` / installer)

1. Package the captive runtime bundle using a self-signed certificate (via `adt` or your IDE).
2. Re-sign the resulting `.exe` (and any custom installer such as Inno Setup / WiX / MSIX) using Microsoft's `signtool.exe` or your certificate vendor's cloud/HSM signing tool.
3. For automated cloud KMS or Windows certificate store (`Windows-MY`) signing during ADT packaging, AIR SDK 51.3.2+ also adds support for invoking an external native signing script.

### Option 2: `.air` packages using PKCS#11 (`adt -sign`)

AIR `.air` signing uses the same Java security provider mechanism as `jarsigner`. If your certificate vendor provides instructions for signing JAR files with a hardware token or cloud signing client (for example, DigiCert KeyLocker / DigiCert ONE):

1. Export an unsigned intermediate `.airi` package from your IDE or with `adt -prepare`.
2. Create a PKCS#11 configuration file (for example, `pkcs11.cfg`) referencing your vendor's signing DLL (use forward slashes or double backslashes in Windows paths):

   ```properties
   name = signingmanager
   library = C:/Program Files/Vendor/pkcs11.dll
   ```

3. Register the provider in your JDK's `java.security` file (`<JDK>/conf/security/java.security`), using the next sequential provider index:

   ```properties
   security.provider.14=SunPKCS11 C:/path/to/pkcs11.cfg
   ```

4. Sign the `.airi` package into a `.air` file with [`adt -sign`](/docs/building/air-developer-tool/commands/sign), passing `-providerName SunPKCS11-<name>` matching the `name` entry in your `.cfg` file:

   ```bash
   adt -sign -storetype pkcs11 -providerName SunPKCS11-signingmanager \
       -alias your_cert_alias -tsa http://timestamp.digicert.com \
       -storepass ignored -target air MyApp.airi MyApp.air
   ```

## Why does my Windows captive bundle fail to launch after I replace `main.swf` or asset files?

Starting in **AIR SDK 51.2**, ADT enables package integrity validation (`PackageValidation`) when generating desktop bundles so packaged files cannot be silently tampered with after build time. Replacing `main.swf` or bundled assets inside an existing Windows bundle therefore causes the app to refuse to launch.

### Solution

For local development or testing workflows where you need to swap files inside an unpacked bundle, add the following line to `adt.cfg` **before** packaging with ADT:

```properties
PackageValidation=never
```

:::warning[Remove before release builds]
`PackageValidation` is baked in at packaging time (not runtime). Remove or comment out `PackageValidation=never` before creating production release bundles.
:::

## "Error creating air file: could not generate timestamp: Connection reset"

Older AIR SDKs defaulted to a retired Symantec timestamp authority (TSA) server, causing release builds to fail with a connection reset during signing.

### Solution

- **Recommended**: Update to AIR SDK 51.1.1.4 or later (which defaults to DigiCert's timestamp server).
- **Command-line override**: Pass `-tsa http://timestamp.digicert.com` (or `-tsa none` for local test builds) to `adt` (see [Code signing options](/docs/building/air-developer-tool/option-sets/code-signing-options)).

## Can I package a macOS desktop bundle from Windows?

No. Desktop captive runtime bundles (Windows, macOS, and Linux) must be packaged on the matching host operating system because ADT invokes OS-specific packaging, icon, and code-signing utilities during the build. To build a macOS `.app` / `.dmg` / `.pkg`, run the AIR SDK on a macOS machine (or a cloud macOS build host).

## Related discussions

- [What are the current best practices for signing AIR applications for Windows? (#3181)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/3181)
- [Signing an AIR application without a `.pfx` file (#3108)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/3108)
- [Certificate for signing desktop `.air` app (#3623)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/3623)
- [Windows bundle content update / `PackageValidation` (#3819)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/3819)
- [Error creating AIR file: could not generate timestamp (#3550)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/3550)
- [Packaging macOS bundle using AIR SDK on Windows (#3597)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/3597)
