---
name: Oficina Tech Studio
colors:
  surface: '#fff9eb'
  surface-dim: '#e0dac7'
  surface-bright: '#fff9eb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#faf3df'
  surface-container: '#f4eeda'
  surface-container-high: '#efe8d4'
  surface-container-highest: '#e9e2cf'
  on-surface: '#1e1c10'
  on-surface-variant: '#51443a'
  inverse-surface: '#333023'
  inverse-on-surface: '#f7f0dd'
  outline: '#837469'
  outline-variant: '#d5c3b6'
  surface-tint: '#835425'
  primary: '#6f4315'
  on-primary: '#ffffff'
  primary-container: '#8b5a2b'
  on-primary-container: '#ffddc2'
  inverse-primary: '#f9ba82'
  secondary: '#006d3c'
  on-secondary: '#ffffff'
  secondary-container: '#85f6ad'
  on-secondary-container: '#00723f'
  tertiary: '#6f4300'
  on-tertiary: '#ffffff'
  tertiary-container: '#905800'
  on-tertiary-container: '#ffddbb'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdcc1'
  primary-fixed-dim: '#f9ba82'
  on-primary-fixed: '#2e1500'
  on-primary-fixed-variant: '#683d0f'
  secondary-fixed: '#88f9b0'
  secondary-fixed-dim: '#6bdc96'
  on-secondary-fixed: '#00210f'
  on-secondary-fixed-variant: '#00522c'
  tertiary-fixed: '#ffddba'
  tertiary-fixed-dim: '#ffb866'
  on-tertiary-fixed: '#2b1700'
  on-tertiary-fixed-variant: '#673d00'
  background: '#fff9eb'
  on-background: '#1e1c10'
  surface-variant: '#e9e2cf'
typography:
  display-lg:
    fontFamily: Epilogue
    fontSize: 40px
    fontWeight: '800'
    lineHeight: 48px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Epilogue
    fontSize: 30px
    fontWeight: '800'
    lineHeight: 38px
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Epilogue
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
  headline-md:
    fontFamily: Epilogue
    fontSize: 22px
    fontWeight: '700'
    lineHeight: 30px
  headline-sm:
    fontFamily: Epilogue
    fontSize: 18px
    fontWeight: '700'
    lineHeight: 26px
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '500'
    lineHeight: 28px
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-lg:
    fontFamily: Space Grotesk
    fontSize: 15px
    fontWeight: '700'
    lineHeight: 20px
    letterSpacing: 0.03em
  label-md:
    fontFamily: Space Grotesk
    fontSize: 13px
    fontWeight: '600'
    lineHeight: 18px
    letterSpacing: 0.02em
  label-sm:
    fontFamily: Space Grotesk
    fontSize: 11px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.04em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1rem
  gutter-tablet: 1.5rem
  gutter-desktop: 2rem
  margin: 1rem
  margin-tablet: 2rem
  margin-desktop: 3rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

This design system is crafted for children aged 10–11 (5th grade) discovering how computers and hardware operate through playful problem-solving. Inspired by cozy artisanal simulation games, hand-painted Studio Ghibli backgrounds, and nostalgic 90s anime aesthetics, the visual world rejects sterile corporate tech tropes in favor of an inviting, workshop-table warmth.

The personality is tactile, human, curious, and reassuring. Technology is framed not as cold industrial silicon, but as an approachable craft: circuits that hum like cozy hearths, illustrated field-notebook diagrams, wash-tape annotations, and amber-lit CRT monitors. The emotional response evokes the satisfaction of opening an old wooden tool drawer, discovering curious mechanical parts, and fixing things with friends on a golden late-afternoon workbench.

## Colors

The palette is derived from natural craft materials, warm timber, vintage CRT phosphorus, and gouache pigments:

- **Warm Wood & Terracotta (Primary):** `#8B5A2B` anchors containers, structural frames, and heavy mechanical borders. Paired with soft terracotta `#D48B54` for active states and warm hover interactions.
- **Parchment & Craft Paper (Neutral Canvas):** `#FDF6E2` serves as the core canvas background, mimicking sketchbook pages and textured paper. Complementary paper tones include `#F4EBD0` for inset card surfaces and deep pencil graphite `#2D261E` for high-contrast, comfortable text rendering.
- **Mint & Leaf Green (Secondary / Diagnostics & Success):** `#48BB78` (with `#38A169` for pressed feedback and borders) represents functioning circuits, correct diagnostic tests, and successful component installations.
- **Amber Glow & TechCoins (Tertiary / Energy & Reward):** `#F6AD55` and `#D69E2E` invoke warm amber terminal glow, reward coins, stars, and spark highlights.
- **Sky & Circuit Blue (Outputs & Connectivity):** `#4299E1` and `#3182CE` signify video monitors, cables, network pathways, and data output slots.
- **Coral Red (Alerts & Customer Requests):** `#E53E3E` and `#F56565` highlight broken capacitors, urgent client dialogue, and temperature warnings without creating anxiety.

## Typography

The typographic hierarchy bridges playful storybook warmth with technical curiosity:

- **Headlines (`Epilogue`):** Delivers chunky, character-rich editorial authority. It looks like titles stamped onto technical field manuals and wooden crates, with bold weights that remain readable and non-intimidating for young readers.
- **Body & Dialogue (`Plus Jakarta Sans`):** Features rounded geometric terminals that feel human and organic, maintaining clarity during extended reading sessions, repair manuals, and in-game character dialogues.
- **Labels & Diagnostics (`Space Grotesk`):** Lends a retro-computational aesthetic to circuit pinouts, TechCoin counters, status readouts, and hardware specs without becoming robotic or rigid.

## Layout & Spacing

The layout is built upon an adaptive 12-column system configured like an open workbench or sketchbook spreads:

- **Mobile (< 768px):** A 4-column layout with `margin: 1rem` and `gutter: 1rem`. Component panels stack vertically into tactile cards, mimicking a pocket smartphone guide or a single notebook page.
- **Tablet (768px – 1024px):** An 8-column layout with `margin: 2rem` and `gutter: 1.5rem`. Enables dual-pane views: diagnostic task checklist on the left, interactive computer assembly on the right.
- **Desktop (> 1024px):** A 12-column layout with `margin: 3rem` and `gutter: 2rem`, locked to a maximum container width of 1280px. Allows a complete atelier perspective: client dialogue window, active motherboard workbench, and parts inventory drawer visible concurrently.

## Elevation & Depth

Visual depth avoids sterile drop shadows and blurry light physics. Instead, elevation relies on **tactile paper layering, gouache outlines, and mechanical press depth**:

- **Workshop Inset (Base Layer):** The background parchment `#FDF6E2` holds subtle warmth. Recessed areas (such as motherboard trays and cable sockets) use a slightly darker parchment shade `#ECE3C9` paired with an inner edge tint of `#8B5A2B` at 15% opacity.
- **Stationery & Component Cards (Level 1):** Notebook cards, customer orders, and tooltips use solid warm surfaces with a defined 2px solid border (`#4A3728` or `#8B5A2B` at 30% opacity). They cast a warm, offset drop block shadow (`0px 4px 0px #4A3728`) that replicates a physical token resting on wood.
- **Interactive Tools & Draggable Parts (Level 2):** RAM sticks, graphics cards, and screwdrivers float with an increased mechanical offset (`0px 6px 0px #4A3728`) and a soft golden ambient rim (`0px 0px 12px rgba(246, 173, 85, 0.35)`). When pressed or placed, the offset drops to `0px 1px 0px`, providing instant tactile satisfaction.
- **CRT & Screen Elements:** Glass monitor panels feature subtle horizontal scanline stripes, an illuminated amber or emerald edge halo, and rounded corner bezels that mimic curved vintage glass.

## Shapes

Shapes emulate rounded wooden toys, smooth sea glass, and hand-bound stationery. Buttons, panels, and badges adopt generous curvature (`rounded-md` for chips and small widgets, `rounded-xl` for repair benches and dialog bubbles) to keep the experience friendly and safe to touch. Mechanical elements like microchips and expansion slots retain distinct alignment pins and rounded corner chamfers to celebrate their functional form.

## Components

### Buttons & Action Pedals
- **Primary Buttons ("Instalar", "Ligar"):** Styled like chunky wooden and terracotta buttons. Background in `#D48B54` with a thick 2.5px solid border in `#8B5A2B` and an underside extrusion shadow (`0px 4px 0px #8B5A2B`). Text is `#FDF6E2` in `label-lg`. On `:active`, the component shifts down 3px with the shadow collapsing to 1px.
- **Secondary Buttons ("Manual", "Voltar"):** Background in `#FDF6E2` paper texture, border in `#8B5A2B`, text in `#8B5A2B`. Hover state reveals a soft honey-tinted background `#FEEBC8`.
- **Diagnostic Buttons ("Testar Circuito"):** Background in `#48BB78` with a bottom shadow in `#2F855A` for affirmative hardware confirmation.

### Chips & Badges
- **Status Chips:** Pill-shaped indicators for component conditions (`Saudável`, `Superaquecido`, `Sem Sinal`). Built with a light pastel fill (e.g., `#EBF8FF` for output blue, `#C6F6D5` for healthy green), a 1.5px dotted or solid border, and bold `label-sm` text.
- **TechCoin Badge:** A coin capsule with `#FEFCBF` background, `#D69E2E` rim, and an animated pixel-art spark icon.

### Cards & Work Orders
- **Repair Order Card:** Styled as a torn paper or clip-attached index card. Cream surface `#FFFFFF`, top decorative tape motif (`rgba(246, 173, 85, 0.45)`), with customer portraits rendered in warm anime line art.
- **Hardware Component Card:** Represents internal PC hardware (CPU, RAM, Fonte). Shows an illustrated hand-drawn mascot face on the silicon chip, a progress health-bar, and drag handles styled like tactile grip bumps.

### Diagnostic Sliders & Toggles
- **Switches:** Modeled after satisfying physical power switches on retro electronic equipment. Track is dark parchment `#E2D9BE`; thumb is a raised terracotta disc with a tiny center dot indicator that lights up mint green `#48BB78` when active.
- **Sliders (Clock / Tensão):** Thick rounded track with stamped tick marks, capped with a dial knob that snaps into place with a subtle bounce.

### Inputs & Dialogue Boxes
- **Text Inputs:** Pale craft paper background `#FDF6E2`, inset shadow with a soft graphite border (`#8B5A2B` at 40%), transitioning to a soft amber ring (`#F6AD55`) on focus.
- **Speech Bubbles:** Speech tails point to customer or workshop mascot guides. Includes cozy rounded borders and warm pencil-colored text (`#2D261E`).