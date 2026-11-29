# OneDrive + npm on Windows

If `npm install` fails with `ENOTEMPTY`, `EPERM`, or `TAR_ENTRY_ERROR ENOENT` under `node_modules`, OneDrive is likely locking files while syncing.

**Workaround**

1. Pause OneDrive sync (taskbar icon → **Pause syncing** → 2 hours).
2. Delete `node_modules` and `package-lock.json` (or run `cmd /c "rmdir /s /q node_modules"`).
3. Run `npm install` again from this folder.

**Better long term:** keep the repo outside OneDrive (e.g. `C:\dev\Content`) or exclude `routemerge/node_modules` from sync.