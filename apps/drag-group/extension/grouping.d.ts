export function visibleTabStrip(
  windowId: number,
  requireSingleSelection?: boolean,
): Promise<
  {
    id: number | undefined;
    index: number;
    pinned: boolean;
    groupId: number;
    highlighted: boolean;
  }[]
>;

export function applyGesture(
  message: any,
  capture: any,
  adapter: {
    snapshot(): Promise<any>;
    focused(): Promise<boolean>;
    enabled(): boolean;
    createGroup(options: chrome.tabs.GroupOptions): Promise<number>;
  },
): Promise<number>;
