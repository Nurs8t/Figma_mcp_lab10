<div align="center">

<img src="screenshots/banner.png" alt="Brew — from a Figma design to working code" width="100%">

# ☕ Brew · Design-to-Code with Figma MCP

**UI/UX Design · Lab 10** — designing in Figma, generating code with an AI agent through the Figma MCP server, comparing, improving, and generating again.

![Figma](https://img.shields.io/badge/Figma-design%20system-6f4e37?style=for-the-badge&logo=figma&logoColor=white)
![VS Code](https://img.shields.io/badge/VS%20Code-Copilot%20agent-6f4e37?style=for-the-badge&logo=visualstudiocode&logoColor=white)
![MCP](https://img.shields.io/badge/Figma%20MCP-51%20tools-6f4e37?style=for-the-badge)
<br>
![HTML](https://img.shields.io/badge/HTML-2b1d14?style=flat-square&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-2b1d14?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-2b1d14?style=flat-square&logo=javascript&logoColor=white)
![No build](https://img.shields.io/badge/no%20build%20step-2e7d4f?style=flat-square)

### [▶ Open the app](https://nurs8t.github.io/Figma_mcp_lab10/v3/) &nbsp;·&nbsp; [🏠 Project page](https://nurs8t.github.io/Figma_mcp_lab10/) &nbsp;·&nbsp; [🎨 Figma file](https://www.figma.com/design/i0cL0CIQCxmYWiIgBEjPex) &nbsp;·&nbsp; [💬 Prompts](prompts.md)

<sub>Arystanbek Nurseyit</sub>

</div>

---

## 📑 Contents

1. [At a glance](#-at-a-glance)
2. [Design and design system](#-1-design-and-design-system)
3. [MCP setup](#-2-mcp-setup)
4. [Version 1 — first generation](#-3-version-1--first-generation)
5. [What I changed](#-4-what-i-changed)
6. [Version 2 — after the fixes](#-5-version-2--after-the-fixes)
7. [Conclusions](#-6-conclusions-what-helps-ai-and-what-gets-in-its-way)
8. [Version 3 — the working app](#-7-version-3--the-working-app)
9. [How to run](#-how-to-run)
10. [Repository structure](#-repository-structure)

---

## ✨ At a glance

```mermaid
flowchart LR
    A["🎨 Design<br/>tokens · components<br/>Auto Layout"] --> B["🔌 Connect<br/>Figma MCP<br/>in VS Code"]
    B --> C["🤖 Generate v1"]
    C --> D["🔍 Compare<br/>with the design"]
    D --> E["🛠 Improve<br/>design + setup"]
    E --> F["🤖 Generate v2"]
    F --> G["🚀 v3<br/>working app"]
    style A fill:#f1eae0,stroke:#6f4e37,color:#2b1d14
    style G fill:#6f4e37,stroke:#6f4e37,color:#ffffff
```

| | v1 · first try | v2 · after the fixes | v3 · final app |
|---|:---:|:---:|:---:|
| Read the Figma data | ❌ | ✅ | ✅ |
| Same token names as Figma | ❌ invented | ✅ | ✅ all 23 |
| Exact colors, font, sizes | ❌ ≈ 2× too big | ✅ | ✅ |
| Real components & icons | ⚠️ | ✅ | ✅ |
| Screens | 3 | 3 | **5** |
| Navigation & buttons work | ❌ | ❌ static | ✅ |
| Open it | [v1](v1/home.html) | [v2](v2/home.html) | [**v3**](v3/index.html) |

> [!TIP]
> **Main lesson:** AI reads the **structure** of a design, not its picture. Clean tokens, Auto Layout, components and names become clean code — but only if the agent really has access to that structure.

### 🌐 Project website

The repository has its own page ([`index.html`](index.html)) that links to all three versions, the design system and the run instructions:

<p align="center"><img src="screenshots/site-preview.png" alt="Project website" width="90%"></p>

---

## 🎨 1. Design and design system

**Project:** "Brew" — a coffee-ordering mobile app. 3 screens at first (Home, Product, Cart), later 5 (+ Menu, Profile).

| What | In the Figma file |
|---|---|
| 🎨 **Color variables** | 13 tokens: `color/brand/primary`, `color/bg/page`, `color/text/primary`, `color/border/focus`, `color/state/error`… Each has WEB code syntax, e.g. `var(--color-brand-primary)` |
| 📏 **Spacing variables** | `spacing/xs` 4 · `sm` 8 · `md` 12 · `lg` 16 · `xl` 24 · `2xl` 32 |
| ⭕ **Radius variables** | `radius/sm` 8 · `md` 12 · `lg` 20 · `full` 999 |
| 🔤 **Text styles** (Inter) | `heading/h1` 28 Bold · `heading/h2` 20 Semi Bold · `body/medium` 16 · `body/regular` 15 · `caption` 13 · `label/button` 16 Semi Bold · `price` 18 Bold |
| 🧩 **Components with variants** | **Button** (Primary/Secondary × Default/Disabled) · **Chip** (Default/Selected/Focus) · **Input** (Default/Focus/Error) · **TabItem** (Active/Inactive + icon swap) |
| 🧱 **Other components** | ProductCard · CartItem · MenuItem · ListRow · IconButton · 10 icons `Icon/*` (SVG, stroke bound to color variables) |
| 📐 **Layout** | Every screen, card, row and button uses Auto Layout — no absolute positioning |
| 🏷 **Layer names** | Semantic: `search`, `categories`, `product-grid`, `order-summary`, `checkout`, `tab-bar`… |

<p>
<img src="https://img.shields.io/badge/-%236F4E37%20brand%2Fprimary-6f4e37?style=flat-square">
<img src="https://img.shields.io/badge/-%23FAF7F2%20bg%2Fpage-faf7f2?style=flat-square&labelColor=faf7f2">
<img src="https://img.shields.io/badge/-%23F1EAE0%20bg%2Fmuted-f1eae0?style=flat-square">
<img src="https://img.shields.io/badge/-%232B1D14%20text%2Fprimary-2b1d14?style=flat-square">
<img src="https://img.shields.io/badge/-%237A6A5D%20text%2Fsecondary-7a6a5d?style=flat-square">
<img src="https://img.shields.io/badge/-%23E5DCD1%20border-e5dcd1?style=flat-square">
<img src="https://img.shields.io/badge/-%23C0392B%20error-c0392b?style=flat-square">
<img src="https://img.shields.io/badge/-%232E7D4F%20success-2e7d4f?style=flat-square">
</p>

**Frames in Figma:** [Home](https://www.figma.com/design/i0cL0CIQCxmYWiIgBEjPex/?node-id=3-2) · [Product](https://www.figma.com/design/i0cL0CIQCxmYWiIgBEjPex/?node-id=3-76) · [Cart](https://www.figma.com/design/i0cL0CIQCxmYWiIgBEjPex/?node-id=3-103) · [Menu](https://www.figma.com/design/i0cL0CIQCxmYWiIgBEjPex/?node-id=15-145) · [Profile](https://www.figma.com/design/i0cL0CIQCxmYWiIgBEjPex/?node-id=15-245) · [Components](https://www.figma.com/design/i0cL0CIQCxmYWiIgBEjPex/?node-id=1-2)

---

## 🔌 2. MCP setup

1. Added the remote server `https://mcp.figma.com/mcp` in VS Code (`MCP: Add Server` → HTTP → Global).
2. Signed in with my Figma account → **Connection state: Running · Discovered 51 tools**.
3. Checked the tool in Copilot Chat with `#get_design_context`.

<table>
<tr>
<td width="50%"><img src="screenshots/mcp-running.png" alt="MCP server running, 51 tools"><br><sub>Server running, 51 tools discovered</sub></td>
<td width="50%"><img src="screenshots/mcp-tools.png" alt="get_design_context tool"><br><sub><code>get_design_context</code> available in the chat</sub></td>
</tr>
</table>

> [!WARNING]
> **Problem found.** The new Copilot chat session ("Copilot Fusion") reads `~/.copilot/mcp-config.json`, which had the wrong format (`servers` instead of `mcpServers`) → *"Failed to read configuration … mcpServers: Required"*. In that session the agent's tool search found **no Figma tools**. Fixed by using the VS Code agent that has the Figma server and by correcting the config file.

<table>
<tr>
<td width="50%"><img src="screenshots/mcp-config-error.png" alt="config error"></td>
<td width="50%"><img src="screenshots/mcp-search-tools-failed.png" alt="tool search failed"></td>
</tr>
</table>

All prompts are saved in **[`prompts.md`](prompts.md)**.

---

## 🤖 3. Version 1 — first generation

Prompt 1 asked for HTML + CSS of the three frames → **[`v1/`](v1/)**. This is how the v1 site looks:

| Home | Product | Cart | Desktop 1280 px |
|:---:|:---:|:---:|:---:|
| <img src="screenshots/v1-home.png" width="180"> | <img src="screenshots/v1-product.png" width="180"> | <img src="screenshots/v1-cart.png" width="180"> | <img src="screenshots/v1-home-desktop-1280.png" width="300"> |

<details>
<summary><b>📋 Table of differences: Figma vs v1</b> (click to open)</summary>

| Aspect | Figma | v1 code | Result |
|---|---|---|:---:|
| Variable names | `--color-brand-primary`, `--color-bg-page`… | invented `--color-primary`, `--color-background`… | ❌ |
| Brand color | `#6F4E37` | `#7a4d35` | ❌ |
| Page background | `#FAF7F2` | `#f7f7f5` | ❌ |
| Text color | `#2B1D14` | `#2f2a27` | ❌ |
| Hard-coded colors | none | `#f1f1ef`, `#efefed`, `#f0f0ed`, `#cfd0cc`… | ❌ |
| Font | Inter | system font stack | ❌ |
| H1 size | 28 px | 62 px (38 px on mobile) | ❌ ≈ 2× |
| Body text | 15 px | 32 px (20 px on mobile) | ❌ ≈ 2× |
| Screen padding | 24 px | 48 px | ❌ 2× |
| Spacing scale | 4/8/12/16/24/32 | 8/12/20/30/48 | ❌ |
| Screen width | 390 px | up to 768 px | ❌ |
| Search | Input component | `<span>` (cannot type) | ❌ |
| Chip | one component | two classes `.filter`, `.size-option` | ❌ |
| Icons | placeholder circles | magnifier drawn in CSS, tab icons stayed circles | ⚠️ |
| Product image | ☕ emoji | ~100 lines of CSS drawing a cup | ❌ |
| Layout / order | Auto Layout | flex / grid, order correct | ✅ |
| Texts | — | all texts correct | ✅ |

</details>

> [!NOTE]
> **Diagnosis.** Almost every size is about **2×** the design, and no Figma variable name was used. The agent did not read structured data (`get_design_context`, `get_variable_defs`) — it guessed from a picture. The tools were not available in that chat session (see section 2).

---

## 🛠 4. What I changed

<table>
<tr>
<th width="50%">🎨 In Figma (design)</th>
<th width="50%">⚙️ In the process</th>
</tr>
<tr>
<td valign="top">

1. Placeholder circles and emoji → **real SVG icon components** (`Icon/Search`, `Home`, `Menu`, `Cart`, `Profile`, `Plus`, `ArrowLeft`, `Heart`, `Coffee`), colors bound to variables
2. **Icon instance-swap** property on TabItem
3. "+" frame → **IconButton** component
4. **Focus** state added to Chip

</td>
<td valign="top">

5. Made sure the agent session really has the Figma tools
6. **Stricter prompt:** call `get_variable_defs` + `get_design_context` for each frame, no estimating from screenshots, exact variable names, 1:1 pixels, one class per component

</td>
</tr>
</table>

A first try with the strict prompt in the session **without** tools ended with the agent refusing to guess:

<p align="center"><img src="screenshots/v2-refused.png" width="360"><br><sub>"…I cannot create the requested pages without guessing or estimating values."</sub></p>

---

## ✅ 5. Version 2 — after the fixes

Result → **[`v2/`](v2/)** (icons exported by the MCP server are in `v2/assets/`).

| | Home | Product | Cart |
|:---:|:---:|:---:|:---:|
| **v1** | <img src="screenshots/v1-home.png" width="220"> | <img src="screenshots/v1-product.png" width="220"> | <img src="screenshots/v1-cart.png" width="220"> |
| **v2** | <img src="screenshots/v2-home.png" width="220"> | <img src="screenshots/v2-product.png" width="220"> | <img src="screenshots/v2-cart.png" width="220"> |

<details>
<summary><b>🖥 Desktop 1280 px: v1 vs v2</b></summary>

| v1 | v2 |
|:---:|:---:|
| <img src="screenshots/v1-home-desktop-1280.png" width="400"> | <img src="screenshots/v2-home-desktop-1280.png" width="400"> |

</details>

<details open>
<summary><b>📊 v1 vs v2</b></summary>

| Aspect | v1 | v2 |
|---|---|---|
| Variable names | invented | ✅ **identical to Figma** (`--color-brand-primary`, `--spacing-xl`, `--radius-lg`…) |
| Color values | approximate | ✅ **exact** (`#6f4e37`, `#faf7f2`, `#2b1d14`…) |
| Hard-coded colors | 6+ | ✅ **0** |
| Font | system | ✅ **Inter** |
| Font sizes | ≈ 2× | ✅ **exact**: 28 / 20 / 16 / 15 / 13 / 18 |
| Spacing | 2× | ✅ **exact**: 24 padding, 24 / 12 / 8 / 4 gaps |
| Screen width | 768 px | ✅ **390 px, centered** |
| Components | partly | ✅ `.Button`, `.Chip`, `.Input`, `.ProductCard`, `.CartItem`, `.TabItem`, `.IconButton` |
| Search | `<span>` | ✅ real `<input type="search">` |
| Icons | CSS drawings | ✅ **inline SVG with the exact Figma paths** |
| Image | 100 lines of CSS | ✅ one SVG icon |

</details>

<details>
<summary><b>⚠️ What was still not perfect in v2</b> (fixed in v3)</summary>

| Problem | Why (design / prompt) | How to fix |
|---|---|---|
| Many inline `style="…"` with raw sizes | Figma **text styles have no code syntax** (only variables do) | Typography variables, or one CSS class per text style |
| `<br>` inside the H1 | The agent copied the line break from the frame width | Fluid text |
| Fixed `width: 390px` | The design has only a mobile frame | `max-width` + `width: 100%` |
| Focus / Disabled / Error states missing | These variants are **not used on the screens** | Show states on a frame, or ask for all variants |
| Stepper and ♡ are not buttons | In Figma they are text / an icon | Stepper component, favorite IconButton |
| `plus.svg` contains the **home** icon | Several instances share the generic layer name `icon` | Unique names (`icon-home`, `icon-cart`…) |

</details>

---

## 💡 6. Conclusions: what helps AI and what gets in its way

<table>
<tr>
<th width="50%">✅ Helps</th>
<th width="50%">❌ Gets in the way</th>
</tr>
<tr>
<td valign="top">

- **Variables with code syntax** → names and values copied 1:1
- **Auto Layout** → correct `flex` + `gap`
- **Components with variants** → one class per component, states become modifiers
- **Semantic layer names** → `search` became a real input, `tab-bar` became `<nav>` (even in v1, `icon-search` made the agent draw a magnifier)
- **Real icon components** → exact SVG instead of CSS drawings
- **A precise prompt** that requires design data and forbids guessing

</td>
<td valign="top">

- **Placeholders** (circles, emoji) → the agent improvises
- **Text styles without code names** → repeated inline styles
- **Generic layer names** (`icon`) → confusing asset names
- **States only in the library**, not on screens → not implemented
- **No access to design data** (broken MCP session) → the agent guesses, 2× off in every size

</td>
</tr>
</table>

> [!IMPORTANT]
> AI reads the **structure** of a design, not its picture. A clean structure becomes clean code — **only if the agent really has access to that structure.**

---

## 🚀 7. Version 3 — the working app

v2 matched the design visually but was a static mock-up: cards were not links, the Menu and Profile tabs pointed back to Home, and no button did anything. To finish the app:

1. **Designed the missing screens in Figma** — **Menu** and **Profile** — with the same tokens and components, plus new `MenuItem`, `ListRow` and `Icon/ChevronRight`. Now every tab has a designed screen.
2. **Built [`v3/`](v3/)** on the v2 tokens: all 23 Figma variables, one CSS class per Figma text style (`.t-h1`, `.t-body`, `.t-caption`, `.t-price`…) instead of inline styles, one class per component.
3. **Added behaviour** with plain JavaScript (`v3/app.js`, no build step):

| Screen | What works |
|---|---|
| 🏠 **Home** | Greeting by time of day · live search · category chips · cards open the product · "+" adds to cart |
| 📋 **Menu** | All 8 products grouped by category · search · chips |
| ☕ **Product** | Size changes the price (S −100 ₸, L +200 ₸) · favorite ♡ · Add to cart · Back |
| 🛒 **Cart** | Quantity −/+ (0 removes) · subtotal / delivery / total · empty state · Checkout → "Order placed" |
| 👤 **Profile** | Orders, bonus points (5 % of spending), favorites · order history and favorites panels |
| 🧭 **Everywhere** | Tab bar with active state and cart badge · data in `localStorage`, shared between pages |

| Home | Menu | Product | Cart | Profile |
|:---:|:---:|:---:|:---:|:---:|
| <img src="screenshots/v3-home.png" width="150"> | <img src="screenshots/v3-menu.png" width="150"> | <img src="screenshots/v3-product.png" width="150"> | <img src="screenshots/v3-cart.png" width="150"> | <img src="screenshots/v3-profile.png" width="150"> |

<details>
<summary><b>✔️ Checkout and desktop view</b></summary>

| Checkout | Desktop 1280 px |
|:---:|:---:|
| <img src="screenshots/v3-checkout.png" width="220"> | <img src="screenshots/v3-home-desktop-1280.png" width="460"> |

</details>

All v2 limitations are fixed: no inline font sizes, no `<br>` in headings, fluid width (`max-width: 430px`, shown as a phone on desktop), Focus / Disabled states in CSS, the stepper and ♡ are real buttons.

---

## ▶️ How to run

No installation needed — plain HTML, CSS and JavaScript.

| | How |
|---|---|
| 🍎 **Mac** | Double-click **`start.command`** → opens `http://localhost:8000`. If macOS blocks it: right-click → **Open** |
| 🪟 **Windows** | Double-click **`start.bat`** |
| 🌐 **Any browser** | Open **`index.html`** — it links to v1, v2 and the final app |
| ☁️ **Online** | GitHub → **Settings → Pages → Branch `main` / `(root)` → Save** → `https://nurs8t.github.io/Figma_mcp_lab10/` |

---

## 📁 Repository structure

```text
📄 index.html        project page: links to v1, v2, v3, the report and Figma
📂 v1/               first generation (no design data)
📂 v2/               generation after the fixes (Figma MCP)
📂 v3/               final working app: index, menu, product, cart, profile + app.js
📂 screenshots/      v1, v2, v3, MCP setup, banner
📄 prompts.md        all prompts
▶️ start.command     one-click start on Mac
▶️ start.bat         one-click start on Windows
📄 README.md         this report
```

## 🧰 Tools used

**VS Code** + **GitHub Copilot** (agent mode) · **Figma** remote MCP server.

The Figma design system and screens were built with AI assistance (Claude with the Figma MCP server) and reviewed and edited by me. v1 and v2 were generated by the Copilot agent; v3 (the final interactive version) was written with Claude, based on the Figma design and the v2 code.

<div align="center">
<br>
<sub>Made for UI/UX Design · Lab 10 · Arystanbek Nurseyit</sub>
</div>
