# Design System Document

## 1. Overview & Creative North Star
### Creative North Star: "The Kinetic Nebula"

This design system is engineered to move away from the static, block-based layouts of traditional portfolios and into a realm of high-performance, cinematic digital experiences. By blending "Kinetic" energy (through animated wave lines and 3D isometric depth) with a "Nebula" aesthetic (deep space backgrounds and neon light diffraction), we create an environment that feels less like a website and more like a high-end developer terminal from the future.

The system breaks the "template" look by utilizing intentional asymmetry—placing 3D assets off-center to balance large, editorial typography—and leveraging "The Glass & Gradient Rule" to ensure every container feels like a physical object floating in a pressurized void.

---

## 2. Colors: Tonal Depth & Neon Emission

The color palette is built on a foundation of deep dark navy to ensure neon accents "pop" with maximum contrast.

### Color Tokens (Material Design Convention)
*   **Background:** `#0a0e19` (The foundational void)
*   **Primary (Electric Blue):** `#81ecff`
*   **Secondary (Magenta/Purple):** `#e966ff`
*   **Surface Hierarchy:**
    *   `surface`: `#0a0e19`
    *   `surface_container_low`: `#0f131f`
    *   `surface_container_high`: `#1a1f2e`

### The "No-Line" Rule
Sectioning must never be achieved with a 1px solid border. Instead, use background shifts. For example, a project gallery section should transition from `surface` to `surface_container_low`. This creates a sophisticated, "unbounded" feel that suggests a continuous experience.

### Signature Textures & Glassmorphism
Floating cards must use a semi-transparent `surface_variant` with a `backdrop-filter: blur(12px)`. To move beyond a standard "out-of-the-box" look, apply a subtle linear gradient to the container's background (from 10% opacity `primary` to 5% opacity `secondary`) to give the glass a "soul."

---

## 3. Typography: Editorial Authority

We use a high-contrast scale to create an editorial hierarchy that feels both authoritative and modern.

*   **Display (Space Grotesk):** Reserved for Hero sections and major impact statements. Use `display-lg` (3.5rem) with `letter-spacing: -0.02em` for a tight, aggressive technical look.
*   **Headlines (Space Grotesk):** Use `headline-lg` (2rem) for section titles. Implement **Gradient Text Effects** here, transitioning from `primary` to `secondary` to guide the eye.
*   **Body (Inter):** All long-form content uses Inter at `body-lg` (1rem). Inter’s neutral, high-legibility character balances the expressive nature of the display face.
*   **Labels (Manrope):** Use Manrope for technical metadata and chips. Its slightly wider stance provides a "technical readout" aesthetic.

---

## 4. Elevation & Depth: Tonal Layering

Traditional drop shadows are forbidden. We achieve depth through light and glass.

*   **The Layering Principle:** Stack `surface_container_low` elements on top of `surface`. For content that needs to "pop," use `surface_container_highest`.
*   **Ambient Glows:** Instead of black shadows, use "Light Leaks." Apply a diffused glow using the `primary` or `secondary` color at 5-8% opacity with a blur radius of 40px+. This mimics the way light interacts with surfaces in a dark environment.
*   **The "Ghost Border" Fallback:** If a boundary is required for accessibility, use a "Ghost Border": 1px width using `outline_variant` at 15% opacity.
*   **Glowing Borders:** For active or focused states, the border should utilize a CSS `conic-gradient` or `linear-gradient` using the neon accent colors, creating a "live wire" effect.

---

## 5. Components

### Buttons: The Kinetic Trigger
*   **Primary:** Gradient background (`primary` to `secondary`). 
    *   **Interaction:** On hover, scale 1.05x and apply a `box-shadow` glow matching the button’s dominant edge color.
*   **Tertiary:** Transparent background with a `Ghost Border`.

### Input Fields: Focused Energy
*   **Default:** `surface_container_high` with a subtle `outline_variant`.
*   **Focus State:** The border transitions to a `primary` glow, and a subtle "scanline" animation or glow pulse triggers within the input container.

### Glassmorphic Cards
*   **Structure:** No dividers. Use vertical spacing (24px - 32px) to separate the header from the body.
*   **Visuals:** Use 3D isometric illustrations that "break" the container bounds (overflowing the top or side) to create a sense of 3D space.

### Chips & Tags
*   Use `surface_container_highest` with `label-md` typography. For "active" technologies, use a small glowing dot (4px circle) next to the text.

---

## 6. Do's and Don'ts

### Do:
*   **Do** use animated wave lines in the background of the Hero section to represent "data flow." Keep them at 10-15% opacity to avoid distracting from the text.
*   **Do** use asymmetrical layouts. If an illustration is on the right, offset the text to the left but allow elements to overlap slightly for a layered, professional feel.
*   **Do** ensure text on gradient backgrounds has a high enough contrast ratio (using the `on_surface` tokens).

### Don't:
*   **Don't** use 100% opaque, high-contrast borders. It kills the "futuristic glass" illusion.
*   **Don't** use standard "drop shadows." They look muddy on deep navy backgrounds. Use ambient glows instead.
*   **Don't** clutter the UI. This system relies on "The Void"—generous whitespace that allows neon elements to feel precious and intentional.