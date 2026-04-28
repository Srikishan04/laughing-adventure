# Brand Guidelines — srikishan portfolio

## 1) Brand personality
A multi-disciplinary creative identity that feels:
- Experimental but clean
- Fast, modern, digital-native
- Confident with motion and typography
- “Mix things up” as a core message

Voice:
- Short lines
- Bold claims
- Minimal fluff
- Craft-focused

---

## 2) Typography (STRICT)
Only these fonts are allowed:
1. Edwardian Script ITC
2. Clash Display

### Primary font: Clash Display
Use for:
- Navigation
- Headings
- Buttons
- Body copy (yes—keep it readable with size/line-height)

Recommended settings:
- Body: 16–18px, line-height 1.6–1.8
- Headings: tight line-height 0.95–1.1
- Tracking: slightly tight for headings (-1% to -2% if supported)

### Accent font: Edwardian Script ITC
Use for:
- Signature / name flourish
- Short accent phrases (1–3 words)
- Footer flourish

Rules:
- Never use Edwardian for paragraphs
- Keep it large and intentional
- Avoid excessive effects; let the script speak

### Font licensing + web use (important)
Edwardian Script ITC is not reliably available as a free web font.
To use it on a website:
- Prefer self-hosting a properly licensed webfont file (WOFF2/WOFF), or
- Use it as a design accent in images (only if you want to avoid webfont licensing complexity)

Clash Display can be self-hosted (WOFF2 recommended).

---

## 3) Color palette (STRICT: only shades of Red, Black, Green)
No other hues.

### Core palette (suggested)
Black:
- #050505
- #0B0B0B
- #121212
- #1A1A1A

Red:
- #FF2A2A
- #E31212
- #B50F0F
- #6D0A0A

Green:
- #25FF6A
- #12D452
- #0E8F3A
- #0A5B26

### Usage rules
- Background: black shades
- UI accents: bright red/green, used sparingly
- Borders: muted green or muted red
- Body text:
  - Use a softer green tone (e.g., #0E8F3A) on the darkest black background
  - Avoid low-contrast combinations (muted red on black can be hard to read)

Gradients:
- Allowed only if they blend between red/black/green (no intermediate hues that drift to yellow/blue)

---

## 4) Logo / mark (optional)
If you need a minimal mark:
- “S” monogram in Clash Display
- Edwardian signature as a secondary mark
Keep it typographic, not illustrated.

---

## 5) UI components
### Navigation
- Clash Display
- Active state: animated underline (red or green)
- Hover: color flip red ↔ green
- Background: black + subtle blur effect

### Buttons
- Default: green border + green text
- Hover: red fill + black text (or red text if fill is black)
- Pressed: slight scale down (0.98)

### Cards (work categories)
- Black surface with thin green/red border
- Hover: lift + glow + slight tilt

---

## 6) Motion & interaction rules
Motion is part of the brand.

### Timing
- Fast micro-interactions: 120–200ms
- Section transitions: 500–900ms
- Easing:
  - Use modern easing (e.g., cubic-bezier(0.2, 0.8, 0.2, 1))

### Interactive cursor (required)
Cursor should:
- Always be visible as a custom element (dot + aura)
- React to interactive elements:
  - Links: aura grows + switches color
  - Cards: magnetic pull + tilt
  - Gallery: indicates “DRAG” or “VIEW”

Do not overdo:
- Keep it smooth, not chaotic
- Prioritize performance (requestAnimationFrame)

---

## 7) Imagery guidelines
Portrait style:
- Clean framing, architectural/minimal background works well
- High contrast grading fits the black/red/green UI
- Optional: subtle film grain overlay

Work imagery:
- Use consistent aspect ratios for covers (e.g., 16:10)
- Keep overlays minimal; typography is the hero

Photo album:
- Film-strip layout or masonry grid
- Modal viewer with smooth fade + slide transition

---

## 8) Content rules (based on your About content)
Must include:
- Age: 21
- From Kerala; born & brought up in Saudi Arabia
- Higher secondary: International Indian School Jeddah
- Currently pursuing UX at MITADT Institute of Design
- Work areas: UI/UX, branding, video editing, marketing, social media
- Personal line: “I love to mix things up.”

---

## 9) Social links (required)
Contact section must include:
- Instagram
- Behance
- LinkedIn

Footer should repeat contact access + a strong closing line in Clash Display,
with an Edwardian flourish signature.