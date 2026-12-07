# Old → new URLs

Every public page keeps **exactly the same path** as on the old WordPress site, so existing links, bookmarks
and search results keep working. The only change is the trailing slash: `/pricing/` now answers at `/pricing`
with a single permanent redirect (Vercel `cleanUrls` + `trailingSlash: false`).

| Old URL | New URL | How |
| --- | --- | --- |
| `/` | `/` | same |
| `/services/` | `/services` | same path |
| `/services/handyman-services/` | `/services/handyman-services` | same path |
| `/services/electrical-services/` | `/services/electrical-services` | same path |
| `/services/pat-testing/` | `/services/pat-testing` | same path |
| `/services/cctv-installation/` | `/services/cctv-installation` | same path |
| `/services/gardening/` | `/services/gardening` | same path |
| `/services/additional-services/` | `/services/additional-services` | same path |
| `/services/commercial-maintenance/` | `/services/commercial-maintenance` | same path |
| `/pricing/` | `/pricing` | same path |
| `/portfolio/` | `/portfolio` | same path |
| `/our-work/<project>/` (6 projects) | `/our-work/<project>` | same path |
| `/reviews/` | `/reviews` | same path |
| `/about-us/` | `/about-us` | same path |
| `/about-us/contact-us/` | `/about-us/contact-us` | same path |
| `/warranty/` | `/warranty` | same path |
| `/payments/` | `/payments` | same path |
| `/niftyops/` | `/niftyops` | same path |
| `/job-assistant/` | `/job-assistant` | same path |
| `/b2c-terms-conditions/`, `/b2b-terms-conditions/`, `/terms/`, `/privacy/`, `/cookie-policy-uk/` | same without the slash | same path |
| `/our-work/` (a 404 on the old site) | `/portfolio` | 301 |
| `/feed/`, `/comments/feed/` | `/` | 301 |
| `/wp-sitemap.xml` and its two child sitemaps | `/sitemap-index.xml` | 301 |
| `/home`, `/contact`, `/contact-us` | `/` or `/about-us/contact-us` | 301 (common guesses) |

The 301s live in `vercel.json` (Vercel), `public/_redirects` (Netlify / Cloudflare Pages) and as meta-refresh
stubs from `astro.config.mjs` for any other host.

**Not redirected on purpose:** `/wp-admin`, `/wp-login.php`, `/wp-json/*`, `?add-to-cart=` and WooCommerce
invoice payment links. Those belong to the WordPress install. See the go-live notes about keeping it reachable
for invoice payments.
