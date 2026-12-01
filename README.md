# Lab 10 — Design-to-Code with Figma MCP and VS Code

**Student:** Arystanbek Nurseyit
**Figma file:** https://www.figma.com/design/i0cL0CIQCxmYWiIgBEjPex
**Project:** "Brew" — 3 mobile screens of a coffee-ordering app (Home, Product Details, Cart)

---

## 1. Design and design system

| What | In the Figma file |
|---|---|
| Color variables | 13 tokens in the `Color` collection: `color/brand/primary`, `color/bg/page`, `color/text/primary`, `color/border/focus`, `color/state/error`… Each has a WEB code syntax, e.g. `var(--color-brand-primary)` |
| Spacing variables | `spacing/xs` 4 · `sm` 8 · `md` 12 · `lg` 16 · `xl` 24 · `2xl` 32 |
| Radius variables | `radius/sm` 8 · `md` 12 · `lg` 20 · `full` 999 |
| Text styles | `heading/h1` 28 Bold · `heading/h2` 20 Semi Bold · `body/medium` 16 · `body/regular` 15 · `caption` 13 · `label/button` 16 Semi Bold · `price` 18 Bold (Inter) |
| Components with variants | **Button** (Type = Primary/Secondary × State = Default/Disabled), **Chip** (Default/Selected/Focus), **Input** (Default/Focus/Error), **TabItem** (Active/Inactive + Icon swap) |
| Other components | ProductCard, CartItem, IconButton, 9 icon components `Icon/*` (SVG, 24 px, stroke bound to color variables) |
| Layout | Every screen, card, row and button uses Auto Layout; no absolute positioning |
| Layer names | Semantic names: `search`, `categories`, `product-grid`, `order-summary`, `checkout`, `tab-bar`… |

Design frames (open in Figma): [Home](https://www.figma.com/design/i0cL0CIQCxmYWiIgBEjPex/?node-id=3-2) · [Product](https://www.figma.com/design/i0cL0CIQCxmYWiIgBEjPex/?node-id=3-76) · [Cart](https://www.figma.com/design/i0cL0CIQCxmYWiIgBEjPex/?node-id=3-103) · [Components page](https://www.figma.com/design/i0cL0CIQCxmYWiIgBEjPex/?node-id=1-2)

## 2. MCP setup

1. Added the remote server `https://mcp.figma.com/mcp` in VS Code (`MCP: Add Server` → HTTP → Global).
2. Authenticated with my Figma account. Output log: *Connection state: Running · Discovered 51 tools*.

   ![MCP server running](screenshots/mcp-running.png)
3. Checked the tool in Copilot Chat: `#get_design_context`.

   ![get_design_context tool](screenshots/mcp-tools.png)
4. **Problem found:** the new Copilot chat session ("Copilot Fusion") reads `~/.copilot/mcp-config.json`, which had the wrong format (`servers` instead of `mcpServers`). Error: *"Failed to read configuration … mcpServers: Required"*. In that session the agent's tool search found no Figma tools.

   ![config error](screenshots/mcp-config-error.png) ![tool search failed](screenshots/mcp-search-tools-failed.png)

   Fixed by using the VS Code agent that has the Figma server, and by correcting the config file.

All prompts are in [`prompts.md`](prompts.md).

## 3. Version 1 — first generation

Prompt 1 asked for HTML + CSS of the three frames. Result: [`v1/`](v1/).
Screenshots of v1 at 390 px: see the comparison in section 5. In my browser (desktop width) v1 looked like this:

<img src="screenshots/v1-browser-desktop-1.png" width="420"> <img src="screenshots/v1-browser-desktop-2.png" width="420">

### Differences: Figma vs v1

| Aspect | Figma | v1 code | Result |
|---|---|---|---|
| Variable names | `--color-brand-primary`, `--color-bg-page`… | Invented: `--color-primary`, `--color-background`… | ❌ |
| Brand color | `#6F4E37` | `#7a4d35` | ❌ approximate |
| Page background | `#FAF7F2` | `#f7f7f5` | ❌ |
| Text color | `#2B1D14` | `#2f2a27` | ❌ |
| Hard-coded colors | none | `#f1f1ef`, `#efefed`, `#f0f0ed`, `#cfd0cc`, `#eceae7`… | ❌ |
| Font | Inter | System font stack | ❌ |
| H1 size | 28 px | 62 px (38 px on mobile) | ❌ ≈ 2× |
| Body text | 15 px | 32 px (20 px on mobile) | ❌ ≈ 2× |
| Screen padding | 24 px | 48 px | ❌ 2× |
| Spacing scale | 4/8/12/16/24/32 | 8/12/20/30/48 | ❌ |
| Screen width | 390 px | up to 768 px | ❌ |
| Search | Input component | `<span>` (cannot type) | ❌ |
| Chip | one component | two classes `.filter` and `.size-option` | ❌ reuse lost |
| Icons | placeholder circles | magnifier drawn in CSS, tab icons stayed circles | ⚠️ |
| Product image | ☕ emoji | ~100 lines of CSS drawing a cup | ❌ over-engineered |
| Layout / order | Auto Layout | flex / grid, order correct | ✅ |
| Texts | — | all texts correct | ✅ |

**Diagnosis.** Almost every size is about **2×** the design and no Figma variable name was used. This means the agent did not read structured data (`get_design_context`, `get_variable_defs`). It most likely worked from a picture or guessed. The tools were not available in that chat session (see section 2, point 4).

## 4. What I changed

**In Figma (design):**
1. Replaced placeholder circles and emoji with real SVG icon components (`Icon/Search`, `Home`, `Menu`, `Cart`, `Profile`, `Plus`, `ArrowLeft`, `Heart`, `Coffee`), colors bound to variables.
2. Added an `Icon` instance-swap property to **TabItem**.
3. Turned the "+" frame into an **IconButton** component.
4. Added the **Focus** state to **Chip**.

**In the process:**
5. Made sure the agent session actually has the Figma tools.
6. Wrote a stricter prompt: call `get_variable_defs` + `get_design_context` for each frame, do not estimate from screenshots, use the exact variable names, 1:1 pixels, one class per component.

A first attempt with the strict prompt in the session without tools ended with the agent refusing: *"The Figma MCP tool output was not provided, so I cannot create the requested pages without guessing"* 

<img src="screenshots/v2-refused.png" width="360">

## 5. Version 2 — after the fixes

Result: [`v2/`](v2/) (icons exported by the MCP server are in `v2/assets/`).

### Screens at 390 px: v1 vs v2

| | v1 | v2 |
|---|---|---|
| Home | <img src="screenshots/v1-home.png" width="260"> | <img src="screenshots/v2-home.png" width="260"> |
| Product | <img src="screenshots/v1-product.png" width="260"> | <img src="screenshots/v2-product.png" width="260"> |
| Cart | <img src="screenshots/v1-cart.png" width="260"> | <img src="screenshots/v2-cart.png" width="260"> |
| Desktop 1280 px | <img src="screenshots/v1-home-desktop-1280.png" width="300"> | <img src="screenshots/v2-home-desktop-1280.png" width="300"> |

### v1 vs v2

| Aspect | v1 | v2 |
|---|---|---|
| Variable names | invented | **identical to Figma** (`--color-brand-primary`, `--spacing-xl`, `--radius-lg`…) ✅ |
| Color values | approximate | **exact** (`#6f4e37`, `#faf7f2`, `#2b1d14`…) ✅ |
| Hard-coded colors | 6+ | **0** ✅ |
| Font | system | **Inter** ✅ |
| Font sizes | ≈ 2× | **exact**: 28 / 20 / 16 / 15 / 13 / 18 ✅ |
| Spacing | 2× | **exact**: 24 padding, 24 / 12 / 8 / 4 gaps ✅ |
| Screen width | 768 px | **390 px, centered** ✅ |
| Components | partly | `.Button`, `.Chip`, `.Input`, `.ProductCard`, `.CartItem`, `.TabItem`, `.IconButton` ✅ |
| Search | `<span>` | real `<input type="search">` ✅ |
| Icons | CSS drawings | **inline SVG with the exact Figma paths** ✅ |
| Image | 100 lines of CSS | one SVG icon ✅ |

### What is still not perfect in v2

| Problem | Why (design / prompt) | How to fix |
|---|---|---|
| Many inline `style="…"` with raw sizes (`font-size:15px`) | Figma **text styles have no code syntax**, only variables do, so the agent did not create classes for `body/regular`, `caption`, `price` | Add typography variables or ask for one CSS class per text style |
| `<br>` inside the H1 | The agent copied the line break from the Figma frame width | Do not depend on wrapping in the design; ask for fluid text |
| Fixed `width: 390px` | The design has only one (mobile) frame | Add a tablet/desktop frame or ask for `max-width: 390px; width: 100%` |
| Focus / Disabled / Error states not in CSS | These variants exist in Figma but are **not used on the screens** | Show the states on a frame or ask to implement all variants |
| Stepper "− 1 +" and ♡ are not buttons | In Figma they are text / an icon, not components | Make a Stepper component and a favorite IconButton |
| Exported file `plus.svg` contains the **home** icon | Several icon instances have the same generic layer name `icon` | Give each instance a unique name (`icon-home`, `icon-cart`…) |

## 6. Conclusions: what helps AI and what gets in its way

**Helps:**
- **Variables with code syntax** → the agent copied names and values 1:1.
- **Auto Layout** → padding and gaps became correct `flex` + `gap`.
- **Components with variants** → one CSS class per component, reused everywhere; Selected/Active states became modifier classes.
- **Semantic layer names** → `search` became a real input, `tab-bar` became `<nav>`. Even in v1 the name `icon-search` made the agent draw a magnifier.
- **Real icon components** → exact SVG instead of improvised CSS drawings.
- **A precise prompt** that requires reading design data and forbids guessing.

**Gets in the way:**
- Placeholders (circles, emoji) → the agent improvises.
- Text styles without code names → repeated inline styles.
- Generic layer names (`icon`) → confusing asset names.
- States that exist only in the component library, not on screens → not implemented.
- **No access to the design data** (broken MCP session) → the agent guesses, and the result is 2× off in every size.

**Main lesson:** AI reads the **structure** of a design, not its picture. A clean structure (tokens, Auto Layout, components, names) becomes clean code, but only if the agent really has access to that structure.

## 7. Final version (v3) — a working app

**Update after the deadline (December 2026).** v2 matched the design visually, but it was a static mock-up: the product cards were not links, the Menu and Profile tabs pointed back to Home, and no button did anything. For the final version I:

1. **Designed the missing screens in Figma** — **Menu** and **Profile** — reusing the same tokens and components, plus new components `MenuItem`, `ListRow` and `Icon/ChevronRight`. Now every tab of the navigation has a designed screen ([Menu](https://www.figma.com/design/i0cL0CIQCxmYWiIgBEjPex/?node-id=15-145) · [Profile](https://www.figma.com/design/i0cL0CIQCxmYWiIgBEjPex/?node-id=15-245)).
2. **Built [`v3/`](v3/)** on top of the v2 tokens: one stylesheet with all 23 Figma variables, one CSS class per Figma text style (`.t-h1`, `.t-body`, `.t-caption`, `.t-price`…) instead of inline styles, and one class per component.
3. **Added behaviour** with plain JavaScript (`v3/app.js`, no build step):

| Screen | What works |
|---|---|
| Home | Greeting by time of day, live search, category chips, cards open the product, "+" adds to cart |
| Menu | All 8 products grouped by category, search, chips |
| Product | Size changes the price (S −100 ₸, L +200 ₸), favorite ♡, Add to cart, Back |
| Cart | Quantity −/+ (0 removes the item), subtotal / delivery / total, empty state, Checkout → "Order placed" sheet |
| Profile | Orders, bonus points (5 % of spending) and favorites counters, order history and favorites panels |
| Everywhere | Tab bar with active state and a cart badge; data is kept in `localStorage`, so the cart is shared between pages |

The v2 limitations from section 5 are fixed in v3: no inline font sizes, no `<br>` in headings, fluid width (`max-width: 430px`, centered as a phone on desktop), Focus / Disabled states in CSS, the stepper and ♡ are real buttons.

| Home | Menu | Product | Cart | Profile |
|---|---|---|---|---|
| <img src="screenshots/v3-home.png" width="160"> | <img src="screenshots/v3-menu.png" width="160"> | <img src="screenshots/v3-product.png" width="160"> | <img src="screenshots/v3-cart.png" width="160"> | <img src="screenshots/v3-profile.png" width="160"> |

Checkout: <img src="screenshots/v3-checkout.png" width="160">

## How to run

It is plain HTML, CSS and JavaScript — nothing to install.

- **Easiest:** download the repository and double-click **`start.command`** (Mac) or **`start.bat`** (Windows). The site opens at `http://localhost:8000`. On a Mac, if it says the file is from an unidentified developer: right-click → **Open**.
- **Without scripts:** open **`index.html`** in Chrome, Safari or Edge. It links to v1, v2 and the final app.
- **Online:** GitHub → **Settings → Pages → Branch `main` / `(root)` → Save**. After a minute the site is at `https://nurs8t.github.io/Figma_mcp_lab10/`.

## Repository structure

```
index.html       project page: links to v1, v2, v3, the report and Figma
v1/              first generation (no design data)
v2/              generation after the fixes (Figma MCP)
v3/              final working app: index, menu, product, cart, profile + app.js
screenshots/     design, v1, v2, v3, MCP setup
prompts.md       all prompts
start.command    one-click start on Mac
start.bat        one-click start on Windows
README.md        this report
```

## Tools used

VS Code + GitHub Copilot (agent mode), Figma remote MCP server. The Figma design system and screens were built with AI assistance (Claude with the Figma MCP server) and reviewed and edited by me. v1 and v2 were generated by the Copilot agent; v3 (final interactive version) was written with Claude, based on the Figma design and the v2 code.
