// Hook para rastreamento de eventos com Google Analytics 4
export function useAnalytics() {
  const trackEvent = (eventName: string, eventData?: Record<string, any>) => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', eventName, eventData || {});
    }
  };

  const trackCTAClick = (ctaLocation: string, ctaText: string, buttonColor: string) => {
    trackEvent('cta_click', {
      location: ctaLocation,
      cta_text: ctaText,
      button_color: buttonColor,
      timestamp: new Date().toISOString()
    });
  };

  const trackSectionView = (sectionName: string) => {
    trackEvent('section_view', {
      section: sectionName,
      timestamp: new Date().toISOString()
    });
  };

  return { trackEvent, trackCTAClick, trackSectionView };
}
