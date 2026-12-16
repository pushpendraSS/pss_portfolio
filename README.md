# Pushpender Singh Shekhavat — 3D Supercomputer Terminal Portfolio

An interactive 3D supercomputer mainframe portfolio powered by **TypeScript**, **Three.js**, custom **GLSL CRT shaders**, and an in-browser UNIX-style shell (**PS-Linux 1.0 LTS / PSSH**).

Visitors land directly on a live, glowing CRT terminal mounted inside a procedurally built 3D supercomputer console—complete with spinning tape reels, animated telemetry LEDs, throughput bars, and a working power switch—before scrolling smoothly into a full mainframe-themed engineering portfolio.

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

Click the CRT screen (or start typing) to interact with **PSSH**. Use `↑` and `↓` arrow keys to scroll terminal output.

| Command | Aliases | Description |
| :--- | :--- | :--- |
| `help` | — | Display quick-start guide and list all available commands |
| `ls [path]` | — | List files and directories |
| `cd <path>` | — | Change directory (supports `~`, `..`, `.`, and relative/absolute paths) |
| `pwd` | — | Print current working directory |
| `show <file>` | `cat` | Render a Markdown (`.md`) file on the CRT screen |
| `show -all` | `show -a`, `cat -all` | Render all portfolio sections (`about`, `experience`, `skills`, `education`, `contact`) in sequence |
| `echo <text>` | — | Print text to the terminal |
| `mkdir <name>` | — | Create a directory in the virtual filesystem |
| `touch <name>` | — | Create an empty file in the virtual filesystem |
| `hello` | — | Print a friendly greeting |
| `poweroff` | `shutdown` | Power down the 3D CRT monitor |
| `reboot` | — | Cycle the 3D CRT monitor power off and back on |

> **Tip:** Try running `show -all`, `cd ~/experience` (then `ls`), or `reboot` right on the terminal.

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

## Project Structure

```text
pss_portfolio/
├── index.html                  # Boot loader, HUD, and scrollable portfolio sections
├── vite.config.ts              # Vite config (port 1234, TypeScript checker plugin)
├── tsconfig.json               # TypeScript compiler configuration
├── package.json                # Dependencies and npm scripts
├── public/
│   ├── _redirects              # Netlify redirect rules
│   ├── manifest.json           # PWA manifest
│   ├── fonts/                  # Bitmap/Three.js JSON fonts for the 3D terminal
│   ├── icon/                   # Favicons, touch icons, and OG images
│   ├── images/                 # Portfolio & terminal title graphics
│   └── textures/               # Environment cubemap & texture assets
└── src/
    ├── main.ts                 # Scroll telemetry, reveal observers, decode & counter animations
    ├── main.css                # Mainframe theme styles & responsive layout
    ├── nav.css                 # Navigation drawer & HUD controls
    ├── binaryBg.ts             # Canvas 2D streaming binary/hex background
    ├── DeltaTime.ts            # Frame delta-time utility
    ├── file-system/            # Source Markdown files mounted into the virtual FS
    │   └── home/user/
    │       ├── about/
    │       ├── contact/
    │       ├── education/
    │       ├── experience/
    │       ├── skills/
    │       └── title/
    ├── terminal/               # PSSH shell, virtual FS, and built-in commands
    │   ├── index.ts            # Keyboard input handling & terminal bridge
    │   ├── bash.ts             # Command parser & prompt renderer
    │   ├── fileSystemBash.ts   # In-memory virtual filesystem loader
    │   └── applications/       # Shell commands (ls, cd, show, pwd, mkdir, touch, etc.)
    └── webgl/                  # Three.js scene, procedural rig, and CRT pipeline
        ├── index.ts            # WebGL renderer, lighting, raycasting, scroll camera
        ├── loader.ts           # Asset loader & boot progress hooks
        ├── supercomputer.ts    # Procedural 3D supercomputer mainframe geometry & animations
        ├── screen/             # Render-to-texture engine, phosphor lag, 3D text layout
        └── shaders/            # GLSL vertex, CRT noise/scanline, and phosphor lag shaders
```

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

## Credits & License

- Originally inspired by and adapted from [Ed Hinrichsen's retro-computer-website](https://github.com/edhinrichsen/retro-computer-website), redesigned and extended with a procedural 3D supercomputer mainframe rig, CRT power-collapse shaders, animated binary backdrop, and a custom mainframe portfolio UI.
- Licensed under the **MIT License** — see [LICENSE.MD](./LICENSE.MD) for details.
