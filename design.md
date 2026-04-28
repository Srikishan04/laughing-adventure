# Design Specification: "Calm & Clean" Portfolio 

## Rationale
The design approach transitions from a high-contrast dark “Abyssal Neon” mode to a minimalist, premium white and grey aesthetic. The focus is to exude maturity, calm confidence, and structural clarity while still retaining high-end experiential interactions (such as the interactive cursor, smooth viewport reveals, and dynamic preloader).

## Core Aesthetic Choices
1. **Background & Atmosphere**:
   - The primary background is pristine white (`#FFFFFF`) to ensure the content breathes.
   - Secondary areas (like the Work section) might use a muted off-white (`#F8F9FA` or `#F4F4F5`) to softly delineate structure.
   - The interactive background dot-matrix is softened from a glowing gradient blob into a subtle noise or grey contour overlay matching the new calm theme.

2. **Accents**:
   - Instead of aggressive neon red and green, the interactions emphasize a rich, energetic **Orange** (`#F97316` or `#FF5A00`) and a deep, confident **Dark Grey/Black** (`#1E293B`, `#121212`).

3. **Motion & Interaction**:
   - **Blinking Preloader**: We use the *“eyes 2”* image right off the bat, giving a human, intriguing start to the session before softly fading away.
   - **Profile Evolution**: The hero image leverages `close.jpeg` as the default resting state and seamlessly transitions to `open.png` upon user hover (on desktop) giving a literal “eye-opening” cinematic effect. On mobile, this will switch based on a tap/intersection.
   - **Scroll & Reveals**: GSAP easing curves shift towards `power2.out`, making scroll animations feel airy and effortless rather than mechanically snapped.

## Component Specifications

### 1. Navigation
- Sticky, glassmorphism setup persists but with a frosted white/grey blur (`rgba(255, 255, 255, 0.85)`). 
- Logo (`logo 2.png`) dictates brand presence on the left.
- Links are dark grey, sliding into bright orange upon hover.

### 2. Typography Hierarchy (Outfit & Editors Note)
- **H1 / Hero**: Utilizes high-impact gradients, transitioning subtly between orange and deep grey. Clean structure driven by `Outfit`.
- **Signatures**: Hand-flourishes shift from Edwardian Script to `Editors Note Italic` for a more sophisticated editorial vibe.
- **Body / Metadata**: `Outfit`, legible, clean tracked out letters. Deep greys to avoid the harshness of pure black text on pure white.

### 3. Cursor Customization
- Retains the dot and aura mechanic. 
- The Aura defaults to a clean faint grey ring. Hovering actionable items turns it vibrant orange. Hovering work cards expands the cursor fully, injecting the text "VIEW" inside it.

## Mobile Strategy
- Given hover limits on mobile, the profile image behavior toggles when the section comes into full viewport view or explicitly tapped.
- The custom cursor is hidden completely.
- Sections stack elegantly to maintain the generous vertical spacing required for a clean white aesthetic.
