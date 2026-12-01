# Cross-Device Testing — FoodieHub (Lab Experiment 3)

Tested with headless Chrome (Playwright) using device-style viewports with touch/mobile emulation, plus a scripted interaction test. Physical-device testing was not available in the build environment; repeat in Chrome DevTools → Device Toolbar (or on real phones) and add screenshots to the report.

## Layout results
| Device / viewport | Restaurant grid columns | Dish grid columns | Navigation | Featured card layout (container query) | Other cards | Horizontal scroll |
|---|---|---|---|---|---|---|
| Mobile (360x740) | 1 | 1 | Menu button | column | column | none |
| Large phone (430x932) | 1 | 1 | Menu button | column | column | none |
| Tablet (768x1024) | 2 | 2 | Inline links | row | column | none |
| Small laptop (1024x768) | 3 | 4 | Inline links | row | column | none |
| Laptop (1280x800) | 4 | 4 | Inline links | row | column | none |
| Desktop (1920x1080) | 4 | 4 | Inline links | row | column | none |

- **Breakpoints (mobile-first, `min-width`)**: 36em (576px), 48em (768px), 64em (1024px).
- **Fluid grid**: from 768px, `repeat(auto-fill, minmax(min(100%, 16.5rem), 1fr))` — column count adapts to available width (2 at 768px, 3 at 1024px, 4 at 1280px+).
- **Container query**: the featured first card spans two columns; because each card is a size container, `@container card (min-width: 26rem)` switches that card to a horizontal layout while its neighbours stay vertical.
- 11 cards + one double-width card = 12 grid cells, so rows fill evenly at 2, 3 and 4 columns.

## Interaction tests (360x740, touch)
| Test | Result |
|---|---|
| Nav hidden on load, opens on tap of Menu, `aria-expanded=true` | pass |
| Escape closes the menu and returns focus to the toggle | pass |
| Category filter: Indian → 3 restaurants; Desserts → 1 restaurant | pass |
| Add to cart: counter and live status update | pass |
| Console / page errors | none |
| Touch targets (links/buttons) smaller than 24px | 0 on every viewport |
