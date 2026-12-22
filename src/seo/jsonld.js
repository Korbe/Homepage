// Strukturierte Daten (schema.org / JSON-LD) für Suchmaschinen und KI-Assistenten.
// Seitenweit in App.vue, seitenspezifisch (FAQ, Service, Blogartikel) in den jeweiligen Views.

export const SITE = 'https://korbitsch.at'

const BUSINESS_ID = `${SITE}/#business`
const PERSON_ID = `${SITE}/#person`

// <script type="application/ld+json"> als useHead-Eintrag
export function ldScript(data) {
  return {
    type: 'application/ld+json',
    // "<" maskieren, damit der Inhalt nie ein </script> enthalten kann
    innerHTML: JSON.stringify(data).replace(/</g, '\\u003c')
  }
}

const services = [
  {
    id: 'webapps',
    name: 'Web-App Entwicklung',
    path: '/webapps',
    description:
      'Maßgeschneiderte Web-Apps mit Laravel und Vue: Verwaltungssysteme, Anmeldeplattformen, Kundenportale und interne Tools, auf Ihre Abläufe zugeschnitten.'
  },
  {
    id: 'websites',
    name: 'Websites & Landingpages',
    path: '/websites',
    description:
      'Individuelle Websites und Landingpages ohne Baukasten: schnell, sicher und SEO-optimiert.'
  },
  {
    id: 'pc-hilfe',
    name: 'PC Hilfe vor Ort',
    path: '/pc-hilfe',
    description:
      'IT-Hilfe bei Computer-, Smartphone- und Druckerproblemen direkt bei Ihnen zu Hause in Villach und Umgebung.'
  },
  {
    id: 'pc-builds',
    name: 'Gaming PC Builds',
    path: '/pc-builds',
    description:
      'Individuelle Gaming-PCs: Planung und Teileliste, Zusammenbau, Umbau und Einrichtung.'
  }
]

function serviceNode(s) {
  return {
    '@type': 'Service',
    '@id': `${SITE}/#service-${s.id}`,
    name: s.name,
    description: s.description,
    url: SITE + s.path,
    provider: { '@id': BUSINESS_ID },
    areaServed: [
      { '@type': 'City', name: 'Villach' },
      { '@type': 'AdministrativeArea', name: 'Kärnten' }
    ]
  }
}

// Seitenweiter Graph: Unternehmen, Person, Website
export function siteGraph() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['ProfessionalService', 'LocalBusiness'],
        '@id': BUSINESS_ID,
        name: 'Ing. Korbitsch - Web Apps & IT Dienstleistungen',
        legalName: 'Ing. Lukas Korbitsch',
        url: SITE,
        logo: `${SITE}/images/logo.png`,
        image: `${SITE}/images/logo.png`,
        description:
          'Webentwicklung, individuelle Web-Apps, PC Hilfe vor Ort und Gaming PC Builds in Villach, Kärnten.',
        email: 'info@korbitsch.at',
        telephone: '+43 670 1923388',
        vatID: 'ATU83815123',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Kiesweg 19',
          postalCode: '9500',
          addressLocality: 'Villach',
          addressRegion: 'Kärnten',
          addressCountry: 'AT'
        },
        areaServed: [
          { '@type': 'City', name: 'Villach' },
          { '@type': 'AdministrativeArea', name: 'Kärnten' },
          { '@type': 'Country', name: 'Österreich' }
        ],
        founder: { '@id': PERSON_ID },
        knowsAbout: [
          'Webentwicklung',
          'Web-Apps',
          'Vue.js',
          'Laravel',
          'Suchmaschinenoptimierung',
          'Prozessautomatisierung',
          'PC Hilfe',
          'Gaming PC Builds'
        ],
        sameAs: [
          'https://www.instagram.com/korbitsch.it',
          'https://www.facebook.com/profile.php?id=61589133460488'
        ],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Leistungen',
          itemListElement: services.map((s) => ({
            '@type': 'Offer',
            itemOffered: { '@id': `${SITE}/#service-${s.id}` }
          }))
        }
      },
      {
        '@type': 'Person',
        '@id': PERSON_ID,
        name: 'Lukas Korbitsch',
        honorificPrefix: 'Ing.',
        jobTitle: 'Webentwickler & IT-Dienstleister',
        url: `${SITE}/about`,
        worksFor: { '@id': BUSINESS_ID }
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE}/#website`,
        url: SITE,
        name: 'Ing. Korbitsch - Web Apps & IT Dienstleistungen',
        inLanguage: 'de-AT',
        publisher: { '@id': BUSINESS_ID }
      },
      ...services.map(serviceNode)
    ]
  }
}

// FAQPage aus der Liste in src/faqs.js (gleiche Texte wie auf der Seite)
export function faqNode(faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.a.replace(/\s*\n+\s*/g, ' ').trim()
      }
    }))
  }
}

// "23.08.2026" -> "2026-08-23"
function isoDate(germanDate) {
  const [d, m, y] = germanDate.split('.')
  return `${y}-${m.padStart(2, '0')}-${d.padStart(2, '0')}`
}

export function blogPostingNode({ title, description, date, path }) {
  const url = SITE + path
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: title,
    description,
    datePublished: isoDate(date),
    dateModified: isoDate(date),
    inLanguage: 'de-AT',
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    url,
    image: `${SITE}/images/logo.png`,
    author: { '@id': PERSON_ID },
    publisher: { '@id': BUSINESS_ID }
  }
}
