# Portfolio Site — Design Spec (srikishan)

## 1) Goal & vibe
A modern, high-contrast, motion-forward portfolio with a bold typographic identity:
- Minimal structure, maximal personality
- Dark-first UI with red/green accent energy
- Smooth transitions, crisp hover states, and an interactive cursor

Core words:
**Cinematic. Sharp. Experimental. Clean.**

---

## 2) Information Architecture
### Global Nav (top)
- About
- Work
- Contact

Nav behavior:
- Sticky
- Slight blur / glass effect
- Animated underline that “slides” to active item
- Smooth scroll to sections (or route transitions if multi-page)

### Sections
1. About
2. Work (4 categories)
   - Video Editing
   - UX
   - Branding
   - Photo Album
3. Contact
4. Footer

---

## 3) Layout system
### Grid
- Desktop: 12-column grid, max width 1100–1200px
- Tablet: 8-column
- Mobile: 4-column, generous vertical spacing

### Spacing (suggested tokens)
- --space-1: 8px
- --space-2: 12px
- --space-3: 16px
- --space-4: 24px
- --space-5: 32px
- --space-6: 48px
- --space-7: 72px

---

## 4) Typography (must follow brand rules)
Fonts:
- Primary: Clash Display (headings, nav, buttons)
- Accent: Edwardian Script ITC (signature moments)

Type scale (Clash Display)
- H1: 64–84px (fluid)
- H2: 40–56px
- H3: 28–36px
- Body: 16–18px
- Caption: 12–14px

Edwardian usage (only for highlights):
- Name signature
- Short taglines
- Section “flourish” labels (1–3 words max)

Rules:
- Keep Edwardian sparse (it’s the spice, not the base)
- Use tight tracking for Clash Display; never for Edwardian

---

## 5) Color system (only shades of Red, Black, Green)
Use multiple tones to keep it premium.

Suggested palette tokens (example)
Black:
- --black-900: #050505
- --black-800: #0B0B0B
- --black-700: #121212
- --black-600: #1A1A1A

Red:
- --red-500: #FF2A2A (energy accent)
- --red-600: #E31212
- --red-700: #B50F0F
- --red-800: #6D0A0A

Green:
- --green-500: #25FF6A (neon accent)
- --green-600: #12D452
- --green-700: #0E8F3A
- --green-800: #0A5B26

Usage:
- Background: black shades
- Text: green-tinted whites are NOT allowed (stay in black/red/green), so keep text in light gray/white out.
  - Instead: use near-black backgrounds and use **green/red** for text at controlled intensity.
  - For readable body copy: use a desaturated green like --green-700 or a muted red like --red-800.
- Accents: red-500 and green-500 sparingly

Accessibility note:
- Ensure body text contrast stays readable by using brighter green tones on darkest backgrounds.

---

## 6) Visual style elements
- Subtle noise/grain overlay (very low opacity)
- Animated gradient glow using red/green, masked behind content
- Card borders with animated “scanline” effect on hover
- Minimal icons (line-based) in green/red

---

## 7) Motion & interactions (must feel “updated”)
### Smooth transitions
- Prefer: View Transitions API for page/section changes (with fallback)
- Fallback: opacity + translateY reveal, 400–700ms

### Scroll reveal system
Elements animate in:
- Fade (0 → 1)
- Translate (16px → 0)
- Slight blur (8px → 0) optional
Stagger lists/cards by 60–120ms.

### Interactive cursor
Two-layer cursor:
- Dot (small, sharp, follows fast)
- Aura (larger, follows slower, subtle glow)
Cursor states:
- Default: green aura at low opacity
- Hover links: red aura + slight scale
- Hover cards: magnetic pull + micro tilt
- Drag/scroll area: cursor shows “DRAG” label in Clash Display

### Hover micro-interactions
- Underlines draw left-to-right
- Buttons invert red/green on hover
- Cards lift 6–10px + border glow

---

## 8) About section (content + animation)
Content blocks:
- Intro line (Clash): “I love to mix things up.”
- Signature (Edwardian): your name as a flourish
- Bio bullets (Clash / body):
  - Age: 21
  - From Kerala; born & brought up in Saudi Arabia
  - Higher secondary: International Indian School Jeddah
  - Currently pursuing UX at MITADT Institute of Design
  - Work: UI/UX, branding, video editing, marketing & social media

Animation idea:
- “Timeline sweep” reveal: each line slides in like a cinematic credit roll
- Subtle parallax on the portrait (later, when image is added)

---

## 9) Work section (4 categories)
Four large tiles/cards with distinct motion:
1. Video Editing: glitch-scan hover
2. UX: clean slide + blueprint grid
3. Branding: bold zoom typography
4. Photo Album: film-strip hover + modal gallery

Each category opens:
- Expand panel or modal with projects list
- Placeholder cards until projects are added

---

## 10) Contact + Footer
Contact links:
- Instagram
- Behance
- LinkedIn

Footer concept:
- Big typographic lockup + animated linework
- “Let’s build something bold.” (Clash)
- Signature flourish (Edwardian)
- Repeated moving text ticker (red/green) very subtle

---

## 11) Image placeholders (so you can add later)
Use components with placeholders:
- Portrait: <img src="assets/images/me/portrait.jpg" alt="Portrait">
- Work covers: src="assets/images/work/<category>/<project>/cover.jpg"
- Album: src="assets/images/album/photo-01.jpg"

Keep all images in `assets/images/` and you only replace files later.