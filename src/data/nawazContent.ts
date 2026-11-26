export type PageId =
  | 'home'
  | 'about'
  | 'services'
  | 'testimonials'
  | 'work'
  | 'contact';

export const NAWAZ_CONTENT = {
  colors: {
    background: '#FEF4E4',
    charcoal: '#313030',
  },
  photographer: {
    firstLine: 'NA',
    secondLine: 'WAZ',
    fullName: 'Nawaz',
    tagline: 'Infamous Lectic',
    email: 'nawaz@infamouslectic.example',
  },
  navigation: [
    { id: 'services' as const, label: 'services' },
    { id: 'testimonials' as const, label: 'testimonials' },
    { id: 'contact' as const, label: 'contact' },
    { id: 'work' as const, label: 'work' },
  ],
  images: {
    heroPortrait: {
      src: '/assets/aistudio/NAWAZ_1_3e7ab424.jpeg',
      alt: 'Portrait of photographer Nawaz in a dark leather jacket and tie against a textured slate backdrop',
    },
    aboutPortrait: {
      src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_19.54.43_ffc29176.jpeg',
      alt: 'Black-and-white outdoor portrait of Nawaz adjusting his sunglasses in a white shirt, patterned tie, and leather jacket',
    },
  },
  aboutPage: {
    heading: 'About me',
    lead: 'Nawaz — Photographer & Visual Storyteller behind Infamous Lectic.',
    bio: [
      'This section is linked from the "About me" block on the landing page and styled in the exact #FEF4E4 cream and #313030 charcoal palette.',
      'Replace this sample biography with Nawaz’s personal story, artistic philosophy, cities worked in, and exhibition history.',
    ],
  },
  servicesPage: {
    heading: 'services',
    subtitle: 'Photography & Direction Offerings (Sample Placeholders)',
    items: [
      {
        number: '01',
        title: 'Editorial & Portrait Sessions',
        detail: 'On-location or studio portraiture shaped around natural contrast and character.',
      },
      {
        number: '02',
        title: 'Fashion & Lookbook Direction',
        detail: 'Full visual storytelling for independent labels, stylists, and seasonal campaigns.',
      },
      {
        number: '03',
        title: 'Documentary & Street Series',
        detail: 'Candid monochrome and color visual essays for publications and cultural projects.',
      },
    ],
  },
  testimonialsPage: {
    heading: 'testimonials',
    subtitle: 'Sample Client Notes — Replace with verified client quotes',
    items: [
      {
        quote:
          'Nawaz captures presence without forcing a pose. Every frame feels intimate, cinematic, and timeless.',
        author: 'Sample Client A · Creative Director',
      },
      {
        quote:
          'Working on set with Infamous Lectic brought calm focus and unmistakable visual mood to our campaign.',
        author: 'Sample Client B · Independent Stylist',
      },
    ],
  },
  workPage: {
    heading: 'work',
    subtitle: 'Selected Frames — Ready for your full Work page layout',
    frames: [
      {
        id: 'portrait-series',
        title: 'Studio Portrait I',
        category: 'Portraiture',
        image: '/assets/aistudio/NAWAZ_1_3e7ab424.jpeg',
        alt: 'Portrait of Nawaz in leather jacket and tie',
      },
      {
        id: 'monochrome-street',
        title: 'Monochrome Study',
        category: 'Street & Editorial',
        image: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_19.54.43_ffc29176.jpeg',
        alt: 'Black-and-white outdoor portrait of Nawaz adjusting sunglasses',
      },
    ],
  },
  contactPage: {
    heading: 'contact',
    subtitle: 'Bookings, collaborations, and print inquiries.',
  },
};
