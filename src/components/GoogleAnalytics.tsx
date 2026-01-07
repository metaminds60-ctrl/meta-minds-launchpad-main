import { useEffect } from 'react';

// Replace with your actual Google Analytics Measurement ID
const GA_MEASUREMENT_ID = 'G-XXXXXXXXXX';

declare global {
  interface Window {
    gtag: (...args: unknown[]) => void;
    dataLayer: unknown[];
  }
}

export const initGA = () => {
  if (typeof window === 'undefined') return;
  
  // Check if already initialized
  if (window.gtag) return;

  // Load the GA script
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  document.head.appendChild(script);

  // Initialize gtag
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer.push(args);
  };
  window.gtag('js', new Date());
  window.gtag('config', GA_MEASUREMENT_ID, {
    anonymize_ip: true,
    cookie_flags: 'SameSite=None;Secure',
  });
};

export const trackPageView = (url: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('config', GA_MEASUREMENT_ID, {
      page_path: url,
    });
  }
};

export const trackEvent = (action: string, category: string, label?: string, value?: number) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', action, {
      event_category: category,
      event_label: label,
      value: value,
    });
  }
};

const COOKIE_CONSENT_KEY = 'cookie-consent';

const GoogleAnalytics = () => {
  useEffect(() => {
    // Check if user has accepted cookies
    const consent = localStorage.getItem(COOKIE_CONSENT_KEY);
    
    if (consent === 'accepted') {
      initGA();
    }

    // Listen for consent changes
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === COOKIE_CONSENT_KEY && e.newValue === 'accepted') {
        initGA();
      }
    };

    // Custom event for same-tab consent
    const handleConsentChange = () => {
      const currentConsent = localStorage.getItem(COOKIE_CONSENT_KEY);
      if (currentConsent === 'accepted') {
        initGA();
      }
    };

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('cookie-consent-change', handleConsentChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('cookie-consent-change', handleConsentChange);
    };
  }, []);

  return null;
};

export default GoogleAnalytics;