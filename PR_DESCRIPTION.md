## Responsive food ordering site with CSS Grid and Flexbox

### What changed
- **Flexbox header/nav**: logo + cart/menu actions on one row; nav drops below on phones and becomes an inline row from 768px; category chips are a flex row (scrolls on phones, wraps from 576px)
- **CSS Grid restaurant listing**: 11 restaurant cards in a fluid `auto-fill / minmax()` grid with fluid `gap`; dish grid 1 -> 2 -> 4 columns
- **Mobile-first media queries** (36em / 48em / 64em) and **container queries** (`@container card`) so cards adapt to their own width
- Hover lift/zoom effects inside `@media (hover: hover)`; `prefers-reduced-motion` respected
- Small JS: nav toggle, category filter, demo cart counter (ARIA states and live regions)

### Testing
- [x] 360, 430, 768, 1024, 1280, 1920px viewports (touch emulation for phones/tablet): no horizontal scroll
- [x] Grid columns, nav mode and container-query layout verified per viewport (see `TESTING.md`)
- [x] Keyboard/touch interaction tests, no console errors
- [ ] Real-device or DevTools screenshots attached (add below)

### Screenshots
Attach mobile / tablet / desktop screenshots from the PDF report.
