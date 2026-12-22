# TabSpace 0.18.6

Drag Group now creates a new Chrome tab group even when other groups in the same window are collapsed. Drag one visible, unpinned, ungrouped tab over another to create a separate group. The existing groups stay collapsed.

## Downloads

- **TabSpace-0.18.6.zip** contains the extension.
- **DragGroup-Helper-Setup-1.0.0.exe** is the shared optional Windows helper installer. If the helper already works on your PC, keep your current installation.
- **TabSpace-SHA256SUMS.txt** contains the download checksums.

For an update, back up your data, replace the files in the existing unpacked extension folder, then select **Reload** in `chrome://extensions`. For a fresh install, extract the ZIP to a permanent folder and select **Load unpacked**.

The isolated Chromium test creates a second group through Chrome and checks that the original stays collapsed with the same tabs. The physical mouse gesture was also confirmed by the user in installed Chrome before packaging. See the [validation and artifact inventory](../validation/tabspace-0.18.6.json), [installation guide](../USER_GUIDE_EN.md), and [οδηγό εγκατάστασης](../USER_GUIDE_EL.md).
