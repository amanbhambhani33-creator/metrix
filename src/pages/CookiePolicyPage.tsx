import { Link } from 'react-router-dom';
import PageSEO from '../components/PageSEO';
import { SITE_URL } from '../data/siteData';

export default function CookiePolicyPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Cookie Policy — Supreme Metrix',
    url: `${SITE_URL}/cookie-policy`,
    description:
      'Cookie Policy detailing essential, analytics (GA4/GTM), and marketing (Meta Pixel) cookies used on the Supreme Metrix website and how to manage preferences.',
  };

  return (
    <>
      <PageSEO
        title="Cookie Policy | Supreme Metrix"
        description="Understand how Supreme Metrix uses essential, analytics, and advertising measurement cookies, and how you can manage cookie settings in your browser."
        path="/cookie-policy"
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
            <span className="font-bold text-[#1838E8]">Cookie Policy</span>
          </nav>

          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#1838E8]">
            Browser &amp; Measurement Transparency
          </p>
          <h1 className="type-h1-page mt-2 text-[#202431]">Cookie Policy</h1>
          <p className="mt-4 text-sm leading-relaxed text-[#596579] sm:text-base">
            This Cookie Policy explains what cookies and lightweight local browser technologies may
            be used when you visit Supreme Metrix ({SITE_URL}) and how you can control them.
          </p>

          <div className="mt-10 space-y-8 border-t border-[#E5EAF2] pt-8 text-sm leading-relaxed text-[#202431] sm:text-[15px]">
            <section>
              <h2 className="font-heading text-xl font-extrabold text-[#101D35]">
                1. What Are Cookies?
              </h2>
              <p className="mt-2.5 text-[#596579]">
                Cookies are small text files stored in your browser by websites you visit. They help
                remember navigation states, protect form submissions, measure site speed, and track
                marketing campaign conversions when measurement scripts are active.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-xl font-extrabold text-[#101D35]">
                2. Categories of Cookies &amp; Measurement Tools
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-[#E5EAF2] bg-[#F5F8FC] p-5">
                  <p className="font-heading text-sm font-extrabold text-[#101D35]">
                    Strictly Necessary
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#596579]">
                    Supports page routing, form security validation, and reliable site delivery
                    without tracking your personal identity across external websites.
                  </p>
                </div>
                <div className="rounded-2xl border border-[#E5EAF2] bg-[#F5F8FC] p-5">
                  <p className="font-heading text-sm font-extrabold text-[#1838E8]">
                    Analytics (GA4 / GTM)
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#596579]">
                    When analytics measurement IDs are configured, helps us understand aggregated
                    page views, scroll performance, and button interactions so we improve clarity.
                  </p>
                </div>
                <div className="rounded-2xl border border-[#E5EAF2] bg-[#F5F8FC] p-5">
                  <p className="font-heading text-sm font-extrabold text-[#FF6548]">
                    Advertising (Meta Pixel)
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#596579]">
                    When Meta Pixel is active, measures whether users who clicked a Supreme Metrix
                    ad submitted an enquiry form or initiated WhatsApp contact.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="font-heading text-xl font-extrabold text-[#101D35]">
                3. Managing &amp; Disabling Cookies
              </h2>
              <p className="mt-2.5 text-[#596579]">
                You can restrict, block, or delete cookies at any time through your web browser
                privacy preferences (Chrome, Safari, Edge, Firefox) or mobile device ad settings.
                Disabling optional analytics or advertising cookies will not prevent you from
                reading service pages or submitting our enquiry form.
              </p>
            </section>

            <section className="rounded-2xl border border-[#E5EAF2] bg-[#F5F8FC] p-6">
              <h2 className="font-heading text-lg font-extrabold text-[#101D35]">
                Related Policies
              </h2>
              <p className="mt-2 text-[#596579]">
                For full details on how enquiry form data and DPDP Act user rights are handled, see
                our{' '}
                <Link to="/privacy-policy" className="font-semibold text-[#1838E8] hover:underline">
                  Privacy Policy
                </Link>{' '}
                and{' '}
                <Link
                  to="/terms-and-conditions"
                  className="font-semibold text-[#1838E8] hover:underline"
                >
                  Terms &amp; Conditions
                </Link>
                .
              </p>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
