# Photography and media

The generated assets use the built-in ImageGen tool through the imagegen skill. Files are under `public/images`. Each generated photograph is an illustrative demo asset pending approval for live retail. The reference image guided composition and never supplies storefront pixels. The original generated PNGs remain in the imagegen output directory.

| ID | WebP path | Dimensions | Use |
| --- | --- | --- | --- |
| H01 | `hero/hero-backdrop.webp` | 1920 × 1080 | Hero scenery. Desktop also uses 960 × 540. Mobile uses 640 × 360. |
| H02 | `hero/hero-giftbox.webp` | 1600 × 1200 | Lossless WebP with genuine alpha. Desktop sizes are 920 × 690, 720 × 540 and 640 × 480. Mobile uses 540 × 405 or 384 × 288 below 430 CSS px. |
| P01 | `products/alphonso.webp` | 1200 × 900 | Alphonso product card and product gallery. 640 × 480 variant. |
| P02 | `products/kesar.webp` | 1200 × 900 | Kesar product card and product gallery. 640 × 480 variant. |
| P03 | `products/banganapalli.webp` | 1200 × 900 | Banganapalli product card and product gallery. 640 × 480 variant. |
| S01 | `story/mango-crate.webp` | 1440 × 960 | Homepage editorial panel and story page. 640 × 427 variant. |
| S02 | `story/packaging-detail.webp` | 1200 × 900 | Packaging concept and secondary product gallery photo. 640 × 480 variant. |

## Optional assets

Two H03 foreground takes were generated and reviewed. Their edges had a visible glow outside the main cutout, so the hero uses H01 and H02. H04 was unnecessary with the stacked mobile layout and the responsive H01 crop. The closing CTA uses CSS in place of optional C01. A social share image (O01) can be configured after the public domain is approved.

## Full generation prompts

### H01

> High-end Indian mango food photography; photorealistic, authentic textured fruit skin if present, warm ripe mango tones, gentle warm directional daylight from upper right, natural wood, subtle linen and rich evergreen leaves where appropriate, premium editorial still life, realistic scale, restrained contrast. No people, lettering, watermark, labels, logos, UI, badges or oversaturation. Use case photorealistic-natural. Generate H01 only, a wide 16:9 empty editorial studio environment. A deep nearly black evergreen studio backdrop, dark matte photographic shadows with very subtle softly defocused mango foliage hanging at upper far right, left 46% stays uninterrupted, visually quiet very dark evergreen. Warm morning daylight catches softly wrinkled tan linen draped low only along bottom edge and bottom right, surface recedes to a dark forest-green space. Elevated three quarter still-life angle. Understated, dramatic yet natural. Absolutely no boxes, no fruit, no vessels, no characters or words. Asset only.

### H02

> High-end Indian mango food photography; photorealistic, authentic textured fruit skin if present, warm ripe mango tones, gentle warm directional daylight from upper right, natural wood, subtle linen and rich evergreen leaves where appropriate, premium editorial still life, realistic scale, restrained contrast. No people, lettering, watermark, labels, logos, UI, badges or oversaturation. Use case product-mockup. H02 only. Isolated entire open premium rigid gift box, landscape 4:3 image. Dark evergreen matte tactile unbranded board, four to five ripe golden Alphonso-style mangoes full size in light beige paper shred, subtle small green mango leaves among the fruit. Elevated front-left three-quarter view (see front face and right side), tall opened attached lid behind fruit, fruit brightly lit in gently warm upper-right morning light, box still very dark green. Object large with narrow safety margin, all edges fully visible, centered. TRUE TRANSPARENT ALPHA background, no independent floor or backdrop, no base plane, no checkerboard art, no words. Input backdrop is guidance for angle, color and light only. Export the box alone.

### P01

> High-end Indian mango food photography; photorealistic, authentic textured fruit skin if present, warm ripe mango tones, gentle warm directional daylight from upper right, natural wood, subtle linen and rich evergreen leaves where appropriate, premium editorial still life, realistic scale, restrained contrast. No people, lettering, watermark, labels, logos, UI, badges or oversaturation. Use case product-mockup. P01 only, 4:3 product catalog photo. Four small ripe Alphonso-style golden mangoes in a shallow round natural woven wicker basket, with two dark green mango leaves. Fine natural pores and authentic golden-yellow skin. Warm light oatmeal linen background and tabletop, subtle out of focus fabric behind, upper right directional daylight. A close camera at a 25-degree downward three-quarter angle, basket centered horizontally and vertically, fill about 85% of frame width, complete basket and fruit visible with consistent margins. Clean uncluttered luxury grocery ecommerce catalogue photo, no hands no brands.

### P02

> High-end Indian mango food photography; photorealistic, authentic textured fruit skin if present, warm ripe mango tones, gentle warm directional daylight from upper right, natural wood, subtle linen and rich evergreen leaves where appropriate, premium editorial still life, realistic scale, restrained contrast. No people, lettering, watermark, labels, logos, UI, badges or oversaturation. Use case product-mockup. P02 only, 4:3 product catalog photo. Four ripe Kesar-style mangoes (golden saffron with clear green shoulders and one subtle warm red blush) in a shallow round natural woven wicker basket, two dark green mango leaves. Fine natural skin pores. Warm light oatmeal linen background and tabletop, subtle out of focus fabric behind, upper right directional daylight. A close camera at a 25-degree downward three-quarter angle, basket centered horizontally and vertically, fill about 85% of frame width, complete basket and fruit visible with consistent margins. Clean uncluttered luxury grocery ecommerce catalogue photo, no hands no brands.

### P03

> High-end Indian mango food photography; photorealistic, authentic textured fruit skin if present, warm ripe mango tones, gentle warm directional daylight from upper right, natural wood, subtle linen and rich evergreen leaves where appropriate, premium editorial still life, realistic scale, restrained contrast. No people, lettering, watermark, labels, logos, UI, badges or oversaturation. Use case product-mockup. P03 only, 4:3 product catalog photo. Three to four large distinctively elongated smooth ripe yellow Banganapalli-style mangoes in a shallow round natural woven wicker basket with two dark green mango leaves. Fine natural skin pores. Warm light oatmeal linen background and tabletop, subtle out of focus fabric behind, upper right directional daylight. A close camera at a 25-degree downward three-quarter angle, basket centered horizontally and vertically, fill about 85% of frame width, complete basket and fruit visible with consistent margins. Clean uncluttered luxury grocery ecommerce catalogue photo, no hands no brands.

### S01

> High-end Indian mango food photography; photorealistic, authentic textured fruit skin if present, warm ripe mango tones, gentle warm directional daylight from upper right, natural wood, subtle linen and rich evergreen leaves where appropriate, premium editorial still life, realistic scale, restrained contrast. No people, lettering, watermark, labels, logos, UI, badges or oversaturation. Use case photorealistic-natural. S01 only, 3:2 landscape premium editorial photograph of golden ripe Indian mangoes in an unbranded beautiful rustic wooden shallow slatted crate on natural tan linen, leaves tuck between fruit, sunlit green mango foliage entering at top left, partial single mango outside crate at lower right. Natural morning upper-right directional daylight and raking shadows, close three-quarter view, subject center-left with some breathing room, softly blurred earth and green backdrop. Authentic understated editorial styling, wood completely blank.

### S02

> High-end Indian mango food photography; photorealistic, authentic textured fruit skin if present, warm ripe mango tones, gentle warm directional daylight from upper right, natural wood, subtle linen and rich evergreen leaves where appropriate, premium editorial still life, realistic scale, restrained contrast. No people, lettering, watermark, labels, logos, UI, badges or oversaturation. Use case product-mockup. S02 only. 4:3 close three-quarter detail shot of a natural kraft mango box with protective folded paper dividers and golden mangoes, clean warm linen background, notebook-free, honey colored directional light. No hands, logos or markings. An illustrative contemporary packaging idea for a mango website.

### H03

> High-end Indian mango food photography; photorealistic, authentic textured fruit skin if present, warm ripe mango tones, gentle warm directional daylight from upper right, natural wood, subtle linen and rich evergreen leaves where appropriate, premium editorial still life, realistic scale, restrained contrast. No people, lettering, watermark, labels, logos, UI, badges or oversaturation. Use case product-mockup. H03 only. True transparent alpha isolated lower-right foreground accent single ripe large golden Indian mango with subtle rust blush and two attached dark green leaves, realistic photography and fine pores, relaxed diagonal position with leaves pointing right, three-quarter angle slightly above, warm highlights upper right. Entire subject including leaves inside frame with narrow safety margins, no background or floor, no props, no words, landscape 3:2.

### H03 retry

> High-end Indian mango food photography; photorealistic, authentic textured fruit skin if present, warm ripe mango tones, gentle warm directional daylight from upper right, natural wood, subtle linen and rich evergreen leaves where appropriate, premium editorial still life, realistic scale, restrained contrast. No people, lettering, watermark, labels, logos, UI, badges or oversaturation. H03 replacement. Precisely isolated single diagonally angled small ripe golden mango with a short stem and two slim olive-green leaves pointing right. Editorial three-quarter camera, lit gently from upper right. Hard, crisp, clean natural subject boundary. TRUE fully transparent empty outside the exact fruit and leaves silhouette. No halo, bloom, shadow, cast shadow, floor, environment, glow, reflection, color spill or other pixels outside the object. Complete subject and leaves inside frame. No typography. Landscape 3:2.

H02 used the generated H01 backdrop as a lighting and camera reference. H02 and both H03 attempts requested an alpha background using the tool’s transparency setting.

## Owner-supplied gallery

Owner JPEGs were oriented and resized to WebP. Photos are shown separately from the illustrative product photography, with descriptions limited to what is visible. The packaging page also uses the owner’s protective-sleeves photo. Original files in `Media` are preserved.

| Gallery image | Owner JPEG time |
| --- | --- |
| Golden mangoes | 9.44.40 PM (1) |
| Protective sleeves | 9.44.40 PM |
| Green and blush | 9.44.41 PM |
| Fruit and cartons | 9.44.43 PM (1) |
| Cartons lined up | 9.44.43 PM |
| Carton detail | 9.45.14 PM (1) |
| Stacked cartons | 9.45.14 PM |
| A closer look at the packing | 9.45.15 PM (1) |
| Mango cartons | 9.45.16 PM (1) |
| Mangoes laid out in rows | 9.58.28 PM |

| Gallery video | Owner MP4 time | Delivery |
| --- | --- | --- |
| Mangoes in rows | 9.45.14 PM | Silent 302 × 540 WebM with a frame poster |
| A closer look at the fruit | 9.56.37 PM | Silent 540 × 304 WebM with a frame poster |
| Packing the cartons | 9.57.39 PM | Silent 302 × 540 WebM with a frame poster |

Duplicate JPEG and MP4 files, promotional screenshots or graphics, and the unrelated portrait were left in the source folder. Videos are loaded only after the user opens playback and presses play.

## Brand, fonts and icons

The supplied [Vishnu Mangoes Premium Logo](<../public/images/Vishnu Mangoes Premium Logo.png>) appears in the header, footer and closing section. The website uses a 256 × 256 WebP of the original artwork and a matching 96 × 96 PNG for the browser icon. [Website logo](../public/images/vishnu-mangoes-logo.webp) · [Browser icon](../app/icon.png).

The typography uses a local Fraunces display cut and Manrope. The Fraunces files were derived from the Fontsource Latin standard instances, with the roman fixed at weight 600 and optical size 48, and the italic fixed at weight 540 and optical size 68. The italic subset covers the hero’s “summer.” accent. [Fraunces SIL Open Font License](../app/fonts/Fraunces-OFL.txt).

Manrope is self-hosted from Fontsource and distributed under the SIL Open Font License. Lucide supplies UI icons. Its package includes the upstream license.


## Theme and page transition artwork

These files are in `public/images`. The evening hero layers, route loader illustrations and sliced-mango light hero use the built-in imagegen tool. The light hero uses the supplied screenshot as art direction.

| File | Role | Export |
| --- | --- | --- |
| `hero/evening-backdrop.webp` | Dark hero stage | 1600 × 900, with a 640 × 360 phone version |
| `hero/evening-mangoes.webp` | Dark hero mangoes and ceramic platter | 840 × 560 lossless alpha, with 640 × 426 and 352 × 235 variants |
| `hero/sunlit-sliced-mangoes.webp` | Light hero with a crosshatched mango cheek and two whole mangoes | 1120 × 840, with 780 × 585 and 540 × 405 variants. Each retains the full 4:3 composition. |
| `transition/mango-tree.webp` | Tree illustration in the route loader | 240 × 240 with alpha |
| `transition/falling-mango.webp` | Mango sprite animated three times by CSS | 84 × 84 lossless alpha |

The browser preloads the selected hero subject on a homepage visit. Theme CSS displays each treatment independently. The loader artwork is requested when a page transition begins. Its visual satisfaction meter is a decorative animation.

### Sunlit sliced mangoes

> Use case photorealistic-natural. Original premium product photograph for the LIGHT homepage of an Indian mango shop. The supplied screenshot is mood and photographic subject guidance only. Create a landscape 4:3 FOOD PHOTO ONLY, without text, layout, or UI. Feature one exceptionally vivid, glossy, fully visible crosshatched mango cheek opened into a golden hedgehog of neat juicy cubes (dominant subject in the front lower middle of the image), two ripe Indian Alphonso-style yellow-orange whole mangoes with warm red blush behind it, dark green curved mango leaves. On a pale warm sandstone board on cream linen with an airy warm-ivory wall and soft sunlit leaf shadows, touches of out-of-focus green foliage at the top. Bright clear morning daylight, saturated true mango-gold flesh, realistic skin pores and subtle water droplets, premium macro food advertising with a believable natural texture. Keep the complete sliced cheek within the center 65 percent horizontally and center 75 percent vertically, comfortably away from all frame edges; mobile crops must preserve the complete cut face. Composition centered slightly right, ample breathing room, generous enough for a shallow mobile crop, photograph should fill the panel at desktop and feel like the fruit in the supplied reference. No gift box, basket, crate, people, words, QR code, logos, labels, buttons, graphic badges, typography, watermark or UI.

### Evening backdrop

> Use case photorealistic-natural. Empty luxury Indian mango food photography stage for an evening-themed website hero, ultra-wide landscape 16:9. The left 45% is mostly deep evergreen, dark and smooth with almost no detail for live ivory copy. On the right lush backlit real mango leaves hang from upper corners, vibrant warm yellow-green highlights with deep forest-green shadows, a soft streak of warm afternoon sunlight, and along bottom an old muted teak surface and casually folded neutral straw linen. Render a lively, premium yet natural photo stage with refined contrast and beautiful real leaf texture. Camera elevated still life three-quarter from front. Fruit and serving subject will be placed by the web design as a separate layer, so empty stage: no fruit, no vessel, no text, letters, logo, watermark, or UI.

### Evening mango still life

> Use case product-mockup. Photorealistic high-end Indian mango still-life isolated on a genuinely transparent alpha background. An abundant cluster of three perfectly ripe Alphonso-style mangoes, skins golden-orange with a hint of red blush and authentic pores, alongside a gorgeous fresh cubed bright yellow mango cheek, a small curved wedge and two rich green natural mango leaves, arranged naturally on a shallow dark-green artisan ceramic plate. This lively, large food subject should pop dramatically against an evergreen tabletop. Soft warm right-hand directional sunlight makes the juicy cubes exceptionally appetizing. Three-quarter camera from front and slightly above. Landscape 3:2, full compact composition centered, include entire plate and whole fruit and leaves fully within frame with safety margins. Keep real physically plausible illumination on the objects only; background and outside the plate are fully transparent, absolutely no backdrop, floor, halo, glow, independent cast shadow or checkerboard. No text, mark or label.

### Mango tree sprite

> Use case illustration-story. Single delightful upright Indian mango tree illustration for a small premium fruit storefront loading animation sprite on TRUE TRANSPARENT alpha background, 1:1 centered with generous margin. Graceful sturdy warm-brown tree trunk and clearly visible branching, a broad dome of expressive overlapping mango leaves, sage green with dark evergreen and warm sunlight accents. Three tiny golden mangoes may be tucked into canopy for botanical character but no floating or falling fruit; the loader will animate a separate sprite. Refined contemporary gouache painted botanical illustration, softly textured finish while retaining a clean strong silhouette and enough contrast when seen 130 pixels wide. Fill 83 percent of square frame, entire top and base visible, roots end as trunk at bottom, no landscape, soil, pot, horizon, shadow outside objects, halo, white-background pixels, checkerboard, text, logos or watermark. Genuine transparency around branches and tree.

### Falling mango sprite

> Use case illustration-story. One small ripe golden-orange Indian mango with very subtle sunset blush, a tiny brown stem and one slim curved deep-green attached leaf. Single premium fruit shop animation sprite for a mango dropping from a tree, isolated on genuine clean transparent alpha background. Bold simple recognizable asymmetrical realistic mango shape, refined painterly gouache botanical illustration with softly textured visual finish and vivid shiny gold center, clearly legible at icon size. Square centered image, complete fruit, tight clear silhouette, no additional fruit, no plate, no floor, no cast shadow, no backdrop, no halo or checkerboard, no text or logo.

## Live catalogue reference photographs

Catalogue photos are locally resized WebP reproductions of source photographs. The image records in [catalogue-photos.json](../lib/catalogue-photos.json) list each source, author and licence. The product pages credit the authors and indicate resizing and cropping. Share-alike image derivatives retain the listed image licence. The source photographs show representative fruit. They do not identify the owner’s current lot.

Cultivar labels were checked against the [APEDA mango profile](https://farmerconnect.apeda.gov.in/Home/Seasonfavorites?CropID=9) and [Indian Alphonso GI record](https://search.ipindia.gov.in/GIRPublicSearch/Application/Details/139). The reference photo of Ratnagiri Alphonso shows fruit before ripening. Kerala Happus and Malavi Mango keep the owner’s trade names and display Photo pending until the supplier images arrive.

## Transparent owner logo

The shared logo at [vishnu-mangoes-logo.webp](../public/images/vishnu-mangoes-logo.webp) and the [browser icon](../app/icon.png) use a transparent background. ImageGen edited the supplied raster with this prompt: “Remove only the white paper-like background around and between the logo elements to genuine transparent alpha, including the blank region inside the oval strokes. Preserve original color, original mango and leaves, shape, placement, outline and lettering verbatim. Keep the white Mangoes lettering on its orange ribbon fully opaque, and keep the shiny mango highlight.”
The owner-supplied portrait is `public/images/Owner.png`. The About section and owner profile use 640 px and 960 px WebP renditions in `public/images/story`, credited in-page as the portrait of Nanhe Lal Chaurasiya, owner of Vishnu Mangoes.
