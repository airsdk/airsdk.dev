---
title: WebView2, HTTP Caching, and Windows OS Compatibility
sidebar_label: WebView2, Cache & OS Support
sidebar_position: 3
description: Requiring Microsoft Edge WebView2 without IE fallback, StageWebView vs HTMLLoader, bypassing AIR's Windows HTTP cache, Windows 11 LTSC/N compatibility, and 32-bit vs 64-bit Windows ANEs.
---

## How do I ensure `StageWebView` uses Microsoft Edge WebView2 instead of falling back to IE?

When `<UseWebView2>true</UseWebView2>` is set, AIR uses Microsoft Edge WebView2 if installed, but silently falls back to the legacy Internet Explorer WebBrowser control if the WebView2 runtime is missing (`StageWebView.isSupported` still returns `true`).

### Solution

Set [`<UseWebView2>exclusive</UseWebView2>`](/docs/building/application-descriptor-files/elements/windows#usewebview2) (available in AIR 51.0.0.2+) inside `<windows>` to prevent any fallback to the legacy IE engine:

```xml
<windows>
    <UseWebView2>exclusive</UseWebView2>
</windows>
```

Ensure the Microsoft Edge WebView2 Runtime is installed on target machines (it is pre-installed on Windows 11 and modern Windows 10 systems, or can be bundled via Microsoft's WebView2 bootstrapper).

## Is there a `StageWebView` equivalent to `HTMLLoader`'s `Event.HTML_RENDER`?

No. `StageWebView` does not dispatch an `Event.HTML_RENDER` event or provide direct DOM access to loaded pages.

### Alternatives

- **Use a Native WebView ANE**: Extensions such as Distriqt's `NativeWebView` (installable via [`apm`](/docs/basics/install-apm)) allow executing JavaScript inside the WebView to observe `document.readyState` or watch `document.title` changes via a `MutationObserver` and notify ActionScript.
- **Legacy WebKit `HTMLLoader`**: If you must rely on `HTMLLoader` without migrating, AIR SDK `33.1.1.743` was the final release that bundled WebKit.

## Where does AIR cache downloaded files on Windows, and how do I bypass it?

On Windows, `URLLoader` and `URLStream` use the operating system's native Internet/Edge HTTP cache, which can cause repeated requests to the same URL to return cached data instantly during testing.

### Solution

- **In ActionScript**: Disable caching on your `URLRequest` before loading:

  ```actionscript
  var request:URLRequest = new URLRequest("https://example.com/data.json");
  request.useCache = false;
  ```

- **Clearing the cache manually**: Open Windows **Control Panel > Internet Options > General > Settings > Temporary Internet Files > View Files** (or clear Temporary Internet Files) to inspect or purge cached entries.

## Windows 10, Windows 11 LTSC, and Windows "N" edition compatibility

- **Windows 10, Windows 11, and Windows 11 Enterprise LTSC**: Supported by both captive runtime bundles and the shared AIR runtime.
- **Windows "N" editions**: These editions omit Windows Media libraries by default. If video or audio playback fails on a Windows N machine, install Microsoft's **Media Feature Pack** for Windows N.
- **Shared runtime install/uninstall troubleshooting**: Check `%LOCALAPPDATA%\Adobe\AIR\logs\Install.log` for detailed installer errors, and verify whether a runtime is already installed under `C:\Program Files (x86)\Common Files\Adobe AIR`. Note that HARMAN's shared AIR runtime does not automatically push silent background updates.

## Why do older Windows ANEs fail with missing classes on 64-bit Windows?

The shared AIR runtime on Windows is 32-bit, whereas captive runtime bundles can be packaged as either **32-bit** (`-arch x86`) or **64-bit** (`-arch x64`). Many legacy Windows ANEs only include a 32-bit `Windows-x86` native library (with no `Windows-x86-64` implementation or `default` fallback), causing missing-class or null-context failures when packaged or debugged as 64-bit.

### Solution

- Update the ANE to a version that includes a `Windows-x86-64` target (if managed with [`apm`](/docs/basics/install-apm), run `apm update` and `apm generate app-descriptor`), or
- Package and debug your Windows application as 32-bit until the native extension is updated for 64-bit.

## Related discussions

- [Checking if Microsoft Edge WebView2 runtime is valid (`exclusive` mode) (#3407)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/3407)
- [Equivalent of `HTMLLoader` `Event.HTML_RENDER` with `StageWebView` (#3300)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/3300)
- [AIR HTTP cache location on Windows (#3122)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/3122)
- [AIR support for Windows 11 LTSC and Windows N editions (#3622)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/3622)
- [Cannot upgrade or uninstall AIR on Windows (`Install.log`) (#3884)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/3884)
- [Blocking AIR runtime updates on Windows (#4113)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/4113)
- [Older 32-bit ANEs not found at runtime on 64-bit Windows (#3607)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/3607)
