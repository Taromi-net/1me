# Project Plan

## Work packages

1. **Discovery and audit** — inspect the existing profile route, content, assets, metadata, project seed records and deployment constraints.
2. **Static architecture** — create an isolated, dependency-free static site with a repeatable Node build and local checks.
3. **Creative direction** — establish visual tokens, responsive layout, typography, motion and a distinctive hero.
4. **Content and case studies** — present only supported capabilities and projects; avoid invented outcomes and sensitive personal details.
5. **3D experience** — reuse the existing DBR1 asset only with attribution and confirmed redistribution permission; lazy-load it after explicit activation.
6. **SEO and accessibility** — canonical/hreflang, social metadata, Person structured data, semantic HTML, keyboard support, contrast and reduced motion.
7. **Quality assurance** — run static checks, link checks, browser review, mobile review, Lighthouse and accessibility tests.
8. **Delivery** — document static hosting and prepare deployment without changing production routing.

## Acceptance gates

- Static output builds without Flask or database services.
- Both language pages contain crawlable content and correct metadata.
- No missing local assets or dead controls.
- No age, birth date, phone number or home address is published.
- 3D assets are not downloaded before user activation.
- Reduced-motion users receive a calm experience.
- No production deployment, DNS change or routing change occurs without explicit approval.

## Current priority

Complete the independent static project and run the checks that can be executed in the available environment. Browser-based visual and performance verification remains a separate required gate.
