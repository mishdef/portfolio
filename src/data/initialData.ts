import { PortfolioData } from '../types/portfolio';

export const INITIAL_PORTFOLIO_DATA: PortfolioData = {
  profile: {
    badgeAgency: 'HARSHSUPREMACY',
    badgeId: 'P-9A73J',
    badgeSec: 'SEC: 18',
    badgeCode: 'AABBCC',
    badgeYear: '2007©',
    badgeSub: 'harshsupremacyclubagency',
    name: 'Darren Watkins',
    role: 'Creative Director & Visual Strategist',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
    bio: 'Exploring the intersection of physical tactility, avant-garde fashion, and digital interfaces. Crafting comprehensive visual identities, editorial campaigns, and interactive media archives.',
    status: 'Available for Select Projects & Art Direction',
    email: 'darren.watkins@archive-studio.com',
    telegram: 't.me/darren_creative',
    instagram: '@harshsupremacy',
    github: 'github.com/darrenwatkins',
    behance: 'behance.net/darrenwatkins',
    modelCard: {
      name: 'Mike / Darren',
      eyes: 'Black',
      hair: 'Black',
      height: '188 cm',
      location: 'Studio031, Berea, South Africa',
      locationDetails: '39 Station Drive, Berea, KwaZulu-Natal, 4001',
      keywords: 'Noire, Brutalism, Physical Media, Archival',
      moods: 'opulent, avant-garde, raw, tactile',
      wearing: 'Origine Custom Atelier',
      tips: 'Embody the art, preserve the physical grain',
      lookNumber: '24'
    }
  },
  projects: [
    {
      id: 'proj-1',
      title: 'Origine Fashion Exhibit',
      category: 'Editorial & Exhibition',
      year: '2025',
      client: 'Studio031 & Galerie Noire',
      role: 'Lead Art Director, Spatial & Print Lead',
      description: 'A multi-layered avant-garde fashion exhibition accompanied by a limited edition of archival dossiers, large-format prints, and a Polaroid catalog.',
      details: 'The concept centered on materiality: A3 kraft folders, handwritten curatorial notes, vintage Polaroids, and disciplined Swiss typography. Exhibited across three international galleries.',
      tags: ['Editorial', 'Art Direction', 'Scenography', 'Print Archive'],
      imageUrl: '/assets/aistudio/1022669027898120937_62b13a81.jfif',
      featured: true,
      externalLink: 'https://archive-exhibit.example.com'
    },
    {
      id: 'proj-2',
      title: 'Harsh Supremacy Club Pass Identity',
      category: 'Brand Identity & Hardware',
      year: '2024',
      client: 'Harsh Supremacy Agency',
      role: 'Identity Designer & Physical Artifact Engineer',
      description: 'A club pass and badge system featuring individualized barcoding, laser-engraved metal carabiners, and ultrasonically welded PVC holders.',
      details: 'Developed the visual language for a private collective: monochrome aesthetics, industrial security markers, micro-typography, and a reimagining of the classic ID badge as a collectible design object.',
      tags: ['Branding', 'Physical Artifacts', 'Packaging', 'Typography'],
      imageUrl: '/assets/aistudio/download__25__dcd1b9f4.jfif',
      featured: true
    },
    {
      id: 'proj-3',
      title: 'Monochrome Kinetics',
      category: 'Digital Experience & WebGL',
      year: '2024',
      client: 'Kinetics Audio Lab',
      role: 'Creative Technologist & UI Director',
      description: 'An interactive sound installation and digital audio laboratory responding to physical motion and cursor velocity.',
      details: 'An audiovisual synthesizer exploring the mechanical acoustics of vintage printing presses and magnetic tape reels. Winner of FWA Site of the Day and Awwwards Nominee.',
      tags: ['Interaction', 'Generative Sound', 'WebGL', 'UI/UX'],
      imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=80',
      featured: false
    },
    {
      id: 'proj-4',
      title: 'Tactile Archives Specimen Book',
      category: 'Print & Publication',
      year: '2023',
      client: 'Museum of Ephemera',
      role: 'Editorial Director & Book Designer',
      description: 'A monograph studying 20th-century physical passes, tickets, and archival index cards, risograph-printed on cotton stock.',
      details: 'Limited run of 500 hand-numbered copies with removable inserts, tracing paper overlays, and metal eyelet bindings.',
      tags: ['Book Design', 'Risograph', 'Typography', 'Curation'],
      imageUrl: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=1000&q=80',
      featured: false
    }
  ],
  resume: {
    summary: 'Art director and principal visual designer with 9+ years of experience across branding, editorial design, physical artifacts, and digital interfaces. Focused on crafting strong visual metaphors and tangible brand experiences.',
    skills: [
      'Art Direction & Creative Strategy',
      'Editorial & Book Design',
      'Tactile Physical Artifacts & Packaging',
      'Brand Identity Systems',
      'Typography & Micro-composition',
      'Creative Frontend Prototyping',
      'Spatial & Exhibition Layout'
    ],
    tools: [
      'Figma & FigJam',
      'Adobe InDesign / Photoshop / Illustrator',
      'Cinema 4D / Blender',
      'React / TypeScript / Tailwind CSS',
      'Motion Design & Framer Motion',
      'Print Prepress & Risograph'
    ],
    languages: [
      'English (Native / Fluent)',
      'French (Conversational)',
      'German (Basic)'
    ],
    experience: [
      {
        id: 'exp-1',
        period: '2022 — Present',
        role: 'Head of Creative / Art Director',
        company: 'Archive Dossier Studio & Harsh Supremacy',
        location: 'Paris — Remote',
        description: 'Leading brand art direction, curating visual campaigns, designing physical collateral, and building interactive media platforms for clients across fashion, architecture, and technology.',
        achievements: [
          'Created a series of 14 signature physical ID artifacts and museum catalogs',
          'Architected a digital archive platform reaching 200,000+ visitors',
          'Built and mentored a multidisciplinary team of 6 designers and creative developers'
        ]
      },
      {
        id: 'exp-2',
        period: '2019 — 2022',
        role: 'Senior Visual & Product Designer',
        company: 'Atelier Noire Media',
        location: 'Berlin',
        description: 'Developed brand ecosystems, limited-edition print publications, and spatial exhibition concepts.',
        achievements: [
          'Launched 18 end-to-end rebrands for cultural institutions',
          'Winner of Red Dot Award: Brands & Communication Design'
        ]
      },
      {
        id: 'exp-3',
        period: '2016 — 2019',
        role: 'Brand & Graphic Designer',
        company: 'Bureau Typographique',
        location: 'Zurich',
        description: 'Type design, poster layouts, festival visual systems, and event identity development.',
        achievements: [
          'Designed 4 display typefaces for contemporary art festivals',
          'Art-directed over 50 international exhibition posters and catalogs'
        ]
      }
    ],
    education: [
      {
        id: 'edu-1',
        period: '2014 — 2018',
        degree: 'B.A. in Visual Communication & Graphic Design',
        institution: 'Academy of Art & Design',
        location: 'Basel, Switzerland'
      },
      {
        id: 'edu-2',
        period: '2020',
        degree: 'Intensive in Typography & Spatial Media',
        institution: 'Bauhaus Summer Academy',
        location: 'Dessau, Germany'
      }
    ]
  },
  archive: [
    {
      id: 'arch-1',
      title: 'Origine Lookbook #24',
      imageUrl: '/assets/aistudio/1022669027898120937_62b13a81.jfif',
      date: 'October 2025',
      location: 'Studio031, Berea',
      notes: 'Look 24: opulent, avant-garde. Mike during studio fitting.',
      rotation: -3
    },
    {
      id: 'arch-2',
      title: 'Access Pass Prototype',
      imageUrl: '/assets/aistudio/download__25__dcd1b9f4.jfif',
      date: 'August 2024',
      location: 'Harsh Supremacy Workshop',
      notes: 'Final accreditation sample with carabiner clasp and P-9A73J barcode.',
      rotation: 2
    },
    {
      id: 'arch-3',
      title: 'Studio Material Study',
      imageUrl: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80',
      date: 'May 2024',
      location: 'Atelier Archive',
      notes: 'Tactile tests of heavyweight cotton paper and brushed metal clips.',
      rotation: -1.5
    },
    {
      id: 'arch-4',
      title: 'Exhibition Setup Night',
      imageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80',
      date: 'November 2024',
      location: 'Galerie Noire',
      notes: 'Lighting calibration and rigging of large-format archival banners.',
      rotation: 3
    }
  ]
};

const STORAGE_KEY = 'archive_dossier_portfolio_data_en_v1';

export function loadPortfolioData(): PortfolioData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_PORTFOLIO_DATA;
    const parsed = JSON.parse(raw);
    return {
      ...INITIAL_PORTFOLIO_DATA,
      ...parsed,
      profile: {
        ...INITIAL_PORTFOLIO_DATA.profile,
        ...(parsed.profile || {}),
        modelCard: {
          ...INITIAL_PORTFOLIO_DATA.profile.modelCard,
          ...(parsed.profile?.modelCard || {})
        }
      }
    };
  } catch (e) {
    console.warn('Failed to parse portfolio data from localStorage, using initial', e);
    return INITIAL_PORTFOLIO_DATA;
  }
}

export function savePortfolioData(data: PortfolioData): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.error('Failed to save portfolio data to localStorage', e);
  }
}

export function resetPortfolioData(): PortfolioData {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (e) {
    console.error('Failed to clear localStorage', e);
  }
  return INITIAL_PORTFOLIO_DATA;
}
