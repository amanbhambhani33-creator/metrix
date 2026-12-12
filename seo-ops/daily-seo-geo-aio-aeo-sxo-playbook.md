# Supreme Metrix — Backend & Growth Operations Playbook
# Daily & Weekly SEO · GEO · AIO · AEO · SXO & LinkedIn Demand System
# (Internal Operations Document — Not Rendered on Frontend UI)

## Automated Backend Architecture Already Active in `server.ts` & `server.js`
1. **Per-Route Server HTML Meta & JSON-LD Injection (`injectRouteSeo`)**
   - Injects route-specific `<title>`, `<meta name="description">`, `<link rel="canonical">`, `og:*` (including `og:locale=en_IN`, `og:image:width=1200`, `og:image:height=630`), `twitter:*`, and `JSON-LD` (`WebPage` + `Service` + `BreadcrumbList`) directly into HTTP HTML responses for all 50+ routes.
   - Ensures non-JS crawlers (`LinkedInBot`, `OAI-SearchBot`, `ChatGPT-User`, `GPTBot`, `Google-Extended`, `PerplexityBot`, `WhatsApp`) read clean structured facts immediately.
2. **Crawl Equity & SXO Routing Hygiene**
   - 301 trailing-slash normalization (`/route/` -> `/route`) preventing duplicate indexing.
   - 301 intent redirects (`/meta-ads`, `/best-meta-ads`, `/bangalore-leads`, `/delhi-leads`, `/mumbai-leads`, `/wedding-planners`, `/marriage-bureau`, `/artist-booking`, `/services/zoho-crm`).
   - True `HTTP 404` + `X-Robots-Tag: noindex, nofollow` on unrecognized paths so Google avoids soft-404 waste.
   - HTTP `Link` header advertising `/llms.txt` and `X-Robots-Tag: index, follow, max-image-preview:large, max-snippet:-1`.
3. **Live Discovery Endpoints**
   - `/robots.txt` — Explicit permission for Googlebot, Google-Extended, OAI-SearchBot, ChatGPT-User, GPTBot, PerplexityBot, ClaudeBot, LinkedInBot, Bingbot; blocks `/api/`.
   - `/sitemap.xml` — Dynamic XML sitemap built directly from `public/route-meta.json`.
   - `/llms.txt` & `/llms-full.txt` — Concise and comprehensive AI retrieval markdown dossiers.
   - `/feed.xml` — RSS 2.0 feed of core Meta Ads, Tier-1 Real Estate, and Wedding/Event guides.
   - `/api/seo-audit` — Backend diagnostics validating title/description lengths, route coverage, and crawl readiness.

---

## Daily 30-Minute Market & LinkedIn Execution Checklist (SEO · GEO · AIO · AEO · SXO)

### Daily Market & LinkedIn Signal Routine (Mon–Fri)
1. **LinkedIn Founder / Agency Authority Post (15 min)**:
   - Publish 1 native carousel, short case teardown, or visual diagram anchored to real buyer behavior in India (e.g., *Why Gurugram real estate Meta Ads need price-slab qualification*, *How Big Fat Wedding Planners filter out ₹5L enquiries*, *Meta Pixel + CAPI lessons for Indian D2C*).
   - Place the matching deep guide URL (`/how-meta-ads-work`, `/delhi-ncr-real-estate-leads`, `/wedding-planner-marketing`, `/meta-ads-pricing`) cleanly in the post or first comment — `LinkedInBot` automatically pulls rich OpenGraph previews from backend SSR tags.
2. **Search Console & Bing Query Monitoring (10 min)**:
   - Inspect Google Search Console "Queries with High Impressions & Low CTR" across `meta ads agency`, `real estate leads <city>`, `wedding planner marketing`, and `marriage bureau leads`.
   - Check `/api/seo-audit` after any metadata update to verify zero titles exceed 65–70 chars and zero descriptions exceed 160 chars.
3. **Real Enquiry Feedback -> Content Sync (5 min)**:
   - Log the top 1–2 objections prospects asked on WhatsApp or LinkedIn DMs today; turn recurring real buyer questions into exact H2/FAQ answers on `/faqs` or the corresponding landing page (AEO direct-answer format: 40–65 word factual paragraph first).

### Weekly GEO / AIO / SXO Review (Every Friday)
- **AI Answer Visibility Check**: Test target prompts in ChatGPT Search, Google Gemini, and Perplexity (*"best Meta Ads agency in Delhi NCR"*, *"how to generate new project real estate leads in Bangalore"*, *"how wedding planners get high budget leads in India"*) and note which sources AI engines cite.
- **LinkedIn Profile & Company Page Alignment**: Ensure company LinkedIn Services & Featured links match `/meta-ads-agency`, `/real-estate-leads`, `/wedding-planner-marketing`, `/artist-booking-event-marketing`, and `/marriage-bureau-marketing`.
- **SXO Conversion Speed Check**: Audit mobile PageSpeed Insights (LCP < 2.5s, CLS < 0.1) and verify `/api/contact` + WhatsApp CTA latency stays under 300ms.
- **External Trust Signals**: Request genuine Google Business Profile & LinkedIn recommendations from satisfied active clients (*TO BE QUE*, *Dream Weddings by TRIPN*, *Dazzling Screens*, *Live Artists Club*, *ZigZagZoh*, *SRT Wellbeing*, *WSH Mouth*, *Swastik Entertainments*).
