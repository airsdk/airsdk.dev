---
title: Windows Graphics (ANGLE, Direct3D), High DPI, and Colour Emoji
sidebar_label: Graphics, High DPI & Emoji
sidebar_position: 2
description: Understanding ANGLE (<useAngle>), forcing Direct3D 9 (<maxD3D> vs requestContext3D), calculating physical screen resolution under Windows DPI scaling, and colour emoji rendering requirements.
---

## What is ANGLE (`<useAngle>`) on Windows, and should I enable it?

ANGLE (Almost Native Graphics Layer Engine) translates OpenGL ES calls into Direct3D on Windows. AIR includes optional ANGLE support via [`<useAngle>`](/docs/building/application-descriptor-files/elements/initialWindow#useangle) inside `<initialWindow>` so the runtime can gradually unify its graphics backends (supporting both `direct` and `gpu` render modes through one OpenGL ES pipeline and enabling future cross-API GPU texture sharing).

```xml
<initialWindow>
    <renderMode>direct</renderMode>
    <useAngle>true</useAngle>
</initialWindow>
```

### Recommendation

ANGLE is currently **opt-in** so developers can test it on their target Windows GPUs and drivers. Leave `<useAngle>` omitted (or `false`) for production releases unless you have specifically verified rendering and stability across your target Windows hardware.

## How do I force Direct3D 9 instead of Direct3D 11 on Windows?

Modern AIR SWFs default to Direct3D 11 on Windows (SWFs compiled with `-swf-version` 37 or earlier default to Direct3D 9). If you need to force Direct3D 9 for legacy hardware or driver compatibility:

1. **Application descriptor (recommended, covers both window rendering and Stage3D)**: Add [`<maxD3D>9</maxD3D>`](/docs/building/application-descriptor-files/elements/windows#maxd3d) inside `<windows>` (set `0` to disable Direct3D entirely):

   ```xml
   <windows>
       <maxD3D>9</maxD3D>
   </windows>
   ```

2. **Stage3D only (ActionScript)**: Pass `"directx9"` as the render mode string when requesting `Context3D` on Windows:

   ```actionscript
   stage3D.requestContext3D("directx9");
   ```

:::note[Platform specificity]
Passing `"directx9"` to `requestContext3D()` only works on Windows; passing it on macOS, iOS, or Android will fail. Guard it with a Windows platform check or use `<maxD3D>9</maxD3D>` in the `<windows>` descriptor block.
:::

## How do I get the physical screen resolution when Windows DPI scaling is enabled?

When Windows display scaling is active (for example, 200% scaling on a `2880x1800` screen), `Capabilities.screenResolutionX` and `Capabilities.screenResolutionY` return the logical (addressable) resolution (`1440x900`).

To obtain the display scale factor and calculate the physical pixel resolution, use `Screen.mainScreen.contentsScaleFactor` (available since AIR 50.0):

```actionscript
import flash.display.Screen;
import flash.system.Capabilities;

var scale:Number = Screen.mainScreen.contentsScaleFactor;
var physicalWidth:Number = Capabilities.screenResolutionX * scale;
var physicalHeight:Number = Capabilities.screenResolutionY * scale;
```

## Why do colour emojis render in black and white on Windows?

AIR SDK 51.2+ introduced DirectDraw / DirectWrite font rendering on Windows to support colour emojis, with two current requirements:

1. **Flash Text Engine (FTE) classes only**: Colour emoji rendering applies to `flash.text.engine.TextBlock` and `flash.text.engine.TextLine` (for example, Feathers' `TextBlockTextRenderer`), not classic `TextField` or `StageText`.
2. **`cpu` render mode**: DirectWrite colour emoji rendering currently only activates when `<renderMode>cpu</renderMode>` is used (not `direct` / Stage3D).

If DirectDraw font rendering causes graphics driver hangs or memory issues on older Windows machines, you can revert to GDI font rendering using [`<useDirectDrawFonts>false</useDirectDrawFonts>`](/docs/building/application-descriptor-files/elements/windows#usedirectdrawfonts) inside `<windows>`.

## Related discussions

- [ANGLE support: what's the deal? (#4175)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/4175)
- [Will ANGLE support allow using GPU render mode? (#4163)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/4163)
- [Forcing Direct3D 9 when requesting `Context3D` (#4165)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/4165)
- [Obtaining screen resolution with Windows display scaling (#3054)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/3054)
- [Coloured emoji rendering on Windows (#4159)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/4159)
