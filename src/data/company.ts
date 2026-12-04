// Real business details only. Leave a value undefined and the site shows a clearly marked placeholder.
export const COMPANY: { phone?: string; email?: string } = {
  phone: '(608) 706-0507',
  email: 'info@gethomeoffer.com',
};

export const SOCIAL_LINKS: { label: string; url: string }[] = [
  { label: 'Facebook', url: 'https://www.facebook.com/Gethomeofferusa/' },
  { label: 'X', url: 'https://x.com/GetHomeOffer' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/company/get-home-offer/' },
  { label: 'YouTube', url: 'https://www.youtube.com/@GetHomeOffer' },
];

// Shown in the footer and the LocalBusiness schema (A2P brand verification needs it on the site).
export const BUSINESS_ADDRESS = {
  streetAddress: '1723 Waldorf Blvd, Apt. 401',
  addressLocality: 'Madison',
  addressRegion: 'WI',
  postalCode: '53719',
  addressCountry: 'US',
};
