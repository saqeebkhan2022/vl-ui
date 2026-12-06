# Victory Line public website — V8.1 integration

Next.js App Router website based on the supplied website.zip. Original MarketHero, MarketCanvas, ticker, logo, navigation styling and core registration flow retained. Public content refers to the existing Victory Line site and its published policies. Policy routes render local copies of the published policy text, use page-specific metadata, and are included in the sitemap; they do not redirect or load policy content from the source site at runtime. Policy artwork is an original local SVG; these pages do not load remote images. Existing logo is local. New content is English; original locale support remains for existing translated components. Verify regulatory name, licence, fees and broker claims before launch. No paid plan checkout or fabricated testimonials added.

## Run
Copy .env.example to .env.local and configure backend and site URLs. Run npm install, npm run dev. For deployment npm run build and npm start. Set WEB_ORIGINS on V8.1 backend to include the public website origin. API_INTERNAL_URL is server-side, NEXT_PUBLIC_API_URL is the browser-visible HTTPS API root including /api. Set SITE_URL to the final canonical origin. Do not use localhost URLs in production. No DB schema changes required.

## Integration
GET /api/articles, /articles/featured, /articles/:slug, /articles/:slug/image; GET /api/careers, /careers/:id; POST /api/careers/:id/apply (JSON base64 PDF, max 5 MB); GET /api/brokers and /api/webinars. Career applicants appear in V8.1 dashboard. Article HTML sanitized again at render time. Article and job detail metadata, JSON-LD, canonical links and dynamic sitemap. Search and filters operate on public lists returned by API. Featured list max six. Public broker selection uses enabled broker records, approval email remains backend controlled. Registration OTP and agreement are still demo functionality in V8.1 backend; do not enable for real clients without production verification and approved legal documents. Resume scanning and anti-spam controls should be reviewed before launch.

Production build, browser and live API tests require installed dependencies and running backend. No environment secrets included.

## V9.2 homepage redesign
Replaces app/page.jsx and Footer.jsx with the screenshot-inspired sections. Local WebP illustrations are cropped from the supplied screenshots; replace with original assets when available. Testimonials section uses descriptive copy instead of unverified attributed quotes. Market panel uses existing quote API (no invented history chart). Legal policy routes render the locally stored text from the current policy pages. Social links and certificate require environment configuration. Contact and licence information supplied by user; confirm before launch.
# vl-ui
