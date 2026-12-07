import { Link } from 'react-router-dom';
import PageSEO from '../components/PageSEO';
import { SITE_URL, WHATSAPP_NUMBER_DISPLAY, buildWhatsAppUrl } from '../data/siteData';

export default function PrivacyPolicyPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Privacy Policy — Supreme Metrix',
    url: `${SITE_URL}/privacy-policy`,
    description:
      'Privacy Policy explaining how Supreme Metrix collects, processes, protects, and honours user rights under the Digital Personal Data Protection Act, 2023 (India).',
  };

  return (
    <>
      <PageSEO
        title="Privacy Policy (DPDP Act Compliant) | Supreme Metrix"
        description="Learn how Supreme Metrix collects, uses, protects, and deletes personal data submitted via enquiry forms and analytics tools in line with India’s DPDP Act."
        path="/privacy-policy"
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
            <span className="font-bold text-[#1838E8]">Privacy Policy</span>
          </nav>

          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#1838E8]">
            Legal &amp; Data Protection · Effective 2026
          </p>
          <h1 className="type-h1-page mt-2 text-[#202431]">Privacy Policy</h1>
          <p className="mt-4 text-sm leading-relaxed text-[#596579] sm:text-base">
            Supreme Metrix (&ldquo;we&rdquo;, &ldquo;our&rdquo;, &ldquo;us&rdquo;) respects the
            privacy of visitors, prospective clients, and business partners who access our website (
            {SITE_URL}) or submit enquiries through our consultation forms and WhatsApp channels.
            This policy aligns with applicable Indian law, including the{' '}
            <strong className="text-[#101D35]">
              Digital Personal Data Protection Act, 2023 (DPDP Act)
            </strong>{' '}
            and relevant rules.
          </p>

          <div className="mt-10 space-y-8 border-t border-[#E5EAF2] pt-8 text-sm leading-relaxed text-[#202431] sm:text-[15px]">
            <section>
              <h2 className="font-heading text-xl font-extrabold text-[#101D35]">
                1. Personal Data We Collect
              </h2>
              <p className="mt-2.5 text-[#596579]">
                When you voluntarily submit an enquiry form or initiate a direct conversation with
                us, we collect only the details necessary to understand your request:
              </p>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[#596579]">
                <li>Full name and business or brand name.</li>
                <li>Mobile / WhatsApp contact number.</li>
                <li>City or target market corridor.</li>
                <li>
                  Selected service requirement, optional indicative marketing budget range, and any
                  project brief you type into the message field.
                </li>
                <li>
                  Basic technical request metadata (such as browser type, page URL, and referral
                  parameters) required for security, performance, and optional analytics.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-heading text-xl font-extrabold text-[#101D35]">
                2. Purpose &amp; Lawful Basis of Processing
              </h2>
              <p className="mt-2.5 text-[#596579]">
                Under India&apos;s DPDP Act framework, we process personal data strictly for
                specified, legitimate purposes with your consent or when voluntarily provided to
                respond to your business inquiry:
              </p>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[#596579]">
                <li>
                  Responding to consultation requests via phone call, WhatsApp, or email follow-up.
                </li>
                <li>
                  Preparing service proposals, campaign audits, or website/CRM recommendations.
                </li>
                <li>
                  Operating and securing our web application, diagnosing server errors, and
                  preventing automated spam or abuse.
                </li>
                <li>
                  Measuring aggregate website performance where analytics or advertising cookies are
                  enabled.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-heading text-xl font-extrabold text-[#101D35]">
                3. Cookies, Analytics &amp; Advertising Pixels
              </h2>
              <p className="mt-2.5 text-[#596579]">
                Where configured for measurement, our website may utilize Google Tag Manager, Google
                Analytics (GA4), and Meta Pixel to evaluate traffic patterns and enquiry submission
                events. You can read full details on our{' '}
                <Link to="/cookie-policy" className="font-semibold text-[#1838E8] hover:underline">
                  Cookie Policy
                </Link>{' '}
                page and control or block cookies at any time through your browser settings.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-xl font-extrabold text-[#101D35]">
                4. Third-Party Service Providers &amp; Data Sharing
              </h2>
              <p className="mt-2.5 text-[#596579]">
                We do not sell, rent, or trade your phone number or contact enquiries to lead
                brokers, property portals, or unrelated telemarketing lists. Limited technical
                processing may occur via trusted infrastructure and communication providers (such as
                web hosting servers, WhatsApp Business communication initiated by you, or configured
                analytics tools) strictly under operational safeguards.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-xl font-extrabold text-[#101D35]">
                5. Data Retention &amp; Security Practices
              </h2>
              <p className="mt-2.5 text-[#596579]">
                Enquiry records are retained only for as long as reasonably needed to conduct
                discovery discussions, maintain client project history, or comply with applicable
                legal obligations. We maintain HTTPS encryption in transit, bounded input validation,
                and strict internal access controls to prevent unauthorized access or leakage.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-xl font-extrabold text-[#101D35]">
                6. Your Rights as a Data Principal (DPDP Act, 2023)
              </h2>
              <p className="mt-2.5 text-[#596579]">
                Subject to applicable Indian law, you have the right to:
              </p>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[#596579]">
                <li>Request summary confirmation of personal data processed by us.</li>
                <li>Request correction, completion, or updating of inaccurate enquiry details.</li>
                <li>Request erasure of personal data no longer required for the stated purpose.</li>
                <li>Withdraw previously given consent at any time.</li>
                <li>Seek grievance redressal regarding how your data is handled.</li>
              </ul>
            </section>

            <section className="rounded-2xl border border-[#E5EAF2] bg-[#F5F8FC] p-6">
              <h2 className="font-heading text-lg font-extrabold text-[#101D35]">
                7. Contact &amp; Grievance Channel
              </h2>
              <p className="mt-2 text-[#596579]">
                To exercise any data protection right, withdraw consent, or raise a privacy concern,
                contact Supreme Metrix via our{' '}
                <Link to="/contact" className="font-semibold text-[#1838E8] hover:underline">
                  Contact Form
                </Link>{' '}
                or directly on WhatsApp / phone at{' '}
                <a
                  href={buildWhatsAppUrl('Hello Supreme Metrix, I have a Privacy / Data Protection enquiry.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#1838E8] hover:underline"
                >
                  {WHATSAPP_NUMBER_DISPLAY}
                </a>
                .
              </p>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
