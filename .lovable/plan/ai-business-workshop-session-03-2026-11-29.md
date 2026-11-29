# AI Business Workshop — Session 03

## Goal
Build a complete, mobile-first event page that explains the hands-on workshop and sends every registration action to WhatsApp. No payment, booking database, invented testimonials, or fake host portrait.

## Page sections
1. Sticky responsive navigation with section links, a mobile menu, and a visible registration action.
2. High-impact event hero with campaign line, workshop promise, date/time/location/fee, and primary/secondary calls to action.
3. Three business concepts (clothing, skincare, AI agency), clearly stating that attendees choose one idea to build live.
4. Six learning-outcome cards and an idea-to-marketing progression.
5. Grouped AI toolkit, practical prompt-engineering example, and four-stage workshop experience.
6. Host introduction using supplied text only, audience categories, event details, and a directions link for Okiro in Shankar Nagar without inventing a street address.
7. WhatsApp registration panel with fee/event details, a scannable QR code for the same registration URL, and a direct secondary link.
8. Expandable FAQ and a compact footer with anchor links and final campaign CTA.

## Component structure
Keep the experience on `/` and compose focused page sections with reusable section headings, registration links, business-concept cards, learning cards, and FAQ rows. Keep shared registration URL/message in one source so buttons and QR cannot drift apart. Use the existing icon and design-system components where appropriate.

## Visual system
Use the requested charcoal/black backgrounds, coral-red accent, white primary text, muted gray copy, and fine dark borders as semantic OKLCH tokens in `src/styles.css`. Load Space Grotesk for headings and Inter for body copy. Use oversized editorial type, restrained red lighting, generous spacing, crisp borders, selective premium cards, and relevant custom imagery for business concepts; do not generate a host photograph. Keep motion subtle and respect reduced-motion preferences.

## Registration interactions
All registration CTAs open the same WhatsApp URL in a new tab/application with the supplied prefilled message. The QR encodes that exact URL; the secondary WhatsApp text link is also clickable. Mobile navigation opens and closes accessibly, section links scroll to their sections, and FAQs expand and collapse. No false confirmation or payment flow.

## Technical and validation
Set page-specific title, description, Open Graph title/description/type, and Twitter card metadata on `/`. Use semantic HTML, accessible controls, responsive layouts, and optimized images. Validate desktop and the supplied 390px mobile viewport, inspect the rendered page, verify every CTA target and message, decode/compare the QR destination, exercise the mobile menu and FAQ, and run the relevant route test plus available build diagnostics.
