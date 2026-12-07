import { IMAGES } from './siteData';

export interface SeoLandingPageContent {
  slug: string;
  path: string;
  title: string;
  categoryLabel: string;
  accentColor: string;
  seoTitle: string;
  seoDescription: string;
  h1Main: string;
  h1Highlight: string;
  heroIntro: string;
  aeoSummaryHeading: string;
  aeoSummaryAnswer: string;
  customerRealityHeading: string;
  customerRealityCopy: string;
  indianMarketNuance: string;
  executionPillars: Array<{
    step: string;
    heading: string;
    detail: string;
  }>;
  aeoQuestions: Array<{
    question: string;
    answer: string;
  }>;
  image: string;
  imageAlt: string;
  formDefaultService: string;
  relatedLinks: Array<{
    label: string;
    path: string;
  }>;
}

export const SEO_LANDING_PAGES: Record<string, SeoLandingPageContent> = {
  'meta-ads-agency': {
    slug: 'meta-ads-agency',
    path: '/meta-ads-agency',
    title: 'Meta Ads Agency',
    categoryLabel: 'Meta Ads & Paid Social',
    accentColor: '#1838E8',
    seoTitle: 'Meta Ads Agency India — Facebook & Instagram Ads | Supreme Metrix',
    seoDescription:
      'Supreme Metrix is a Meta Ads agency helping Indian businesses grow with structured Facebook & Instagram advertising, conversion tracking, and qualified enquiries.',
    h1Main: 'META ADS AGENCY BUILT FOR',
    h1Highlight: 'REAL CUSTOMER ENQUIRIES.',
    heroIntro:
      'We plan, design, test, and optimize Facebook and Instagram campaigns around how Indian buyers actually decide—connecting ad clicks to landing pages, WhatsApp, and CRM sales follow-ups.',
    aeoSummaryHeading: 'What does a Meta Ads agency do for growing Indian businesses?',
    aeoSummaryAnswer:
      'A Meta Ads agency plans audience targeting, produces scroll-stopping static and Reels creatives, sets up Meta Pixel and Conversion API tracking, manages daily ad budgets, and optimizes campaigns toward qualified enquiries or online purchases rather than vanity clicks.',
    customerRealityHeading: 'Why generic boosted posts burn budget quickly',
    customerRealityCopy:
      'Tapping "Boost Post" pushes content to broad users optimized for likes rather than buying intent. At Supreme Metrix, every Meta campaign separates prospecting angles from retargeting sequences so your budget concentrates on buyers ready to speak with you or check out.',
    indianMarketNuance:
      'Across Delhi NCR, Mumbai, Bengaluru, Hyderabad, and emerging regional cities, mobile-first clarity, honest pricing cues, and instant WhatsApp continuity consistently lift enquiry conversion rates.',
    executionPillars: [
      {
        step: '01',
        heading: 'Audience & Buying-Trigger Mapping',
        detail:
          'Identifying core customer segments, price comfort, and purchase hesitations before building ad sets.',
      },
      {
        step: '02',
        heading: 'Creative Matrix & Reels Production Direction',
        detail:
          'Testing distinct static, carousel, and short-form video hooks so winning messages scale cleanly.',
      },
      {
        step: '03',
        heading: 'Meta Pixel & Conversion API Tracking',
        detail:
          'Clean server and browser event tracking so Meta optimizes around qualified leads and verified sales.',
      },
      {
        step: '04',
        heading: 'Landing Page & CRM Sync',
        detail:
          'Connecting ad traffic directly to mobile-fast websites, WhatsApp flows, and structured follow-up stages.',
      },
    ],
    aeoQuestions: [
      {
        question: 'How is Meta Ads management priced for small and mid-sized brands?',
        answer:
          'Campaign investment consists of your direct ad spend paid to Meta plus agency strategy, creative, and optimization management tailored to the scope of campaigns, creatives, and landing pages required.',
      },
      {
        question: 'Do Meta Ads work better with Instant Forms or a website?',
        answer:
          'Instant Forms with custom qualifying questions lower friction on mobile, while dedicated landing pages improve buyer education for higher-ticket real estate, weddings, and B2B services.',
      },
      {
        question: 'Can you guarantee a fixed cost per lead on Meta Ads?',
        answer:
          'No honest agency guarantees a fixed CPL because Meta auctions fluctuate by city competition, creative fatigue, and budget. Instead, we maintain transparent reporting and weekly quality optimization.',
      },
    ],
    image: IMAGES.heroStudio,
    imageAlt: 'Supreme Metrix Meta Ads strategy team collaborating in creative studio',
    formDefaultService: 'Meta Ads & Performance Marketing',
    relatedLinks: [
      { label: 'Meta Ads Management', path: '/meta-ads-management' },
      { label: 'Facebook Ads Agency', path: '/facebook-ads-agency' },
      { label: 'Instagram Ads Agency', path: '/instagram-ads-agency' },
      { label: 'View Client Portfolio', path: '/clients' },
    ],
  },

  'meta-ads-expert': {
    slug: 'meta-ads-expert',
    path: '/meta-ads-expert',
    title: 'Meta Ads Expert',
    categoryLabel: 'Specialist Media Buying',
    accentColor: '#8657E8',
    seoTitle: 'Meta Ads Expert India — Strategic Campaign Scaling | Supreme Metrix',
    seoDescription:
      'Work with a dedicated Meta Ads expert team at Supreme Metrix for structured ad account architecture, creative testing, and conversion tracking in India.',
    h1Main: 'DEDICATED META ADS EXPERTISE',
    h1Highlight: 'WITHOUT AGENCY BLOAT.',
    heroIntro:
      'Running profitable campaigns requires disciplined account structure, clear creative direction, and weekly data interpretation—not guesswork.',
    aeoSummaryHeading: 'When should a business hire a Meta Ads expert?',
    aeoSummaryAnswer:
      'Businesses should bring in a Meta Ads expert when ad costs keep climbing without qualified enquiries, pixel tracking looks unreliable, creatives fatigue quickly, or internal teams lack structured A/B testing discipline across Facebook and Instagram.',
    customerRealityHeading: 'Fixing broken ad accounts starts with diagnosis',
    customerRealityCopy:
      'We audit historical campaigns, audience overlaps, conversion events, and landing page drop-offs before launching refreshed creative angles—preventing unnecessary resets and protecting learning phase stability.',
    indianMarketNuance:
      'Whether scaling D2C apparel or generating Delhi NCR service leads, aligning creative tone with regional buying habits unlocks efficiency that generic templates miss.',
    executionPillars: [
      {
        step: '01',
        heading: 'Ad Account Audit & Structural Cleanup',
        detail:
          'Consolidating fragmented campaigns to exit the learning phase faster with cleaner auction signals.',
      },
      {
        step: '02',
        heading: 'Hook & Offer Testing Discipline',
        detail:
          'Isolating creative hypotheses—problem framing, social proof, or offer clarity—without muddying data.',
      },
      {
        step: '03',
        heading: 'Attribution & Conversion Signal Repair',
        detail:
          'Auditing Pixel, domain verification, and CRM lead feedback loops so algorithm signals stay accurate.',
      },
      {
        step: '04',
        heading: 'Transparent Weekly Optimization',
        detail:
          'Plain-English weekly reviews focused on enquiry quality, sales feedback, and budget efficiency.',
      },
    ],
    aeoQuestions: [
      {
        question: 'What is the first thing a Meta Ads expert checks in an existing account?',
        answer:
          'We verify conversion event accuracy, check campaign overlap and learning-limited ad sets, analyze creative fatigue metrics (frequency and hook rate), and review post-click lead quality.',
      },
      {
        question: 'How long does it take for a restructured Meta campaign to stabilize?',
        answer:
          'Meta campaigns typically require 7 to 14 days of consistent spend to gather initial conversion signals before iterative creative and audience scaling takes effect.',
      },
    ],
    image: IMAGES.heroStudio,
    imageAlt: 'Meta Ads media buyer analyzing campaign performance and creative testing',
    formDefaultService: 'Meta Ads & Performance Marketing',
    relatedLinks: [
      { label: 'Meta Ads Agency', path: '/meta-ads-agency' },
      { label: 'Performance Marketing', path: '/performance-marketing' },
      { label: 'Read FAQs', path: '/faqs' },
    ],
  },

  'facebook-ads-agency': {
    slug: 'facebook-ads-agency',
    path: '/facebook-ads-agency',
    title: 'Facebook Ads Agency',
    categoryLabel: 'Facebook Advertising India',
    accentColor: '#1838E8',
    seoTitle: 'Facebook Ads Agency India — Affordable Lead & Sales Ads | Supreme Metrix',
    seoDescription:
      'Facebook Ads agency in India building affordable, targeted lead generation, WhatsApp enquiry, and retail campaigns for growing businesses.',
    h1Main: 'FACEBOOK ADS THAT TURN',
    h1Highlight: 'LOCAL REACH INTO SALES.',
    heroIntro:
      'Facebook remains one of India’s strongest channels for family decision-makers, local homeowners, retail buyers, and regional B2B owners—when messaging speaks plainly.',
    aeoSummaryHeading: 'Are Facebook Ads still effective for businesses in India?',
    aeoSummaryAnswer:
      'Yes. Facebook Ads remain highly effective across India for real estate, local clinics, education, weddings, B2B equipment, and consumer brands—especially when combined with Click-to-WhatsApp ads and structured regional targeting.',
    customerRealityHeading: 'Reaching real family and business decision-makers',
    customerRealityCopy:
      'While younger audiences spend heavily on Instagram Reels, key household and business decision-makers across Tier-1 and Tier-2 India actively engage on Facebook Feeds and Marketplace placements.',
    indianMarketNuance:
      'Clear Hindi-English hybrid hooks or straightforward value propositions paired with trustworthy photography drive strong response across local radiuses.',
    executionPillars: [
      {
        step: '01',
        heading: 'City & Radius Catchment Targeting',
        detail:
          'Focused pin-code and city-corridor delivery around your actual serviceable geography.',
      },
      {
        step: '02',
        heading: 'Instant Forms & Click-to-WhatsApp Flows',
        detail:
          'Capturing verified mobile numbers and starting immediate WhatsApp conversations.',
      },
      {
        step: '03',
        heading: 'Lead Quality Pre-Screening',
        detail:
          'Adding clear service scope, starting pricing context, and custom questions to reduce casual clicks.',
      },
      {
        step: '04',
        heading: 'Retargeting Engaged Prospects',
        detail:
          'Following up with people who watched videos or opened forms so undecided buyers come back.',
      },
    ],
    aeoQuestions: [
      {
        question: 'Can small businesses run affordable Facebook Ads on a starter budget?',
        answer:
          'Yes. Tightening targeting to one flagship service and city zone helps smaller budgets achieve consistent enquiry flow without spreading ad spend too thinly.',
      },
      {
        question: 'Do you manage Click-to-WhatsApp Facebook Ads?',
        answer:
          'Yes. We design Click-to-WhatsApp creatives and automated greeting prompts so your sales desk gets structured details immediately.',
      },
    ],
    image: IMAGES.b2bFacility,
    imageAlt: 'Indian retail and B2B specialists structuring Facebook Ads lead campaigns',
    formDefaultService: 'Lead Generation',
    relatedLinks: [
      { label: 'Instagram Ads Agency', path: '/instagram-ads-agency' },
      { label: 'Lead Generation Services', path: '/lead-generation' },
      { label: 'Real Estate Meta Ads', path: '/real-estate-meta-ads' },
    ],
  },

  'instagram-ads-agency': {
    slug: 'instagram-ads-agency',
    path: '/instagram-ads-agency',
    title: 'Instagram Ads Agency',
    categoryLabel: 'Reels & Story Advertising',
    accentColor: '#FF6548',
    seoTitle: 'Instagram Ads Agency India — Reels, Stories & D2C Growth | Supreme Metrix',
    seoDescription:
      'Instagram Ads agency specializing in Reels storytelling, Story conversion ads, and D2C, wedding, fashion, and experience bookings across India.',
    h1Main: 'INSTAGRAM ADS DESIGNED TO',
    h1Highlight: 'STOP THE SCROLL & CONVERT.',
    heroIntro:
      'Instagram buyers make split-second trust judgements in Reels and Stories. We craft visual concepts and conversion paths built natively for mobile screens.',
    aeoSummaryHeading: 'How do Instagram Ads drive bookings and online sales?',
    aeoSummaryAnswer:
      'Instagram Ads reach high-intent mobile audiences through full-screen Reels, Stories, and curated carousels. When creatives open with a clear customer problem or visual experience in the first 3 seconds and link smoothly to mobile checkouts or WhatsApp, conversion rates climb.',
    customerRealityHeading: 'Native storytelling beats polished banner ads',
    customerRealityCopy:
      'Stiff corporate flyers get swiped past instantly on Instagram. Founder explanations, real venue walkthroughs, before-after demonstrations, and crisp lifestyle grids build familiarity before the tap.',
    indianMarketNuance:
      'In categories like fashion, weddings, private theatres, wellness, and urban real estate, prospects check your Instagram profile grid immediately after clicking an ad—meaning paid creatives and profile hygiene must align.',
    executionPillars: [
      {
        step: '01',
        heading: '3-Second Reels Hook Scripting',
        detail:
          'Opening vertical videos with clear visual movement and customer relevance right from frame one.',
      },
      {
        step: '02',
        heading: 'Story & Carousel Sequencing',
        detail:
          'Pairing discovery Reels with Story objection-busters and product catalog retargeting.',
      },
      {
        step: '03',
        heading: 'DM & WhatsApp Trigger Integration',
        detail:
          'Turning Instagram profile visits and story replies into structured sales enquiries.',
      },
      {
        step: '04',
        heading: 'Profile-to-Landing Consistency',
        detail:
          'Ensuring visuals, pricing expectations, and highlights match seamlessly across Instagram and web.',
      },
    ],
    aeoQuestions: [
      {
        question: 'Should we run Reels ads or static feed ads on Instagram?',
        answer:
          'We test both together. Reels typically expand cold reach and lower top-of-funnel attention cost, while crisp static posters and carousels frequently close high-intent retargeting audiences.',
      },
      {
        question: 'Which Indian industries convert best on Instagram Ads?',
        answer:
          'Fashion apparel, weddings, entertainment lounges, kids experiences, wellness D2C, and modern urban real estate perform strongly when creative authenticity is prioritized.',
      },
    ],
    image: IMAGES.privateTheatre,
    imageAlt: 'Vertical visual lifestyle setup designed for Instagram Reels and Stories advertising',
    formDefaultService: 'Meta Ads & Performance Marketing',
    relatedLinks: [
      { label: 'Fashion Marketing', path: '/fashion-marketing' },
      { label: 'Wedding Marketing', path: '/wedding-marketing' },
      { label: 'E-commerce Marketing', path: '/ecommerce-marketing' },
    ],
  },

  'performance-marketing': {
    slug: 'performance-marketing',
    path: '/performance-marketing',
    title: 'Performance Marketing',
    categoryLabel: 'Full-Funnel Acquisition',
    accentColor: '#1838E8',
    seoTitle: 'Performance Marketing Agency India — Full-Funnel Growth | Supreme Metrix',
    seoDescription:
      'Results-focused performance marketing agency in India aligning Meta Ads, landing pages, conversion tracking, and CRM follow-ups into one measurable growth system.',
    h1Main: 'PERFORMANCE MARKETING THAT',
    h1Highlight: 'CONNECTS ADS TO REVENUE.',
    heroIntro:
      'True performance marketing does not end at Cost Per Click or raw Cost Per Lead. We integrate media buying, landing UX, analytics, and sales follow-up discipline.',
    aeoSummaryHeading: 'What makes performance marketing different from traditional advertising?',
    aeoSummaryAnswer:
      'Performance marketing focuses on measurable business actions—verified enquiries, booked consultations, showroom visits, or online orders—by combining precise paid media targeting, conversion tracking, A/B testing, and continuous budget optimization toward downstream ROI.',
    customerRealityHeading: 'Fixing the gap between clicks and closed sales',
    customerRealityCopy:
      'Even strong ads underperform if landing pages load slowly or sales reps take hours to respond. That is why Supreme Metrix treats ads, web clarity, and CRM follow-up as one connected system.',
    indianMarketNuance:
      'Operating efficiently across Indian digital auctions requires disciplined creative testing, Cash-on-Delivery vs prepaid tracking for D2C, and speed-to-lead tracking for service industries.',
    executionPillars: [
      {
        step: '01',
        heading: 'M-E-T-R-I-X Funnel Architecture',
        detail:
          'Guiding buyers seamlessly through Market, Engage, Target, Retain, Influence, and eXpand stages.',
      },
      {
        step: '02',
        heading: 'Conversion-Ready Landing Experiences',
        detail:
          'Eliminating mobile friction, clarifying offer scope, and reinforcing trust before form submission.',
      },
      {
        step: '03',
        heading: 'Server & Browser Attribution Setup',
        detail:
          'Clean GA4, GTM, and Meta Conversion API instrumentation for reliable decision data.',
      },
      {
        step: '04',
        heading: 'Downstream CRM Feedback Loops',
        detail:
          'Measuring which campaigns generate actual booked appointments, site visits, or repeat orders.',
      },
    ],
    aeoQuestions: [
      {
        question: 'What metrics do you track in performance marketing?',
        answer:
          'Alongside Cost Per Enquiry or Cost Per Purchase, we monitor qualified lead rate, speed-to-contact, website bounce and conversion rates, and return on ad spend (ROAS) where checkout tracking applies.',
      },
      {
        question: 'Can you integrate performance marketing with our existing CRM?',
        answer:
          'Yes. We connect website forms and Meta Lead Ads directly to your CRM or WhatsApp workflow so sales teams see every lead with source attribution immediately.',
      },
    ],
    image: IMAGES.heroStudio,
    imageAlt: 'Performance marketing strategists aligning paid media with conversion analytics',
    formDefaultService: 'Complete Growth System',
    relatedLinks: [
      { label: 'Lead Generation', path: '/lead-generation' },
      { label: 'Meta Ads Management', path: '/meta-ads-management' },
      { label: 'CRM & Sales Automation', path: '/services/crm-sales-automation' },
    ],
  },

  'lead-generation': {
    slug: 'lead-generation',
    path: '/lead-generation',
    title: 'Lead Generation',
    categoryLabel: 'Qualified Buyer Enquiries',
    accentColor: '#699B24',
    seoTitle: 'Lead Generation Agency India — Qualified Customer Enquiries | Supreme Metrix',
    seoDescription:
      'Lead generation agency in India helping B2B, real estate, wedding, and service businesses capture higher-intent customer enquiries with CRM-ready qualification.',
    h1Main: 'QUALITY OVER VOLUME:',
    h1Highlight: 'QUALIFIED LEAD GENERATION.',
    heroIntro:
      'Flooding your sales team with unqualified numbers burns time and morale. We design lead generation funnels that screen intent early and route serious buyers fast.',
    aeoSummaryHeading: 'How can businesses improve lead quality from paid ads?',
    aeoSummaryAnswer:
      'Lead quality improves when ad copy clearly states location and starting scope, forms ask 2–3 relevant qualifying questions, landing pages set honest pricing expectations, and enquiries sync instantly into WhatsApp and CRM workflows for under-5-minute follow-ups.',
    customerRealityHeading: 'Cheap leads are expensive if nobody buys',
    customerRealityCopy:
      'Adding intentional friction—like city confirmation, budget range, or event date—slightly raises Cost Per Form Fill while dramatically boosting the ratio of real buyers who pick up and convert.',
    indianMarketNuance:
      'Indian customers respond best when they receive an immediate, polite WhatsApp confirmation summarizing their request before a sales representative calls.',
    executionPillars: [
      {
        step: '01',
        heading: 'Pre-Qualifying Creative Messaging',
        detail:
          'Communicating exact city serviceability, offer tier, and audience fit right inside the ad creative.',
      },
      {
        step: '02',
        heading: 'Custom Higher-Intent Forms',
        detail:
          'Replacing one-tap auto-fill traps with purposeful questions covering timeline, budget, and need.',
      },
      {
        step: '03',
        heading: 'Mobile Landing Pages & WhatsApp Triggers',
        detail:
          'Letting high-consideration buyers review visual proof before starting a direct conversation.',
      },
      {
        step: '04',
        heading: 'Lead Management & Follow-Up Discipline',
        detail:
          'Routing every enquiry into structured status stages so zero serious leads go stale.',
      },
    ],
    aeoQuestions: [
      {
        question: 'Why do so many Facebook leads fail to answer the phone?',
        answer:
          'Often because one-tap Instant Forms submit automatically without the prospect truly reading the offer, or because follow-up happens hours later when intent has cooled.',
      },
      {
        question: 'Which industries use Supreme Metrix lead generation systems?',
        answer:
          'Real estate developers and channel partners, wedding planners and venues, event production companies, private theatres, B2B industrial firms, and local consumer services.',
      },
    ],
    image: IMAGES.b2bFacility,
    imageAlt: 'Structured lead generation and sales pipeline team in modern office',
    formDefaultService: 'Lead Generation',
    relatedLinks: [
      { label: 'Real Estate Marketing', path: '/real-estate-marketing' },
      { label: 'Lead Management Systems', path: '/services/lead-management' },
      { label: 'View Client Portfolio', path: '/clients' },
    ],
  },

  'meta-ads-management': {
    slug: 'meta-ads-management',
    path: '/meta-ads-management',
    title: 'Meta Ads Management',
    categoryLabel: 'Ongoing Campaign Management',
    accentColor: '#1838E8',
    seoTitle: 'Meta Ads Management Services India — Daily Optimization | Supreme Metrix',
    seoDescription:
      'End-to-end Meta Ads management for Indian brands: campaign planning, creative testing, frequency control, Pixel hygiene, and weekly optimization reporting.',
    h1Main: 'DISCIPLINED DAILY',
    h1Highlight: 'META ADS MANAGEMENT.',
    heroIntro:
      'Setting ads live is day one—keeping cost per acquisition healthy over months takes consistent creative refreshment, budget pacing, and audience hygiene.',
    aeoSummaryHeading: 'What is included in ongoing Meta Ads management?',
    aeoSummaryAnswer:
      'Ongoing Meta Ads management includes campaign strategy, audience segmentation, weekly creative production and testing, budget allocation across prospecting and retargeting, Pixel and Conversion API monitoring, and plain-English performance reviews.',
    customerRealityHeading: 'Preventing creative fatigue before costs spike',
    customerRealityCopy:
      'Even strong ads lose efficiency as frequency rises. Our management cadence refreshes creative angles systematically before cost per enquiry drifts upward.',
    indianMarketNuance:
      'Seasonal shifts—Indian wedding calendars, festive sales, monsoon dips, and quarter-end real estate windows—require proactive pacing rather than "set and forget" automation.',
    executionPillars: [
      {
        step: '01',
        heading: 'Weekly Creative Refresh Pipeline',
        detail:
          'Launching new static, carousel, and Reels variations systematically ahead of audience fatigue.',
      },
      {
        step: '02',
        heading: 'Budget Reallocation by Funnel Stage',
        detail:
          'Balancing cold discovery spend with warm engagement and cart or form-abandonment retargeting.',
      },
      {
        step: '03',
        heading: 'Placement & Geographic Efficiency',
        detail:
          'Trimming underperforming placements and refining city-tier splits based on actual conversion quality.',
      },
      {
        step: '04',
        heading: 'Clean Executive Reporting',
        detail:
          'Focused summaries showing ad spend, leads or orders, creative winners, and next week’s action plan.',
      },
    ],
    aeoQuestions: [
      {
        question: 'Who owns the Meta Ad account and Pixel data?',
        answer:
          'You always retain 100% ownership of your Meta Business Manager, ad account, Pixel history, and creative assets. We work transparently inside your account.',
      },
      {
        question: 'How often are creatives updated under Meta Ads management?',
        answer:
          'Depending on ad spend and audience size, we test fresh creative angles every 2 to 4 weeks so campaigns sustain healthy click-through and conversion rates.',
      },
    ],
    image: IMAGES.heroStudio,
    imageAlt: 'Digital marketing managers reviewing Meta Ads dashboard and campaign metrics',
    formDefaultService: 'Meta Ads & Performance Marketing',
    relatedLinks: [
      { label: 'Meta Ads Agency', path: '/meta-ads-agency' },
      { label: 'Meta Ads Expert', path: '/meta-ads-expert' },
      { label: 'Pricing & Agency FAQs', path: '/faqs' },
    ],
  },

  'real-estate-marketing': {
    slug: 'real-estate-marketing',
    path: '/real-estate-marketing',
    title: 'Real Estate Marketing',
    categoryLabel: 'Property Growth Systems',
    accentColor: '#1838E8',
    seoTitle: 'Real Estate Digital Marketing Agency India | Supreme Metrix',
    seoDescription:
      'Real estate marketing agency helping builders, developers, and channel partners across Delhi NCR & India generate qualified property enquiries and site visits.',
    h1Main: 'REAL ESTATE MARKETING BUILT FOR',
    h1Highlight: 'QUALIFIED SITE VISITS.',
    heroIntro:
      'Property buyers spend weeks comparing micro-markets, developer credibility, pricing slabs, and commute trade-offs. Our campaigns match that buyer reality.',
    aeoSummaryHeading: 'How can real estate developers and channel partners generate qualified buyer leads?',
    aeoSummaryAnswer:
      'Real estate teams generate higher-quality enquiries by segmenting end-user families from investors, advertising clear starting ticket sizes and corridor connectivity, qualifying configuration preferences upfront, and syncing enquiries into a CRM for rapid WhatsApp and phone follow-up.',
    customerRealityHeading: 'Understanding the NCR & Metro homebuyer mindset',
    customerRealityCopy:
      'Whether a buyer is looking along Golf Course Road, Dwarka Expressway, Noida Expressway, or central redevelopment corridors, they evaluate trust, delivery record, and layout utility before booking a site visit.',
    indianMarketNuance:
      'We build campaigns tailored to luxury residential launches, premium family towers, SCO commercial pockets, and plotted developments across Delhi, Gurugram, Noida, Greater Noida, and pan-India metros.',
    executionPillars: [
      {
        step: '01',
        heading: 'Segment-Specific Campaign Architecture',
        detail:
          'Separating 3BHK/4BHK end-user family narratives from commercial and investment ROI messaging.',
      },
      {
        step: '02',
        heading: 'High-Trust Project Landing Pages',
        detail:
          'Mobile-fast project pages highlighting micro-market map cues, floor configurations, and clear enquiry CTAs.',
      },
      {
        step: '03',
        heading: 'Budget & Configuration Screening',
        detail:
          'Filtering curiosity leads upfront so inside sales teams prioritize reachable buyers matching ticket size.',
      },
      {
        step: '04',
        heading: 'Site-Visit CRM Pipeline Alignment',
        detail:
          'Connecting ad enquiries into structured follow-up alerts and weekend site-visit reminders.',
      },
    ],
    aeoQuestions: [
      {
        question: 'Do you work with both real estate builders and channel partners?',
        answer:
          'Yes. We structure exclusive project pipelines for developers as well as micro-market buyer campaigns for channel partners and real estate advisory teams.',
      },
      {
        question: 'Are the developers shown on your Clients page claiming affiliation?',
        answer:
          'No. Developers and projects highlighted under "Industries We Understand" on our Clients page are market reference benchmarks only—never falsely claimed as clients.',
      },
    ],
    image: IMAGES.realEstate,
    imageAlt: 'Modern luxury residential tower architecture in India',
    formDefaultService: 'Real Estate Marketing',
    relatedLinks: [
      { label: 'Real Estate Meta Ads', path: '/real-estate-meta-ads' },
      { label: 'Portals vs Meta Ads Guide', path: '/insights/property-portals-vs-facebook-instagram-ads' },
      { label: 'Explore Real Estate Showcase', path: '/clients#industries-we-understand' },
    ],
  },

  'real-estate-meta-ads': {
    slug: 'real-estate-meta-ads',
    path: '/real-estate-meta-ads',
    title: 'Real Estate Meta Ads',
    categoryLabel: 'Property Paid Social',
    accentColor: '#FF6548',
    seoTitle: 'Real Estate Meta Ads & Facebook Property Leads India | Supreme Metrix',
    seoDescription:
      'Targeted Meta Ads for real estate builders and brokers in India. Attract verified homebuyer and commercial investor enquiries without shared portal competition.',
    h1Main: 'REAL ESTATE META ADS FOR',
    h1Highlight: 'EXCLUSIVE BUYER PIPELINES.',
    heroIntro:
      'Unlike shared property portals where one buyer receives calls from a dozen competing brokers, Meta Ads build an exclusive enquiry pipeline directly for your brand.',
    aeoSummaryHeading: 'Why run Meta Ads for real estate projects instead of relying only on portals?',
    aeoSummaryAnswer:
      'Meta Ads give real estate developers and channel partners exclusive ownership of every lead, full visual storytelling via video walkthroughs and Reels, flexible daily budgets, and custom budget-qualification filters before an enquiry reaches your sales desk.',
    customerRealityHeading: 'Turning scroll attention into weekend walkthroughs',
    customerRealityCopy:
      'Clean architectural renders, commute reality maps, and clear price-band hooks attract serious buyers in specific NCR and metro pin-codes while screening out mismatched budgets.',
    indianMarketNuance:
      'Special Ad Category compliance and local pin-code clustering around corporate hubs, business parks, and affluent residential pockets keep real estate Meta Ads compliant and productive.',
    executionPillars: [
      {
        step: '01',
        heading: 'Meta Housing Compliance & Pin-Code Clustering',
        detail:
          'Structuring compliant campaigns focused on genuine regional buyer catchments and NRI pockets.',
      },
      {
        step: '02',
        heading: 'Video Tours, Aerial Maps & Spec Carousels',
        detail:
          'Highlighting connectivity, club density, and apartment layouts that answer key family questions.',
      },
      {
        step: '03',
        heading: 'Higher-Intent Qualification Forms',
        detail:
          'Screening ticket bracket, unit preference, and preferred callback slot inside the lead flow.',
      },
      {
        step: '04',
        heading: 'Instant WhatsApp Brochure & CRM Sync',
        detail:
          'Delivering project floor plans instantly on WhatsApp while alerting the assigned sales advisor.',
      },
    ],
    aeoQuestions: [
      {
        question: 'Can Meta Ads work for luxury residential projects in Gurugram or South Delhi?',
        answer:
          'Yes, provided creatives project architectural credibility, articulate clear ticket bands, and direct prospects to clean private enquiry experiences rather than generic discount hooks.',
      },
      {
        question: 'How do property portals compare against Meta Ads?',
        answer:
          'Portals capture immediate resale search demand, whereas Meta Ads build exclusive pipelines for launches, luxury residences, and commercial projects. Read our full comparison guide for details.',
      },
    ],
    image: IMAGES.realEstate,
    imageAlt: 'Luxury high-rise residential project exterior represented in Meta Ads campaigns',
    formDefaultService: 'Real Estate Marketing',
    relatedLinks: [
      { label: 'Real Estate Marketing', path: '/real-estate-marketing' },
      { label: 'Portals vs Meta Ads Guide', path: '/insights/property-portals-vs-facebook-instagram-ads' },
      { label: 'CRM & Sales Automation', path: '/services/crm-sales-automation' },
    ],
  },

  'wedding-marketing': {
    slug: 'wedding-marketing',
    path: '/wedding-marketing',
    title: 'Wedding Marketing',
    categoryLabel: 'Weddings & Luxury Celebrations',
    accentColor: '#FF6548',
    seoTitle: 'Wedding Marketing Agency India — Venues, Planners & Decor | Supreme Metrix',
    seoDescription:
      'Wedding marketing agency for luxury planners, destination venues, musicians, and hospitality brands across India. Capture qualified seasonal family enquiries.',
    h1Main: 'WEDDING MARKETING THAT WINS',
    h1Highlight: 'COUPLE INSPIRATION & FAMILY TRUST.',
    heroIntro:
      'From destination planners like Dream Weddings by TRIPN to live soulful musicians like Spiritual Melodies by Ankit, we understand how Indian families select wedding partners.',
    aeoSummaryHeading: 'How do Indian wedding brands attract higher-value client bookings online?',
    aeoSummaryAnswer:
      'Successful wedding brands win bookings by combining emotionally resonant Instagram Reels for couples with transparent guest capacity, hospitality scale, and date-qualification enquiry flows that reassure parents evaluating vendor credibility and budget fit.',
    customerRealityHeading: 'Balancing aesthetic inspiration with operational reassurance',
    customerRealityCopy:
      'Couples save decor reels months ahead of wedding dates, while decision-making families ask about logistics, guest capacity, catering coordination, and reliability.',
    indianMarketNuance:
      'Peak winter and summer muhurat windows demand early pipeline building 4 to 9 months before ceremony dates—plus targeted campaigns for intimate sangeets and destination buyouts.',
    executionPillars: [
      {
        step: '01',
        heading: 'Calendar-Ahead Seasonal Campaign Timing',
        detail:
          'Activating ad spend well ahead of peak seasonal booking cycles across Delhi NCR and destination markets.',
      },
      {
        step: '02',
        heading: 'Visual Storytelling on Instagram Reels',
        detail:
          'Showcasing real mandaps, live performances, hospitality details, and guest mood authentically.',
      },
      {
        step: '03',
        heading: 'Date & Guest-Count Pre-Qualification',
        detail:
          'Capturing wedding dates, venue city, guest scale, and service scope upfront inside enquiry forms.',
      },
      {
        step: '04',
        heading: 'WhatsApp Portfolio & Consultation Booking',
        detail:
          'Routing qualified families seamlessly to venue tours or planner discovery consultations.',
      },
    ],
    aeoQuestions: [
      {
        question: 'Can wedding marketing filter out low-budget enquiries?',
        answer:
          'Yes. Clear guest-count brackets, honest positioning visuals, and mandatory event-scale questions keep enquiry quality aligned with your pricing tier.',
      },
      {
        question: 'Which wedding categories does Supreme Metrix serve?',
        answer:
          'Luxury wedding planners, banquet halls and farmhouses, destination hospitality resorts, wedding entertainment and live music artists, and bridal couture brands.',
      },
    ],
    image: IMAGES.weddingVenue,
    imageAlt: 'Illuminated Indian wedding courtyard decor and floral mandap setup',
    formDefaultService: 'Event & Wedding Marketing',
    relatedLinks: [
      { label: 'Event Marketing', path: '/event-marketing' },
      { label: 'Clients Portfolio (Weddings)', path: '/clients' },
      { label: 'Wedding Lead Generation Service', path: '/services/wedding-lead-generation' },
    ],
  },

  'event-marketing': {
    slug: 'event-marketing',
    path: '/event-marketing',
    title: 'Event Marketing',
    categoryLabel: 'Events, Venues & Experiences',
    accentColor: '#8657E8',
    seoTitle: 'Event Marketing Agency India — Bookings & Registrations | Supreme Metrix',
    seoDescription:
      'Event marketing agency driving slot bookings, live event turnout, artist enquiries, and ticket registrations for entertainment, LED production, and venues across India.',
    h1Main: 'EVENT MARKETING BUILT FOR',
    h1Highlight: 'STEADY BOOKINGS & PACKED ROOMS.',
    heroIntro:
      'Whether filling daily celebration slots for private screening lounges, promoting live entertainment brands, or booking corporate summits, we engineer urgency and local discovery.',
    aeoSummaryHeading: 'How does digital marketing drive consistent bookings for event and entertainment brands?',
    aeoSummaryAnswer:
      'Event and entertainment brands generate steady bookings through occasion-segmented Meta Ads (birthdays, corporate galas, proposals, live shows), hyper-local city radius targeting, transparent package landing pages, and automated WhatsApp booking confirmations.',
    customerRealityHeading: 'Matching the creative hook to the exact occasion',
    customerRealityCopy:
      'Someone planning a surprise anniversary searches differently than a corporate event head sourcing live artists or LED stage production. Separating creative hooks lifts response immediately.',
    indianMarketNuance:
      'Partnering with entertainment and experiential brands including Dazzling Screens, Live Artists Club, ZigZagZoh, and Swastik Entertainments keeps our playbooks grounded in real buyer behavior.',
    executionPillars: [
      {
        step: '01',
        heading: 'Occasion-Based Campaign Segmentation',
        detail:
          'Separate creatives for private celebrations, family entertainment days, live shows, and B2B stage bookings.',
      },
      {
        step: '02',
        heading: 'Hyper-Local Metro Catchment Ads',
        detail:
          'Targeting active social audiences within practical travel radiuses of your venue or event city.',
      },
      {
        step: '03',
        heading: 'Fast Mobile Package & Slot Pages',
        detail:
          'Giving guests instant clarity on room sizes, inclusions, pricing cues, and quick booking options.',
      },
      {
        step: '04',
        heading: 'Automated WhatsApp Booking Continuity',
        detail:
          'Turning ad clicks and website taps into confirmed date inquiries with minimal front-desk friction.',
      },
    ],
    aeoQuestions: [
      {
        question: 'Can event marketing help increase weekday venue bookings too?',
        answer:
          'Yes. Dedicated weekday creative angles and group-celebration messaging help lift non-weekend occupancy for private theatres, play zones, and experience lounges.',
      },
      {
        question: 'Do you market both consumer venues and B2B event suppliers?',
        answer:
          'Yes. We build B2C slot-booking funnels as well as B2B lead pipelines for event production, LED screens, and artist management brands.',
      },
    ],
    image: IMAGES.privateTheatre,
    imageAlt: 'Boutique entertainment lounge and celebration event setting',
    formDefaultService: 'Event & Wedding Marketing',
    relatedLinks: [
      { label: 'View Entertainment Clients', path: '/clients' },
      { label: 'Private Theatre Marketing', path: '/services/private-theatre-marketing' },
      { label: 'Wedding Marketing', path: '/wedding-marketing' },
    ],
  },

  'fashion-marketing': {
    slug: 'fashion-marketing',
    path: '/fashion-marketing',
    title: 'Fashion Marketing',
    categoryLabel: 'Fashion, Apparel & Lifestyle D2C',
    accentColor: '#FF6548',
    seoTitle: 'Fashion Marketing Agency India — Apparel & Lifestyle Ads | Supreme Metrix',
    seoDescription:
      'Fashion and apparel marketing agency helping Indian clothing, footwear, and lifestyle brands grow online orders through Instagram Reels, catalog ads, and storefront UX.',
    h1Main: 'FASHION MARKETING THAT TURNS',
    h1Highlight: 'STYLE DISCOVERY INTO ORDERS.',
    heroIntro:
      'Fashion buyers shop visually. We help apparel and lifestyle brands turn Instagram inspiration, styling Reels, and lookbook drops into consistent direct-to-consumer purchases.',
    aeoSummaryHeading: 'What makes Meta Ads work for fashion and apparel brands in India?',
    aeoSummaryAnswer:
      'Fashion Meta Ads succeed when visual creatives demonstrate fit, drape, fabric detail, and occasion styling within seconds—supported by Dynamic Product Catalog retargeting, clear size guides on mobile product pages, and clean checkout flows.',
    customerRealityHeading: 'Solving fit anxiety before checkout',
    customerRealityCopy:
      'Shoppers hesitate when outfits look stiff on generic white backgrounds or sizing feels unclear. Real styling videos, close-up fabric textures, and effortless size clarity boost conversion rates.',
    indianMarketNuance:
      'Working alongside modern fashion labels such as TO BE QUE gives us practical understanding of Indian youth apparel demand, festive collection drops, and Instagram community discovery.',
    executionPillars: [
      {
        step: '01',
        heading: 'Lookbook & Styling Reels Creative Engine',
        detail:
          'Pairing editorial mood visuals with real fit-check and occasion-styling video angles.',
      },
      {
        step: '02',
        heading: 'Advantage+ & Dynamic Catalog Scaling',
        detail:
          'Serving high-intent shoppers the exact styles they viewed across Instagram and Facebook feeds.',
      },
      {
        step: '03',
        heading: 'Collection Drop & Festive Campaign Pacing',
        detail:
          'Building pre-drop waitlists and scaling bestsellers cleanly during high-intent festive windows.',
      },
      {
        step: '04',
        heading: 'Product-Page Conversion Clarity',
        detail:
          'Reviewing mobile PDP speed, size guides, shipping clarity, and cart recovery flows.',
      },
    ],
    aeoQuestions: [
      {
        question: 'How should new fashion labels structure their Meta Ad creatives?',
        answer:
          'Combine hero styling Reels that capture cold attention, multi-look carousels highlighting versatility, and clean catalog retargeting for cart visitors.',
      },
      {
        question: 'Can you help fashion brands beyond ads—such as storefront UX?',
        answer:
          'Yes. Because product-page clarity directly determines ad profitability, we align storefront improvements alongside ongoing Meta campaign scaling.',
      },
    ],
    image: IMAGES.d2cProduct,
    imageAlt: 'Studio lifestyle showcase representing modern Indian D2C fashion and brand marketing',
    formDefaultService: 'D2C & E-commerce Growth',
    relatedLinks: [
      { label: 'E-commerce Marketing', path: '/ecommerce-marketing' },
      { label: 'TO BE QUE on Clients Board', path: '/clients' },
      { label: 'Instagram Ads Agency', path: '/instagram-ads-agency' },
    ],
  },

  'ecommerce-marketing': {
    slug: 'ecommerce-marketing',
    path: '/ecommerce-marketing',
    title: 'E-commerce Marketing',
    categoryLabel: 'D2C & Online Store Scaling',
    accentColor: '#699B24',
    seoTitle: 'Ecommerce Marketing Agency India — D2C Meta Ads & Growth | Supreme Metrix',
    seoDescription:
      'Ecommerce and D2C marketing agency scaling Indian online stores across wellness, FMCG, personal care, and apparel via Meta Ads, Conversion API, and retention flows.',
    h1Main: 'ECOMMERCE MARKETING BUILT FOR',
    h1Highlight: 'PROFITABLE D2C GROWTH.',
    heroIntro:
      'From wellness and FMCG brands like SRT Wellbeing and WSH Mouth to fashion storefronts like TO BE QUE, we align ad hooks, product-page trust, and repeat purchase workflows.',
    aeoSummaryHeading: 'How can Indian D2C e-commerce brands scale profitably on Meta Ads?',
    aeoSummaryAnswer:
      'Indian D2C stores scale profitably by testing problem-solution and proof-driven video creatives weekly, configuring accurate Meta Conversion API purchase tracking, fixing mobile checkout friction, and automating post-purchase WhatsApp replenishment.',
    customerRealityHeading: 'Profitability lives in creative clarity and repeat orders',
    customerRealityCopy:
      'Rising CPMs mean you cannot scale sustainably on a single discounted ad. Explaining ingredient quality, usage benefits, and delivery transparency improves both initial conversion and prepaid order ratio.',
    indianMarketNuance:
      'Indian e-commerce requires careful balancing of COD verification, Tier-1 vs Tier-2 creative messaging, and clean Shopify or WooCommerce speed optimization.',
    executionPillars: [
      {
        step: '01',
        heading: 'Problem-Solution & Proof Creative Testing',
        detail:
          'Structuring weekly creative sprints testing hooks, UGC explainers, and comparison graphics.',
      },
      {
        step: '02',
        heading: 'Conversion API & Event Match Hygiene',
        detail:
          'Sending accurate ViewContent, AddToCart, InitiateCheckout, and Purchase signals back to Meta.',
      },
      {
        step: '03',
        heading: 'Product Page & Checkout Optimization',
        detail:
          'Refining above-the-fold trust badges, ingredient clarity, bundles, and mobile checkout speed.',
      },
      {
        step: '04',
        heading: 'Retention & Repeat Purchase Loops',
        detail:
          'Using CRM segments and WhatsApp touchpoints to turn first-time buyers into multi-order customers.',
      },
    ],
    aeoQuestions: [
      {
        question: 'Which e-commerce platforms do you support?',
        answer:
          'We regularly work with Shopify, WooCommerce, and custom React/Next.js D2C storefronts—handling catalog feeds, Pixel, and Conversion API configuration.',
      },
      {
        question: 'How do you help reduce Cash-on-Delivery (RTO) issues for Indian D2C stores?',
        answer:
          'By improving product expectation accuracy on ads and PDPs, targeting higher-intent segments, and integrating WhatsApp order confirmation touchpoints.',
      },
    ],
    image: IMAGES.d2cProduct,
    imageAlt: 'Studio showcase of Indian D2C wellness and personal care packaging',
    formDefaultService: 'D2C & E-commerce Growth',
    relatedLinks: [
      { label: 'Fashion Marketing', path: '/fashion-marketing' },
      { label: 'View D2C Client Brands', path: '/clients' },
      { label: 'D2C & E-commerce Service', path: '/services/d2c-ecommerce' },
    ],
  },
};

export const SEO_LANDING_LIST = Object.values(SEO_LANDING_PAGES);
