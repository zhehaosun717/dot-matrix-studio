import type { AgentScene } from "@/lib/agent-display/scene";

/** "hook": an automatic external status feed (e.g. GpuLcd, or the CLI with --hook). "agent": a manual API or CLI call. */
export type SceneSource = "agent" | "hook";
export const SCENE_SOURCES: readonly SceneSource[] = ["agent", "hook"];

/**
 * External scenes form a subscription feed: every valid scene is accepted immediately, with no timed hold.
 * Whether it reaches the physical panel is decided locally in the renderer (agentEnabled, live, screenOn),
 * so the user mirroring, uploading a GIF or showing the hardware clock is never interrupted.
 */
export function acceptScene(source: SceneSource, scene: AgentScene): boolean {
  return SCENE_SOURCES.includes(source) && Boolean(scene);
}
