# Dot Matrix Studio

[简体中文](./README.md) | **English**

A Windows desktop app for the **iDotMatrix 32×32 Bluetooth LED panel**. No vendor app needed: draw pixel animations on your computer, stream them live to the panel, mirror a screen onto it, and let AI agents show their work status and mood on it through MCP.

**Download:** [latest installer](https://github.com/zhehaosun717/dot-matrix-studio/releases/latest) (`Dot.Matrix.Studio.Setup.x.y.z.exe`)

## What it does

### Panel control

- **Auto-connect**: lives in the tray, finds and connects the `IDM-…` panel on start, reconnects when the link drops, and keeps the link while the window is closed.
- **Live Sync**: every stroke and every preview animation shows on the panel immediately. Frames are sampled for the moment they light up; pixel-art frames stream at 40–50 fps.
- **Mirror Screen**: pick a screen or window; it is scaled to 32×32 and colour-corrected for the LEDs.
- **Save to Panel**: encodes the animation as a looping GIF in the panel's own memory, so it keeps playing after you disconnect.
- **Hardware control**: native BLE commands for global panel LED brightness (5%–100%), 180° screen flip (persisted and re-applied on connect), screen power on/off, solid black clear, and clock mode with time sync.
- **Panel colour**: Measured calibration is on by default: this panel (IDM-0384DA) was measured with a colorimeter (SpyderX + ArgyllCMS) — primaries, channel responses and a grey ramp — so colours, white point and tones sent to it are converted to match your monitor (uncalibrated, white looks bluish purple and orange looks pink; mean CIEDE2000 about 1.3 over 60 test colours). On top of that you can fine-tune brightness, contrast, saturation, gamma, warmth, Dark floor (for faint dots in a bright room) and red / green / blue gains. Only what is sent to the panel changes (live sync, mirroring, Save to Panel); the editor and exported files are untouched, and the settings are remembered.
- **Chinese text**: a built-in 10px pixel font (all GB2312 simplified hanzi plus common traditional ones) fits 3 lines × 3 characters; longer text scrolls.

### Pixel animation editor

- Grids from 3×3 to 32×32; at 32×32 one cell is one LED. Smaller grids scale up to fill the panel edge to edge, or with optional gaps for a dot-matrix look.
- Drawing tools: **Brush (B)**, **Erase (E)**, **Bucket fill (G)**, **Eyedropper (I)**, **Select (M)**, and the shapes **Line (L)**, **Rectangle (R)** and **Circle (O)**; rectangles and circles are solid or outlined, and holding Shift while dragging draws the other kind. Fast strokes stay continuous.
- **Layers**: up to 16 per artboard; add, duplicate, delete, show/hide, reorder, merge down, double-click to rename. Brush, eraser, fill, moves and flips act on the selected layer; imported images, text and pasted pixels each get their own layer. A layer moved off the grid and back keeps every pixel.
- **Selections**: drag a box with the Select tool; Ctrl+C / Ctrl+X / Ctrl+V copy, cut and paste (as a new layer), Delete clears, Esc deselects; drag inside the box or use the arrow keys to move its contents.
- **Symmetry**: mirror left-right, top-bottom or both; strokes, shapes and fills are drawn on the mirrored side too, with a guide line on the canvas.
- **Panel preview**: a 32×32 preview stays at the top left of the canvas. It uses the same renderer as live sync and saving to the panel, drawn as round LEDs, so you see the selected artboard as the panel shows it (scaling, gaps, unlit colour) without a panel connected. It updates with every stroke, plays along when the canvas previews the animation, and can play on its own while you keep drawing. It can be collapsed, and remembers that.
- **Frame sequences**: with a sequence selected, a frame strip under the canvas shows every frame as a thumbnail. Click one or press `,` / `.` for the previous / next frame; duplicate any frame (the copy goes right after it) or delete any frame, up to 10 frames per sequence. **Onion skin** shows the previous (red) and next (green) frames faintly on the selected frame, to line up the motion.
- **Undo / redo**: Ctrl+Z and Ctrl+Y (or Ctrl+Shift+Z), up to 100 steps; a stroke, a fill or a slider drag is one step.
- **Multi-colour pixel art**: every cell can have its own colour. Pick a brush colour; recently used colours appear as swatches; the eyedropper or Alt+click samples a cell. Bucket fill takes the connected area of one colour; raise **Fill tolerance** to take in similar shades of a photo, or turn off **Connected area only** to replace a colour everywhere. Cells without their own colour use the **Base colour** (Colours section) and follow when it changes; **Overall brightness** dims the whole drawing, and **Use Base Colour Everywhere** clears every per-cell colour.
- **Move the drawing**: arrow keys or buttons shift the selected layer by one cell; flip it horizontally or vertically; rotate it 90° either way.
- **Text**: writes text in the built-in pixel fonts (10px with Chinese, or a 3×5 small font), centred, with line breaks and a size slider that enlarges them by whole steps (up to 3× for Chinese, 4× for the small font); nudge it into place with the arrow keys.
- **Import images and animations**: scaled to the grid (one pixel per cell at 32×32), either whole or filling the grid with cropping; **Black cut** sets how dark a pixel may be and still stay off; optionally reduce to 32/16/8/4/2 colours with dithering. The options re-apply live to the last import. Animated GIF/WebP files become sequence frames (up to 24, at the original speed).
- **Library**: save the current drawing (with its colours) and load it into any artboard later, as a new layer, from a thumbnail.
- 12 motion presets (wave, sweep, radar, breathing, heartbeat, …) and frame sequences; colour, opacity, shape and glow controls.
- Grids above 13×13 render on a canvas, so 32×32 editing and preview stay smooth.

### Let AI agents help with artwork and status feeds

The app ships an MCP server. It only works on artwork in the editor and reads panel state. **It no longer has tools that push status, moods, text or pixel art straight to the physical panel.** Live task status is pushed by one external feed (for example GpuLcd) over the local HTTP API, so separate sources do not fight over the panel.

| Tool | What it does |
|---|---|
| `get_panel_state` | Whether the panel is connected, the current display mode, and the last scene from the external feed |
| `editor_get_drawing` | Reads the editor's selected artboard (palette grid) and its layers |
| `editor_draw` | Draws pixel art into the editor as a new layer or artboard, or several frames as a sequence; you keep editing it, and Ctrl+Z undoes it |

So you can ask your agent to "draw an orange cat in the editor" or "add a hat to this smiley". It reads the current picture and draws into it, with no extra API key and without interrupting what is on the panel.

Status scenes (`status`) from an external feed support the animated sweep, badge and blob. The sender supplies the colour with `color`. Without `color`, the built-in fallback colour is used. Sending `{"kind":"off"}` shows solid black on the feed layer.

External pushes work as a latest-state subscription. A new scene replaces the cached one right away, with no 12 s hold and no cooldown. Whether it appears on the physical panel is decided locally by you. While you mirror the screen, run editor live sync, save a GIF to the panel, clear the panel, show the hardware clock, turn the panel power off or switch off "Agent Display", feed pushes never take over the panel. They only update the cached scene. When you switch back to "Agent Display", the latest scene plays immediately, including night off.

## Install and use

1. Download the installer from [Releases](https://github.com/zhehaosun717/dot-matrix-studio/releases/latest) and run it. It is unsigned, so Windows SmartScreen may ask: choose "More info → Run anyway".
2. **Disconnect the iDotMatrix phone app first**: the panel accepts one Bluetooth connection at a time.
3. Open Dot Matrix Studio; it connects to the panel by itself. Top bar:
   - **Agent Display**: let an external feed such as GpuLcd drive the panel;
   - **Live Sync** / **Mirror Screen**: put the editor or a screen on the panel live;
   - **Save to Panel**: store the current animation on the panel;
   - **Disconnect**.
4. Closing the window keeps the app in the tray; the tray menu has start-at-login, connect and quit.

## Connect an AI agent

After the app has run once, the MCP server and hook CLI live in `%APPDATA%\Dot Matrix Studio\mcp\` (requires Node.js).

MCP client entry (stdio):

```json
{
  "command": "node",
  "args": ["C:\\Users\\<you>\\AppData\\Roaming\\Dot Matrix Studio\\mcp\\server.cjs"]
}
```

If the app is not running, the first tool call starts it.

Hook CLI examples (for agent lifecycle hooks; always exits 0 within ~1.5 s and never starts the app):

```bash
node "%APPDATA%\Dot Matrix Studio\mcp\cli.cjs" status thinking --hook
node "%APPDATA%\Dot Matrix Studio\mcp\cli.cjs" status done deploy --hook
node "%APPDATA%\Dot Matrix Studio\mcp\cli.cjs" text "构建通过" --hook
node "%APPDATA%\Dot Matrix Studio\mcp\cli.cjs" off --hook
```

Other programs (for example GpuLcd, a tray tool that merges several agents' states) can call the local API directly. Read `port` and `token` from `%APPDATA%\Dot Matrix Studio\agent-api.json` and POST a scene as JSON to `http://127.0.0.1:<port>/api/scene?source=hook`. When `source` is omitted it defaults to `hook`. Send the header `x-matrix-token: <token>`.

```json
{"kind": "status", "status": "working", "color": "#E8622C"}
{"kind": "off"}
```

`color` is optional and sets the colour of the status picture and label (without a label the picture fills the panel). Sending the scene that is already showing does not replay its intro. `{"kind":"off"}` is the explicit dark scene. It is clearer than the older empty pixel frame (`{"kind":"pixels","frames":[[]],"palette":{}}`), which still works.

The response `data.shown` only says the subscription layer accepted the scene (it is normally `true`), not that it is on the physical LEDs. To read what is actually on the panel, call `GET /api/state`. There `scene` is the cached feed scene, while `live` (`"agent"` means the feed is playing), `agentEnabled` and `screenOn` show whether it is really on the LEDs. Callers only need to POST on state changes and occasional keep-alives, with no polling of `/api/state`.

## How it works

- **Bluetooth**: the editor talks to the panel over Web Bluetooth. Saving to the panel uploads a GIF in 4 KiB chunks with a 16-byte header, waiting for each chunk's acknowledgement. Live frames are single RGB PNGs in the panel's DIY mode, at most one in flight, with an 18 ms gap between packets that grows if acknowledgements go missing. The protocol follows the DeskDot project's hardware notes and was verified on an `IDM-0384DA` panel.
- **Rendering**: the editor's motion sampler renders 32×32 frames, gamma-corrected for linear LED brightness; GIFs use one palette across all frames so colours do not flicker.
- **Desktop app**: Electron serves the statically exported editor on `127.0.0.1` and owns the Bluetooth link. The local API (default port 47321) requires a random token stored in `%APPDATA%\Dot Matrix Studio\agent-api.json` and a local Host header, so web pages cannot pose as an agent.

## Development

Requires Node.js 20+ and pnpm 11+.

```bash
pnpm install
pnpm dev              # web editor at http://127.0.0.1:3000/editor (Web Bluetooth works in Chrome/Edge too)
pnpm start:fast       # production web build on port 4321, much faster on 32×32 grids
pnpm desktop:start    # build and run the desktop app
pnpm desktop:dist     # Windows installer in release/
pnpm test             # typecheck and all test suites
```

Tests cover motion sampling, code export, GIF/PNG encoding and Bluetooth framing, live streaming (retries, late acks, mutual exclusion, cooldown), faces and Chinese text rendering, local API security checks, MCP tools end to end, drawing-tool geometry, layers and selections, the pure `src/core/` layer (a check that it stays free of React and browser APIs, cell shapes, grid transforms, layer operations), the editor store's public surface, loading saved projects (other versions are migrated; data that cannot be used is backed up unchanged, never simply overwritten), undo / redo (one stroke is one step, 500 ms coalescing, view changes not recorded), the new document model (every artboard renders to the panel byte for byte the same after migration), command-based undo (every command round-trips exactly; 300 random edits undo back to the start), project files on disk (atomic saves with .bak, failures leave the old file intact, recent files, autosave), and reading and writing .dms project files (exact round trips; malformed and randomly corrupted files are rejected without crashing), and the editor-side tests: copying, cutting, pasting and nudging selections, saving and loading the panel colour settings and recent colours (still working with damaged data or full storage), and the errors agents get from editor requests (out-of-range fields, no artboard, a full artboard), and frames (the order, position and selection after duplicating or deleting any frame, onion skin), and the panel preview card (the 32x32 preview matching the panel render).

The planned refactor (new data model, `.dms` project files, command-based undo, moving to Vite, and the upstream features proposed for removal) is described in [docs/refactor-plan.md](./docs/refactor-plan.md) (in Chinese).

For refactors there is a visual regression check. It records the DOM and a screenshot of several screens and the CSS the page loads, then replays a fixed sequence of edits (brush, undo, shortcuts, dragging, sequences, ...) and records the DOM and the saved project after each. It needs Playwright: `npx playwright install chromium` and `pnpm add -D playwright` (or point `PLAYWRIGHT_MODULE` at an installed playwright).

```bash
pnpm build && pnpm qa:snapshot capture .qa/before
```

```bash
pnpm build && pnpm qa:snapshot capture .qa/after
```

```bash
pnpm qa:snapshot compare .qa/before .qa/after
```

Run the first on the code before the change and the second after it; compare lists every difference and exits non-zero when there is one.

## Editor code export

The editor still exports self-contained code for each animation. The **Web** export is one dependency-free JavaScript file registering a `<dot-motion-loader>` Web Component (`pause()`, `play()`, `seek()`, `speed` attribute). The **SwiftUI** export is a standalone `DotMotionView.swift` for iOS 15+ / macOS 12+. Both keep the grid, mask, sequence order, shape, colours (including per-cell colours), glow, speed and sampled motion.

## Project structure

```text
src/
  core/                        pure logic (no React, no browser): layers and layer ops, drawing geometry, grid transforms, cell shapes, text to pixels, image pixel maths, motion sampler
  core/document/               the new document model (document -> frames x layers -> cels), conversion to and from today's projects, undoable edit commands, the .dms file format; not wired into the editor yet
  core/history.ts              command-based undo / redo (merging, gestures, step and memory limits); not wired into the editor yet
  components/editor/           canvas, inspector, drawing tools, iDotMatrix panel, live sync
  lib/idotmatrix/              32x32 rendering, GIF/PNG encoding, Bluetooth protocol and link, mirroring
  lib/agent-display/           faces, status icons, pixel fonts (incl. Chinese), scenes
  lib/exporters/               Web/SwiftUI export (from the original editor)
  stores/                      editor and panel state; stores/editor/ holds the editor store's parts, one per area
desktop/src/                   Electron main process: tray, auto-connect, local agent API, screen picker; project-files.ts reads and writes project files (not wired up yet)
mcp/src/                       MCP server and hook CLI
scripts/                       tests, desktop build, font data generation
```

## Credits and licenses

- This project began as a fork of [LerSent001/dot-motion-builder](https://github.com/LerSent001/dot-motion-builder) (MIT) and was later turned into a desktop app that drives a physical panel, then renamed Dot Matrix Studio (the repository was formerly called dot-motion-builder). The pixel animation editor and the Toolcraft UI components it uses (unused ones have been removed) still come from that project, as does the Web/SwiftUI code export described above.
- Toolcraft UI source keeps Pixel Point's MIT notice; see [TOOLCRAFT_LICENSE.md](./TOOLCRAFT_LICENSE.md).
- Chinese pixel glyphs come from TakWolf's [Fusion Pixel Font](https://github.com/TakWolf/fusion-pixel-font) (SIL OFL 1.1); full license in [src/lib/agent-display/FONT-LICENSE.txt](./src/lib/agent-display/FONT-LICENSE.txt).
- Bluetooth protocol knowledge from [8none1/idotmatrix](https://github.com/8none1/idotmatrix), [derkalle4/python3-idotmatrix-client](https://github.com/derkalle4/python3-idotmatrix-client), [markusressel/idotmatrix-api-client](https://github.com/markusressel/idotmatrix-api-client) and [DeskDot](https://github.com/shivpatel2468/idotmatrix).
- iDotMatrix is a trademark of its respective owner; this project is not affiliated with it.
