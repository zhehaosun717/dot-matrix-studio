/** State the editor reports to the desktop app (tray menu, GET /api/state). */
export type DesktopPanelState = {
  connected: boolean;
  deviceName: string | null;
  live: string;
  status: string;
  /** The latest scene received from the external feed, even while local playback has the panel. */
  scene: unknown;
  /** Whether external feed scenes may currently be shown on the panel (user can pause or override). */
  agentEnabled?: boolean;
  /** Whether the physical LED switchplate is powered on. */
  screenOn?: boolean;
};

/** What the Electron preload script exposes as window.matrixDesktop. Absent in a normal browser. */
export type MatrixDesktopBridge = {
  onScene: (callback: (scene: unknown) => void) => () => void;
  reportState: (state: DesktopPanelState) => void;
  ready: () => void;
  requestReconnect: () => void;
  /** Desktop app: native screen/window picker; resolves a desktop capture source id, or null if cancelled. */
  pickCaptureSource?: () => Promise<string | null>;
  /** Desktop app: answers agents' editor requests (read the drawing, draw artwork); returns an unsubscribe. */
  onEditorRequest?: (handler: (request: { action: string; payload?: unknown }) => unknown) => () => void;
};

export function getDesktopBridge(): MatrixDesktopBridge | null {
  if (typeof window === "undefined") return null;
  return (window as Window & { matrixDesktop?: MatrixDesktopBridge }).matrixDesktop ?? null;
}
