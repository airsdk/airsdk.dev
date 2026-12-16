---
title: Runtime vs SDK
sidebar_position: 1.2
description: Understand the difference between the Adobe AIR Runtime (for installing and running .air files) and the AIR SDK (for developing applications).
---

:::tip[Just trying to install or open a `.air` file?]
You only need the **Adobe AIR Runtime**, not the AIR SDK. Jump straight to [Download the AIR Runtime](#download-the-air-runtime) below.
:::

People arriving at `airsdk.dev` are usually looking for one of two different downloads:

| | AIR Runtime | AIR SDK |
| --- | --- | --- |
| **Who it's for** | End users who want to install or run an existing `.air` application | Developers building and packaging applications with ActionScript / Flex / AIR |
| **What it includes** | The shared desktop runtime and `.air` application installer | Compilers, packaging tools (`adt`, `adl`), libraries, and captive runtime templates |
| **Platforms** | Windows and macOS (shared runtime) | Builds apps for Windows, macOS, Linux, Android, and iOS |
| **Download** | [AIR Runtime installers](#download-the-air-runtime) | [Getting Started with the AIR SDK](/docs/basics/getting-started) |

## What is the AIR Runtime?

The **Adobe AIR Runtime** is the shared desktop runtime required to install and run AIR applications distributed as `.air` files. Following the removal of Adobe's legacy AIR 32 runtimes, **Wipro Engineering Connected Services** maintains and provides updated AIR Runtime installers for end users.

### Shared runtime vs captive runtime

- **Shared runtime (`.air` files):** Older or lightweight desktop apps distributed with a `.air` file extension rely on a single shared AIR Runtime installed on your computer.
- **Captive runtime (standalone apps):** Most modern AIR applications bundle the runtime directly inside the application package (`.exe`, `.msi`, `.dmg`, `.app`, `.apk`, `.ipa`), so end users do not need to install the AIR Runtime separately.

:::note[Linux]
The shared AIR Runtime is not supported on Linux, so `.air` files cannot be installed directly on Linux. Linux AIR applications must be distributed as standalone captive runtime bundles.
:::

## Download the AIR Runtime

The official end-user runtime downloads are hosted on the [Wipro AIR Runtime page](https://airsdk.wxlift.com/runtime). Check that page for the latest version if a newer release is available.

### Latest AIR Runtime (version 51.5.1.2)

- **Windows:** [Adobe AIR for Windows (`AdobeAIR.exe`)](https://airsdk.wxlift.com/assets/downloads/51.5.1.2/AdobeAIR.exe)
- **macOS:** [Adobe AIR for macOS (`AdobeAIR.dmg`)](https://airsdk.wxlift.com/assets/downloads/51.5.1.2/AdobeAIR.dmg)

SHA-256 checksums:

```text
447b30c6ef3328c32be231832fd3ba170fe44648aa2bab4c671922dd9debf07c *AdobeAIR.exe
3cbf7a315db6aba3258a9cad20816b2b82a3c05519d57a01d5a5ca9f3f70ae36 *AdobeAIR.dmg
```

### How to install a `.air` file

1. Download and run the AIR Runtime installer for your operating system above and accept the EULA during setup.
2. Once installed, double-click your `.air` file to open it with the Adobe AIR Application Installer and follow the on-screen prompts.

### Upgrading and uninstalling

- **Windows:** Running the new installer updates any existing AIR Runtime automatically. To uninstall, use **Add/Remove Programs** in Windows Settings.
- **macOS:** If you have AIR Runtime version 32 or earlier installed, uninstall it before installing a newer version, as file locations changed to meet Apple's notarisation requirements. To uninstall these newer versions, run **Adobe AIR Installer** from your `Applications` folder.

### AIR Runtime including WebKit (version 33.1.1.744)

Newer AIR runtimes no longer bundle a custom build of WebKit and instead use each operating system's native WebView component. In some cases this can cause compatibility issues with older `.air` applications that rely on the original WebKit libraries.

If an application does not work properly with the latest runtime, use build `33.1.1.744` instead:

:::note[Uninstall newer versions first]
If you have already installed a newer AIR Runtime (such as version 51.x), uninstall it before installing build `33.1.1.744`.
:::

- **Windows:** [Adobe AIR for Windows (build 33.1.1.744, `AdobeAIR.exe`)](https://airsdk.wxlift.com/assets/downloads/33.1.1.744/AdobeAIR.exe)
- **macOS:** [Adobe AIR for macOS (build 33.1.1.744, `AdobeAIR.dmg`)](https://airsdk.wxlift.com/assets/downloads/33.1.1.744/AdobeAIR.dmg)

SHA-256 checksums:

```text
25c1fcbf57427e963ffd0f860cd580bcedb7fecc3584d3210c1067130f7b531a *AdobeAIR.exe
8da552e22320544d5dd94903a900d446be43815d5ded96444f3cb40bb2681e0f *AdobeAIR.dmg
```

## Licensing and redistribution

The AIR Runtimes are provided free for end users under the terms of the EULA accepted during installation.

- For redistribution of the **shared runtime**, contact the [Adobe Support inbox](mailto:adobe.support@wipro.com).
- Distributing the runtime **bundled inside an application** (captive runtime) is already covered by the terms of the AIR SDK license agreement.

## Known issues (macOS)

- **Launch failure on Apple Silicon (M1 / ARM hardware):** Some AIR applications fail to launch on Apple Silicon Macs. To work around this, right-click the application icon in Finder, choose **Get Info**, and enable **Open using Rosetta**.
- **Encrypted Local Store (`PrivateEncryptedDatak` keychain prompt):** On macOS, applications using AIR's Encrypted Local Storage feature prompt for permission to set up a local storage area, requesting a password for the `"PrivateEncryptedDatak"` keychain item. Leave the password field blank and click **Always Allow** (this should only appear once).

## What is the AIR SDK?

The **AIR SDK** is the developer toolkit used to build, debug, and package cross-platform applications with ActionScript 3.0 and AIR. It includes compilers, the AIR Developer Tool (`adt`), the AIR Debug Launcher (`adl`), and platform runtime templates.

If you want to develop applications with AIR rather than install an existing `.air` file, head to [Getting Started](/docs/basics/getting-started) or explore [AIR Features](/features).

## Support

If you run into trouble installing or running an AIR application, check:

- [Adobe Runtime Support Discussions](https://github.com/airsdk/Adobe-Runtime-Support/discussions)
- [Adobe Runtime Support Issue Database](https://github.com/airsdk/Adobe-Runtime-Support/issues)
- [AIR Developer Community](/community)
