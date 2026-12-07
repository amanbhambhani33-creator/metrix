import { Link } from 'react-router-dom';
import PageSEO from '../components/PageSEO';
import { SITE_URL, WHATSAPP_NUMBER_DISPLAY } from '../data/siteData';

export default function TermsPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Terms & Conditions — Supreme Metrix',
    url: `${SITE_URL}/terms-and-conditions`,
    description:
      'Terms of use, no-guaranteed-results marketing disclaimer, portfolio showcase transparency, and intellectual property terms for Supreme Metrix.',
  };

  return (
    <>
      <PageSEO
        title="Terms & Conditions | Supreme Metrix"
        description="Read the website Terms & Conditions for Supreme Metrix, including service engagement terms, advertising disclaimers, intellectual property, and portfolio transparency."
        path="/terms-and-conditions"
        schema={schema}
      />

      <section className="bg-white pt-10 pb-16 sm:pt-14 sm:pb-24">
        <div className="mx-auto max-w-[920px] px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-2 text-xs font-medium text-[#596579] sm:text-sm"
          >
            <Link to="/" className="hover:text-[#1838E8]">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-bold text-[#1838E8]">Terms &amp; Conditions</span>
          </nav>

          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#1838E8]">
            Website Terms · Effective 2026
          </p>
          <h1 className="type-h1-page mt-2 text-[#202431]">Terms &amp; Conditions</h1>
          <p className="mt-4 text-sm leading-relaxed text-[#596579] sm:text-base">
            By accessing or using this website ({SITE_URL}), you agree to be bound by the terms set
            out below. If you do not agree with any part of these terms, please discontinue use of
            this website.
          </p>

          <div className="mt-10 space-y-8 border-t border-[#E5EAF2] pt-8 text-sm leading-relaxed text-[#202431] sm:text-[15px]">
            <section>
              <h2 className="font-heading text-xl font-extrabold text-[#101D35]">
                1. Website Purpose &amp; Engagement Scope
              </h2>
              <p className="mt-2.5 text-[#596579]">
                Information published on this website provides general overview material about
                Supreme Metrix&apos;s performance marketing, advertising, web development, and CRM
                services. Submitting an enquiry form does not create a binding client contract;
                formal deliverables, fees, and timelines are governed exclusively by written
                proposals agreed between Supreme Metrix and the client.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-xl font-extrabold text-[#101D35]">
                2. No Guarantee of Fixed Ad Metrics or Revenue
              </h2>
              <p className="mt-2.5 text-[#596579]">
                Paid advertising platforms (including Meta Facebook and Instagram Ads) operate via
                dynamic auction systems influenced by market competition, seasonality, product-market
                fit, pricing, and client sales follow-up speed. Supreme Metrix makes no guarantee of
                specific lead volumes, fixed cost per lead (CPL), fixed ROAS, search engine
                rankings, or sales revenue.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-xl font-extrabold text-[#101D35]">
                3. Client Showcase &amp; Real Estate Industry Benchmark Disclaimers
              </h2>
              <p className="mt-2.5 text-[#596579]">
                Featured case-study architectures on our homepage or work index may represent
                illustrative campaign systems where client names are omitted for confidentiality.
                On our{' '}
                <Link to="/clients" className="font-semibold text-[#1838E8] hover:underline">
                  Clients page
                </Link>
                , any real estate developers or developments displayed under &ldquo;Industries We
                Understand&rdquo; represent independent market landscape examples only—we do not
                claim affiliation, endorsement, partnership, or client relationships with those
                developers unless explicitly confirmed.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-xl font-extrabold text-[#101D35]">
                4. Intellectual Property &amp; Third-Party Trademarks
              </h2>
              <p className="mt-2.5 text-[#596579]">
                All original copy, M-E-T-R-I-X framework diagrams, visual layouts, and branding
                belonging to Supreme Metrix remain our intellectual property. Third-party trademarks,
                platform names (such as Meta, Facebook, Instagram, Google, WhatsApp, Shopify), and
                referenced corporate names belong solely to their respective owners.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-xl font-extrabold text-[#101D35]">
                5. External Links &amp; Limitation of Liability
              </h2>
              <p className="mt-2.5 text-[#596579]">
                External links to client storefronts, social handles, or third-party real estate
                developer websites are provided purely for informational reference. Supreme Metrix is
                not responsible for the content, availability, or privacy practices of external
                third-party websites. To the maximum extent permitted under applicable Indian law,
                Supreme Metrix shall not be liable for indirect or consequential damages arising from
                use of informational materials on this site.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-xl font-extrabold text-[#101D35]">
                6. Governing Law &amp; Contact
              </h2>
              <p className="mt-2.5 text-[#596579]">
                These terms are governed by the laws of India. Questions regarding these terms may
                be directed via our{' '}
                <Link to="/contact" className="font-semibold text-[#1838E8] hover:underline">
                  Contact Page
                </Link>{' '}
                or on WhatsApp / phone at {WHATSAPP_NUMBER_DISPLAY}.
              </p>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
