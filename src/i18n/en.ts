
export type Accent = { pre?: string; accent: string; post?: string };

export const en = {
  lang: "en",
  switchTo: "فارسی",

  site: {
    name: "Arya Aghel",
    tagline: "Architecture & Design",
    credit: "Tannaz Samiyan",
  },

  nav: {
    home: "Home",
    projects: "Projects",
    about: "About",
    services: "Services",
    contact: "Contact",
  },

  ui: {
    openMenu: "Open menu",
    closeMenu: "Close menu",
    mainNav: "Main navigation",
    mobileNav: "Mobile navigation",
    footerNav: "Footer navigation",
    breadcrumb: "Breadcrumb",
    viewProject: "View project:",
    callUs: "Call us",
    contactUs: "Contact us",
    sqm: "m²",
    prevImage: "Previous image",
    nextImage: "Next image",
    closeGallery: "Close gallery",
    openImage: "Open image",
  },

  hero: {
    aria: "Introduction",
    slogan:
      "We build not for the day we hand over the keys, but for all the days you will live there.",
    sloganLine1: "We don't build for handover day",
    sloganLine2: "but for all the days you'll live there",
    cta1: "Send",
    cta2: "request",
  },

  featured: {
    eyebrow: "Selected work",
    title: "Projects",
    more: "More projects",
    marquee: "PROJECTS",
  },

  philosophy: {
    l1: "We are in favor of",
    l2: "aesthetics in details",
    l3: "Design, that is inspired by nature",
  },

  vision: {
    eyebrow: "Philosophy",
    h1: "10 years experience",
    h2: "in combination with",
    h3: "a distinct vision",
    p: [
      "Arya Aghel is a designer and developer of luxury architectural projects, focused on creating distinctive spaces where design quality, precision in execution, and the experience of living come together.",
      "We believe architecture is not only about form and function. It is about creating a meaningful relationship between people and the spaces around them.",
      "Every project begins with understanding: the context, the individual, and the way a space is meant to be experienced.",
      "At Arya Aghel Architecture Studio, design is a process of discovering balance between material, light, proportion, and human experience.",
    ],
  },

  stagesMarquee: "WORK STAGES",

  services: {
    equipment: {
      title: "EQUIPMENT",
      description:
        "Our experienced procurement team will select, negotiate, purchase and install all your furniture, appliances and decor according to the implementation and project schedules. You will not need to worry whether the curtains should be this color, where to find them, or whether the sofa will arrive on time. Significant savings in your money and time.",
    },

    "interior-design": {
      title: "INTERIOR DESIGN",
      description:
        "We will create a space in which it will be comfortable and cozy for you. After all, the interior is dictated by the habits, preferences and characters of its owners, and not by fleeting trends. We will create a space that will live in your rhythm. At the center of every project is you.",
    },

    "architectural-design": {
      title: "ARCHITECTURAL DESIGN",
      description:
        "Beautiful architecture is a living, thoughtful and functional space in which to live, not just sleep. We will create it for you, taking into account all your wishes. A house for a large family, a villa on the coast, a house in the forest: you can trust us with any of your dreams.",
    },

    renovation: {
      title: "RENOVATION",
      description:
        "With minimal investment, we will update your favorite old house, restaurant or hotel. The charm of the past will remain, but the fatigue of years will disappear, so the space can serve for many years to come.",
    },

    "authors-supervision": {
      title: "SUPERVISION DURING CONSTRUCTION",
      description:
        "We will take care of all the pains of repair and make sure that beautiful pictures of interiors become your new reality. Our specialists will control all stages of implementation, contractors and timings. You will only have to enjoy the result.",
    },

    implementation: {
      title: "IMPLEMENTATION",
      description:
        "Combines equipment and author’s supervision services. We, as conductors of the choir, manage all the processes. Significant savings in your money and time.",
    },
  },

  stages: [
    {
      title: "Start",
      description:
        "We start by studying your project, taking all needed measurements and choosing a style for it.",
    },
    {
      title: "Plan",
      description:
        "Then we process a point-by-point plan and present several examples for you.",
    },
    {
      title: "Visualization",
      description:
        "At this stage we create detailed visualization for each room to provide you with an overall picture.",
    },
    {
      title: "Album",
      description:
        "The design project album with all plans and visualizations is ready.",
    },
  ],

  projectTypes: ["Interior Design", "Architecture", "Commercial Project", "Other"],

  about: {
    breadcrumb: "About us",
    title: { accent: "about", post: "us" } as Accent,
    companyTitle: { pre: "About my", accent: "architecture studio" } as Accent,
    subtitle: "Architecture & Interior Design",
    paragraphs: [
      "Arya Aghel is a designer and developer of luxury architectural projects, focused on creating distinctive spaces where design quality, precision in execution, and the experience of living come together.",
      "From concept development and detailed drawings to high-quality 3D visualizations and author’s supervision on site, we guide each project from the first sketch to the final detail.",
    ],
    marquee: "ABOUT US",
    galleryTitle: {
      pre: "Best interior",
      accent: "design and architecture",
      post: "options",
    } as Accent,
    meetFounder: "Meet the founder",
    ourTeam: { accent: "our", post: "team" } as Accent,
    cta: { pre: "Want", accent: "to contact", post: "with us?" } as Accent,
    ctaButton: "Start a conversation",
    banner: "Banner",
    portrait: "Portrait",
    photo: "Photo",
  },

  team: {
    owner: {
      name: "Arya Aghel",
      role: "Founder & Architect | Luxury Building Design & Execution",
      bio: "Arya Aghel is an architect holding a Master's degree in Architecture from the International Campus of the University of Tehran. With professional experience dating back to 2010, his work spans architectural design, interior design, facade design, villa design, renovation, construction project management, and execution. His professional practice covers residential, villa, commercial, and office projects.",
    },
  },

  servicesPage: {
    title: { pre: "OUR", accent: "SERVICES" } as Accent,
    introPre: "We transform ideas into",
    introStrong: "thoughtfully designed spaces",
    introPost:
      ", combining creativity, functionality, and attention to every detail. From the initial concept to the final visualization, every stage is shaped around your vision, lifestyle, and unique requirements.",
  },

  projectsPage: {
    title: { pre: "Our", accent: "projects" } as Accent,
    empty: "No projects in this category.",
    soon: "Photos coming soon",
  },

  categories: {
    all: "All",
    villa: "Villas",
    residential: "Residential",
    commercial: "Commercial",
    office: "Offices",
  },

  project: {
    features: "Features",
    year: "DESIGN YEAR",
    executionYear: "EXECUTION YEAR",
    location: "LOCATION",
    area: "SQUARE METERS",
    status: "STATUS",
    services: "SERVICES",
    gallery: "GALLERY",
    prev: "Previous Project",
    next: "Next Project",
    backAll: "BACK TO ALL PROJECTS",
    planAlt: "architectural plan",
    detailAlt: "detail",
  },

  contact: {
    eyebrow: "GET IN TOUCH",
    title: { pre: "LET'S", accent: "TALK" } as Accent,
    intro:
      "Every great space begins with an idea. Tell us about your vision, and let's explore how we can bring it to life.",
    methods: [
      {
        label: "PHONE",
        title: "Call directly",
        text: "For project inquiries and direct communication.",
        action: "Call Arya",
      },
      {
        label: "EMAIL",
        title: "Write an email",
        text: "Share your ideas and tell us about your project.",
        action: "Send an email",
      },
      {
        label: "WHATSAPP",
        title: "Chat on WhatsApp",
        text: "Let’s discuss your project directly.",
        action: "Chat on WhatsApp",
      },
    ],
    inquiryEyebrow: "PROJECT INQUIRY",
    inquiryTitle: "Tell us about your project.",
    inquiryText:
      "Share a few details about your project, and let's start a conversation.",
    closing1: "HAVE A PROJECT IN MIND?",
    closing2: "Let's make it happen.",
    office: {
      label: "OFFICE",
      title: "Visit the studio",
      address:
        "Mashhad, Ahmadabad, start of Reza Boulevard, Seeberg Hotel, Unit 314",
      city: "Mashhad, Iran",
      instagram: "Instagram",
      telegram: "Telegram",
    },
  },

  form: {
    name: { label: "FULL NAME", placeholder: "Your name" },
    email: { label: "EMAIL ADDRESS", placeholder: "you@example.com" },
    projectType: {
      label: "PROJECT TYPE",
      placeholder: "Select project type",
    },
    location: {
      label: "PROJECT LOCATION",
      placeholder: "City, Country",
    },
    message: {
      label: "TELL US ABOUT YOUR PROJECT",
      placeholder: "Your ideas, requirements, or project details...",
    },
    honeypot: "Leave this field empty",
    submit: "SEND INQUIRY",
    sending: "SENDING...",
    ok: "Thank you! Your inquiry has been sent successfully. We will be in touch soon.",
    errFill: "Please complete all fields before continuing.",
    errEmail: "Please enter a valid email address.",
    errConfig:
      "The contact form is not configured yet. Please try again later.",
    errTimeout: "The request took too long. Please try again.",
    errGeneric:
      "Something went wrong. Please check your connection and try again.",
    mailSubject: "Project Inquiry",
  },

  notFound: {
    code: "404",
    title: "Page not found",
    text: "The page you are looking for doesn't exist or has moved.",
    back: "Back to home",
  },

  footer: {
    cta: "Let's create something timeless.",
    blurb: "Architecture shaped around space, material and light.",
    start: "START A PROJECT",
    explore: "EXPLORE",
    rights: "All rights reserved.",
    websiteBy: "Website by",
    top: "BACK TO TOP",
  },
};

type DeepString<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? DeepString<U>[]
    : { [K in keyof T]: DeepString<T[K]> };

export type Dictionary = DeepString<typeof en>;
