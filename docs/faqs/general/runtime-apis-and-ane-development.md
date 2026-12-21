---
title: Runtime APIs, Streaming Video, and ANE Memory Behaviour
sidebar_label: Runtime APIs & ANE Behaviour
sidebar_position: 3
description: HLS (.m3u8) and DASH video streaming support across platforms, FRENewByteArray memory ownership in native ANEs, fixing ADT Error 304, and Android AOT vs asset encryption.
---

## Does AIR support HLS (`.m3u8`) and DASH streaming video natively?

AIR does not implement a single cross-platform native HLS or DASH player inside `NetStream`:

- **iOS**: When playing a URL whose extension matches `.mov`, `.m4v`, `.mp4`, `.f4v`, `.3gp`, `.3g2`, `.m4a`, or `.m3u8`, AIR hands the stream off to iOS's native system media component, which is why HLS `.m3u8` streams play on iOS.
- **macOS, Windows, and Android**: Built-in `NetStream` does not handle `.m3u8` (HLS) or `.mpd` (DASH) adaptive streaming manifests natively.

### Solution

For reliable cross-platform HLS or DASH playback, use a Native Extension (ANE) that wraps each platform's native media player (such as Android ExoPlayer or Apple AVPlayer, installable via [`apm`](/docs/basics/install-apm)), or serve standard progressive H.264/AAC `.mp4` files where adaptive streaming is not required.

## In a C/C++ ANE, does `FRENewByteArray()` copy the bytes or take ownership of my buffer?

`FRENewByteArray()` **makes a copy** of your buffer. Internally it creates a new ActionScript `ByteArray` sized to `FREByteArray.length` and, when `FREByteArray.bytes` is non-null, copies those bytes into the new ActionScript object.

Your native C/C++ code keeps ownership of the original source buffer and remains responsible for freeing it when finished.

## "error 304: Initial window content is invalid"

ADT raises `error 304` when the file specified in `<initialWindow><content>` (your main `.swf` or `.html` entry file) is either missing from the packaged files or is not recognised as a valid SWF/HTML document (see [ADT error messages](/docs/building/air-developer-tool/error-messages)).

### Solution

1. Verify that the filename and relative path inside `<initialWindow><content>` match your compiled `.swf` or `.html` exactly (including case on macOS/Linux).
2. Confirm that the file is explicitly included in your `adt -package` file arguments (for example, `-C bin Main.swf`).

## Can I compile Android AIR apps with AOT (like iOS) to protect SWF bytecode?

On iOS, AIR compiles ActionScript ahead of time (AOT) into native ARM64 machine code because Apple prohibits JIT compilation. On Android, AIR executes ActionScript bytecode inside the AIR VM rather than full native AOT.

To protect sensitive bundled SWFs or assets on Android and desktop platforms:

- Use [AIR asset encryption](/docs/tools/building/encryption) for sensitive packaged assets.
- Keep secrets, licence checks, and critical business logic on a backend server rather than inside client-side ActionScript.

## Related discussions

- [The state of streaming video support: HLS and DASH (#3575)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/3575)
- [Does `FRENewByteArray` make a copy? (#4399)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/4399)
- [`error 304: Initial window content is invalid` (#4098)](https://github.com/airsdk/Adobe-Runtime-Support/issues/4098)
- [Is it possible to build AOT for Android like iOS? (#3127)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/3127)
