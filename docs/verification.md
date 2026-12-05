# Website verification

## About Us centered introduction — September 26

- Removed the family/team photo placeholder and its caption. Centered the introductory heading, copy, buttons, and company facts, with responsive wrapping. The story section retains its client work photo. Updated project notes so a team portrait is no longer requested.
- `npm run check`: 36 files, zero errors, warnings, or hints. `npm run build`: all 13 pages generated. `git diff --check` passes.
- Visually inspected 1440px desktop, 768px tablet, 390px phone, and 320px narrow-phone screenshots. All have centered intro content without horizontal page or heading overflow; About Us contains no remaining image placeholders.
- Get to Know Us reaches the story below the sticky header, and Explore Our Services opens the Services page. Homepage also loads. Reduced motion keeps the introduction visible. Browser console and runtime error checks are clean; test browser closed.

Homepage checked locally on September 24, 2026; About Us, Our Work, Contact, Services overview, individual service pages, and navigation checked September 25, 2026.

- `npm run check`: 0 errors, 0 warnings, 0 hints.
- `npm run build`: successful static build with 13 pages: homepage, About Us, Our Work, Contact, Services overview, seven individual service pages, and custom 404 page. Sitemap and 31 optimized images generated.
- `npx wrangler deploy --dry-run --outdir /tmp/flores-worker-dry-run`: successful static-asset bundle validation; no publication.
- Browser layout checks at 320, 390, 768, and 1440 pixels: no page-level horizontal overflow.
- All homepage anchor targets exist. All loaded image sources resolved successfully.
- Mobile menu: expanded state, section navigation, closing after navigation, Escape, and focus return checked.
- Hero controls: active photo and pressed-state updates checked.
- Service carousel: next button advances the scroll position on desktop and phone; previous button enables after advancing.
- Before-and-after section: three cards (one authentic front-yard collage and two explicitly labeled placeholders). Desktop range updates the visible split and accessible value with arrow keys and real pointer dragging. The original collage opens in a dialog; Escape closes it, restores focus, and releases the page scroll lock.
- Tablet and phone: Before/After buttons update the image and pressed state. Project navigation moves through all three cards, updates the count, and disables previous/next at the ends. Layouts checked at 320, 390, 768, and 1440px without page overflow; placeholder artwork and captions fit on the smallest screen.
- Scroll reveals and layout below the fold visually reviewed.
- Latest visual updates checked at desktop and phone sizes: the supplied hedge-trimming photo is first in the four-photo hero, and the header uses the transparent logo adaptation. The latest production build includes both changes.
- Motion update: real five-second hero advance, explicit pause/resume, and off-screen timer suspension verified in the browser. Services advance by one card, reverse at the end, and pause on focus; phone steps use the responsive 18px gap correctly.
- Browser-emulated reduced motion: hero and services remain stationary for longer than an autoplay interval, manual service navigation works, automatic-play controls are hidden, hero zoom is disabled, and reveal content remains visible.
- Hover pause and restart on pointer exit verified with real browser pointer events. Updated controls fit at 320px and 390px without horizontal page overflow; the next service card remains visible at the edge during scrolling.
- Comparison reduced-motion check: Before/After switching remains functional with the transition reduced to 0.01ms; the selected photo and project position stay unchanged after more than five seconds. Browser error log was empty.
- Contact links point to the business’s phone, SMS, and email destinations; no calls, messages, or emails were sent during verification.

## Services overview — September 25

- `npm run check`: 15 files, 0 errors, 0 warnings, 0 hints. Static build includes `/services/index.html`; the sitemap includes `/services/`.
- Browser views at 320, 390, 768, and 1440px: no horizontal page overflow. Hero badge and placeholder text fit; tablet previews and phone disclosure content visually checked.
- Services page main content contains no `img` or `video` elements. Shared header/footer retain the approved logo. All project photography uses explicitly labeled placeholders.
- Desktop pointer selection and phone keyboard selection open the chosen native disclosure and update the desktop preview. Direct links to Landscaping, Seasonal Cleanup, and Snow Plowing open the matching service below the sticky header.
- Reduced motion: disclosure animation is disabled, reveals remain visible, and service links still open the matching entry.
- All local fragment links on the Services page resolve. One H1, Services navigation current-page state, and page-specific title/description/canonical are present.
- Integration check: mobile Services → Home → homepage Lawn Care link → Services → About anchor all resolve correctly and close the mobile menu. Homepage hero still advances from slide 0 to slide 1 after five seconds; all seven service cards remain present.
- No browser errors or Vite error overlay detected. No external calls, texts, or emails were sent.

## Individual service pages — September 25

- `npm run check`: 18 files, 0 errors, 0 warnings, 0 hints. Static build generates all seven service routes.
- Each service page checked in a browser at 320, 390, 768, 1024, and 1440px: no page-level horizontal overflow or overflowing H1. Desktop, tablet, and phone screenshots visually reviewed.
- All seven pages have one H1, unique title/description, a matching canonical URL, three FAQs, and two labeled photo placeholders. No photos or videos were added to their main content; shared logos remain.
- Internal route and fragment links across the homepage, overview, and seven service pages resolve correctly.
- Desktop service dropdown: pointer opening, navigation to Landscaping, ArrowDown focus, Escape closure/focus return, and current-page marking checked. Our Services remains a direct link to the overview.
- Hover enhancement: real pointer movement opens the desktop dropdown, keeps it open over its links, and closes it after leaving. Escape dismisses it; keyboard focus keeps the panel open when the pointer leaves. Phone disclosure click-to-open/click-to-close behavior remains functional. Check and build pass with the enhancement.
- Phone menu: expandable service list, two-stage Escape behavior/focus return, scrolling within a 320×568 viewport, and closure after navigation checked. Navigation to Snow Plowing, Trimming, and the Services overview verified.
- Overview Lawn Care link opens its standalone page. The homepage's seven service cards and footer links point to the individual pages.
- FAQ pointer and Enter-key toggles checked. Opening a second FAQ closes the first.
- Reduced-motion emulation: all reveal content remains visible. Normal-motion scroll reveals, placeholder layouts, and estimate sections visually reviewed.
- Homepage regression: hero advances from slide 0 to slide 1 after five seconds; all seven service links remain present. No browser errors detected.
- No calls, texts, emails, or Cloudflare publication performed during verification.

## About Us — September 25

- `npm run check`: 19 files, 0 errors, 0 warnings, 0 hints. Static build generates `/about/index.html`; sitemap includes `/about/`.
- Browser checks at 320, 390, 768, 1024, and 1440px: no horizontal page or heading overflow. Both placeholder captions fit within their photo slots. Desktop, tablet, and phone screenshots visually reviewed.
- Main content contains two descriptive photo placeholders and no images or videos. Shared header/footer logos remain.
- Header and footer About links, plus the homepage introduction CTA, point to `/about/`. All internal routes and fragment links across the 10 public content pages resolve correctly. The original homepage `#about` section remains intact.
- One H1, page-specific title/description/canonical, and About Us current-page navigation state verified.
- Get to Know Us scrolls to the story section below the sticky header. Mobile Home → About navigation resolves, closes the menu, and marks About Us current.
- Normal-motion scroll reveals visually reviewed. With reduced motion enabled, all content remains visible and the layout stays within the viewport.
- Company facts were checked against the [current Flores site](https://www.flores-landscaping-llc.com/): family ownership, 20+ years of experience, licensing/insurance, residential/commercial work, and the four listed service areas. No founder names, founding year, awards, or timeline were invented.
- Contact links retain the existing phone, SMS, and email destinations. No calls, texts, or emails were sent. Browser error log was empty.

## Our Work — September 25

- `npm run check`: 23 files, 0 errors, 0 warnings, 0 hints. Static build generates `/our-work/index.html`; sitemap includes `/our-work/`.
- Browser checks at 320, 360, 390, 768, 1024, and 1440px: no page-level horizontal overflow or overflowing headings. Estimate phone number fits. Desktop, tablet, and phone screenshots visually reviewed.
- Three interactive comparison placeholders and six labeled gallery photo slots; no images or videos in the page's main content. Shared logos remain.
- Desktop range responds to ArrowRight and real pointer dragging, updating both the visible split and accessible percentage. Phone Before/After controls update the view and pressed state. Previous/next controls advance through all three previews, update the count, and disable at the ends.
- Gallery service filters show matching cards and update the live result count and pressed states. Garden Beds shows two slots, Lawn Care and Trimming show one each, and All Work restores six. Keyboard Enter activates the focused filter.
- All internal routes and fragment links across the 11 public content pages resolve. One H1, page-specific canonical, and Our Work current-page navigation state verified. The homepage retains its original comparison section.
- Mobile Home → Our Work navigation resolves, closes the menu, and marks Our Work current. Browser error log was empty.
- Reduced-motion emulation keeps every reveal visible. Comparisons do not auto-advance. No calls, texts, emails, or deployment were performed during verification.

## Contact — September 25

- `npm run check`: 29 files, 0 errors, 0 warnings, 0 hints. Static build generates `/contact/index.html` and includes the route in the sitemap.
- `npm test`: all 22 tests pass. The contact endpoint is tested with simulated providers for validation, request origin, unsupported methods/content types, payload limits, throttling, expired/mismatched challenges, provider rejection/timeouts, missing send confirmation, retry idempotency, and success. No external email is sent by the tests.
- Browser checks at 320, 360, 390, 768, 1024, and 1440px show no page, field, or heading overflow. Desktop, tablet, and phone layouts visually inspected. Main content has one labeled photo placeholder and no images or videos.
- Browser-only provider mocks verify invalid-form constraints, actual submit-button activation, locked fields/button during sending, duplicate-submit suppression, failure messages, preservation of entered details, stable request ID on retry, and clearing only after confirmed success. All mocks are removed on navigation; no test behavior is included in production code.
- Cloudflare dry-run succeeds with the static assets binding and contact rate limiter. The real local Wrangler runtime serves Contact/About successfully, preserves the custom 404, returns JSON for `/api/contact`, and returns 503 for unconfigured submissions. No publication performed.
- All internal routes/fragments across the 12 public pages resolve. Header/footer/estimate links reach Contact; service links preselect the matching service. The form anchor lands below the sticky header. Mobile Our Work → Contact navigation closes the menu and marks Contact current.
- FAQ pointer and Enter-key controls work; opening a second answer closes the first. Reduced motion keeps all reveal content visible. Browser error log is empty after the checks.
- Sender, recipient, Resend key, and Turnstile keys remain unset. The form shows an honest availability notice and disables sending while retaining direct contact links. Setup is documented in `docs/contact-setup.md`.

Real Resend inbox delivery, a production Turnstile challenge, production domain configuration, and live Cloudflare deployment still require configured accounts and launch verification. They have not been performed.

## Client photo review and placement — September 25

- All 83 photos in six client batches were visually reviewed, with enlarged paired sheets for likely transformations. The catalog accounts for every source file, project grouping, duplicate, reserved alternative, uncertainty, and selected placement in `docs/photo-review/`.
- Selected 37 unique source photos: 12 comparison images, nine gallery photos, and 16 other page placements. The two original front-yard images replace their existing collage; resized existing images were not re-imported. Distinct responsive variants use one source file.
- SHA-256 verification confirms all 83 Desktop originals are unchanged. All 37 web copies are uniquely sourced, correctly oriented, limited to a 2,200-pixel edge, and free of embedded EXIF/XMP/IPTC metadata. The public build contains no review catalog or original Desktop files.
- `npm run check`: 32 files, 0 errors, warnings, or hints. `npm run build`: 13 static pages; responsive WebP images and full-view images generated successfully. Full-view images are capped at a 1,600-pixel longest edge; gallery cards do not upscale the smaller brick-building photo.
- Visually inspected desktop and phone homepage comparisons, desktop/phone Our Work, desktop Services, and desktop/tablet/phone Lawn Care. All ten interior routes were checked at 320px: no page overflow and no broken images after decoding. Our Work was also checked at 390, 768 and 1440px; Lawn Care at 390, 768 and 1440px.
- Desktop comparison ArrowRight changes 50 to 51 and announces “Before 51%, after 49%.” Phone Before/After buttons change the visible photo and pressed state; homepage Next advances the count to 02 / 03. Tablet keeps the compact buttons and hides the slider.
- Gallery Lawn Care filter shows three matching photos; All Work restores all nine. Desktop comparison viewer loads both complete images. Phone gallery viewer loads one complete image without horizontal overflow. Escape dismisses the dialog, unlocks page scrolling, and returns focus to the opener. Browser error log is empty.
- Client photo selection leaves the approved hero and other existing homepage sections intact. No videos added. Family/team portrait, snow images and unmatched detail slots remain explicit placeholders. Uncertain and preparation-to-finish sequences are documented rather than labeled as confirmed untouched before/after pairs.
- Contact integrations, secrets, deployment configuration and backend behavior are unchanged. No emails, account activation, or Cloudflare publication performed.
- Final reduced-motion check: homepage project content remains visible, with no overflow. Local `/api/contact` still returns `available: false` and a null Turnstile site key. Test browser closed after verification.

## Supporting service photos — September 25

- Filled the lower photo slots on Sod Installation (`IMG_1852.jpeg`, ground preparation), Spring & Fall Cleanup (`IMG_8369.jpeg`, tidy planted stone bed), and Trimming (`IMG_7612.jpeg`, shaped shrubs). These are standalone supporting photos; all existing before-and-after sections remain unchanged.
- Verified the three originals against their inventory SHA-256 checksums. Web copies are correctly oriented, limited to a 2,200-pixel edge, and free of EXIF/XMP/IPTC metadata. The review catalog now records 40 unique selected sources; original files are untouched.
- `npm run check`: 32 files, 0 errors, warnings, or hints. `npm run build`: 13 static pages, with responsive WebP generation successful. `git diff --check` passes.
- All three lower images load at 1440×1000 desktop and 390×844 phone sizes, with no remaining placeholder in those slots or horizontal page overflow. All six screenshots visually inspected for crops and layout. Browser error log is empty and the test browser was closed.
- Snow Plowing keeps its two photo placeholders pending client photos. Contact integrations and Cloudflare deployment remain deferred.

## Homepage Lawn Care card photo — September 25

- Replaced the homepage Lawn Care service-card photo with the separately supplied `IMG_8128.jpeg`. The web copy is 2200×1530 with embedded metadata removed; the original is untouched and its checksum is recorded in `docs/image-sources.json`. Updated alt text and bottom-aligned the card crop to retain the lawn.
- `npm run check`: 32 files, no errors, warnings, or hints. `npm run build`: all 13 pages generated, including the optimized 64 kB WebP card image.
- Verified the image loads and visually inspected its crop at 1440×1000 and 390×844. No horizontal page overflow or browser errors. Paused the carousel for the phone inspection and closed both test browser sessions afterward.

## Footer design credit — September 25

- Added “A design by Bryan Develops” to the shared footer, using the existing footer red accent for the linked name. The destination is exactly the supplied `https://bryandevolves.com`; hover and keyboard focus underline the link.
- Check and build pass with zero diagnostics. All 12 content pages include the credit; the standalone 404 has no shared footer. Desktop (1440×1000) and phone (390×844) screenshots visually inspected, with no horizontal overflow or browser errors. The link destination was inspected without opening the external site. Test browser closed.

## Our Work videos — September 25

- Reviewed three frames from each of the eight client clips and generated original-frame posters. Added a separate video section below the photo gallery, with four initial cards and View more/Show fewer controls for all eight. Existing photos and comparisons are unchanged.
- Prepared 720×1280 H.264 MP4 copies with perceptual HDR-to-SDR conversion, original AAC audio, and fast-start metadata. Files range from 1.33 to 4.81 MB (24.95 MB total), each below the 25 MiB static-asset limit. Every source checksum matches the untouched Desktop original. All eight complete outputs decode, preserve duration within 0.1 seconds, and match their built copies byte-for-byte. Source mapping and encoding settings are recorded in `docs/video-sources.json`.
- `npm run check`: 35 files, zero errors, warnings, or hints. `npm run build`: all 13 pages and optimized posters generated. `git diff --check` passes. No runtime video library, hosting account, or backend change is required.
- All eight videos reach readyState 4 and advance playback time without media errors in the browser. A real mobile Play-button click also advances playback with original audio enabled. Initial requests contain no video files and the player has no source until a clip is selected. Closing pauses/unloads the video, removes the body scroll lock, and returns focus to its card.
- Desktop (1440px), tablet (768px), phone (390px), and narrow-phone (320px) layouts have no horizontal page overflow. Desktop, tablet, phone, and both player layouts visually inspected. The full portrait frame is retained in the player; only thumbnail cards crop their previews. Reduced-motion mode keeps content visible.
- View more changes 4 to 8 cards, updates the expanded state/count, and focuses the first newly revealed link; Show fewer restores four. Photo filters still show three Lawn Care photos and restore all nine. The comparison viewer still loads both photos, and ArrowRight advances the comparison slider from 50 to 51. No-JavaScript markup retains all eight direct video links. No browser runtime errors detected; automated click checks waited for scroll reveals to settle.

## Client-selected homepage comparison — September 26

- Replaced only the third homepage pair with the exact Batch 3 photos requested by the client: IMG_7992 (overgrown deck shrubs) and IMG_8008 (finished stone bed). Reused the existing `backyard.jpg` after image without importing a duplicate. The former front-garden pair remains reserved in the photo catalog; the first two homepage pairs and Our Work comparisons are unchanged.
- Both Desktop originals match their inventory SHA-256 checksums. The new before copy is correctly oriented, 1650×2200, and stripped of embedded metadata. The review catalog and placement manifest record the swap.
- `npm run check`: 35 files, zero errors, warnings, or hints. `npm run build`: all 13 pages generated successfully.
- Visually inspected desktop (1440×1000) and phone (390×844) crops. Both images load, with no horizontal page overflow. Desktop ArrowRight updates the comparison to “Before 51%, after 49%.” Phone Before/After controls show the corresponding photo and pressed state, with the third project count at 03 / 03.
- The phone full-photo viewer loads both complete frames; Escape closes it, unlocks scrolling, and returns focus to the opener. No browser runtime errors; test browser closed.

## Services hero finished mulch photo — September 26

- Replaced the Services overview hero (IMG_8285, confirmed by the client as before mulch) with the supplied completed view IMG_8291. Updated alt text and the review catalog; retained the previous source as a reserved before photo.
- Verified the original against its inventory SHA-256 checksum. Prepared a correctly oriented 2200×1650 web copy without embedded EXIF/XMP/IPTC metadata; the Desktop original is untouched.
- `npm run check`: 35 files, zero errors, warnings, or hints. `npm run build`: all 13 pages built successfully. `git diff --check` passes.
- Visually inspected the new hero at 1440×1000 and 390×844. The responsive image loads at both sizes, the finished beds remain visible, and there is no horizontal page overflow or browser runtime error. Test browser closed.

## Sod and seasonal cleanup overview photos — September 26

- Filled the Services overview previews for 04 Sod Installation and 05 Spring & Fall Cleanup on desktop and in the mobile accordion. Reused the completed sod photo already on the homepage and the finished spring-bed photo IMG_5292 already on the cleanup page. No duplicate image files imported; source records describe both uses.
- `npm run check`: 35 files, zero errors, warnings, or hints. `npm run build`: 13 pages generated successfully. `git diff --check` passes.
- Real accordion clicks select the matching desktop preview. All four desktop (1440×1000) and phone (390×844) screenshots visually inspected; both photos load, fit their slots, and show no page overflow. Snow Plowing is the only remaining Services overview photo placeholder.
- Audited both services across the site: their homepage cards load, and both standalone service pages load their hero and lower detail photos with zero placeholders or phone overflow. Related-service links have intentional icon cards, not empty image slots. Browser runtime error log is empty; test browser closed.

## Contact completed mulch photo — September 26

- Replaced the lower Contact service-area photo with the explicitly supplied IMG_8289, reusing `garden-work-in-progress.jpg` already used on About. Applied a Contact-only lower crop and descriptive alt text to emphasize the fresh mulch and plants. About retains its existing photo and crop; no duplicate image file imported.
- Verified the supplied Desktop original against its recorded SHA-256 checksum. The former IMG_8281 is now marked as a client-confirmed before photo and reserved in the catalog. There are 39 currently selected unique batch photos.
- `npm run check`: 35 files, zero errors, warnings, or hints. `npm run build`: all 13 pages built. `git diff --check` passes.
- Desktop (1440×1000) and phone (390×844) crops visually inspected. The new responsive image loads at both sizes with no horizontal page overflow or browser runtime errors. Test browser closed. Form and email integration behavior are unchanged.

## Client-selected Lawn Care overview photo — September 26

- Replaced only the Services overview's 01 Lawn Care preview with the explicitly supplied Batch 6 IMG_8445. Desktop and mobile use the same asset and a crop focused on the mowing stripes. The original camera tilt is preserved; homepage and standalone Lawn Care photos are unchanged.
- Source SHA-256 matches the inventory. The new web copy is correctly oriented at 1650×2200, with embedded metadata stripped. The Desktop original is untouched, and IMG_1915 is reserved in the catalog as the former preview.
- `npm run check`: 35 files, zero errors, warnings, or hints. `npm run build`: 13 pages generated successfully. `git diff --check` passes.
- Desktop (1440×1000) and mobile (390×844) screenshots visually inspected. The correct image loads in both previews, without horizontal page overflow or browser runtime errors. Test browser closed.

## Complete Our Work gallery — September 26

- Added all 83 client batch photos plus the separate IMG_8128: 84 unique gallery sources and assets. All original SHA-256 checksums match. Reused 47 existing assets and prepared 37 additional web copies; original files are untouched. Three reused WebP files had EXIF/XMP chunks removed losslessly, with identical decoded pixels.
- The responsive masonry gallery retains full image proportions, with 12 finished photos initially visible, View all/Show fewer controls, service filters and Before/In progress labels. Large caption boxes were removed. The photo viewer now has previous/next buttons and keyboard arrows through the active filter, including photos beyond the collapsed preview.
- Our Work has nine reviewed comparisons: the original three plus six behind a native expandable control. All 18 comparison images decode. The added desktop slider responds to ArrowRight (50 → 51 with the correct accessible value); phone After controls update their pressed state and displayed photo. The comparison viewer loads both complete frames and hides gallery navigation. Homepage pair definitions are unchanged.
- Browser verified all 84 expanded gallery images load, with no overlapping cards or horizontal overflow. Desktop 1440px, tablet 768px, phone 390px, and narrow phone 320px layouts pass geometry checks; desktop, tablet, phone, and extra comparison screenshots were visually inspected. The phone also fits all 84 expanded photos and the 30 Before/In progress images.
- Filters return 16 Lawn Care, 31 Landscaping, 37 Garden Beds and 30 Before/In progress photos. Changing filters restores the 12-photo preview. A real phone Show fewer click restores 12 photos, scrolls back to the filters and focuses the active filter. Gallery viewer navigation advances to 2 / 84 in All work and 2 / 16 in Lawn care; Escape closes, unlocks scrolling and returns focus to the opener.
- All eight existing video cards remain available; View more shows all eight. A real phone video-card click reaches readyState 4 and advances playback. Closing unloads the video and releases the scroll lock. Browser runtime error log is empty; the verification browser was closed.
- `npm run check`: 36 files, zero errors, warnings or hints. `npm run build`: all 13 pages generated. Built HTML retains all 84 direct photo links and unhidden gallery cards for the no-JavaScript fallback; every full-image target exists. All 604 public images are free of embedded EXIF/XMP/IPTC data, no built file exceeds 25 MiB, and no private review files are published. `git diff --check` passes.
