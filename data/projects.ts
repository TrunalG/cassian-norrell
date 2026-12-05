export interface Project {
  slug: string
  title: string
  client: string
  role: string
  year: string
  alt: string
  synopsis: string
  image: string
  hoverImage: string
  video: string
  gallery: string[]
}

export const HERO_VIDEO =
  'https://framerusercontent.com/assets/OkFJ1jaWFt0bE4PnFt7S2IOvA.mp4'
export const HERO_POSTER =
  'https://framerusercontent.com/images/pbMbyMBRvjkhCG0yBQuKLkbW2OA.jpeg?scale-down-to=2048&width=2912&height=1632'
export const SHOWREEL_VIDEO =
  'https://framerusercontent.com/assets/As8Zelyphu18fIUuYQNJdR5f2o.mp4'

export const projects: Project[] = [
  {
    slug: 'silent-craft',
    title: 'Silent Craft',
    client: 'ROLEEX',
    role: 'Cinematography',
    year: '2021',
    alt: 'Green Fern',
    synopsis:
      'An intimate exploration of mechanical precision and natural stillness, pairing macro horology textures with quiet atmospheric landscapes.',
    image:
      'https://framerusercontent.com/images/pbMbyMBRvjkhCG0yBQuKLkbW2OA.jpeg?scale-down-to=2048&width=2912&height=1632',
    hoverImage:
      'https://framerusercontent.com/images/O11o3SGA1T3SRr4kAURlQxmhBQ.jpg?scale-down-to=2048&width=5801&height=3867',
    video:
      'https://framerusercontent.com/assets/XxUhRfuareWJNX7PM6ULwREN3ms.mp4',
    gallery: [
      'https://framerusercontent.com/images/pbMbyMBRvjkhCG0yBQuKLkbW2OA.jpeg?scale-down-to=2048&width=2912&height=1632',
      'https://framerusercontent.com/images/iMu6XV21ueq7vFpzWyeBtiKqJM.jpg?scale-down-to=2048&width=5152&height=6864',
    ],
  },
  {
    slug: 'urban-shadow',
    title: 'Urban Shadow',
    client: 'NIKE',
    role: 'Director & Cinematography',
    year: '2023',
    alt: 'White running shoe in an urban setting',
    synopsis:
      'Kinetic street-level storytelling capturing dawn runners cutting through concrete geometry, shadow, and sodium-lit alleyways.',
    image:
      'https://framerusercontent.com/images/O11o3SGA1T3SRr4kAURlQxmhBQ.jpg?scale-down-to=2048&width=5801&height=3867',
    hoverImage:
      'https://framerusercontent.com/images/6ySR7v9DPy8ERkSdr1favg4bCaY.jpg?scale-down-to=2048&width=2160&height=2700',
    video:
      'https://framerusercontent.com/assets/DRL3Xn8OSFOp1VRX0y46WTzfXY.mp4',
    gallery: [
      'https://framerusercontent.com/images/O11o3SGA1T3SRr4kAURlQxmhBQ.jpg?scale-down-to=2048&width=5801&height=3867',
      'https://framerusercontent.com/images/6ySR7v9DPy8ERkSdr1favg4bCaY.jpg?scale-down-to=2048&width=2160&height=2700',
    ],
  },
  {
    slug: 'echoes',
    title: 'Echoes',
    client: 'THE WEEKEND',
    role: 'Director',
    year: '2024',
    alt: 'Band performing on stage',
    synopsis:
      'A nocturnal live performance film drenched in tungsten haze, anamorphic flares, and raw stage energy.',
    image:
      'https://framerusercontent.com/images/azVf3RceAJJ0VpdemBlApwEsbEc.jpg?scale-down-to=2048&width=6720&height=4480',
    hoverImage:
      'https://framerusercontent.com/images/UM1vOsnrNMG8r5wJARx2PaBck.jpg?scale-down-to=2048&width=3936&height=2624',
    video:
      'https://framerusercontent.com/assets/4favH3fVwvyqtWwdqDeb15c8C5c.mp4',
    gallery: [
      'https://framerusercontent.com/images/azVf3RceAJJ0VpdemBlApwEsbEc.jpg?scale-down-to=2048&width=6720&height=4480',
      'https://framerusercontent.com/images/UM1vOsnrNMG8r5wJARx2PaBck.jpg?scale-down-to=2048&width=3936&height=2624',
    ],
  },
  {
    slug: 'midnight-run',
    title: 'Midnight Run',
    client: 'PORSCHE',
    role: 'Director & Cinematography',
    year: '2024',
    alt: 'Black Porsche on the road',
    synopsis:
      'High-speed canyon pursuit filmed on Russian Arm and 35mm lenses, celebrating silhouette, asphalt, and engine resonance.',
    image:
      'https://framerusercontent.com/images/6ySR7v9DPy8ERkSdr1favg4bCaY.jpg?scale-down-to=2048&width=2160&height=2700',
    hoverImage:
      'https://framerusercontent.com/images/pbMbyMBRvjkhCG0yBQuKLkbW2OA.jpeg?scale-down-to=2048&width=2912&height=1632',
    video:
      'https://framerusercontent.com/assets/gLSHobDSGN5FaMzTaFr5cNtEL4.mp4',
    gallery: [
      'https://framerusercontent.com/images/6ySR7v9DPy8ERkSdr1favg4bCaY.jpg?scale-down-to=2048&width=2160&height=2700',
      'https://framerusercontent.com/images/O11o3SGA1T3SRr4kAURlQxmhBQ.jpg?scale-down-to=2048&width=5801&height=3867',
    ],
  },
  {
    slug: 'neon-pulse',
    title: 'Neon Pulse',
    client: 'SONY MUSIC',
    role: 'Cinematography',
    year: '2025',
    alt: 'Musicians performing together',
    synopsis:
      'Choreographed single-take visual album piece bathed in monochrome strobes and shifting neon reflections.',
    image:
      'https://framerusercontent.com/images/UM1vOsnrNMG8r5wJARx2PaBck.jpg?scale-down-to=2048&width=3936&height=2624',
    hoverImage:
      'https://framerusercontent.com/images/azVf3RceAJJ0VpdemBlApwEsbEc.jpg?scale-down-to=2048&width=6720&height=4480',
    video:
      'https://framerusercontent.com/assets/BOC1goZR2pHAjmVZbK1gxxX2Yi0.mp4',
    gallery: [
      'https://framerusercontent.com/images/UM1vOsnrNMG8r5wJARx2PaBck.jpg?scale-down-to=2048&width=3936&height=2624',
      'https://framerusercontent.com/images/azVf3RceAJJ0VpdemBlApwEsbEc.jpg?scale-down-to=2048&width=6720&height=4480',
    ],
  },
  {
    slug: 'the-artisan',
    title: 'The Artisan',
    client: 'MACALLAN',
    role: 'Director & Cinematography',
    year: '2025',
    alt: 'Whiskey tasting glasses',
    synopsis:
      'A tactile brand film tracing oak casks, amber light, and the patience of Speyside distillation.',
    image:
      'https://framerusercontent.com/images/iMu6XV21ueq7vFpzWyeBtiKqJM.jpg?scale-down-to=2048&width=5152&height=6864',
    hoverImage:
      'https://framerusercontent.com/images/pbMbyMBRvjkhCG0yBQuKLkbW2OA.jpeg?scale-down-to=2048&width=2912&height=1632',
    video:
      'https://framerusercontent.com/assets/HlIHQt6oUlgSpcbkmg21IEEF0.mp4',
    gallery: [
      'https://framerusercontent.com/images/iMu6XV21ueq7vFpzWyeBtiKqJM.jpg?scale-down-to=2048&width=5152&height=6864',
      'https://framerusercontent.com/images/pbMbyMBRvjkhCG0yBQuKLkbW2OA.jpeg?scale-down-to=2048&width=2912&height=1632',
    ],
  },
]

export const whyChooseUs = [
  {
    number: '001',
    title: 'Studio Photography',
    description:
      'CONTROLLED STUDIO SESSIONS FOCUSED ON FORM, SURFACES AND DETAILS. IDEAL FOR CLEAN VISUALS, CATALOGS AND BRAND-FOCUSED CONTENT.',
  },
  {
    number: '002',
    title: 'Location Shooting',
    description:
      'ON-LOCATION PHOTOGRAPHY USING NATURAL LIGHT AND ENVIRONMENTS. DESIGNED TO PLACE THE CAR IN A CONTEXT THAT ENHANCES ITS CHARACTER.',
  },
  {
    number: '003',
    title: 'Detail & Design',
    description:
      'CLOSE-UP IMAGERY HIGHLIGHTING MATERIALS, LINES AND CRAFTSMANSHIP. PERFECT FOR EMPHASIZING DESIGN LANGUAGE AND PREMIUM DETAILS.',
  },
  {
    number: '004',
    title: 'Post-Production',
    description:
      'IMAGE SELECTION, RETOUCHING AND COLOR CONSISTENCY. DELIVERING A CLEAN AND COHESIVE FINAL VISUAL SET.',
  },
]

export const services = [
  {
    title: 'TV & Online Commercials',
    description:
      'HIGH-IMPACT ADVERTISING CAMPAIGNS DESIGNED TO GRAB ATTENTION AND DRIVE ACTION ACROSS BROADCAST AND DIGITAL.',
    image:
      'https://framerusercontent.com/images/pbMbyMBRvjkhCG0yBQuKLkbW2OA.jpeg?scale-down-to=2048&width=2912&height=1632',
  },
  {
    title: 'Brand Films',
    description:
      "DEEP-DIVE NARRATIVES THAT COMMUNICATE YOUR COMPANY'S ETHOS, HISTORY, AND VISION WITH CINEMATIC FLAIR.",
    image:
      'https://framerusercontent.com/images/O11o3SGA1T3SRr4kAURlQxmhBQ.jpg?scale-down-to=2048&width=5801&height=3867',
  },
  {
    title: 'Music Videos',
    description:
      "VISUALLY STRIKING ACCOMPANIMENTS TO AUDIO TRACKS, TAILORED TO THE ARTIST'S UNIQUE AESTHETIC.",
    image:
      'https://framerusercontent.com/images/azVf3RceAJJ0VpdemBlApwEsbEc.jpg?scale-down-to=2048&width=6720&height=4480',
  },
  {
    title: 'Documentaries',
    description:
      'COMPELLING SHORT-FORM AND FEATURE-LENGTH NON-FICTION STORYTELLING WITH A PREMIUM LOOK.',
    image:
      'https://framerusercontent.com/images/6ySR7v9DPy8ERkSdr1favg4bCaY.jpg?scale-down-to=2048&width=2160&height=2700',
  },
  {
    title: 'Live Performance',
    description:
      'MULTI-CAMERA COVERAGE OF EVENTS, CONCERTS, AND EXCLUSIVE PERFORMANCES CAPTURED IN HIGH FIDELITY.',
    image:
      'https://framerusercontent.com/images/UM1vOsnrNMG8r5wJARx2PaBck.jpg?scale-down-to=2048&width=3936&height=2624',
  },
  {
    title: 'Social Content Packs',
    description:
      'VERTICAL CUTS, TEASERS, AND MULTI-RATIO DELIVERABLES OPTIMIZED SPECIFICALLY FOR SOCIAL ALGORITHMS.',
    image:
      'https://framerusercontent.com/images/iMu6XV21ueq7vFpzWyeBtiKqJM.jpg?scale-down-to=2048&width=5152&height=6864',
  },
]

export const faqs = [
  {
    question: 'What is the typical budget range for a project?',
    answer:
      'BUDGETS VARY GREATLY DEPENDING ON THE SCALE OF PRODUCTION, NUMBER OF SHOOTING DAYS, LOCATIONS, AND POST-PRODUCTION NEEDS (CGI, SPECIALIZED COLOR GRADING). CONTACT US FOR A CUSTOM QUOTE TAILORED TO YOUR REQUIREMENTS.',
  },
  {
    question: 'How long does the process take from brief to final video?',
    answer:
      'FOR A STANDARD COMMERCIAL, IT TYPICALLY TAKES 3-4 WEEKS FROM PRE-PRODUCTION TO FINAL DELIVERY. HOWEVER, TIMELINES CAN BE ADJUSTED FOR MORE URGENT PROJECTS.',
  },
  {
    question: 'Do you provide ideas and scripts, or just production execution?',
    answer:
      'WE PROVIDE END-TO-END SERVICES. IF YOU ALREADY HAVE A SCRIPT FROM AN AGENCY, WE ARE READY TO EXECUTE IT. IF NOT, OUR CREATIVE TEAM CAN HELP DEVELOP THE CONCEPT, TREATMENT, AND FINAL SCRIPT.',
  },
  {
    question: 'In what format will we receive the final files?',
    answer:
      'WE DELIVER MASTER FILES IN HIGH-QUALITY PRORES FORMAT, ALONG WITH COMPRESSED VERSIONS (H.264/H.265) READY FOR BROADCAST ACROSS VARIOUS PLATFORMS.',
  },
  {
    question: 'Do you collaborate with other agencies as a production partner?',
    answer:
      'VERY OFTEN. WE ARE USED TO COLLABORATING WITH CREATIVE AGENCIES, PR AGENCIES, AND IN-HOUSE MARKETING TEAMS AS THEIR PRODUCTION HOUSE PARTNER.',
  },
]

export const btsGallery = [
  'https://framerusercontent.com/images/pbMbyMBRvjkhCG0yBQuKLkbW2OA.jpeg?scale-down-to=2048&width=2912&height=1632',
  'https://framerusercontent.com/images/O11o3SGA1T3SRr4kAURlQxmhBQ.jpg?scale-down-to=2048&width=5801&height=3867',
  'https://framerusercontent.com/images/azVf3RceAJJ0VpdemBlApwEsbEc.jpg?scale-down-to=2048&width=6720&height=4480',
  'https://framerusercontent.com/images/6ySR7v9DPy8ERkSdr1favg4bCaY.jpg?scale-down-to=2048&width=2160&height=2700',
  'https://framerusercontent.com/images/UM1vOsnrNMG8r5wJARx2PaBck.jpg?scale-down-to=2048&width=3936&height=2624',
  'https://framerusercontent.com/images/iMu6XV21ueq7vFpzWyeBtiKqJM.jpg?scale-down-to=2048&width=5152&height=6864',
  'https://framerusercontent.com/images/pbMbyMBRvjkhCG0yBQuKLkbW2OA.jpeg?scale-down-to=2048&width=2912&height=1632',
  'https://framerusercontent.com/images/azVf3RceAJJ0VpdemBlApwEsbEc.jpg?scale-down-to=2048&width=6720&height=4480',
  'https://framerusercontent.com/images/O11o3SGA1T3SRr4kAURlQxmhBQ.jpg?scale-down-to=2048&width=5801&height=3867',
]
