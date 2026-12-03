type EventParams = Record<string, string | number | object[]>;

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

// Google Analytics only understands the `arguments` object here, not an array
function push(..._args: unknown[]) {
  void _args;
  window.dataLayer = window.dataLayer ?? [];
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer.push(arguments);
}

/** Sends an event to Google Analytics. Never pass customer details (name, phone, address). */
export function trackEvent(name: string, params: EventParams = {}) {
  try {
    // Beacon: the event still gets out when the click leaves the page
    push('event', name, { ...params, transport_type: 'beacon' });
  } catch {
    // Tracking must never break the site
  }
}
