# pss-portfolio — Pushpender Singh Shekhavat

An interactive 3D supercomputer mainframe portfolio (**`pss-portfolio`**) powered by **TypeScript**, **Three.js**, custom **GLSL CRT shaders**, **Web Audio API**, and an in-browser UNIX-style shell (**PS-Linux 1.0 LTS / PSSH**).

Visitors land directly on a live, glowing CRT terminal mounted inside a procedurally built 3D supercomputer console—complete with Dark & White Terminal themes, stereo speakers with Bass/Treble EQ and synth music, built-in CRT arcade games, an in-screen browser for projects and YouTube, and a full mainframe-themed engineering portfolio.

---

## Features

### 3D Procedural Supercomputer (`Three.js`)
- **Custom 3D Console Rig** (`src/webgl/supercomputer.ts`): Procedurally constructed using PBR materials and environment cubemap reflections—no heavy external model loading required. Includes a curved 4:3 CRT screen, recessed bezel with cooling louvers, rackmount handles, sculpted mechanical keyboard deck, trackball/rotary dial, and phosphor floor grid.
- **Live Hardware Telemetry**: Flanking rack wings feature spinning magnetic tape reels, a 4×6 animated status LED matrix, and 8 live throughput equalizer bars that react dynamically to the CRT power state.
- **Interactive Controls**:
  - Click and drag on the canvas for smooth 3D camera parallax.
  - Scroll down to zoom out and orbit the supercomputer before transitioning into the full portfolio sections.
  - Click the **3D bezel power button** (via Three.js raycasting), the **CRT PWR HUD button**, or run `poweroff` / `reboot` in the terminal to trigger an authentic CRT power-collapse animation.

### Custom CRT Shader & Rendering Pipeline
- **Post-Processing Stack** (`src/webgl/screen/`): Renders terminal text offscreen via `EffectComposer` + `UnrealBloomPass` with phosphor persistence/ghosting (`lag.frag`).
- **CRT Fragment Shader** (`src/webgl/shaders/noise.frag`): Adds scanlines, phosphor grain, vertical sweep, edge vignette, and a two-stage CRT beam collapse/warm-up transition.

### Interactive Terminal (`PS-Linux 1.0 LTS` / `PSSH`)
- **Custom Shell & Virtual Filesystem**: Built-in bash-like interpreter (`src/terminal/bash.ts`) backed by a virtual filesystem (`src/terminal/fileSystemBash.ts`) automatically populated at build time from Markdown files under `src/file-system/` via Vite's `import.meta.glob`.
- **3D Text Layout & Markdown Renderer** (`src/webgl/screen/textEngine.ts`): Renders headings, inline emphasis, and embedded images directly onto the 3D CRT display with keyboard input and arrow-key scrolling.

### Mainframe Web Interface
- **Animated Machine-Code Background** (`src/binaryBg.ts`): HTML5 Canvas 2D binary/hex stream layered behind the transparent WebGL scene.
- **Telemetry & Motion**: POST-style boot loader, top scroll-progress telemetry bar with active section readout, character-decode section headings, animated metric counters, and `prefers-reduced-motion` support.
- **Full Portfolio Sections**: Profile & impact metrics, career experience timeline, categorized technology matrix, education, and direct contact links.

---

## Terminal Commands

Click the CRT screen (or use the mobile `>_ CONSOLE` sheet) to interact with **PSSH**. Use `↑` and `↓` to recall cached commands, and `Shift+↑`/`Shift+↓`, `PageUp`/`PageDown`, `Shift+Scroll`, or the `TERM ▲/▼` buttons to scroll output.

| Command | Aliases | Description |
| :--- | :--- | :--- |
| `help` | — | Display quick-start guide and list all available commands |
| `ls [path]` | — | List files and directories |
| `cd <path>` | — | Change directory (supports `~`, `..`, `.`, and relative/absolute paths) |
| `pwd` | — | Print current working directory |
| `show <file>` | `cat` | Render a Markdown (`.md`) file on the CRT screen |
| `show -all` | `show -a`, `cat -all` | Render all portfolio sections (`about`, `experience`, `skills`, `education`, `contact`) in sequence |
| `clear` | `cls` | Clear the terminal window (or press `Ctrl+L`) |
| `history` | — | View or clear (`history -c`) cached terminal commands |
| `browser [url]` | `open`, `browse` | Open the in-screen CRT browser (Projects hub, YouTube, or URLs) |
| `projects` | — | Open the scrollable Projects showcase inside the CRT browser |
| `youtube [url\|preset]` | `yt` | Open the scrollable YouTube feed or stream a video/preset on the CRT |
| `games` | `play` | List or launch built-in CRT arcade games (`snake`, `bricks`, `pong`, `invaders`) |
| `music [track\|stop]` | `radio`, `bgm` | Control the built-in 4-track synth music player |
| `vol [0-100\|+\|-\|mute]` | `volume`, `mute` | Adjust stereo speaker volume or mute |
| `bass` / `treble` / `eq` | — | Tune Bass/Treble EQ (`-12dB` to `+12dB`) or toggle the audio deck |
| `theme [light\|dark]` | — | Switch between White Terminal (light) and Dark Phosphor mode |
| `echo <text>` | — | Print text to the terminal |
| `mkdir <name>` | — | Create a directory in the virtual filesystem |
| `touch <name>` | — | Create an empty file in the virtual filesystem |
| `hello` | — | Print a friendly greeting |
| `poweroff` | `shutdown` | Power down the 3D CRT monitor |
| `reboot` | — | Cycle the 3D CRT monitor power off and back on |

> **Tip:** Try running `projects`, `youtube`, `snake`, `music`, or `theme light` right on the terminal.

---

## Tech Stack

- **Core**: TypeScript 5, Vite 5, `vite-plugin-checker`
- **3D & Shaders**: Three.js (`EffectComposer`, `UnrealBloomPass`, `FontLoader`, `BufferGeometryUtils`), GLSL (`vertex.vert`, `noise.frag`, `lag.frag`)
- **UI & Graphics**: HTML5, CSS3, Canvas 2D, PWA Web App Manifest
- **Diagnostics**: `stats.js` (enabled via `#debug` URL hash)

---

## Getting Started

### Prerequisites
- **Node.js** v18+ and **npm**

### Installation & Local Development

```bash
# Clone the repository
git clone https://github.com/pushpendraSS/pss_portfolio.git
cd pss_portfolio

# Install dependencies
npm install

# Start the Vite dev server (opens automatically at http://localhost:1234)
npm run dev
```

### Production Build & Preview

```bash
# Type-check with TypeScript and build optimized assets into dist/
npm run build

# Preview the production build locally
npm run preview
```

### Debug Mode
Append `#debug` to the URL (for example, `http://localhost:1234/#debug`) to enable the live `stats.js` FPS monitor and make the underlying terminal input element visible.

---

## Customizing Portfolio Content

- **Terminal Content**: Edit or add `.md` files inside `src/file-system/home/user/`. Vite automatically bundles them into the virtual filesystem at `/home/user/` (`~`).
- **Web Page Sections**: Update the HTML sections (`#aboutMe`, `#experience`, `#skills`, `#education`, `#contact`) in `index.html`.

---

## Deployment

Running `npm run build` outputs a static production bundle to `dist/` that can be deployed to any static hosting provider:

- **Netlify**: Ready out of the box (`Build command: npm run build`, `Publish directory: dist`, with `public/_redirects` included).
- **Vercel / Cloudflare Pages / GitHub Pages**: Point the build command to `npm run build` and output directory to `dist`.

---

## Contact

- **Pushpender Singh Shekhavat** — Senior Full Stack Engineer (Bangalore, India)
- **GitHub**: [github.com/pushpendraSS](https://github.com/pushpendraSS)
- **LinkedIn**: [linkedin.com/in/pushpendershekhavat](https://www.linkedin.com/in/pushpendershekhavat/)
- **Email**: [pshekhavat95@gmail.com](mailto:pshekhavat95@gmail.com)

---

## License & Attribution

- Licensed under the **MIT License** — see [LICENSE.MD](./LICENSE.MD) for the full license text and original copyright notice.
- Built upon the open-source MIT-licensed retro computer terminal template by [Edward Hinrichsen](https://github.com/edhinrichsen/retro-computer-website), extended with a procedural 3D supercomputer mainframe, Dark/White Terminal modes, Web Audio synth/EQ deck, CRT arcade games, and in-screen browser. Third-party fonts, textures, and libraries remain the property of their respective authors.
