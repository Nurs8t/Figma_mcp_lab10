# Prompts used

## Check that the Figma tools are available
```
#get_design_context
```

## Prompt 1 — v1
```
Using the Figma MCP server (#get_design_context), generate code for these 3 screens:
Home: https://www.figma.com/design/i0cL0CIQCxmYWiIgBEjPex/?node-id=3-2
Product: https://www.figma.com/design/i0cL0CIQCxmYWiIgBEjPex/?node-id=3-76
Cart: https://www.figma.com/design/i0cL0CIQCxmYWiIgBEjPex/?node-id=3-103
Create plain HTML + CSS in the folder /v1 (home.html, product.html, cart.html, styles.css).
Use CSS variables with the same names as the Figma variables. Match spacing, fonts and colors exactly. Make it responsive.
```

## Prompt 2 — v2 (stricter)
```
Use the Figma MCP tools. For EACH frame below, first call get_variable_defs and get_design_context — do NOT estimate values from screenshots.
Home: https://www.figma.com/design/i0cL0CIQCxmYWiIgBEjPex/?node-id=3-2
Product: https://www.figma.com/design/i0cL0CIQCxmYWiIgBEjPex/?node-id=3-76
Cart: https://www.figma.com/design/i0cL0CIQCxmYWiIgBEjPex/?node-id=3-103
Create HTML + CSS in /v2 (home.html, product.html, cart.html, styles.css).
Rules:
- Use exactly the Figma variable names as CSS variables (e.g. --color-brand-primary, --spacing-xl, --radius-lg) with the exact values. No other hard-coded colors.
- Use the Inter font and the exact sizes from the text styles (heading/h1 = 28px, etc.), 1:1 pixel values, not 2x.
- Mobile width 390px, centered on larger screens.
- One CSS class per Figma component (Button, Chip, Input, ProductCard, CartItem, TabItem, IconButton), reused everywhere.
- Icons as inline SVG from the Icon/* components. Search must be a real <input>.
```

The first run of Prompt 2 (in a chat session without the Figma tools) ended with:
"The Figma MCP tool output was not provided, so I cannot create the requested pages without guessing or estimating values."
The second run, in the session with the Figma tools, produced `/v2`.
