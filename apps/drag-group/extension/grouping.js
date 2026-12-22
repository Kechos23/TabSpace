import { validateIntent } from "./policy.js";

export async function visibleTabStrip(
  windowId,
  requireSingleSelection = false,
) {
  const [tabs, collapsedGroups] = await Promise.all([
    chrome.tabs.query({ windowId }),
    chrome.tabGroups.query({ windowId, collapsed: true }),
  ]);
  if (
    requireSingleSelection &&
    tabs.filter((tab) => tab.highlighted).length !== 1
  )
    throw new Error("Multiple-tab dragging is not supported.");

  const hiddenGroups = new Set(collapsedGroups.map((group) => group.id));
  // The helper sees only visible tab elements. Project Chrome's indices onto
  // that same strip while retaining each tab's actual ID and group membership.
  return tabs
    .filter((tab) => !hiddenGroups.has(tab.groupId))
    .sort((a, b) => a.index - b.index)
    .map((tab, index) => ({
      id: tab.id,
      index,
      pinned: tab.pinned,
      groupId: tab.groupId,
      highlighted: tab.highlighted,
    }));
}

// Shared browser-side executor: every attempt rechecks the real Chrome state.
export async function applyGesture(message, capture, adapter) {
  for (let i = 0; i < 5; i++) {
    if (!adapter.enabled()) throw new Error("Disabled before grouping.");
    const current = await adapter.snapshot(),
      focused = await adapter.focused();
    validateIntent(message, capture, current, focused);
    if (!adapter.enabled()) throw new Error("Disabled before grouping.");
    try {
      const group = await adapter.createGroup({
        tabIds: [message.sourceId, message.targetId],
        createProperties: { windowId: current.windowId },
      });
      if (!Number.isInteger(group)) throw new Error("No group acknowledgment.");
      return group;
    } catch (e) {
      if (i === 4 || !String(e).includes("Tabs cannot be edited right now"))
        throw e;
      await new Promise((r) => setTimeout(r, 75 * (i + 1)));
    }
  }
  throw new Error("Chrome is still dragging; grouping cancelled.");
}
