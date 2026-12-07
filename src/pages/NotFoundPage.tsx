import { Link } from 'react-router-dom';
import { ArrowRight, Home, MessageCircle } from 'lucide-react';
import PageSEO from '../components/PageSEO';
import { WHATSAPP_NUMBER_DISPLAY, buildWhatsAppUrl } from '../data/siteData';

export default function NotFoundPage() {
  return (
    <>
      <PageSEO
        title="Page Not Found (404) | Supreme Metrix"
        description="The page you are looking for has moved or does not exist. Explore Supreme Metrix services, client portfolio, FAQs, or contact our team."
        path="/404"
      />

      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-[920px] px-4 text-center sm:px-6 lg:px-8">
          <p className="font-mono text-sm font-bold uppercase tracking-[0.2em] text-[#FF6548]">
            Error 404
          </p>
          <h1 className="type-h1-page mt-3 text-[#202431]">
            This page isn&apos;t here—let&apos;s get you back on track.
          </h1>
          <p className="type-body mx-auto mt-4 max-w-xl text-[#596579]">
            The link you followed may be outdated or mistyped. Explore our active client showcase,
            service playbooks, or talk directly with the Supreme Metrix team.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#1838E8] px-6 py-3 text-xs font-bold uppercase tracking-wide text-white hover:bg-[#101D35]"
            >
              <Home className="h-4 w-4" aria-hidden="true" />
              <span>Go to Homepage</span>
            </Link>
            <Link
              to="/clients"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#202431] bg-white px-6 py-3 text-xs font-bold uppercase tracking-wide text-[#202431] hover:bg-[#F5F8FC]"
            >
              <span>View Clients</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/faqs"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#E5EAF2] bg-[#F5F8FC] px-6 py-3 text-xs font-bold uppercase tracking-wide text-[#101D35] hover:border-[#202431]"
            >
              <span>Read FAQs</span>
            </Link>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#A5E65A] px-6 py-3 text-xs font-extrabold uppercase tracking-wide text-[#101D35] hover:bg-[#95d64a]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp {WHATSAPP_NUMBER_DISPLAY}</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
