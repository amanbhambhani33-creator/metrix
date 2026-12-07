declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

let trackingInitialized = false;

export function initTrackingScripts(): void {
  if (trackingInitialized || typeof window === 'undefined') return;
  trackingInitialized = true;

  const gtmId = import.meta.env.VITE_GTM_ID?.trim();
  const gaId = import.meta.env.VITE_GA_MEASUREMENT_ID?.trim();
  const pixelId = import.meta.env.VITE_META_PIXEL_ID?.trim();

  if (gtmId) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`;
    document.head.appendChild(script);
  } else if (gaId) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push({ event: 'gtag_call', args });
    };
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
    document.head.appendChild(script);
    window.gtag('js', new Date());
    window.gtag('config', gaId, { send_page_view: true });
  }

  if (pixelId) {
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://connect.facebook.net/en_US/fbevents.js';
    document.head.appendChild(script);
    if (typeof window.fbq === 'function') {
      window.fbq('init', pixelId);
      window.fbq('track', 'PageView');
    }
  }
}

export function trackEvent(
  eventName: string,
  params: Record<string, string | number | boolean> = {}
): void {
  if (typeof window === 'undefined') return;

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: eventName, ...params });

  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, params);
  }
}

export function trackLeadSubmission(service: string, city: string): void {
  trackEvent('generate_lead', {
    lead_source: 'contact_form',
    service_category: service,
    city,
  });

  if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
    window.fbq('track', 'Lead', { content_name: service, city });
  }
}

export function trackWhatsAppClick(context: string): void {
  trackEvent('whatsapp_click', {
    contact_channel: 'whatsapp',
    location_context: context,
  });

  if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
    window.fbq('track', 'Contact', { content_name: `WhatsApp: ${context}` });
  }
}

export function trackPhoneClick(context: string): void {
  trackEvent('phone_call_click', {
    contact_channel: 'phone',
    location_context: context,
  });

  if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
    window.fbq('track', 'Contact', { content_name: `Phone: ${context}` });
  }
}
