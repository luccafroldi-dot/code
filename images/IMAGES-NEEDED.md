# Images Needed

Replace the CSS/emoji placeholders in the HTML files with these real image files.
Save all images in this `images/` folder at the sizes noted.

## Required Images

| Filename              | Used on         | Recommended size     | Description                            |
|-----------------------|-----------------|----------------------|----------------------------------------|
| `logo.png`            | All pages (header + footer) | 400×120px min | Your brand logo (transparent PNG) |
| `favicon.png`         | All pages       | 32×32 or 64×64px     | Small logo for browser tab             |
| `og-image.jpg`        | All pages (OG tags) | 1200×630px       | Social share preview image             |
| `hero-bg.jpg`         | index.html hero | 1920×1080px min      | Hero background — dogs being groomed   |
| `services/grooming.jpg`  | index.html   | 800×600px            | Dog being groomed                      |
| `services/teeth.jpg`  | index.html      | 800×600px            | Dental cleaning service                |
| `services/daycare.jpg`| index.html      | 800×600px            | Dogs playing at daycare                |
| `services/boarding.jpg`| index.html     | 800×600px            | Comfortable boarding suite             |
| `gallery-1.jpg` … `gallery-6.jpg` | index.html | 800×800px each | Groomed dogs (before/after, portraits) |
| `boarding-dogs.jpg`   | boarding.html   | 800×1000px           | Happy dogs at boarding facility        |
| `daycare.jpg`         | boarding.html   | 800×1000px           | Dogs at daycare playing                |
| `about-team.jpg`      | about.html      | 800×1000px           | Your grooming team                     |
| `about-salon.jpg`     | about.html      | 800×800px            | Interior of the salon                  |

## How to Add the Logo

In each HTML file, find this comment block in the `<header>` section:

```html
<!-- REPLACE the logo-text block below with your actual logo:
     <img src="images/logo.png" alt="Pups N Cuts Spa Grooming & Day Care Logo"> -->
<div class="logo-text">
  <span class="ln">PUPS 'N' CUTS</span>
  <span class="lt">Spa Grooming &amp; Day Care</span>
</div>
```

Delete the `<div class="logo-text">...</div>` block and uncomment the `<img>` tag.
Do the same in the footer of each page.

## How to Add the Hero Image

In `index.html`, find:

```html
<!-- REPLACE with your hero photo:
     <img class="hero-bg-img" src="images/hero-bg.jpg" alt="" role="presentation" loading="eager"> -->
```

Uncomment the `<img>` tag to add your hero photo. The CSS overlay will darken it automatically.

## Image Tips

- Use JPG for photos, PNG for logos/graphics with transparency
- Compress images before uploading (use tinypng.com or squoosh.app)
- Keep hero/OG images under 500KB for fast loading
- Gallery images can be 400–600KB each
