export const SITE = {
  name: 'Murikan & Mangot',
  tagline: 'Advocates & Legal Consultants',
  location: 'Ernakulam, Kochi, Kerala',
  url: 'https://murikanandmangot.com',
  phone: '98460 33339',
  phones: [
    { label: '98460 33339', href: '+919846033339' },
    { label: '0484 237 5551', href: '+914842375551' },
  ],
  email: 'murikanmangot@gmail.com',
  address: {
    line1: '2nd floor, Deepa Agencies',
    line2: 'Chittoor Rd, Valanjambalam',
    line3: 'Ernakulam, Kerala 682016',
  },
  hours: 'Monday – Saturday, 9:00 AM – 5:00 PM (closed Sunday)',
  bciDisclaimer:
    'In keeping with Bar Council of India rules, this site is for information only and is not an advertisement or solicitation.',
  geo: {
    latitude: '9.9658',
    longitude: '76.2885',
  },
} as const;

export const NAV_LINKS = [
  { label: 'About', href: '/about' },
  { label: 'People', href: '/people' },
  { label: 'Insights', href: '/insights' },
  { label: 'Contact', href: '/contact' },
] as const;

export const FOOTER_LINKS = [
  { label: 'About the Firm', href: '/about' },
  { label: 'Our People', href: '/people' },
  { label: 'Insights', href: '/insights' },
  { label: 'Contact', href: '/contact' },
] as const;

export const DEFAULT_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'LegalService',
  name: SITE.name,
  description: 'Law firm in Ernakulam, Kochi, Kerala',
  address: {
    '@type': 'PostalAddress',
    streetAddress: `${SITE.address.line1}, ${SITE.address.line2}`,
    addressLocality: 'Ernakulam',
    addressRegion: 'Kerala',
    postalCode: '682016',
    addressCountry: 'IN',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: SITE.geo.latitude,
    longitude: SITE.geo.longitude,
  },
  areaServed: 'Kerala, India',
  telephone: SITE.phones.map((p) => p.href),
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: [
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
    ],
    opens: '09:00',
    closes: '17:00',
  },
  url: SITE.url,
};
