// Central business facts used for SEO metadata, sitemap and structured data.
// Keep these in sync with the Footer / TopBar so Google sees one consistent NAP
// (Name, Address, Phone) everywhere — this is a major local-ranking signal.

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.ppsindustrialproducts.com').replace(/\/$/, '');

export const SITE = {
  name: 'P.P.S Industrial Products',
  legalName: 'P.P.S Industrial Products',
  shortName: 'PPS Industrial',
  foundingYear: '2010',
  phone: '+91-93505-09134',
  phoneDisplay: '+91 93505 09134',
  whatsapp: 'https://wa.me/919350509134',
  email: 'ppsindustrialproducts@yahoo.in',
  logo: '/ppslogo.png',
  ogImage: '/hero-banner.jpg',
  address: {
    streetAddress: 'Office No.4, Behind Petrol Pump, Near Sec-5, Part-VI, Main Sheetla Mata Road',
    addressLocality: 'Gurugram',
    addressRegion: 'Haryana',
    postalCode: '122001',
    addressCountry: 'IN',
  },
  addressLines: ['Office No.4, Behind Petrol Pump,', 'Near Sec-5, Part-VI, Main Sheetla Mata Road,', 'Gurugram, Haryana 122001'],
  hours: [
    { days: 'Monday – Saturday', time: '8:30 AM – 7:30 PM' },
    { days: 'Sunday', time: 'Closed' },
  ],
  mapsUrl: 'https://maps.google.com/?q=Sheetla+Mata+Road+Sector+5+Gurugram+122001',
  mapsEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3508.384639912759!2d77.02441117549377!3d28.459500075759735!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d19d5828859bf%3A0xc39f82d2b512c1e7!2sSheetla%20Mata%20Rd%2C%20Sector%205%2C%20Gurugram%2C%20Haryana%20122001!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin',
  // Approximate coordinates for Sector 5, Gurugram. Replace with exact pin from Google Business Profile.
  geo: { latitude: 28.4746, longitude: 77.0169 },
  sameAs: ['https://www.indiamart.com/pps-industrialproducts/'],
  brands: [
    'Lexustec',
    'Hittco Tools',
    'PFERD',
    'CP Grat-Ex',
    'Shaviv by Vargus',
    'Jaldhara Tools',
    'Union Material',
  ],
};

export const absoluteUrl = (path = '/') => `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;

/** Safe JSON-LD serialiser (prevents `</script>` injection). */
export const toJsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, '\\u003c');

export const organizationJsonLd = () => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['Organization', 'Store'],
      '@id': `${SITE_URL}/#organization`,
      name: SITE.name,
      legalName: SITE.legalName,
      alternateName: ['PPS Industrial Products', 'PPS Industrial Products Gurgaon'],
      url: SITE_URL,
      logo: absoluteUrl(SITE.logo),
      image: absoluteUrl(SITE.ogImage),
      description:
        'Authorized dealer and supplier of cutting tools in Gurugram — carbide turning inserts (TNMG, CNMG, WNMG, DNMG, VNMG), milling cutters, solid carbide end mills, drills, taps, BT40/BT50 tool holders, ER collets, PFERD abrasives and deburring tools with pan-India delivery.',
      foundingDate: SITE.foundingYear,
      telephone: SITE.phone,
      email: SITE.email,
      priceRange: '₹₹',
      currenciesAccepted: 'INR',
      paymentAccepted: 'Cash, UPI, Bank Transfer',
      address: { '@type': 'PostalAddress', ...SITE.address },
      geo: { '@type': 'GeoCoordinates', ...SITE.geo },
      areaServed: [
        { '@type': 'City', name: 'Gurugram' },
        { '@type': 'City', name: 'Manesar' },
        { '@type': 'City', name: 'Delhi' },
        { '@type': 'City', name: 'Faridabad' },
        { '@type': 'City', name: 'Noida' },
        { '@type': 'Country', name: 'India' },
      ],
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
          opens: '08:30',
          closes: '19:30',
        },
      ],
      contactPoint: [
        {
          '@type': 'ContactPoint',
          telephone: SITE.phone,
          contactType: 'sales',
          areaServed: 'IN',
          availableLanguage: ['English', 'Hindi'],
        },
      ],
      brand: SITE.brands.map((b) => ({ '@type': 'Brand', name: b })),
      knowsAbout: [
        'Cutting tools',
        'Carbide inserts',
        'Turning inserts',
        'Milling inserts',
        'Threading inserts',
        'Grooving inserts',
        'Solid carbide end mills',
        'CNC tool holders',
        'ER collets',
        'Deburring tools',
        'Abrasives',
      ],
      sameAs: SITE.sameAs,
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE.name,
      publisher: { '@id': `${SITE_URL}/#organization` },
      inLanguage: 'en-IN',
    },
  ],
});

export const breadcrumbJsonLd = (items: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [{ name: 'Home', path: '/' }, ...items].map((item, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: item.name,
    item: absoluteUrl(item.path),
  })),
});
