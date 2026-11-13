---
name: Oficina Tech
colors:
  surface: '#f8f9ff'
  surface-dim: '#ccdbf4'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff4ff'
  surface-container: '#e6eeff'
  surface-container-high: '#dde9ff'
  surface-container-highest: '#d5e3fd'
  on-surface: '#0d1c2f'
  on-surface-variant: '#3f4850'
  inverse-surface: '#233144'
  inverse-on-surface: '#ebf1ff'
  outline: '#707881'
  outline-variant: '#bfc7d2'
  surface-tint: '#006398'
  primary: '#006194'
  on-primary: '#ffffff'
  primary-container: '#007bb9'
  on-primary-container: '#fdfcff'
  inverse-primary: '#93ccff'
  secondary: '#006c49'
  on-secondary: '#ffffff'
  secondary-container: '#6cf8bb'
  on-secondary-container: '#00714d'
  tertiary: '#825100'
  on-tertiary: '#ffffff'
  tertiary-container: '#a36700'
  on-tertiary-container: '#fffbff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#cce5ff'
  primary-fixed-dim: '#93ccff'
  on-primary-fixed: '#001d31'
  on-primary-fixed-variant: '#004b73'
  secondary-fixed: '#6ffbbe'
  secondary-fixed-dim: '#4edea3'
  on-secondary-fixed: '#002113'
  on-secondary-fixed-variant: '#005236'
  tertiary-fixed: '#ffddb8'
  tertiary-fixed-dim: '#ffb95f'
  on-tertiary-fixed: '#2a1700'
  on-tertiary-fixed-variant: '#653e00'
  background: '#f8f9ff'
  on-background: '#0d1c2f'
  surface-variant: '#d5e3fd'
typography:
  display-hero:
    fontFamily: Nunito Sans
    fontSize: 40px
    fontWeight: '800'
    lineHeight: 48px
    letterSpacing: -0.02em
  display-hero-mobile:
    fontFamily: Nunito Sans
    fontSize: 30px
    fontWeight: '800'
    lineHeight: 38px
  headline-lg:
    fontFamily: Nunito Sans
    fontSize: 32px
    fontWeight: '800'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Nunito Sans
    fontSize: 24px
    fontWeight: '800'
    lineHeight: 32px
  headline-md:
    fontFamily: Nunito Sans
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
  headline-sm:
    fontFamily: Nunito Sans
    fontSize: 20px
    fontWeight: '700'
    lineHeight: 28px
  body-lg:
    fontFamily: Nunito Sans
    fontSize: 18px
    fontWeight: '500'
    lineHeight: 28px
  body-md:
    fontFamily: Nunito Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Nunito Sans
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
  label-lg:
    fontFamily: Nunito Sans
    fontSize: 16px
    fontWeight: '800'
    lineHeight: 20px
    letterSpacing: 0.02em
  label-md:
    fontFamily: Nunito Sans
    fontSize: 14px
    fontWeight: '700'
    lineHeight: 18px
  label-sm:
    fontFamily: Nunito Sans
    fontSize: 12px
    fontWeight: '800'
    lineHeight: 16px
    letterSpacing: 0.04em
rounded:
  sm: 0.5rem
  DEFAULT: 1rem
  md: 1.5rem
  lg: 2rem
  xl: 3rem
  full: 9999px
spacing:
  gutter: 1.25rem
  margin: 1.5rem
  gutter-mobile: 0.75rem
  margin-mobile: 1rem
  space-xs: 0.375rem
  space-sm: 0.75rem
  space-md: 1.25rem
  space-lg: 1.75rem
  space-xl: 2.5rem
---

## Brand & Style

The design system establishes a playful, didactic, and empowering visual language tailored for 5th-grade elementary students (ages 10–11). Designed to fulfill BNCC curriculum benchmark EF05CO05 (understanding internal computer architecture, diagnostic logic, and peripheral systems), the aesthetic strikes a deliberate balance: energetic and game-inspired without crossing into patronizing or infantile territory. 

The visual style blends **Modern Tactile Gamification** with crisp, friendly educational interfaces:
- **Tone:** Inviting, encouraging, luminous, and structured. It evokes the hands-on curiosity of a modern maker lab or high-tech repair bench.
- **Affordance & Physics:** Physicality is central. Interactive modules feature tactile elevation—subtle pseudo-3D bottom borders (button "lips"), bouncy states, and soft diffuse ambient glows that make diagnosing, assembling, and testing virtual hardware deeply satisfying.
- **Mascot Integration:** Built to accommodate "Bit"—an expressive robo-chip guide—using conversational dialogue balloons with playful directional tails and high visual priority.

## Colors

The color palette translates digital architecture and educational progression into intuitive functional codes:

- **Primary (`#0284C7` Cyan Tech / `#38BDF8` Sky Spark):** Powers the core interactive infrastructure—action buttons, active diagnostic probes, navigation tabs, and system power states.
- **Secondary (`#10B981` Emerald Success / `#34D399` Mint Spark):** Dedicated to successful diagnoses, correct component placements, circuit continuity, and positive feedback loops.
- **Tertiary (`#F59E0B` TechCoin Amber / `#FBBF24` XP Gold):** Reserved for rewards, gamified progression bars, streak counters, and special inventory items.
- **Quaternary Accent (`#8B5CF6` Wisdom Purple):** Used exclusively for technical manuals, tooltips, theoretical hints, and architectural schematics.
- **Neutral Surface Palette:**
  - Base Canvas: `#F8FAFC` (Slate Lightest) for clean, low-strain backdrop clarity.
  - Surface Cards: `#FFFFFF` pure white to preserve high contrast against colorful hardware components.
  - Text & Outlines: `#334155` (Slate Slate-700) for readable, softer-than-black instructional body copy; `#0F172A` for primary headlines.

## Typography

Typography prioritizes high legibility, gentle curves, and structural warmth through **Nunito Sans**. 

- **Readability Rules for 5th Graders:** Never drop instructional copy below `14px` (`body-sm`), as visual fatigue and varying screen configurations in school computer labs can compromise reading comfort.
- **Hierarchy & Emphasis:** Headings use heavy weights (700 and 800) with generous line heights to provide clear separation between challenge directives and explanatory technical details.
- **Interactive Labels:** Use uppercase sparingly—primarily for short telemetry values (e.g., "16 GB RAM", "500W PSU") and gamified counters. Action buttons prioritize title case or friendly imperative commands (e.g., "Encaixar Peça", "Testar Placa").

## Layout & Spacing

The layout accommodates diverse school environments, from low-cost desktop monitors to shared classroom tablets.

- **Grid Strategy:** A responsive 12-column fluid grid system on desktop (`>1024px`), transforming into an 8-column layout on tablets (`768px–1023px`), and a 4-column flow on mobile viewport sizes (`<768px`).
- **Bench-Workbench Layout Paradigm:** The central viewport splits cleanly into two primary zones:
  1. *Simulation Canvas (60-70% width):* The virtual computer motherboard/chassis workspace.
  2. *Toolbox & Diagnostic Dock (30-40% width):* Inventory drawer containing components (RAM, CPU, GPU, Storage, Cables) and multimeters.
- **Child-Friendly Target Sizing:** Minimum clickable and touch area is strictly `48px × 48px` to reduce motor-skill frustration. Component gaps (`space-md`) prevent accidental mis-clicks during drag-and-drop procedures.

## Elevation & Depth

Visual hierarchy uses **tactile dimensional layering** to signal interactivity and depth:

- **Surface Base:** Flat canvas at `#F8FAFC`.
- **Level 1 (Workbench & Dialogue Cards):** `#FFFFFF` background with an ultra-soft dual shadow:
  - Ambient: `0 8px 24px -4px rgba(51, 65, 85, 0.08)`
  - Key outline: `1.5px solid #E2E8F0`
- **Level 2 (Tactile Interactive Elements - Buttons & Draggable Components):**
  - Raised default state: A distinct solid bottom lip (`box-shadow: 0 4px 0 #0369A1` on primary buttons) creating a "pressable toy button" look.
  - Hover state: Transform translateY(-2px) with expanded shadow (`0 6px 0 #0369A1`).
  - Active/Pressed state: Transform translateY(4px) with shadow collapsed to `0 0 0`, providing instantaneous tactile confirmation.
- **Level 3 (Modal Alerts, Bit Dialogue Overlays, Level Up Celebrations):**
  - Backdrop: Softened blue-tinted scrim (`rgba(15, 23, 42, 0.45)` with `backdrop-filter: blur(4px)`).
  - Elevation shadow: `0 20px 40px -8px rgba(15, 23, 42, 0.2)`.

## Shapes

The design system embraces high roundedness (Level 3 / Pill & Hyper-Curved surfaces) to project approachability and safety:

- **Standard Buttons & Gamified Badges:** Full pill-shape (`rounded-full` / `9999px`) for high-focal touchpoints.
- **Cards, Component Trays, & Workbenches:** Generous `2rem` (`32px`) corner radius (`rounded-lg` up to `rounded-xl`).
- **Dialogue Balloons:** `1.5rem` (`24px`) radii with an asymmetrical anchor corner (`4px`) indicating the speech tail pointing to the mascot Bit.
- **Hardware Component Slots:** Soft rounded inner-well insets (`12px`) with dashed guidance borders (`2px dashed #94A3B8`) where components snap into place.

## Components

### 1. Tactile 3D Buttons
- **Primary ("Ação / Diagnosticar"):** Solid `#0284C7` background, white label (`label-lg`), bottom border shadow in `#0369A1` (4px). On click, translates down 4px with zero shadow.
- **Success ("Concluir Reparo"):** Solid `#10B981` with `#059669` shadow lip.
- **Secondary / Ghost ("Reiniciar"):** Pure white surface, `#334155` text, 2px border in `#CBD5E1`, with a `#94A3B8` bottom lip (3px).

### 2. Gamified Badges (TechCoins & XP)
- **TechCoin Counter:** Golden pill container (`#FEF3C7`), border `2px solid #FCD34D`, left icon slot featuring a bright coin graphic, text in `#B45309` (`label-lg`).
- **XP Progress Bar:** Pill-shaped track (`#E2E8F0`, 16px height) enclosing a vibrant emerald (`#10B981`) fill with an animated striped shine overlay.

### 3. Mascote Bit Dialogue Balloon
- **Structure:** Floating white card with `1.5rem` rounded corners and a directional pointer pointing to Bit's avatar (left or bottom-left).
- **Header:** Bit's nameplate badge in `#8B5CF6` with white text (`label-sm`).
- **Typography:** `body-lg` in `#1E293B` for rapid comprehension.
- **Action Footers:** Integrated inline choice chips (e.g., "O que é memória RAM?", "Pode me ajudar?") styled as soft light-blue pills.

### 4. Hardware Component Cards (Inventário & Bancada)
- **Default State:** White card with 20px padding, centered high-detail 2D/isometric vector of the part (e.g., Memória RAM DDR4), labeled with bold title and brief spec pill.
- **Drag & Hover State:** Slight rotation (+2deg), scaled to 1.05x, cursor changes to grabbing, subtle glow ring around compatible motherboard slot.
- **Error State (Incompatible Slot):** Gentle horizontal shake animation, outline flashes red-orange (`#EF4444`), Bit prompts a pedagogical hint.

### 5. Input Fields & Diagnostic Selectors
- **Visuals:** Height 52px, pill or `1rem` rounded corners, `#F1F5F9` background, `#334155` text.
- **Focus State:** Background turns `#FFFFFF`, border highlighted with a 2px stroke in `#38BDF8` and an ambient cyan ring (`0 0 0 4px rgba(56, 189, 248, 0.25)`).