# Design System Inspired by Behance Portfolio

## 1. Visual Theme & Atmosphere

This design system embodies a modern, creative professional aesthetic rooted in bold elegance and minimalist sophistication. The palette centers on deep, refined neutrals paired with vibrant electric blue accents, creating a high-contrast environment that demands attention while maintaining clarity. Rich burgundy-red hero sections provide dramatic visual statements, anchored by delicate gold-toned typography and flourishes that evoke luxury and precision. The atmosphere is aspirational yet approachable—designed for creative professionals who value impact, clarity, and emotional connection. Generous whitespace breathes throughout, allowing curated imagery and carefully weighted typography to command the stage. This is a system that knows when to be bold and when to step back.

**Key Characteristics**
- High contrast, bold primary accent against neutral-dominant layouts
- Dramatic hero sections with rich burgundy backgrounds
- Delicate gold accents and flourishes as premium details
- Minimalist navigation and sparse component density
- Professional typography hierarchy that prioritizes legibility
- Generous whitespace and breathing room
- Creative-forward, portfolio-centric aesthetic

## 2. Color Palette & Roles

### Primary

- **Primary Action** (`#0057FF`): Dominant interactive color for call-to-action buttons, links, and key interactive states; conveys trustworthiness and energy
- **Primary Background** (`#FFFFFF`): Primary surface for content and layouts; ensures legibility and clean presentation

### Accent Colors

- **Gold Accent** (`#FFEEAA`): Premium decorative element for typography flourishes, highlights, and luxury details
- **Light Blue** (`#E0EAFF`): Subtle background wash for secondary information areas and light interactive states

### Interactive

- **Button Primary** (`#0057FF`): Primary call-to-action button fill
- **Button Secondary** (`#E0EAFF`): Secondary button background with blue text
- **Link Active** (`#0057FF`): Active and hover state for hyperlinks

### Neutral Scale

- **Text Primary** (`#191919`): Main body text, headings, and primary content (most frequently used)
- **Text Secondary** (`#696969`): Tertiary information, metadata, and de-emphasized content
- **Deep Black** (`#000000`): Maximum contrast text for headlines and critical emphasis
- **Light Gray** (`#E8E8E8`): Dividers, borders, and subtle separation lines
- **Off-White** (`#F9F9F9`): Subtle background tint for card surfaces
- **Very Light Blue** (`#F5F8FF`): Ultra-subtle background for information sections

### Surface & Borders

- **Surface Default** (`#FFFFFF`): Primary card, container, and section backgrounds
- **Border Light** (`#E8E8E8`): Subtle borders and dividers between sections
- **Border Neutral** (`#696969`): Medium-emphasis borders for interactive components

### Semantic / Status

- **Error / Danger** (`#D00D00`): Error states, warnings, and destructive actions

## 3. Typography Rules

### Font Family

**Primary Font:** Acumin Pro, with fallback stack `'Acumin Pro', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif`

**Secondary Font:** System fonts for data-heavy contexts and code, stack: `-apple-system, BlinkMacSystemFont, 'Segoe UI', Monospace`

### Hierarchy

| Role | Font | Size | Weight | Line Height | Letter Spacing | Notes |
|------|------|------|--------|-------------|-----------------|-------|
| Display / H1 | Acumin Pro | 16px | 700 | 20.8px | Normal | Large hero headlines; portfolio section titles |
| Heading / H2 | Acumin Pro | 20px | 700 | 24px | Normal | Section headers and feature titles |
| Subheading | Acumin Pro | 16px | 600 | 20.8px | Normal | Secondary headers and emphasis text |
| Body / Paragraph | Acumin Pro | 15px | 900 | 19.5px | Normal | Main content and descriptions |
| Body Small | Acumin Pro | 15px | 600 | 15.6px | Normal | Form inputs and helper text |
| Label | Acumin Pro | 12px | 400 | 15.6px | Normal | Navigation items, footer links, captions |
| Button | Acumin Pro | 14px | 600 | 14px | Normal | Call-to-action button text |
| Link | Acumin Pro | 12px | 400 | 15.6px | Normal | Inline and standalone hyperlinks |

### Principles

- Hierarchy is achieved through weight and size rather than color alone
- Body text is set at a generous `15px` for portfolio context requiring sustained reading
- Button text is bold (`600`–`700` weight) to increase affordance
- Navigation and secondary information deliberately kept small (`12px`) to maintain focus on primary content
- Line heights are generous (1.3–1.4 ratio) to support readability in longer-form portfolio content
- All type is left-aligned except where centering serves narrative purpose
- Link text is underlined only on hover; base state is color only

## 4. Component Stylings

### Buttons

#### Button — Primary

- **Background:** `#0057FF`
- **Text Color:** `#FFFFFF`
- **Font Size:** `14px`
- **Font Weight:** `600`
- **Padding:** `0px 20px`
- **Height:** `32px`
- **Border Radius:** `100px`
- **Border:** `1px solid #0057FF`
- **Box Shadow:** `none`
- **Hover State:** Background `#0048D9`, text `#FFFFFF`
- **Active State:** Background `#003CB8`, text `#FFFFFF`
- **Disabled State:** Background `#E0EAFF`, text `#0057FF`, opacity `0.5`

#### Button — Secondary

- **Background:** `#F5F8FF`
- **Text Color:** `#0057FF`
- **Font Size:** `14px`
- **Font Weight:** `600`
- **Padding:** `0px 20px`
- **Height:** `32px`
- **Border Radius:** `100px`
- **Border:** `1px solid #E0EAFF`
- **Box Shadow:** `none`
- **Hover State:** Background `#E0EAFF`, text `#0057FF`
- **Active State:** Background `#C5D8FF`, text `#0057FF`

#### Button — Text / Ghost

- **Background:** `transparent`
- **Text Color:** `#191919`
- **Font Size:** `12px`
- **Font Weight:** `400`
- **Padding:** `0px 16px`
- **Height:** `auto`
- **Border Radius:** `0px`
- **Border:** `none`
- **Box Shadow:** `none`
- **Hover State:** Text color `#0057FF`, underline `1px solid #0057FF`
- **Active State:** Text color `#0048D9`

### Cards & Containers

#### Card — Default

- **Background:** `#FFFFFF`
- **Border:** `1px solid #E8E8E8`
- **Border Radius:** `6px`
- **Padding:** `24px`
- **Box Shadow:** `0 2px 8px rgba(0, 0, 0, 0.04)`
- **Hover State:** Border color `#D0D0D0`, box shadow `0 4px 12px rgba(0, 0, 0, 0.08)`

#### Card — Hero / Featured

- **Background:** `linear-gradient(135deg, #8B1C1C 0%, #A61F1F 100%)`
- **Padding:** `72px 56px`
- **Border Radius:** `0px`
- **Text Color:** `#FFFFFF`
- **Accent Color:** `#FFEEAA`
- **Box Shadow:** `none`

#### Container — Section

- **Background:** `#FFFFFF`
- **Padding:** `80px 40px`
- **Max Width:** `1440px`
- **Margin:** `0 auto`
- **Border:** `none`

### Inputs & Forms

#### Input — Text Default

- **Background:** `#FFFFFF`
- **Text Color:** `#191919`
- **Font Size:** `15px`
- **Font Weight:** `600`
- **Padding:** `12px 16px`
- **Height:** `30px`
- **Border Radius:** `0px`
- **Border:** `0px solid #E8E8E8` (bottom border only: `1px solid #E8E8E8`)
- **Line Height:** `normal`
- **Placeholder Color:** `#696969`
- **Focus State:** Border color `#0057FF`, box shadow `0 1px 0 #0057FF`
- **Disabled State:** Background `#F9F9F9`, text color `#696969`, opacity `0.6`

#### Input — Search

- **Background:** `#F9F9F9`
- **Text Color:** `#191919`
- **Font Size:** `15px`
- **Font Weight:** `600`
- **Padding:** `12px 16px`
- **Height:** `30px`
- **Border Radius:** `24px`
- **Border:** `1px solid #E8E8E8`
- **Focus State:** Border `1px solid #0057FF`, box shadow `0 0 0 3px rgba(0, 87, 255, 0.1)`

### Navigation

#### Navigation — Primary

- **Background:** `#FFFFFF`
- **Text Color:** `#191919`
- **Font Size:** `12px`
- **Font Weight:** `400`
- **Padding:** `16px 0`
- **Border Bottom:** `1px solid #E8E8E8`
- **Height:** `auto`
- **Active Link Color:** `#0057FF`
- **Hover Link Color:** `#0057FF` with underline `2px solid #0057FF`

#### Navigation — Breadcrumb

- **Font Size:** `12px`
- **Font Weight:** `400`
- **Text Color:** `#696969`
- **Separator Color:** `#696969`
- **Separator:** ` / ` (space-padded)
- **Active Item Color:** `#191919` (bold `600`)
- **Link Color:** `#0057FF`

### Badges

#### Badge — Default

- **Background:** `#E0EAFF`
- **Text Color:** `#0057FF`
- **Font Size:** `12px`
- **Font Weight:** `600`
- **Padding:** `4px 12px`
- **Border Radius:** `3px`
- **Border:** `1px solid #C5D8FF`

#### Badge — Status

- **Background:** `#FFF0F0`
- **Text Color:** `#D00D00`
- **Font Size:** `12px`
- **Font Weight:** `600`
- **Padding:** `4px 12px`
- **Border Radius:** `3px`
- **Border:** `1px solid #FFD4D4`

## 5. Layout Principles

### Spacing System

**Base Unit:** `4px`

**Scale:** `4px`, `8px`, `12px`, `16px`, `20px`, `24px`, `32px`, `40px`, `52px`, `56px`, `72px`, `80px`

**Usage Context:**
- `4px`–`8px`: Component internal spacing (button padding, input padding)
- `12px`–`16px`: Related component grouping, list item spacing
- `20px`–`24px`: Section subsection gaps, card content padding
- `32px`–`40px`: Minor section breaks and container margins
- `52px`–`56px`: Major section spacing
- `72px`–`80px`: Page-level section separation, hero section padding

### Grid & Container

- **Max Width:** `1440px`
- **Column Strategy:** 12-column responsive grid
- **Container Padding:** `40px` on desktop, `24px` on tablet, `16px` on mobile
- **Gutter Width:** `24px` (12px per side)
- **Hero Sections:** Full viewport width with centered content container
- **Card Grid:** 3-column on desktop, 2-column on tablet, 1-column on mobile with `24px` gap

### Whitespace Philosophy

Whitespace is intentional and generous, reflecting the premium nature of creative portfolio work. Section breaks are emphasized through vertical rhythm rather than visual dividers. Content areas float within containers with substantial breathing room. Hero sections use asymmetrical whitespace to guide eye flow and create compositional tension. Text rarely exceeds 65 characters per line to maintain comfortable reading rhythm.

### Border Radius Scale

- `0px`: Navigation, form inputs, hero sections, full-width blocks
- `3px`: Badges, small accent elements
- `6px`: Card surfaces, contained imagery, modal windows
- `24px`: Medium buttons, soft-edge secondary components
- `50px`: Pill-shaped buttons, circular avatars
- `100px`: Large pill buttons, decorative circular elements
- `100%` / `50%`: Perfect circles for avatars and icon containers

## 6. Depth & Elevation

| Level | Treatment | Use |
|-------|-----------|-----|
| Flat | No shadow | Text, navigation, form inputs, hero sections |
| Raised | `0 2px 8px rgba(0, 0, 0, 0.04)` | Default card state, standard containers |
| Lifted | `0 4px 12px rgba(0, 0, 0, 0.08)` | Card hover state, floating elements |
| Elevated | `0 8px 24px rgba(0, 0, 0, 0.12)` | Modals, dropdowns, overlays |
| Floating | `0 12px 32px rgba(0, 0, 255, 0.15)` | Featured cards, call-to-action overlays |

**Shadow Philosophy:** Shadows are minimal and used sparingly to denote interactive lift or importance. Most layout relies on color, spacing, and typography to establish hierarchy rather than depth. Shadows are always neutral (black with low alpha) except for premium accent shadows which incorporate the primary blue. This keeps the visual language clean and ensures focus remains on content.

## 7. Do's and Don'ts

### Do

- **Use the primary blue (#0057FF) for all interactive call-to-action elements.** This creates consistent affordance and trains users to recognize interactivity.
- **Leverage generous whitespace and section padding (52px–80px) to create breathing room** between major content blocks, especially on hero sections.
- **Apply the gold accent (#FFEEAA) sparingly as a flourish or highlight** in hero typography and premium decorative details.
- **Use the burgundy hero background (#8B1C1C–#A61F1F) for full-width feature sections** that command attention and set narrative tone.
- **Maintain consistent `12px` font size for navigation and secondary information** to establish a clear hierarchy without visual noise.
- **Set body text at 15px with 1.3–1.4 line-height** for portfolio content requiring extended reading.
- **Stack components with 24px–40px gaps** to ensure clear visual grouping and scanability.
- **Use card borders (1px solid #E8E8E8) instead of relying solely on shadow** to define card boundaries in bright backgrounds.
- **Left-align all body copy** except where centering serves a specific narrative or compositional purpose.

### Don't

- **Don't mix multiple accent colors in a single interface section.** Stick to either blue or gold per section to avoid visual competition.
- **Don't use the error red (#D00D00) for anything except destructive actions, errors, and status warnings.** It is reserved for critical states only.
- **Don't apply strong shadows (elevated or floating levels) to multiple elements simultaneously.** Reserve lifting for singular focal points per viewport.
- **Don't set body text smaller than 15px;** prioritize legibility for portfolio content.
- **Don't use rounded corners (border-radius > 0) on full-width sections or hero containers.** These should remain sharp and architectural.
- **Don't crowd interactive elements together.** Maintain at least `16px` horizontal and vertical padding between buttons and input fields.
- **Don't override the typography hierarchy with color alone.** Use size and weight to establish primary, secondary, and tertiary information levels.
- **Don't apply more than one border to a component.** Use subtle bottom borders for inputs and soft top/bottom borders for dividers, never full enclosures.
- **Don't use the very light blue background (#F5F8FF) for large surface areas.** Reserve it for small information blocks or subtle section tints.

## 8. Responsive Behavior

### Breakpoints

| Breakpoint Name | Width | Key Changes |
|-----------------|-------|-------------|
| Mobile Small | 320px | Single column, 16px container padding, full-width cards, 12px font minimum |
| Mobile | 480px | Single column, 16px–20px padding, stacked navigation |
| Tablet | 768px | 2-column grid, 24px padding, hamburger menu activation |
| Tablet Large | 1024px | 2–3 column grid, 32px padding, full navigation restored |
| Desktop | 1440px | 3+ column grid, 40px padding, full layout, max-width container |
| Desktop XL | 1920px | Expanded margins, increased max-width to 1600px, enhanced whitespace |

### Touch Targets

- **Minimum touch target height:** `44px` (buttons, links, form inputs)
- **Minimum touch target width:** `44px` (icon buttons, navigation items)
- **Spacing between touch targets:** `8px` minimum to prevent accidental activation
- **Form input minimum height:** `44px` on mobile, `32px` on desktop
- **Navigation item minimum padding:** `12px 16px` on mobile, `8px 12px` on desktop

### Collapsing Strategy

- **Navigation:** Collapses into hamburger menu below `768px` breakpoint; items stack vertically in overlay
- **Hero Sections:** Text scales down, image positioning shifts to center-align below `768px`
- **Multi-column Grids:** Reduce from 3 columns to 2 at `1024px`, to 1 at `768px`
- **Container Padding:** `40px` desktop → `32px` tablet large → `24px` tablet → `16px` mobile
- **Typography Scaling:** Headlines reduce by 2–4px per step down breakpoints; body text remains at least `15px`
- **Cards & Containers:** Full-width below `768px` with `16px` margins; fixed width above
- **Hero Padding:** `72px 56px` desktop → `52px 40px` tablet → `40px 24px` mobile

## 9. Agent Prompt Guide

### Quick Color Reference

- **Primary CTA / Buttons:** Primary Blue (`#0057FF`)
- **Backgrounds / Surfaces:** White (`#FFFFFF`)
- **Text / Content:** Dark Gray (`#191919`)
- **Hero Sections:** Burgundy Red (`#8B1C1C`–`#A61F1F`)
- **Accent Flourishes:** Gold (`#FFEEAA`)
- **Secondary Info:** Medium Gray (`#696969`)
- **Borders / Dividers:** Light Gray (`#E8E8E8`)
- **Secondary Buttons:** Light Blue Background (`#E0EAFF`) with Blue text (`#0057FF`)
- **Error / Warnings:** Error Red (`#D00D00`)

### Iteration Guide

1. **Start with a white background and dark gray text (`#191919`); contrast is primary.** Do not default to pure black unless maximum emphasis is required.

2. **Apply the primary blue (`#0057FF`) to exactly one focal CTA per section.** Secondary actions use the light blue secondary button style or text-only links.

3. **Use burgundy hero sections (`#8B1C1C`–`#A61F1F`) as full-width narrative breaks,** never partial containers. Pair with white or cream text.

4. **Set typography at `14px` for buttons, `15px` for body, `12px` for navigation/metadata.** Maintain weight hierarchy: `600` for buttons, `400` for secondary, `700` for headlines.

5. **Space major sections with `72px–80px` vertical padding;** minor subsections with `32px–40px`. Never go below `20px` for meaningful visual separation.

6. **Apply subtle borders (`1px solid #E8E8E8`) to card edges, not shadows, for bright backgrounds.** Reserve shadows (`0 2px 8px rgba(0, 0, 0, 0.04)` minimum) for hover states and floating elements.

7. **Use the gold accent (`#FFEEAA`) as a rare decorative flourish** in hero typography or luxury details—never as a background or primary element.

8. **Ensure all form inputs have bottom borders only (`1px solid #E8E8E8`)** with focus state changing to blue (`#0057FF`). Never use rounded inputs in this system.

9. **Maintain left alignment for all body copy.** Center only headlines in hero sections or decorative blocks; right-align only for specific compositional intent.

10. **Collapse navigation to hamburger at `768px` breakpoint; reduce hero padding to `40px 24px` at mobile.** Cards stack to single column below `768px`. Preserve minimum `44px` touch targets on all interactive elements.