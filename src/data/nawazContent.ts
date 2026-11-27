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
    phone: '+39 339 335 7063',
    instagramHandle: '@infamous.lectic',
    instagramUrl: 'https://www.instagram.com/infamous.lectic/',
    email: 'infamouslectic@gmail.com',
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
    heading: 'ABOUT',
    contactHeadingLines: ['Contact', 'Me'] as const,
    bioText:
      "I'm Nawaz, a Photographer with a fascination for the unconventional. My work moves between portraiture, events, documentary, theatre, graduations, and creative photography. I enjoy experimenting with different styles, playing with light and composition, and finding new ways to tell stories through images. Sometimes it's carefully crafted, sometimes it's spontaneous, and sometimes it's a little strange. That's the point. I believe photography doesn't have to fit into a single box. I'm drawn to the beautiful, the chaotic, the candid, the dramatic, and everything in between. Whether I'm documenting a moment as it unfolds or building an idea from scratch, I like approaching every project with curiosity and a willingness to try something different. Eclectic by nature, with a restless eye for the unusual and a passion for creating something different.",
  },
  servicesPage: {
    heading: 'services',
    subtitle: 'Photography & Direction Offerings',
    items: [
      {
        id: 'brand-creative',
        titleLines: ['Brand & Creative', 'Photography'] as const,
        description:
          'Included: Pre-shoot discussion; basic moodboard or visual direction; photography at one agreed location; edited digital photographs;\norganic social media and website usage for the commissioning brand',
        price: '€85',
      },
      {
        id: 'portrait',
        titleLines: ['Portrait', 'Photography'] as const,
        description:
          'Included: One agreed location; basic creative direction and posing guidance; colour grading and selected retouching; digital delivery within 5–7 working days.',
        price: '€45',
      },
      {
        id: 'event',
        titleLines: ['Event', 'Photography'] as const,
        description:
          'Additional event coverage: €50 per hour. Includes professionally selected and edited photographs, consistent colour correction, high-resolution JPEG files, an online gallery or digital download, and typical delivery within 5–7 working days.',
        price: '€65',
      },
      {
        id: 'graduation',
        titleLines: ['Graduation', 'Photography'] as const,
        description:
          'Key graduation moments; individual portraits; a few photos with friends and family; family photos when available; approximately 20 edited photos. More than one person/ Multiple person rates also available.',
        price: '€35',
      },
    ],
    documentaryItem: {
      id: 'documentary',
      titleLines: ['Documentary', 'Photography'] as const,
      description:
        'Professional documentary photography capturing performances, rehearsals, and cultural productions, with expertly edited high-resolution images, consistent colour grading, and digital gallery delivery.',
      price: '€140',
    },
    moreSoonLines: ['MORE', 'SERVICES', 'SOON .'] as const,
    extrasCard: {
      titleLines: ['Additional Services and', 'Extras'] as const,
      description:
        'Our additional services and extras are designed to give clients greater flexibility and allow them to customise their photography experience according to their individual requirements. Clients can extend their scheduled photography session with additional shooting hours (€50 per hour) if they require more time to capture important moments. For those who need their photographs sooner, we offer express delivery, with edited images delivered within 48 hours (€30) or 24 hours (€50). Clients who would like a larger collection of photographs can request an additional 10 edited images for €25, while advanced retouching is available at €10 per image for more detailed editing and refinement. If a project requires photography outside Messina, travel expenses will be quoted separately depending on the location. Additional shooting locations can also be arranged, starting from €15 per location, providing more variety in the final collection. Furthermore, clients can request individual additional photographs at €5 per photo. These optional extras ensure that every photography package can be tailored to the client’s schedule, creative vision, and desired final deliverables.',
    },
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
    categories: [
      {
        id: 'portrait' as const,
        title: 'PORTRAIT PHOTOGRAPHY',
        titleLines: ['PORTRAIT', 'PHOTOGRAPHY'] as const,
        titleVariant: 'asymmetric' as const,
        subtitle: 'Intimate studio and natural-light portraiture built around character, shadow, and presence.',
        theme: 'dark' as const,
        frames: [
          {
            id: 'portrait-1',
            title: 'Golden Shadow Floral Portrait',
            year: '2025',
            image: '/assets/work/portrait-1.jpg',
            alt: 'Warm golden chiaroscuro portrait of a woman holding white roses in shadow',
            box: { left: '7.153%', top: '7.900%', width: '36.111%', height: '37.554%' },
          },
          {
            id: 'portrait-2',
            title: 'Shaft of Light Study',
            year: '2025',
            image: '/assets/work/portrait-2.jpg',
            alt: 'Close-up portrait illuminated by a single warm diagonal beam of sunlight across the eyes',
            box: { left: '15.069%', top: '46.429%', width: '28.194%', height: '29.221%' },
          },
          {
            id: 'portrait-3',
            title: 'Amber Studio Portrait I',
            year: '2025',
            image: '/assets/work/portrait-3.jpg',
            alt: 'Vertical warm-lit studio portrait of a woman in an off-shoulder black lace dress',
            box: { left: '45.069%', top: '7.900%', width: '32.847%', height: '76.840%' },
          },
          {
            id: 'portrait-4',
            title: 'Amber Studio Portrait II',
            year: '2025',
            image: '/assets/work/portrait-4.jpg',
            alt: 'Side-profile warm studio portrait in black lace dress against amber backdrop',
            box: { left: '79.375%', top: '27.489%', width: '17.431%', height: '40.693%' },
          },
        ],
      },
      {
        id: 'event' as const,
        title: 'EVENT COVERAGE',
        titleLines: ['EVENT', 'COVERAGE'] as const,
        titleVariant: 'asymmetric' as const,
        subtitle: 'Unscripted atmosphere, graduations, live gatherings, and candid storytelling as moments unfold.',
        theme: 'light' as const,
        frames: [
          {
            id: 'event-1',
            title: 'Masquerade & Costume Crowd',
            year: '2025',
            image: '/assets/work/event-1.jpg',
            alt: 'Flash-lit group photograph of guests in Halloween masks and theatrical makeup',
            box: { left: '8.264%', top: '10.823%', width: '30.278%', height: '35.606%' },
          },
          {
            id: 'event-2',
            title: 'After-Hours Ensemble',
            year: '2025',
            image: '/assets/work/event-2.jpg',
            alt: 'Four costumed party guests posing together in dramatic direct flash lighting',
            box: { left: '10.556%', top: '47.944%', width: '27.917%', height: '27.706%' },
          },
          {
            id: 'event-3',
            title: 'Backstage Jester',
            year: '2025',
            image: '/assets/work/event-3.jpg',
            alt: 'Candid vertical portrait of a guest in painted face makeup and ruffled costume',
            box: { left: '39.931%', top: '10.823%', width: '26.319%', height: '64.827%' },
          },
          {
            id: 'event-4',
            title: 'Red Jacket Flash Portrait',
            year: '2025',
            image: '/assets/work/event-4.jpg',
            alt: 'Dynamic close-up party portrait in a red leather jacket and tinted sunglasses',
            box: { left: '68.125%', top: '10.823%', width: '28.125%', height: '64.502%' },
          },
        ],
      },
      {
        id: 'documentary' as const,
        title: 'DOCUMENTARY & THEATRE',
        titleLines: ['DOCUMENTARY', '& THEATRE'] as const,
        titleVariant: 'even' as const,
        subtitle: 'Dramatic stage lighting, rehearsal stillness, and raw documentary narratives.',
        theme: 'dark' as const,
        frames: [
          {
            id: 'doc-1',
            title: 'Two Masks in Darkness',
            year: '2025',
            image: '/assets/work/doc-1.jpg',
            alt: 'Stage performer wearing a sculpted mask and holding a second mask under warm spotlight',
            box: { left: '5.278%', top: '2.814%', width: '34.653%', height: '35.931%' },
          },
          {
            id: 'doc-2',
            title: 'Reaching into the Spotlight',
            year: '2025',
            image: '/assets/work/doc-2.jpg',
            alt: 'Two masked actors looking upward toward a dramatic beam of stage light against pitch black',
            box: { left: '41.319%', top: '3.030%', width: '19.792%', height: '35.931%' },
          },
          {
            id: 'doc-3',
            title: 'Dialogue on Stage',
            year: '2025',
            image: '/assets/work/doc-3.jpg',
            alt: 'Two masked theatre performers locked in tense dialogue on a dark stage',
            box: { left: '14.306%', top: '40.152%', width: '25.625%', height: '33.442%' },
          },
          {
            id: 'doc-4',
            title: 'Violet Confrontation',
            year: '2025',
            image: '/assets/work/doc-4.jpg',
            alt: 'Two masked actors facing each other under purple and warm side lighting',
            box: { left: '41.319%', top: '40.476%', width: '49.306%', height: '56.277%' },
          },
        ],
      },
      {
        id: 'creative' as const,
        title: 'CREATIVE PHOTOGRAPHY',
        titleLines: ['CREATIVE', 'PHOTOGRAPHY'] as const,
        titleVariant: 'asymmetric' as const,
        subtitle: 'Experimental compositions, sculpted contrast, and expressive visual concepts.',
        theme: 'dark' as const,
        frames: [
          {
            id: 'creative-1',
            title: 'Crimson Stratocaster & Books',
            year: '2025',
            image: '/assets/work/creative-1.jpg',
            alt: 'Overhead still life with a red electric guitar, novels, and scattered objects on white sheets',
            box: { left: '7.153%', top: '3.247%', width: '35.694%', height: '36.797%' },
          },
          {
            id: 'creative-2',
            title: 'Through Crimson Hands',
            year: '2025',
            image: '/assets/work/creative-2.jpg',
            alt: 'Close-up conceptual portrait framed between blood-splattered hands and protective glasses',
            box: { left: '44.028%', top: '3.247%', width: '31.250%', height: '36.580%' },
          },
          {
            id: 'creative-3',
            title: 'Candlelit Overhead Study',
            year: '2025',
            image: '/assets/work/creative-3.jpg',
            alt: 'High-angle overhead composition of a figure curled beside a candle and red guitar on draped cloth',
            box: { left: '11.111%', top: '42.208%', width: '22.708%', height: '31.710%' },
          },
          {
            id: 'creative-4',
            title: 'Silence in the Lab',
            year: '2025',
            image: '/assets/work/creative-4.jpg',
            alt: 'Conceptual darkroom-toned portrait of a red-haired subject in lab coat holding a finger to lips',
            box: { left: '34.931%', top: '41.991%', width: '25.694%', height: '53.355%' },
          },
          {
            id: 'creative-5',
            title: 'Compass & Taper Candle',
            year: '2025',
            image: '/assets/work/creative-5.jpg',
            alt: 'Overhead chiaroscuro study of a glowing taper candle, compass, and playing card in darkness',
            box: { left: '61.736%', top: '41.991%', width: '22.778%', height: '53.355%' },
          },
        ],
      },
    ],
    creativeShowcase: {
      titleLines: ['INFAMOUS', 'LECTIC'] as const,
      statement:
        "Photography, to me, is more than the art of capturing what the eyes can see; it is the art of interpreting what the heart and mind perceive. It is about finding stories in ordinary moments, discovering beauty in imperfections, and turning fleeting experiences into something timeless. I'm Nawaz, a photographer fascinated by the unconventional, drawn to the interplay of light, shadows, emotions, and perspectives. My work spans portraiture, events, documentary, theatre, graduations, and creative photography, allowing me to explore different visual languages and storytelling styles. I enjoy experimenting with composition, embracing spontaneity, and challenging conventional approaches to create images that feel genuine, expressive, and occasionally unexpected. Whether I'm documenting life as it unfolds or bringing an imagined concept to life, I approach every project with curiosity and an open mind. I believe photography should never be confined to a single style or definition; it should be free to evolve, surprise, provoke thought, and evoke emotion. Eclectic by nature and restless in vision, I strive to create photographs that are not merely seen, but felt and remembered.",
    },
  },
  contactPage: {
    heading: 'contact',
    subtitle: 'Bookings, collaborations, and print inquiries.',
    rateCard: {
      label: 'Download Rate Card',
      href: '/assets/aistudio/Infamous_Lectic___Photography_Rate_Card_dbd072fe.pdf',
      downloadName: 'Infamous-Lectic-Photography-Rate-Card.pdf',
    },
  },
};
