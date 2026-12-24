# Dot Matrix Studio

**简体中文** | [English](./README.en.md)

给 **iDotMatrix 32×32 蓝牙 LED 点阵屏** 用的 Windows 桌面应用：不用厂商 App，直接在电脑上画像素动画、实时同步到屏幕、把屏幕当副屏投屏，还能让 AI agent 通过 MCP 在屏上显示自己的工作状态和心情。

**下载：** [最新版安装包](https://github.com/zhehaosun717/dot-matrix-studio/releases/latest)（`Dot.Matrix.Studio.Setup.x.y.z.exe`）

## 能做什么

### 控制点阵屏

- **自动连接**：应用常驻系统托盘，启动后自动找到并连接 `IDM-` 开头的点阵屏，掉线自动重连，关闭窗口也保持连接。
- **实时同步**：编辑器里画的每一笔、播放的每一段动画都立刻出现在屏上。帧按「真正亮起的那一刻」采样，实测像素画可达 40–50 帧/秒。
- **投屏**：选择一个屏幕或窗口，缩放到 32×32 实时显示，针对 LED 做了颜色校正。
- **存到屏幕**：把动画编码成循环 GIF 写入点阵屏的板载内存，断开电脑后屏幕继续播放。
- **硬件控制**：通过厂商原厂蓝牙指令实时调节面板硬件全局亮度（5%–100%）、屏幕 180° 倒置翻转（并记住设置于重连时自动应用）、一键亮/息屏、纯黑清屏与时间同步板载时钟。
- **点阵屏色彩**：默认开着「实测校准」——用色度计（SpyderX + ArgyllCMS）实测了这块屏（IDM-0384DA）的三原色、响应曲线和灰阶，发到屏上的颜色、白点和明暗会换算成和电脑屏幕一致（未校准时白色偏蓝紫、橙色偏粉；60 色验收平均色差 ΔE2000 约 1.3）。在校准之上还能微调：亮度、对比度、饱和度、伽马、色温、「暗部起亮」（屋里很亮、暗点看不清时用）和红 / 绿 / 蓝通道增益。只作用于发到屏上的画面（实时同步、投屏、存到屏幕），编辑器和导出文件不受影响；设置会记住。
- **中文显示**：内置 10px 中文像素字体（GB2312 全部简体字和常用繁体字），一屏可显示 3 行 × 3 字，更长的文字自动滚动。

### 像素动画编辑器

- 网格从 3×3 到 32×32；32×32 时一个格子就是屏上的一颗 LED。小网格放大显示时默认铺满整屏、不留缝，也可以选「格子间留缝」做出点阵效果。
- 绘制工具：**画笔 (B)**、**橡皮 (E)**、**油漆桶填充 (G)**、**吸管 (I)**、**选区 (M)**，形状 **直线 (L)**、**矩形 (R)**、**圆 (O)**；矩形和圆可选实心或空心，拖动时按住 Shift 临时切换。快速拖动也不会断笔。
- **图层**：每个画板可以有多个图层（最多 16 个），能新建、复制、删除、显示 / 隐藏、调整顺序、向下合并，双击改名。画笔、橡皮、填充、移动和翻转只作用于选中的图层；导入的图片、写的文字、粘贴的内容各自成为一个图层。图层移出画面再移回来，像素不会丢。
- **选区**：用选区工具框选一块，Ctrl+C / Ctrl+X / Ctrl+V 复制、剪切、粘贴（粘贴成新图层），Delete 清除，Esc 取消；在选区里拖动或按方向键可以移动选中的内容。
- **对称绘制**：左右、上下或四向镜像，画笔、形状和填充都会同步画到对称位置，画布上有对称线提示。
- **屏幕预览**：画布左上角常驻一个 32×32 预览，用和实时同步、存到屏幕相同的渲染，按圆形 LED 画出选中画板在点阵屏上的样子（缩放、留缝、熄灭点颜色都一样），不连屏幕也能看。每画一笔都会更新；画布预览动画时它一起播放，也可以只在预览里播放，边看动画边画。可以收起，会记住。
- **序列帧**：选中序列后，画布下方出现帧条，显示每一帧的缩略图。点缩略图或按 `,` / `.` 切换到上一帧 / 下一帧；可以复制任意一帧（副本插在它后面）、删除任意一帧，一个序列最多 10 帧。打开「洋葱皮」后，选中的帧上会淡淡显示前一帧（红）和后一帧（绿），方便对齐动作。
- **撤销 / 重做**：Ctrl+Z、Ctrl+Y（或 Ctrl+Shift+Z），最多 100 步；一笔、一次填充、一次拖动滑块都算一步。
- **多色像素画**：每个格子可以有自己的颜色。选好「画笔颜色」作画，最近用过的颜色会排成色板；吸管或 Alt+点击格子可吸取颜色。油漆桶默认只填充颜色相同的相连区域，调高「填充容差」可以一次填满照片里相近的颜色，关掉「只填相连区域」就是全图替换同一种颜色。没有单独上色的点都用「颜色」栏里的**默认颜色**，改它会一起变；旁边的「整体亮度」控制整幅画的亮度，「全部统一成默认颜色」可以一键清掉所有单独上的颜色。
- **整体移动**：方向键或按钮把当前图层平移一格，还能水平 / 垂直翻转、顺时针 / 逆时针旋转 90°。
- **文字**：用内置像素字体把文字写到画面中间（10px 中文字体或 3×5 小字），字号滑块可整数倍放大（中文最大 3 倍，小字最大 4 倍），支持换行，写完可以用方向键挪位置。
- **导入图片和动图**：图片按当前网格缩放（32×32 时一格一像素），可选「完整显示」或「铺满裁切」；「暗部截断」决定多暗的像素保持熄灭，还可以减到 32 / 16 / 8 / 4 / 2 种颜色并加抖动。导入后这些选项实时重新套用，边调边看。GIF / 动态 WebP 会变成序列帧（最多 24 帧，保持原来的播放速度）。
- **图库**：把当前画面（连同每格颜色）存起来，之后点缩略图就能作为新图层载入到任意画板。
- 12 种动效预设（波浪、扫描、雷达、呼吸、心跳……）和逐帧序列动画；可调颜色、透明度、形状、发光。
- 32×32 大网格用 canvas 绘制，编辑和预览都很流畅。

### 让 AI agent 参与作品与状态订阅

应用自带一个 MCP 服务器。MCP 只负责编辑器里的作品和读取状态，**不再提供直接向物理屏推送状态、心情、文字或像素画的工具**。实时任务状态由外部状态源（例如 GpuLcd）通过本机 HTTP API 统一推送，避免多个来源互相抢屏。

| 工具 | 作用 |
|---|---|
| `get_panel_state` | 查询点阵屏是否已连接、当前显示模式、外部状态源最后推送的场景 |
| `editor_get_drawing` | 读取编辑器里当前画板的画面（调色板网格）和图层列表 |
| `editor_draw` | 在编辑器里画像素画：作为新图层、新画板，多帧时生成序列帧动画；画完你可以接着改，也能 Ctrl+Z 撤销 |

所以你可以直接对 agent 说「在编辑器里画一只橘猫」「给这个笑脸加一顶帽子」，它会先读取当前画面再画进去，不需要另外的 API key，也不会打断屏幕上正在播放的内容。

外部状态源推送的 `status` 场景支持动效：`working`、`waiting`、`done` 等状态会有一道光扫过、弹出徽章，再由小团子常驻。颜色由推送方通过 `color` 字段显式给出；未带 `color` 时才用内置兜底色。发送 `{"kind":"off"}` 可让外部状态层显示纯黑。

外部推送是一个「最新状态订阅」：新场景一到就替换内存里的旧场景，没有 12 秒保持或冷却。它是否出现在物理屏上，完全由你在本机的操作决定。你在投屏、编辑器实时同步、存 GIF 到屏幕、清空屏幕、显示硬件时钟、关闭屏幕电源或关掉「Agent 显示」时，外部推送绝不抢屏，只更新内存里的最新场景。等你切回「Agent 显示」时，会立即显示这个最新场景（包括夜间熄灯）。

## 安装与使用

1. 从 [Releases](https://github.com/zhehaosun717/dot-matrix-studio/releases/latest) 下载安装包并运行。安装包没有代码签名，Windows SmartScreen 可能提示，选「更多信息 → 仍要运行」。
2. **先断开手机上的 iDotMatrix App**：点阵屏同一时间只接受一个蓝牙连接。
3. 打开 Dot Matrix Studio，它会自动连接点阵屏。顶栏按钮：
   - **Agent 显示**：允许外部状态源（如 GpuLcd）驱动屏幕；
   - **实时同步** / **投屏**：编辑器画面或屏幕画面实时上屏；
   - **存到屏幕**：把当前动画存进点阵屏；
   - **断开**。
4. 关闭窗口后应用留在托盘里；托盘菜单可以设置开机自启、手动连接、退出。

## 接入 AI agent

安装并运行过一次应用后，MCP 服务器和 hook 命令行会被放到 `%APPDATA%\Dot Matrix Studio\mcp\`（需要 Node.js）。

MCP 客户端配置（stdio）：

```json
{
  "command": "node",
  "args": ["C:\\Users\\<你>\\AppData\\Roaming\\Dot Matrix Studio\\mcp\\server.cjs"]
}
```

应用没在运行时，第一次调用工具会自动把它启动起来。

Hook 命令行示例（适合在 agent 的生命周期 hook 里调用；它总在约 1.5 秒内以 0 退出，不会启动应用）：

```bash
node "%APPDATA%\Dot Matrix Studio\mcp\cli.cjs" status thinking --hook
node "%APPDATA%\Dot Matrix Studio\mcp\cli.cjs" status done 部署 --hook
node "%APPDATA%\Dot Matrix Studio\mcp\cli.cjs" text "构建通过" --hook
node "%APPDATA%\Dot Matrix Studio\mcp\cli.cjs" off --hook
```

其他程序（比如 GpuLcd 这类汇总多个 agent 状态的托盘工具）可以直接调用本机 API：从 `%APPDATA%\Dot Matrix Studio\agent-api.json` 读出 `port` 和 `token`，把场景 JSON POST 到 `http://127.0.0.1:<port>/api/scene?source=hook`（不带 `source` 时默认就是 `hook`），请求头带 `x-matrix-token: <token>`。

```json
{"kind": "status", "status": "working", "color": "#E8622C"}
{"kind": "off"}
```

`color` 可选，用来指定状态画面和标签的颜色（不带标签时画面占满整屏）；同一个场景重复发送不会重播开场动画。`{"kind":"off"}` 是显式的熄灯场景，语义比早期的空像素帧（`{"kind":"pixels","frames":[[]],"palette":{}}`，仍兼容）更清楚。

返回的 `data.shown` 表示场景已被订阅层接收（默认恒为 `true`），不保证正在物理屏上播放。要知道物理屏的实际状态，请读 `GET /api/state`：`scene` 是订阅层缓存的最新场景，`live`（`"agent"` 表示正在播放订阅层）、`agentEnabled` 和 `screenOn` 才反映它当前是否真正上屏。调用方只需在状态变化或定时保活时 POST，不需要轮询 `/api/state` 来纠正画面。

## 工作原理

- **蓝牙**：编辑器用 Web Bluetooth 直接和点阵屏通信。存到屏幕走 GIF 上传：每 4 KiB 一块，块头 16 字节，逐块等待屏幕确认。实时画面走 DIY 模式下的单帧 RGB PNG，最多一帧在途，包与包之间间隔 18ms，确认丢失时自动加大间隔。协议参考了 DeskDot 项目的硬件实测记录，并在 `IDM-0384DA` 上实测验证。
- **渲染**：编辑器的动效采样器渲染出 32×32 帧，按 LED 的线性亮度做伽马校正。GIF 编码器为所有帧共用一套调色板，避免颜色闪烁。
- **桌面应用**：Electron 把静态导出的编辑器跑在 `127.0.0.1` 上，独占蓝牙连接。本机 API（默认端口 47321）用随机令牌保护，令牌保存在 `%APPDATA%\Dot Matrix Studio\agent-api.json`，并检查请求的 Host，网页无法冒充 agent 控制屏幕。

## 开发

需要 Node.js 20+ 和 pnpm 11+。

```bash
pnpm install
pnpm dev              # 网页版编辑器，http://127.0.0.1:3000/editor（Chrome/Edge 里也能用 Web Bluetooth）
pnpm start:fast       # 生产构建的网页版（4321 端口），32×32 网格下快很多
pnpm desktop:start    # 构建并运行桌面应用
pnpm desktop:dist     # 生成 Windows 安装包到 release/
pnpm test             # 类型检查 + 全部测试
```

测试覆盖：动效采样、代码导出、GIF/PNG 编码与蓝牙分包、实时推流（重试、迟到确认、互斥、冷却）、表情与中文渲染、本机 API 安全检查、MCP 工具端到端调用、绘图工具几何计算、图层与选区、`src/core/` 纯逻辑层（不依赖 React 和浏览器 API 的检查、格子形状、网格变换、图层操作）、编辑器 store 的对外接口、读取已保存作品（其他版本的作品会被迁移，读不了的数据先原样备份，绝不直接覆盖）、撤销 / 重做（一笔算一步、500ms 内合并、只改视图不记录）、新数据模型（迁移前后每个画板在点阵屏上的渲染逐字节一致）、命令式撤销（每种命令都能精确往返，300 步随机操作全部撤销后能回到起点），项目文件的磁盘读写（原子写入和 .bak、失败时不破坏原文件、最近文件、自动保存），以及 .dms 项目文件的读写（往返完全一致，畸形和随机篡改的文件都会被拒绝且不会崩溃），以及编辑器操作：选区的复制、剪切、粘贴、移动和方向键微调，屏幕色彩设置与最近用色的保存和读取（数据损坏、存储已满时也不出错），agent 编辑请求的各种错误（字段越界、没有画板、图层已满），以及序列帧（复制、删除任意一帧后的顺序、位置和选中，洋葱皮），以及屏幕预览卡片（32×32 预览与点阵屏渲染的一致性）。

后续的重构计划（新数据模型、`.dms` 项目文件、命令式撤销、改用 Vite，以及建议删除的上游功能）见 [docs/refactor-plan.md](./docs/refactor-plan.md)。

重构时可以用视觉回归检查确认界面没有变化。它会在几个界面状态下记录 DOM 和截图，记录页面加载的 CSS，并重放一串固定的编辑操作（画笔、撤销、快捷键、拖动、序列帧等），记下每一步之后的 DOM 和保存的作品。需要先装 Playwright：`npx playwright install chromium`，并 `pnpm add -D playwright`（或用 `PLAYWRIGHT_MODULE` 指向已安装的 playwright）。

```bash
pnpm build && pnpm qa:snapshot capture .qa/before
```

```bash
pnpm build && pnpm qa:snapshot capture .qa/after
```

```bash
pnpm qa:snapshot compare .qa/before .qa/after
```

第一条在改动前的代码上运行，第二条在改动后的代码上运行；有任何差异时 compare 会逐项列出，并以非 0 退出。

## 项目结构

```text
src/
  core/                        纯逻辑（不依赖 React 和浏览器）：图层与图层操作、绘图几何、网格变换、格子形状、文字转像素、图片像素计算、动效采样器
  core/document/               新数据模型（文档 → 帧 × 图层 → cel）、与现有项目的双向转换、可撤销的编辑命令、.dms 文件格式，尚未接入编辑器
  core/history.ts              命令式撤销 / 重做（合并、手势、步数和内存上限），尚未接入编辑器
  components/editor/           画布、属性面板、绘图工具、iDotMatrix 面板、实时同步
  lib/idotmatrix/              32x32 渲染、GIF/PNG 编码、蓝牙协议与连接、投屏
  lib/agent-display/           表情、状态图标、像素字体（含中文）、场景
  lib/exporters/               Web/SwiftUI 代码导出（来自原编辑器）
  stores/                      编辑器与点阵屏状态；stores/editor/ 是编辑器 store 按职责拆开的各部分
desktop/src/                   Electron 主进程：托盘、自动连接、本机 agent API、投屏选择；project-files.ts 是项目文件读写（尚未接入）
mcp/src/                       MCP 服务器与 hook 命令行
scripts/                       测试、桌面构建、字体数据生成
```

## 致谢与许可

- 本项目由 [LerSent001/dot-motion-builder](https://github.com/LerSent001/dot-motion-builder)（MIT）分叉而来，后来改成控制实体点阵屏的桌面应用，并改名为 Dot Matrix Studio（仓库原名 dot-motion-builder）。像素动画编辑器和部分 Toolcraft 界面组件（只保留了应用实际用到的那些）仍沿用原项目代码，原项目的 Web/SwiftUI 代码导出功能也保留着，说明见 [README.en.md](./README.en.md#editor-code-export)。
- Toolcraft UI 源码保留 Pixel Point 的 MIT 声明，见 [TOOLCRAFT_LICENSE.md](./TOOLCRAFT_LICENSE.md)。
- 中文像素字体数据来自 TakWolf 的 [缝合像素字体 Fusion Pixel Font](https://github.com/TakWolf/fusion-pixel-font)（SIL OFL 1.1），许可全文见 [src/lib/agent-display/FONT-LICENSE.txt](./src/lib/agent-display/FONT-LICENSE.txt)。
- 蓝牙协议参考 [8none1/idotmatrix](https://github.com/8none1/idotmatrix)、[derkalle4/python3-idotmatrix-client](https://github.com/derkalle4/python3-idotmatrix-client)、[markusressel/idotmatrix-api-client](https://github.com/markusressel/idotmatrix-api-client) 和 [DeskDot](https://github.com/shivpatel2468/idotmatrix) 的逆向与实测记录。
- iDotMatrix 是其各自所有者的商标，本项目与其无关联。
