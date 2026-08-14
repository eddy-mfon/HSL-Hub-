# HSL Accelerator Dashboard — Design Direction

## Ground-truth reference
The attached dashboard reference is the source of truth for the visual language: a dark, high-contrast analytics shell with a near-black canvas, compact left navigation, rounded but restrained panels, bright warm accent data, and dense operational information. The HSL version adapts this structure from crypto finance into startup accelerator operations.

## Chosen direction: Editorial Operations Console

### Design Movement
Contemporary editorial dashboard design crossed with a private investment office console: quiet luxury, dense information, soft graphite surfaces, and selective warm signals.

### Core Principles
1. **Signal over spectacle:** use warm apricot for action and momentum, mint for healthy progress, and muted ink for the rest.
2. **Asymmetric utility:** a fixed navigation rail anchors the experience while the content grid shifts between wide operational views and narrow context cards.
3. **Paper-meets-screen texture:** use subtle grain, thin rules, and warm highlights to keep the UI tactile without becoming decorative.
4. **Progress is legible:** every card should explain what changed, what matters now, or what action comes next.

### Color Philosophy
The palette is built from near-black graphite and smoke, not pure black, so the interface feels premium rather than stark. Apricot orange is the ownable HSL signal: it marks movement, opportunity, and decisions. Sage mint communicates healthy execution. Sand and fog provide hierarchy without flattening the dark system into grey.

### Layout Paradigm
A persistent left rail and a content canvas with a staggered, editorial grid. The Overview page begins with a wide top band, a row of high-value metrics, and a split below: a broad cohort momentum chart to the left and a narrow priority column to the right. Secondary pages reuse the same shell but change their content rhythm rather than simply swapping cards.

### Signature Elements
- A small apricot HSL mark in a cream tile at the top of the rail.
- Hairline amber chart strokes and glowing dots for momentum.
- Compact status pills with plain language such as “On track”, “Needs review”, and “At risk”.

### Interaction Philosophy
Interactions should feel like operating a calm, capable internal tool. Navigation changes are immediate and clear, cards lift by 2–3px on hover, and actions use concise feedback. Filters and task checkboxes should update in place, with no disruptive page reloads.

### Animation
Use opacity and transform only. On initial load, stagger major sections by 40ms. Hover states use 160ms ease-out and a slight translateY(-2px). Chart dots can pulse subtly once, but no looping glow. Respect prefers-reduced-motion.

### Typography System
Use **Space Grotesk** for display labels and navigation, paired with **DM Sans** for dense body copy and data. Headings use a tight 1.05 line-height and medium-to-bold weights. Labels are uppercase with modest letter spacing. Numbers use tabular styling where possible.

### Brand Essence
HSL is the operating layer for ambitious founders and the people helping them turn momentum into durable companies. Personality: **decisive, warm, exacting**.

### Brand Voice
Headlines are direct and observant. CTAs are action verbs with context. Microcopy avoids empty enthusiasm and names the work.

Example lines:
- “Momentum is compounding across the cohort.”
- “Review the one decision that could unblock this week.”

### Wordmark & Logo
Use the generated geometric HSL mark: three interlocking angular forms suggesting a cohort, a rising trajectory, and a prism of insight. Pair it with a compact text wordmark in Space Grotesk rather than relying on a default logo font.

### Signature Brand Color
**HSL Apricot — #E98B58**, used sparingly for active states, chart lines, and meaningful calls to action.

## Implementation reminders
- Keep every page inside the same shell with persistent navigation.
- Prefer real-looking operational content over placeholders.
- Use the generated HSL mark and bespoke abstract assets in the UI; do not use generic stock imagery.
- Ask at every decision: “Does this reinforce or dilute the Editorial Operations Console?”
