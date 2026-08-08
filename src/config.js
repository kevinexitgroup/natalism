/* One place for everything the SEO layer needs to know about the site.
   Change these values and every page's meta, schema, robots.txt and llms.txt
   follow. */
export const SITE = {
  name: 'Natalism.org',
  domain: 'https://natalism.org',
  tagline:
    'We are living through the greatest population bust in human history. Natalism.org convenes the people working to reverse it.',
  email: 'hello@natalism.org',
  logo: '/images/crest.png',
  type: 'NGO',
  taxID: '33-1681674',
  address: {
    locality: 'Austin',
    region: 'TX',
    country: 'US',
  },
  sameAs: ['https://twitter.com/natalismorg', 'https://www.youtube.com/@NatalConference'],
  /* Set to your GTM container id to turn on tracking, or leave empty. */
  gtmId: '',
};
