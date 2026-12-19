---
title: macOS Keyboard Shortcuts, NativeProcess, and ADL Diagnostics
sidebar_label: Shortcuts, NativeProcess & ADL
sidebar_position: 3
description: Capturing Command+A/C/V/X shortcuts on macOS, running CLI commands via NativeProcess without launching Terminal.app, and understanding benign macOS 15+ ADL console messages.
---

## Why don't `Command+A`, `Command+C`, `Command+V`, or `Command+X` fire `KeyboardEvent.KEY_DOWN` on macOS?

On macOS, AIR provides a default application menu bar (`NativeApplication.nativeApplication.menu`) containing an **Edit** submenu with standard keyboard equivalents (`Command+A`, `Command+C`, `Command+V`, `Command+X`). Because macOS dispatches menu shortcut accelerators to the menu bar first, those key combinations are consumed by the Edit menu instead of firing `KeyboardEvent.KEY_DOWN` on your stage.

### Solution

Choose whichever approach fits your application:

#### Option 1: Listen for menu selection events

Attach a `select` listener to `NativeApplication.nativeApplication.menu` to handle the standard macOS Edit commands cleanly:

```actionscript
import flash.desktop.NativeApplication;
import flash.display.NativeMenu;
import flash.display.NativeMenuItem;
import flash.events.Event;

var appMenu:NativeMenu = NativeApplication.nativeApplication.menu;
if (appMenu)
{
    appMenu.addEventListener(Event.SELECT, function(e:Event):void
    {
        var menuItem:NativeMenuItem = e.target as NativeMenuItem;
        trace("Menu item:", menuItem.name, menuItem.label, menuItem.keyEquivalent);
    });
}
```

#### Option 2: Remove the menu keyboard accelerators

If you want `Command+A`, `Command+C`, `Command+V`, and `Command+X` to reach `KeyboardEvent.KEY_DOWN` directly, clear `keyEquivalent` on the menu items (or remove the Edit submenu):

```actionscript
import flash.desktop.NativeApplication;
import flash.display.NativeMenu;
import flash.display.NativeMenuItem;

private function removeMenuShortcuts(menu:NativeMenu):void
{
    if (!menu) return;
    for (var i:int = 0; i < menu.numItems; i++)
    {
        var menuItem:NativeMenuItem = menu.getItemAt(i);
        if (menuItem.submenu)
        {
            removeMenuShortcuts(menuItem.submenu);
        }
        menuItem.keyEquivalent = "";
    }
}

removeMenuShortcuts(NativeApplication.nativeApplication.menu);
```

## How do I run shell commands on macOS via `NativeProcess` without opening Terminal.app?

Pointing `NativeProcessStartupInfo.executable` to `/System/Applications/Utilities/Terminal.app/Contents/MacOS/Terminal` launches the graphical Terminal window in the Dock and does not pipe command output back to AIR's `standardOutput`.

### Solution

Invoke the target command-line binary directly (for example, `/bin/ls` or `/bin/sh` with `-c`), so the process runs headless and streams stdout/stderr directly to your `ProgressEvent.STANDARD_OUTPUT_DATA` and `ProgressEvent.STANDARD_ERROR_DATA` listeners:

```actionscript
import flash.desktop.NativeProcess;
import flash.desktop.NativeProcessStartupInfo;
import flash.events.ProgressEvent;
import flash.filesystem.File;

var info:NativeProcessStartupInfo = new NativeProcessStartupInfo();
info.executable = new File("/bin/sh");
info.arguments = new <String>["-c", "ls -la /tmp"];

var process:NativeProcess = new NativeProcess();
process.addEventListener(ProgressEvent.STANDARD_OUTPUT_DATA, function(e:ProgressEvent):void
{
    trace(process.standardOutput.readUTFBytes(process.standardOutput.bytesAvailable));
});
process.start(info);
```

## What do `IMKClient_Legacy` and `CoreText registered PingFang` messages mean when running `adl` on macOS 15+?

On macOS 15 (Sequoia) and later, launching `adl` from a terminal or IDE often prints system messages such as:

```text
adl[...] +[IMKClient subclass]: chose IMKClient_Legacy
adl[...] +[IMKInputSession subclass]: chose IMKInputSession_Legacy
CoreText registered PingFang for compatibility.
```

These are benign macOS framework diagnostic logs emitted across many native macOS apps and do **not** indicate an AIR failure on their own. If `adl` exits immediately when launched from an IDE, check:

- Whether macOS Gatekeeper quarantined `Adobe AIR.framework` inside the downloaded AIR SDK (open **System Settings > Privacy & Security** or run `xattr -dr com.apple.quarantine /path/to/AIR_SDK`).
- The actual ADL exit code or macOS **Console.app** output filtered for `adl`.

## Related discussions

- [macOS: Cannot detect `Command+A`, `Command+C`, `Command+V`, `Command+X` (#4116)](https://github.com/airsdk/Adobe-Runtime-Support/issues/4116)
- [How to run commands on macOS via `NativeProcess` (#3641)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/3641)
- [macOS 15 Sequoia `adl` `IMKClient_Legacy` messages (#3475)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/3475)
- [Quarantined `Adobe AIR.framework` when debugging on macOS (#3635)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/3635)
