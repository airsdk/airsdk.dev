---
title: Licensing, adt.lic, and AIR SDK Manager
sidebar_label: Licensing & SDK Manager
sidebar_position: 1
description: Whether apps need rebuilding after licence renewal, fixing "ADT license has expired" or "License file has been removed" errors, and resetting the AIR SDK Manager cache or database.
---

## Do I need to rebuild and redeploy existing apps when my AIR SDK licence expires or renews?

No. The AIR SDK licence is checked only **at build/packaging time**. Any application package (`.apk`, `.aab`, `.ipa`, `.exe`, `.app`, or Linux bundle) that was packaged with a licensed AIR SDK will continue to run indefinitely on users' devices without needing to be rebuilt when your licence renews or expires.

## ADT says "License file has been removed" or "ADT license has expired" despite an active subscription

If ADT injects the free-tier splash screen or reports:

```text
WARNING: ADT license file for developer ID "..." reported as: ERROR
License file has been removed
WARNING - ADT license has expired, splash screen will be injected
```

even though your commercial subscription is still active, work through these checks in order:

1. **Update AIR SDK Manager and refresh the cached licence**: Older versions of AIR SDK Manager or older AIR SDK builds may still attempt to validate against retired domain endpoints. Update **AIR SDK Manager** to the latest version and import your licence there. If you must continue building with an older AIR SDK (such as 51.4.x), running `adt -license` once with **AIR SDK 51.5+** updates the locally cached `~/.airsdk/adt.lic`, allowing older SDKs on the same machine to continue using it.
2. **Check for a stale `~/.airsdk/adt.lic`**: ADT checks your user home directory (`~/.airsdk/adt.lic` on macOS/Linux, `C:\Users\<username>\.airsdk\adt.lic` on Windows) before checking `<AIR_SDK>/lib/adt.lic`. Remove or replace any expired `adt.lic` in `~/.airsdk/` and confirm status with:

   ```bash
   adt -license
   ```

3. **Check firewalls, proxies, and Java networking**: ADT validates subscriptions over HTTPS (port 443). Test connectivity directly with:

   ```bash
   adt -licenseDevID <your-developer-id> -license
   ```

   If you are behind a corporate proxy, export `HTTPS_PROXY=proxyhost:port` (or `set HTTPS_PROXY=proxyhost:port` on Windows) before running `adt -license`.
4. **Match `JAVA_HOME` in `adt.cfg` with your working JDK**: If `adt -license` works in your terminal but packaging fails with a licence `ERROR`, check whether `JAVA_HOME` in `adt.cfg` points to a different JDK than `java -version` (different JDK installations can pick up different TLS/proxy configurations).

## How do I clear the AIR SDK Manager cache or remove deleted SDKs from its list?

- **Installing a specific SDK version**: You do not need to clear the cache to switch versions. Open the top-right menu in AIR SDK Manager, choose **Select SDK** (click **Refresh** if needed), and select the exact version you want.
- **Reclaiming disk space**: AIR SDK Manager caches verified SDK components in `~/.airsdk/cache/component/` to avoid redundant downloads. You can safely delete that folder to free storage.
- **Fixing out-of-sync SDK entries**: If you manually deleted an SDK directory on disk instead of uninstalling it through AIR SDK Manager, close AIR SDK Manager and delete its local database at `~/.airsdk/airsdkmanager.db` (or `C:\Users\<username>\.airsdk\airsdkmanager.db`). Deleting `airsdkmanager.cfg` in the same folder resets manager preferences as well.

## Related discussions

- [Do I need to rebuild and deploy after renewing my licence? (#3183)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/3183)
- [ADT reports "0 days remaining" / splash screen injected despite valid licence (#4413)](https://github.com/airsdk/Adobe-Runtime-Support/issues/4413)
- [ADT licence not working in APK build (JDK mismatch & AIR SDK Manager update) (#4382)](https://github.com/airsdk/Adobe-Runtime-Support/issues/4382)
- [Valid licence removed / proxy `HTTPS_PROXY` configuration (#3855)](https://github.com/airsdk/Adobe-Runtime-Support/issues/3855)
- [AIR SDK Manager cache location and resetting `airsdkmanager.db` (#4379)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/4379)
- [Deleted AIR SDK still appearing in AIR SDK Manager (#3969)](https://github.com/airsdk/Adobe-Runtime-Support/discussions/3969)
