---
name: Deg · Portafolio
description: An original save-game manager where every project is a game cartridge slotted into a memory card.
colors:
  console-plastic: "#cfc6b4"
  plastic-dot: "#b9ae98"
  panel-cream: "#ece5d4"
  panel-cream-pressed: "#e2d9c4"
  ink-aubergine: "#221f2a"
  ink-muted: "#4c4555"
  bay-plum: "#3a3046"
  bay-cell: "#463a55"
  bay-rule: "#6a5a7e"
  bay-ink: "#f3ecdf"
  bay-ink-muted: "#c9bdd6"
  cart-shell: "#2b2732"
  cart-shell-edge: "#3d3846"
  label-mustard: "#e3a72f"
  label-teal: "#2d7d6f"
  label-brick: "#c0432f"
  label-plum: "#6b4f8f"
  teal-ink: "#1f5c52"
  select-hot: "#ff5a1f"
  contact-gold: "#c9a44a"
  paper-fixed: "#f6f0e2"
typography:
  display-hero:
    fontFamily: "Silkscreen, ui-monospace, monospace"
    fontSize: "clamp(2.4rem, 7vw, 5rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "0.01em"
  display:
    fontFamily: "Silkscreen, ui-monospace, monospace"
    fontSize: "clamp(1.9rem, 3vw, 2.6rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "0.02em"
  display-sm:
    fontFamily: "Silkscreen, ui-monospace, monospace"
    fontSize: "1.6rem"
    fontWeight: 700
    lineHeight: 1.1
  body:
    fontFamily: "Chivo Variable, Chivo, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
    fontFeature: "\"tnum\""
  title:
    fontFamily: "Chivo Variable, Chivo, system-ui, sans-serif"
    fontSize: "0.88rem"
    fontWeight: 800
    lineHeight: 1.15
  label:
    fontFamily: "Chivo Mono, ui-monospace, Cascadia Mono, monospace"
    fontSize: "0.72rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.08em"
rounded:
  pin: "2px"
  label: "4px"
  control: "6px"
  cart: "8px"
  panel: "14px"
spacing:
  meter-gap: "5px"
  control-x: "18px"
  grid-gap: "16px"
  panel-pad: "22px"
  column-gap: "28px"
  section: "72px"
components:
  button:
    backgroundColor: "{colors.panel-cream}"
    textColor: "{colors.ink-aubergine}"
    rounded: "{rounded.control}"
    padding: "0 18px"
    height: "44px"
  button-hover:
    backgroundColor: "{colors.panel-cream-pressed}"
  button-primary:
    backgroundColor: "{colors.ink-aubergine}"
    textColor: "{colors.panel-cream}"
    rounded: "{rounded.control}"
    padding: "0 18px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.select-hot}"
    textColor: "{colors.ink-aubergine}"
  panel:
    backgroundColor: "{colors.panel-cream}"
    textColor: "{colors.ink-aubergine}"
    rounded: "{rounded.panel}"
    padding: "22px"
  bay:
    backgroundColor: "{colors.bay-plum}"
    textColor: "{colors.bay-ink}"
    rounded: "{rounded.panel}"
    padding: "22px"
  cartridge:
    backgroundColor: "{colors.cart-shell}"
    textColor: "{colors.ink-aubergine}"
    rounded: "{rounded.cart}"
  cartridge-label:
    backgroundColor: "{colors.label-mustard}"
    textColor: "{colors.ink-aubergine}"
    rounded: "{rounded.label}"
    padding: "5px 6px 6px"
  slot-free:
    backgroundColor: "{colors.bay-cell}"
    textColor: "{colors.bay-ink-muted}"
    rounded: "{rounded.cart}"
---

# Design System: Deg · Portafolio

## Overview

**Creative North Star: "Tarjeta de memoria"**

The site is an original save-game manager. A warm, dot-stippled console plastic is the ground; recessed plum bays hold the work; each project is a game-card cartridge (corner notch, grip ridges, printed label, gold contact strip) that the visitor selects and opens like a saved game. Cream panels sit on the plastic with drawn 2px ink rules, the way a handheld's printed bezel frames its screen. Data reads like a console menu: monospace labels, block meters, slot numbers, "3 de 15 bloques usados".

The retro sensibility comes from Deg's own projects (a Pokédex, a Nintendo fan site, a retro music player), so it is rendered as hardware and inventory, not as pixel-art wallpaper. Silkscreen is the only pixel element besides the hand-built portrait sprite, and it is reserved for headings. The cartridge silhouette is original: no console-maker marks, logos or trade dress. The developer-portfolio defaults (greeting hero, typed role, terminal window, equal card grid) and the earlier red-and-yellow pixel layout are rejected.

Motion is physical and pointer-led: cartridges tilt toward the cursor with a moving label glare, lift on hover, seat into their slot on selection, and the preview screen wipes in. Opening a cartridge runs a cross-document view transition from its label screenshot to the project page screenshot. On the first home visit of a session the console boots: each cartridge drops into its drawn slot in order and the capacity meter fills block by block. Switching theme powers the screen on like a CRT, from a point at the toggle to a horizontal line to the full screen with a brief brightness flash. All of it collapses under reduced motion.

**Key Characteristics:**
- Dot-stippled console plastic ground; cream panels and plum bays as the only two surfaces.
- 2px ink rules draw every panel, cell and spec row; borders do the work shadows usually do.
- Cartridges are the signature object: notched game-card silhouettes carrying retro label colors.
- One hot orange exists only for selection and focus.
- Silkscreen for headings, Chivo for reading, Chivo Mono for every data label.
- Light "console by day" and dark "console at night" share one structure.

## Colors

A warm console palette: beige plastic, cream bezels, plum card bays and four printed-label inks, with a single hot orange held back for the selected thing.

### Primary
- **Bay Plum** (#3a3046; night #110e15): the recessed memory-card bay, the skills inventory and the "Otras partidas" rail. Always with Bay Ink text.
- **Ink Aubergine** (#221f2a; night #f1ebdd): text, the 2px rules (light theme), and the primary button fill.

### Secondary (label inks)
- **Label Mustard** (#e3a72f): default cartridge label, avatar backing, used capacity blocks, skill pips, text selection. Carries Ink Aubergine.
- **Label Teal** (#2d7d6f), **Label Brick** (#c0432f), **Label Plum** (#6b4f8f): alternate cartridge labels and project-page screenshot frames. Carry white text. Teal also marks the "Disponible" status square.
- **Teal Ink** (#1f5c52; night #7fcbbd): spec-row term labels (Tipo / Stack / Demuestra) only.

### Tertiary
- **Select Hot** (#ff5a1f): the selected cartridge's inset ring, the focus outline on buttons, links and nav, the "Bloque" marker square, and the primary button hover.

### Neutral
- **Console Plastic** (#cfc6b4; night #1c1822) with **Plastic Dot** (#b9ae98; night #2c2634) stippled on a 24px grid: the page ground.
- **Panel Cream** (#ece5d4; night #2a2432) and **Panel Cream Pressed** (#e2d9c4; night #332c3d): panels and button rest / hover.
- **Ink Muted** (#4c4555; night #c3b9cc): secondary prose and metadata on panels.
- **Bay Cell** (#463a55), **Bay Rule** (#6a5a7e), **Bay Ink** (#f3ecdf), **Bay Ink Muted** (#c9bdd6): free slots, rules and text inside bays (night values in the sidecar).
- **Cart Shell** (#2b2732) and **Cart Shell Edge** (#3d3846): the cartridge plastic and grip ridges.
- **Contact Gold** (#c9a44a): contact strips on cartridges, the bay and the save slot.
- **Paper Fixed** (#f6f0e2): the "Provisional" flag on placeholder screenshots, fixed across themes.

### Named Rules
**The One Hot Rule.** #ff5a1f marks only the selected cartridge, the focus outline on ordinary controls, the "Bloque" marker and the primary-button hover. Cartridge keyboard focus is a Bay Ink outline so it never reads as selection. The favicon's orange label is the one approved exception: off the page it shows "the selected cartridge" as the site's mark. If two things on screen are orange and neither is selected or focused, one of them is wrong.

**The Printed Label Rule.** Label inks (mustard, teal, brick, plum) and contact gold are fixed across themes, like ink printed on plastic; only the console surfaces and text change between day and night.

## Typography

**Display Font:** Silkscreen (700; fallback ui-monospace). A bitmap face for headings only; the 700 woff2 is preloaded so the strip and bay titles do not swap in late.
**Body Font:** Chivo Variable (fallback Chivo, system-ui). Sturdy, slightly mechanical grotesque, set with tabular figures site-wide.
**Label / Mono Font:** Chivo Mono (400/500; fallback ui-monospace, Cascadia Mono). Every data label, slot number, meter readout and keyboard hint.

### Hierarchy
- **Display Hero** (700, clamp(2.4rem, 7vw, 5rem), 1.1, 0.01em): the project page title. Contact uses clamp(2.2rem, 5vw, 3.6rem).
- **Display** (700, clamp(1.9rem, 3vw, 2.6rem), 0.02em): preview title and section titles (section titles cap at 2.4rem); the strip name "Deg" at 2rem and the bay title at 1.85rem sit in this band.
- **Display Small** (700, 1.6rem): the inventory panel title; the smallest Silkscreen size in the build.
- **Body** (400, 1rem, 1.55): prose, capped at 56 to 68ch. Ledes 1.05 to 1.1rem.
- **Title** (800, 0.88rem, 1.15, two-line clamp): cartridge label titles; skill names at 0.92rem 800.
- **Label** (Chivo Mono 400/500, 0.72 to 0.8rem): spec terms, fact terms and group labels are uppercase with 0.06 to 0.08em tracking; slot numbers, stacks and readouts stay sentence case.

### Named Rules
**The Bitmap Ceiling Rule.** Silkscreen never sets body, buttons, labels or anything under 1.6rem; below that size the bitmap face stops reading.

**The Menu Label Rule.** Machine data (numbers, stacks, levels, capacity, hints) is Chivo Mono; human sentences are Chivo.

## Layout

One centered column, `min(1360px, 100% - 2 × gutter)` with a fluid gutter (clamp(16px, 3vw, 40px)); project pages narrow to 1100px. The home stacks three bands: the profile strip (a single ruled row: identity, role, nav cells, theme switch), the console (bay 44fr / screen 56fr, 28px gap), then profile (5fr / 7fr, sticky profile card) and contact, separated by 72px (48px under 960px).

The bay is a notched plum card (22px padding, 40px at the bottom, 16px / 44px on phones, clearing its gold contact strip) holding a 3-column cartridge grid with 16px gaps, free dashed slots filling the remaining capacity, and a 12- to 15-block capacity meter pinned to the bottom. The project page's "Otras partidas" bay shrinks to its content (`width: fit-content; max-width: 100%`). Spec rows are three registered columns (0.8fr / 1.2fr / 2fr) divided by 2px rules.

Breakpoints: 1180px (strip nav drops to its own ruled row; console goes 1fr / 1fr; profile stacks), 959px (console stacks; the screen moves under the bay without its screenshot, since the cartridge label already shows it and carries the page transition; only free slots that complete the last row of three stay), 640px (the bay becomes a horizontal scroll-snap row of cartridges at min(50vw, 52svh); the cartridge snapped at the start is the selection, the last one when the row hits its end; unselected cartridges rest at scale 0.9; spec rows stack, the save slot hides). On touch (`hover: none`) and in the row, the first tap selects a cartridge and the second opens it; hover lift is mouse-only and a tap presses the cartridge 3px into its slot. The bay hint swaps per input: keys, "Toca para elegir · otra vez para abrir", or "Desliza o toca para elegir". Short landscape (max-height 500px) compacts the strip; `viewport-fit=cover` with safe-area insets keeps content clear of the notch. Spacing rhythm: 5, 8, 10, 14, 16, 18, 22, 24, 28, 48, 72px. Tap targets are at least 44px.

## Elevation & Depth

Depth is mostly structural: drawn 2px rules on flat cream panels, and recessed plum bays carved in with an inset top shadow. Real drop shadows belong only to the cartridges, which are physical objects that lift. Because the cartridge shell is clipped to its notch, the cast shadow lives on the unclipped `.cart` anchor as a `filter: drop-shadow`, which follows the notched silhouette; the shell itself carries only its inset edge.

**Shadow Vocabulary:**
- **Bay recess** (`inset 0 3px 0 rgb(0 0 0 / 0.35), inset 0 -2px 0 rgb(255 255 255 / 0.06)`): the memory-card bay.
- **Cartridge edge** (`box-shadow: inset 0 0 0 2px var(--shell-edge)`): the shell's molded rim, always on.
- **Cartridge rest** (`filter: drop-shadow(0 4px 5px rgb(0 0 0 / 0.35))` on the anchor): every cartridge at rest.
- **Cartridge lift** (`filter: drop-shadow(0 14px 12px rgb(0 0 0 / 0.4))`, 0.3s filter transition): hover and focus, paired with an 8px rise.
- **Selected ring** (`box-shadow: inset 0 0 0 3px var(--hot)` on the shell): the selected cartridge.

**The Shadow Follows the Notch Rule.** Never put a drop `box-shadow` on a clip-path-notched element; cast it with `filter: drop-shadow` on an unclipped parent so the shadow keeps the notch.

### Named Rules
**The Only Objects Float Rule.** Panels, buttons and the strip never cast shadows; only cartridges lift off the surface.

## Shapes

Gently rounded hardware: 14px for panels and bays, 8px for cartridges and free slots, 6px for buttons and screenshot frames, 4px for labels and keycaps, 2px for meter blocks. The cartridge notch is the recurring form: a 45° clipped top-right corner (`clip-path` polygon, 14px on cartridges and slots, 20px on the save slot, 28px on the bay). Contact strips are repeating gold bars along a bottom edge. Status markers, pips and meter blocks are hard squares.

## Components

### Buttons
Printed console keys. 44px tall, 18px side padding, 2px ink border, 6px radius, Chivo 600 at 0.95rem. Rest is Panel Cream; hover goes to Panel Cream Pressed; active nudges down 1px. **Primary** is solid Ink Aubergine with cream text and turns Select Hot with dark ink on hover. A pending action (CV) uses a dashed border, muted text, no hover change and a mono "pronto" tag. Keycaps (`kbd`) inside buttons are 1.5px outlined Chivo Mono.

### Profile Strip (navigation)
A single ruled bar: mustard avatar tile with the pixel portrait, "Deg" in Silkscreen, role line with a teal double-ring status square, nav links as full-height bordered cells (hover: pressed cream plus underline), and a 64px theme switch cell with pixel sun / moon icons.

### Cartridge (signature)
A link shaped as a game card at 0.72 aspect: dark shell with notch, grip ridges, a printed label in its label ink (real screenshot, mono slot number, two-line title, mono stack) and a gold contact strip. Hover / focus lifts 8px and deepens the drop shadow; a fine pointer tilts it up to ±8° Y and ±6° X with a soft-light glare following the cursor. Selected adds the 3px hot inset ring and a 0.42s transform-only "seat" drop. Keyboard focus is a separate 3px Bay Ink outline offset 4px on the anchor, so focus and selection stay distinguishable.

### Free Slot
The empty silhouette of a cartridge: Bay Cell fill, 2px dashed Bay Rule border, same notch, mono slot number and uppercase "Libre". The same dashed silhouette is drawn behind every occupied slot, so a cartridge always sits in a visible slot and the slot shows empty while the cartridge boots in.

### Capacity Meter
A row of 14px outlined blocks with 5px gaps; used blocks fill mustard. A bold count plus a mono "libres" readout sits below. During boot, used blocks fill in two steps, one after another, trailing the cartridges.

### Boot Entrance (signature motion)
First home visit per session only: skipped under reduced motion, when the visitor arrives from another page of the site, and in print. Each cartridge drops 40px, fades in, overshoots 5px with a 0.97 vertical squash and settles (0.62s, ease-out), starting 160ms in and staggered 110ms per slot. Used meter blocks fill from 460ms on the same 110ms beat.

### Theme Power-On (signature motion)
The new theme is revealed from a point at the theme switch, opens into a full-width 2px line (held from 28% to 40% of the run), then expands to the full screen. A brightness flash peaks on the line (1.8 into dark, 1.2 into light, softer so cream does not burn) over 620ms. Reduced motion gets a 0.2s opacity fade; browsers without View Transitions get a 0.4s color crossfade.

### Favicon
A 16×16 pixel cartridge on a hard pixel grid: plum shell with grip ridges, Select Hot label carrying an ink `</>`, gold pins. Under a dark browser scheme the shell and ridges lighten (#4a4058 / #7a6d8c). The .ico and apple-touch-icon are drawn from the same pixels.

### Preview Screen
A cream panel showing the selected cartridge: Silkscreen title with a hot "Bloque" square, 16:10 screenshot in a 2px ruled frame, registered spec row, and actions. On change the screenshot wipes down from a bright, desaturated flash and the title and spec rise 8px.

### Inventory Row
Skill rows on the plum bay: bold name, three square pips (mustard when earned) with a mono level, muted description, and links to the projects that use it.

### Save Slot
The portrait as a saved game: a small notched plum card with a mustard portrait tile, mono caption and gold contact strip, beside the contact panel on wide screens.

## Do's and Don'ts

### Do:
- **Do** draw panels with 2px `var(--line)` rules on Panel Cream (#ece5d4) at 14px radius.
- **Do** put the work inside Bay Plum (#3a3046) surfaces and give each new project a label ink from mustard, teal, brick or plum.
- **Do** reserve #ff5a1f for the selected cartridge, focus outlines on ordinary controls and the primary-button hover; cartridge focus uses a 3px Bay Ink outline offset 4px.
- **Do** set every machine-readable value (slot numbers, stacks, levels, counts) in Chivo Mono.
- **Do** keep every cartridge a plain link to its project page so the bay works without JavaScript, and gate tilt and glare behind `(hover: hover) and (pointer: fine)` and reduced motion.
- **Do** use the notched-corner clip for anything that stands for a card, slot or save.
- **Do** keep entrance motion to one boot per session; never replay the boot on in-site navigation or under reduced motion.

### Don't:
- **Don't** add console-maker logos, marks or trade dress to cartridges; the silhouette stays original.
- **Don't** fall back to a greeting hero, typed role, terminal window or equal card grid, or to the earlier red-and-yellow pixel layout.
- **Don't** set Silkscreen below 1.6rem or use it for body, labels or buttons.
- **Don't** give panels, buttons or the strip drop shadows; only cartridges lift, and their shadow is a `drop-shadow` filter on the anchor, never a box-shadow on the clipped shell.
- **Don't** use the hot orange as decoration or a second accent.
- **Don't** recolor label inks or contact gold per theme.
