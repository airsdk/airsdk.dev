---
title: Flex SDK Overlays, Compilers, and IDE Setup
sidebar_label: Flex Overlays & Compilers
sidebar_position: 2
description: 'Choosing between standard AIR SDK and AIR SDK for Flex Developers, fixing "Type not supported: mxml", advanced-telemetry errors, changing script timeout limits, modern AS3 syntax in Animate, and TTF font transcoding.'
---

## Do I need "AIR SDK for Flex Developers" or the standard AIR SDK?

- **Use the standard AIR SDK** if you are building pure ActionScript 3.0 projects (including Starling, Feathers, or Adobe Animate projects). You do **not** need Flex to use `[Embed]` tags, which are supported directly by the standard AIR compiler (ASC 2.0).
- **Use AIR SDK for Flex Developers** (overlaid onto an Apache Flex SDK) **only** if your project uses **MXML** files or imports Flex framework packages (`mx.*` or `spark.*`, including older third-party libraries that import `mx.*`).

## "Error: Type [file.mxml] not supported: mxml" after updating AIR over a Flex SDK

Copying the **standard** AIR SDK over an Apache Flex SDK introduces AIR's ASC 2.0 compiler wrappers (`mxmlc-cli.jar` / `compiler.jar`), which do not support MXML or legacy Flex compiler options.

### Solution

- **Recommended (AIR SDK Manager v1.2.1+)**: Install the normal AIR SDK in AIR SDK Manager, click the **cog icon** next to the SDK entry, and select **Flex SDK Overlay**. AIR SDK Manager copies the AIR libraries and tools onto your Flex SDK while excluding the conflicting ASC 2.0 compiler JARs.
- **Manual download**: Go to [Getting Started](/docs/basics/getting-started), open your platform's install page, switch to the **Manual** tab, accept the licence, and download the dedicated `AIRSDK_Flex_*` archive to overlay onto Apache Flex.

## "Error: unknown configuration variable 'advanced-telemetry'"

Legacy Flex `mxmlc` compilers do not recognise the `-advanced-telemetry` compiler flag used for Adobe Scout profiling.

### Solution

If your project does not require Flex/MXML, compile directly with the standard AIR SDK's `mxmlc` (ASC 2.0), which supports `-advanced-telemetry=true`.

## How do I change the 15-second ActionScript script timeout (`Error #1502`)?

Use the `-default-script-limits` compiler flag, which accepts `<max-recursion-depth>` and `<max-execution-time-seconds>` (see [Application Compiler](/docs/building/actionscript-compilers/application-compiler#editing-application-settings)):

- **Command line (`mxmlc`)**:

  ```bash
  mxmlc -default-script-limits 1000 60 Main.as
  ```

- **VS Code (`asconfig.json`)**: Pass both values separated by a comma in `additionalOptions`:

  ```json
  {
    "additionalOptions": "-default-script-limits=1000,60"
  }
  ```

## Why do newer AS3 operators (such as `?.` or `??`) fail in Adobe Animate?

Adobe Animate bundles its own legacy ActionScript compiler for compiling `.fla` timelines and scripts to `.swf`, and only invokes the configured AIR SDK when packaging the final application. As a result, newer AS3 language features supported by the AIR SDK's compiler will fail inside Animate frame scripts.

### Recommended workflow

Use **Visual Studio Code** (with the ActionScript & MXML extension) or **IntelliJ IDEA** for writing and compiling ActionScript code (see [Setup an editor](/docs/basics/setup-an-editor)). If you rely on Adobe Animate for vector art or timeline animations, export your visual library as a `.swc` from Animate and link that `.swc` into your VS Code or IntelliJ project.

## "Error: unable to read transcoding source" when embedding TTF fonts after upgrading Flex/AIR

Adobe's proprietary font transcoding JARs were not donated to Apache Flex, so upgrading from an old Adobe Flex 4.6.0 bundle to a plain Apache Flex overlay can break `[Embed]` on `.ttf` fonts.

### Solution

Either install the optional Adobe font encoding libraries per the Apache Flex setup instructions, or copy your existing Flex 4.6.0 SDK folder and apply the **AIR SDK for Flex Developers** overlay on top of it so you retain the original font transcoder alongside current AIR runtimes and `adt`.

## Related discussions

- [Do I need AIR SDK for Flex Developers? (#3001)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/3001)
- [`mxmlc-cli.jar` breaks Flex SDK overlay ("Type not supported: mxml") (#4096)](https://github.com/airsdk/Adobe-Runtime-Support/issues/4096)
- [Where to find AIR SDK for Flex Developers (#3841)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/3841)
- [`Error: unknown configuration variable 'advanced-telemetry'` (#3233)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/3233)
- [Changing the script time limit in non-Flex AIR apps (#3291)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/3291)
- [New ActionScript 3.0 operators and Adobe Animate compiler (#2984)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/2984)
- [Best AIR IDEs (#3309)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/3309)
- [TTF font embedding: unable to read transcoding source (#3826)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/3826)
