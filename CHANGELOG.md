# Changelog

## TabSpace 0.18.6

- Create a new Drag Group from two visible, ungrouped tabs while existing Chrome tab groups stay collapsed.
- Check the visible strip at gesture validation so a visibility change can cancel a stale gesture.

## TabSpace 0.18.5 — save the current window in place

- Save window as Space immediately promotes the current Unsaved Space and binds the existing window without reloading, recreating or moving its tabs.
- Update the pinned manager favicon to the selected Space color immediately after the save commits.
- Preserve existing Space contents, duplicate-tab identities, native groups and the selected lock/collection options.
- Add safe automatic cleanup for old development fixtures; this does not run inside the extension.
- Keep Drag Group 0.1.21 and shared helper Setup 1.0.0 unchanged.

## Initial public release

This repository starts from a reviewed product snapshot. The release tags share the clean initial source commit.

### TabSpace 0.18.4

- Local-first Spaces, Collections, tabs, Resources, formatted Notes and checklist Tasks.
- Manager, compact Chrome side panel and toolbar popup.
- Saved/Unsaved browsing, configurable startup recovery and Saved Space tab locking.
- Optional encrypted Nextcloud/WebDAV synchronization to a user-selected server.
- Optional Windows Drag Group integration and an independent automatic pinned manager.
- One extension download that keeps Chrome's normal new-tab page.

### Drag Group 0.1.21

- Standalone drag-to-group using native Chrome tab groups.
- Shared controller lifecycle with the integrated edition, independent settings and extension identity.
- Ready-only paired feedback at 16% overlap and 200 ms dwell; cancellation and bounded 30-second holds.
- Shared Windows helper and explicit origin/gesture validation.

### Shared helper installer 1.0.0

- Per-user Windows installation, runtime checks, repair/update and Windows Apps uninstall.
- Registration ownership checks, explicit replacement and rollback without closing Chrome.
- GPL-3.0-only source and distribution packages; bundled dependency notices.

See [known limitations](docs/KNOWN_LIMITATIONS.md) and [validation](docs/validation/README.md) for supported scope and remaining manual acceptance.
