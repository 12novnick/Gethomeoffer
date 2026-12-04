import { useEffect } from 'react';
import { useLocation } from 'react-router';
import { OFFER_PATH } from '../../lib/site';

// GoHighLevel chat widget ("Have a question?" with the texting opt-in). Loaded after hydration so
// prerendering in Node never touches it; the CSP in public/_headers allows its domains.
const WIDGET_ID = '6afdce0c22e3346b2ffdc294';
// A2P rule: the widget must never share a page with a form that collects phone numbers or SMS consent.
const NO_WIDGET_PATHS = [OFFER_PATH, '/agent-referrals/'];

export function GhlChatWidget() {
  const { pathname } = useLocation();
  const hidden = NO_WIDGET_PATHS.some((path) => pathname.replace(/\/?$/, '/') === path);

  useEffect(() => {
    if (hidden || document.querySelector('script[data-widget-id]')) return;
    const script = document.createElement('script');
    script.src = 'https://widgets.leadconnectorhq.com/loader.js';
    script.async = true;
    script.dataset.resourcesUrl = 'https://widgets.leadconnectorhq.com/chat-widget/loader.js';
    script.dataset.widgetId = WIDGET_ID;
    document.body.appendChild(script);
  }, [hidden]);

  useEffect(() => {
    // Once loaded the widget stays in the page across client-side navigation: hide it on form pages.
    const apply = () => {
      const host = document.querySelector<HTMLElement>('chat-widget');
      if (host) host.style.display = hidden ? 'none' : '';
      const root = host?.shadowRoot;
      // The widget sits 20px from the bottom; lift it above the sticky mobile CTA bar.
      // CSS variables inherit into the shadow root, so --mobile-cta-height works.
      if (root?.querySelector('.lc_text-widget--bubble') && !root.querySelector('style[data-gho]')) {
        const style = document.createElement('style');
        style.dataset.gho = '';
        style.textContent =
          '.lc_text-widget, .lc_text-widget--bubble { bottom: calc(20px + var(--mobile-cta-height, 0px)) !important; }';
        root.appendChild(style);
      }
    };
    apply();
    const timer = window.setInterval(apply, 500);
    const stop = window.setTimeout(() => window.clearInterval(timer), 30000);
    return () => {
      window.clearInterval(timer);
      window.clearTimeout(stop);
    };
  }, [hidden]);

  return null;
}
