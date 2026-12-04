import { useEffect } from 'react';

// GoHighLevel chat widget ("Have a question?" with the texting opt-in). Loaded after hydration so
// prerendering in Node never touches it; the CSP in public/_headers allows its domains.
const WIDGET_ID = '6afdce0c22e3346b2ffdc294';

export function GhlChatWidget() {
  useEffect(() => {
    if (document.querySelector('script[data-widget-id]')) return;
    const script = document.createElement('script');
    script.src = 'https://widgets.leadconnectorhq.com/loader.js';
    script.async = true;
    script.dataset.resourcesUrl = 'https://widgets.leadconnectorhq.com/chat-widget/loader.js';
    script.dataset.widgetId = WIDGET_ID;
    document.body.appendChild(script);

    // The widget lives in a shadow root and sits 20px from the bottom; lift it above the sticky
    // mobile CTA bar. CSS variables inherit into the shadow root, so --mobile-cta-height works.
    const timer = window.setInterval(() => {
      const root = document.querySelector('chat-widget')?.shadowRoot;
      if (!root?.querySelector('.lc_text-widget--bubble') || root.querySelector('style[data-gho]')) return;
      const style = document.createElement('style');
      style.dataset.gho = '';
      style.textContent =
        '.lc_text-widget, .lc_text-widget--bubble { bottom: calc(20px + var(--mobile-cta-height, 0px)) !important; }';
      root.appendChild(style);
      window.clearInterval(timer);
    }, 500);
    return () => window.clearInterval(timer);
  }, []);
  return null;
}
