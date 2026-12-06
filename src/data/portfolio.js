export const defaultPortfolio = {
  site: {
    title: "Parth Chavan | Portfolio",
    logoLight: "",
    logoDark: "",
    backgroundImage: "",
    backgroundColor: "",
    backgroundColorOpacity: 100,
    backgroundVideo: "",
    backgroundVideoOpacity: 0.18,
    backgroundVideoSpeed: 1,
    backgroundVideoScroll: true,
    backgroundMusic: "",
    introVideoSound: false,
    dashboardTheme: "light",
    dashboardAccent: "#15986b",
    sectionBackgrounds: {
      home: { image: "", video: "", opacity: 0.24 },
      profile: { image: "", video: "", opacity: 0.24 },
      skills: { image: "", video: "", opacity: 0.24 },
      projects: { image: "", video: "", opacity: 0.24 },
      contact: { image: "", video: "", opacity: 0.24 },
      certificates: { image: "", video: "", opacity: 0.24 },
      footer: { image: "", video: "", opacity: 0.24 },
      navbar: { image: "", video: "", opacity: 0.24 },
      resume: { image: "", video: "", opacity: 0.24 },
    },
    sectionStyles: Object.fromEntries(
      ["home", "profile", "skills", "projects", "certificates", "contact", "footer", "navbar", "resume"].map((section) => [
        section,
        {
          backgroundColor: "",
          fontFamily: "",
          fontSize: "",
          textColor: "",
          buttonColor: "",
          buttonTextColor: "",
          buttonBackgroundImage: "",
          buttonClickSound: "",
          buttonBorderRadius: "",
          buttonOpacity: 100,
          backgroundOpacity: 100,
          borderColor: "",
          borderWidth: 0,
          borderRadius: "",
          elements: {},
        },
      ])
    ),
    navLabels: {
      home: "Home",
      profile: "Profile",
      skills: "Skills",
      projects: "Projects",
      certificates: "Certificates",
      contact: "Contact",
    },
    themeColors: {
      textLight: "#0f172a",
      textDark: "#f5f3ff",
      mutedLight: "#334155",
      mutedDark: "#d4d4d8",
      surfaceLight: "#ffffff",
      surfaceDark: "#161621",
      borderLight: "#d1fae5",
      borderDark: "#2e2e3a",
    },
    skillRive: "/media/rive/parallax_hero.riv",
    skillRiveStateMachine: "MainStateMachine",
    contactRive: "/media/rive/contact.riv",
    contactRiveStateMachine: "State Machine 1",
    introVideo: "/media/videos/ayo.mp4",
    showIntro: true,
    accentLight: "#16a34a",
    accentDark: "#7c3aed",
    projectsTitle: "It's My Work",
    projectsDescription: "A curated showcase of projects reflecting my development journey.",
    githubButtonLabel: "🔗 View GitHub Repository",
    projectLinkLabel: "Visit Project",
    certificateSection: {
      eyebrow: "Check Out",
      title: "My Certificates",
      description: "I have completed programming courses to grow my skills and share a few of them here.",
      buttonLabel: "Know More",
      buttonUrl: "",
    },
  },
  personal: {
    name: "Parth Chavan",
    role: "Full Stack Developer | Tech Explorer",
    email: "parthchavan653@gmail.com",
    phone: "+91 9145414488",
    address: "Pune, India",
    github: "https://github.com/Professor134",
    dateOfBirth: "",
    maritalStatus: "",
  },
  hero: {
    greeting: "Hi, I'm",
    showSolidTriangle: true,
    showImageTriangle: true,
    greetingStyle: { fontSize: "", fontFamily: "", color: "" },
    nameStyle: { fontSize: "", fontFamily: "", color: "" },
    roleStyle: { fontSize: "", fontFamily: "", color: "" },
    image: "/media/images/images.webp",
    descriptions: [
      "Passionate about building interactive web apps and backend systems.",
      "Always exploring new technologies and turning ideas into scalable software.",
    ],
    primaryButton: "View My Work",
    secondaryButton: "Get in Touch",
    primaryButtonUrl: "#projects",
    secondaryButtonUrl: "#contact",
  },
  about: {
    title: "Know About Me",
    heading: "Who is Parth Chavan?",
    educationTitle: "Education",
    experienceTitle: "Experience",
    description:
      "I’m a passionate developer with a knack for creating smooth, modern, and interactive web experiences. Whether it's building elegant UIs or architecting efficient backends, I thrive on turning ideas into reality. I value clean code, thoughtful design, and continuous learning.",
    education: [
      { period: "2023-2027", detail: "Polytechnic - P.C.P, Pune" },
      { period: "2022-2023", detail: "HSC - S.G.G.V.M School" },
    ],
    experience: [{ period: "2025", detail: "Intern - Star Maven Digital" }],
  },
  skills: [
    { name: "Git", image: "/media/images/logos/git.png", percent: 65, x: 8, y: 9 },
    { name: "ChatGPT", image: "/media/images/logos/ChatGPT.png", percent: 88, x: 25, y: 13 },
    { name: "Java", image: "/media/images/logos/java.png", percent: 82, x: 52, y: 22 },
    { name: "Figma", image: "/media/images/logos/figma.png", percent: 74, x: 10, y: 29 },
    { name: "React", image: "/media/images/logos/react.png", percent: 91, x: 84, y: 40 },
    { name: "VS Code", image: "/media/images/logos/vs-code.png", percent: 68, x: 6, y: 46 },
    { name: "CSS", image: "/media/images/logos/css.png", percent: 84, x: 81, y: 20 },
    { name: "HTML", image: "/media/images/logos/html.png", percent: 90, x: 87, y: 61 },
    { name: "MySQL", image: "/media/images/logos/mysql.png", percent: 77, x: 13, y: 76 },
    { name: "Pinterest", image: "/media/images/logos/pintrest.png", percent: 45, x: 77, y: 74 },
    { name: "Spring Boot", image: "/media/images/logos/spb.png", percent: 58, x: 38, y: 51 },
    { name: "Rive", image: "/media/images/logos/rive.png", percent: 80, x: 51, y: 88 },
    { name: "Tailwind", image: "/media/images/logos/tail.png", percent: 61, x: 62, y: 91 },
    { name: "MongoDB", image: "/media/images/logos/mongo.png", percent: 73, x: 65, y: 57 },
  ],
  projects: [
    {
      name: "Portfolio",
      tags: ["React", "Tailwind", "Framer Motion", "Rive"],
      description: "A sleek and responsive portfolio to showcase my skills and work.",
      bgImage: "/media/images/bg111.png",
      link: "https://your-portfolio.com",
    },
    {
      name: "Website",
      tags: ["React", "Tailwind", "Framer Motion", "Rive", "Bootstrap"],
      description: "A sleek and responsive portfolio to showcase my skills and work.",
      bgImage: "/media/images/bg111.png",
      link: "https://your-portfolio.com",
    },
    {
      name: "Poio Website",
      tags: ["React", "Tailwind", "Framer Motion", "Bootstrap"],
      description: "A sleek and responsive portfolio to showcase my skills and work.",
      bgImage: "/media/images/bg111.png",
      link: "https://your-portfolio.com",
    },
    {
      name: "Portfolio Website",
      tags: ["React", "Tailwind", "Framer Motion", "Rive", "Bootstrap"],
      description: "A sleek and responsive portfolio to showcase my skills and work.",
      bgImage: "/media/images/bg111.png",
      link: "https://your-portfolio.com",
    },
    {
      name: "Portfolio Website",
      tags: ["React", "Tailwind", "Framer Motion", "Rive", "Bootstrap"],
      description:
        "A sleek and responsive portfolio to showcase my skills and work. A sleek and responsive portfolio to showcase my skills and work.",
      bgImage: "/media/images/bg111.png",
      link: "https://your-portfolio.com",
    },
  ],
  contact: {
    title: "Contact Form",
    formLabels: {
      fullName: "Full Name",
      email: "Email",
      message: "Comment or message",
      submitButton: "Submit Message",
    },
    socials: [
      {
        label: "Instagram",
        url: "https://www.instagram.com/parthchavan653/?utm_source=qr&r=nametag",
        video: "/media/videos/insta.mp4",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/in/parth-chavan-6284152a8?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
        video: "/media/videos/linkedin.mp4",
      },
      { label: "Pinterest", url: "https://pin.it/11BuroVx1", video: "/media/videos/pintrest.mp4" },
      { label: "WhatsApp", url: "https://wa.me/qr/7WYVGT4ISCPJL1", video: "/media/videos/whatsapp.mp4" },
    ],
  },
  footer: {
    portrait: "/media/images/ayo.png",
    quote: "Develop to Learn. Learn to Develop.",
    description: "Passionate about building impactful digital experiences.",
  },
  resume: {
    summary: "",
  },
  qrCodes: {
    portfolioImage: "/media/images/portfolio_qrcode.svg",
    resumeImage: "",
  },
  certificateSection: {
    eyebrow: "Check Out",
    title: "My Certificates",
    description: "I have completed programming courses to grow my skills and share a few of them here.",
    buttonLabel: "Know More",
    buttonUrl: "",
  },
  certificates: [],
};

export function getDefaultSkillPosition(index) {
  const defaultSkill = defaultPortfolio.skills[index];
  if (defaultSkill) return { x: defaultSkill.x, y: defaultSkill.y };

  const columns = 6;
  return {
    x: 10 + (index % columns) * 16,
    y: 12 + (Math.floor(index / columns) % 4) * 20,
  };
}

function migrateLegacyAssetPath(value) {
  if (typeof value !== "string" || !value.startsWith("/") || value.startsWith("/media/")) return value;
  if (value.startsWith("/logos/")) return `/media/images${value}`;

  const lowerCasePath = value.toLowerCase();
  if (lowerCasePath.endsWith(".riv")) return `/media/rive${value}`;
  if (/\.(mp3|wav|ogg|m4a)$/.test(lowerCasePath)) return `/media/audio${value}`;
  if (/\.(mp4|webm|mov)$/.test(lowerCasePath)) return `/media/videos${value}`;
  if (/\.(png|jpe?g|gif|webp|svg)$/.test(lowerCasePath)) return `/media/images${value}`;
  return value;
}

function migrateLegacyAssetPaths(value) {
  if (Array.isArray(value)) return value.map(migrateLegacyAssetPaths);
  if (!value || typeof value !== "object") return migrateLegacyAssetPath(value);
  return Object.fromEntries(
    Object.entries(value).map(([key, item]) => [key, migrateLegacyAssetPaths(item)])
  );
}

export function mergePortfolio(value) {
  if (!value || typeof value !== "object") return defaultPortfolio;
  const migratedValue = migrateLegacyAssetPaths(value);
  const savedSite = { ...(migratedValue.site ?? {}) };
  delete savedSite.themeSwitchRive;
  delete savedSite.themeSwitchStateMachine;
  const savedPersonal = migratedValue.personal ?? {};
  const personal = {
    ...defaultPortfolio.personal,
    ...savedPersonal,
    name: savedPersonal.name ?? migratedValue.hero?.name ?? migratedValue.footer?.name ?? defaultPortfolio.personal.name,
    role: savedPersonal.role ?? migratedValue.hero?.role ?? migratedValue.footer?.role ?? defaultPortfolio.personal.role,
    email: savedPersonal.email ?? migratedValue.contact?.email ?? migratedValue.footer?.email ?? defaultPortfolio.personal.email,
    phone: savedPersonal.phone ?? migratedValue.contact?.phone ?? migratedValue.footer?.phone ?? defaultPortfolio.personal.phone,
    address: savedPersonal.address ?? migratedValue.contact?.location ?? migratedValue.footer?.location ?? defaultPortfolio.personal.address,
    github: savedPersonal.github ?? migratedValue.footer?.github ?? defaultPortfolio.personal.github,
  };
  const hero = {
    ...defaultPortfolio.hero,
    ...migratedValue.hero,
    greetingStyle: { ...defaultPortfolio.hero.greetingStyle, ...(migratedValue.hero?.greetingStyle ?? {}) },
    nameStyle: { ...defaultPortfolio.hero.nameStyle, ...(migratedValue.hero?.nameStyle ?? {}) },
    roleStyle: { ...defaultPortfolio.hero.roleStyle, ...(migratedValue.hero?.roleStyle ?? {}) },
  };
  delete hero.name;
  delete hero.role;
  const contact = {
    ...defaultPortfolio.contact,
    ...migratedValue.contact,
    formLabels: { ...defaultPortfolio.contact.formLabels, ...(migratedValue.contact?.formLabels ?? {}) },
  };
  delete contact.email;
  delete contact.phone;
  delete contact.location;
  const footer = { ...defaultPortfolio.footer, ...migratedValue.footer };
  delete footer.name;
  delete footer.role;
  delete footer.location;
  delete footer.email;
  delete footer.phone;
  delete footer.github;
  const resume = { ...defaultPortfolio.resume, ...migratedValue.resume };
  delete resume.qrImage;
  delete resume.navLabel;
  const savedQrCodes = migratedValue.qrCodes ?? {};
  const mergedPortfolio = {
    ...defaultPortfolio,
    ...migratedValue,
    personal,
    site: {
      ...defaultPortfolio.site,
      ...savedSite,
      accentLight: savedSite.accentLight ?? savedSite.accent ?? defaultPortfolio.site.accentLight,
      accentDark: savedSite.accentDark ?? defaultPortfolio.site.accentDark,
      sectionBackgrounds: Object.fromEntries(
        Object.entries(defaultPortfolio.site.sectionBackgrounds).map(([section, defaults]) => [
          section,
          { ...defaults, ...(savedSite.sectionBackgrounds?.[section] ?? {}) },
        ])
      ),
      sectionStyles: Object.fromEntries(
        Object.entries(defaultPortfolio.site.sectionStyles).map(([section, defaults]) => [
          section,
          {
            ...defaults,
            ...(savedSite.sectionStyles?.[section] ?? {}),
            elements: { ...defaults.elements, ...(savedSite.sectionStyles?.[section]?.elements ?? {}) },
          },
        ])
      ),
      navLabels: { ...defaultPortfolio.site.navLabels, ...(savedSite.navLabels ?? {}) },
      themeColors: { ...defaultPortfolio.site.themeColors, ...(savedSite.themeColors ?? {}) },
    },
    hero,
    about: { ...defaultPortfolio.about, ...migratedValue.about },
    contact,
    footer,
    resume,
    qrCodes: {
      ...defaultPortfolio.qrCodes,
      ...savedQrCodes,
      portfolioImage: savedQrCodes.portfolioImage ?? migratedValue.resume?.qrImage ?? defaultPortfolio.qrCodes.portfolioImage,
    },
    skills: (Array.isArray(migratedValue.skills) ? migratedValue.skills : defaultPortfolio.skills)
      .map((skill, index) => {
          const position = getDefaultSkillPosition(index);
          return {
            ...position,
            ...skill,
            x: Number.isFinite(skill?.x) ? Math.min(95, Math.max(5, skill.x)) : position.x,
            y: Number.isFinite(skill?.y) ? Math.min(92, Math.max(8, skill.y)) : position.y,
            includeInResume: skill?.includeInResume !== false,
          };
        }),
    projects: (Array.isArray(migratedValue.projects) ? migratedValue.projects : defaultPortfolio.projects)
      .map((project) => ({ ...project, includeInResume: project?.includeInResume !== false })),
    certificateSection: { ...defaultPortfolio.certificateSection, ...(migratedValue.certificateSection ?? {}) },
    certificates: (Array.isArray(migratedValue.certificates) ? migratedValue.certificates : defaultPortfolio.certificates)
      .map((certificate) => ({ ...certificate, includeInResume: certificate?.includeInResume !== false })),
  };
  const sectionBackgrounds = { ...mergedPortfolio.site.sectionBackgrounds };
  const sectionStyles = { ...mergedPortfolio.site.sectionStyles };
  Object.keys(sectionBackgrounds).forEach((section) => {
    const background = { ...sectionBackgrounds[section] };
    const style = { ...sectionStyles[section] };
    if (background.video) background.image = "";
    if (style.buttonBackgroundImage) style.buttonColor = "";
    sectionBackgrounds[section] = background;
    sectionStyles[section] = style;
  });

  const mainBackground = {};
  if (mergedPortfolio.site.backgroundVideo) {
    mainBackground.backgroundImage = "";
    mainBackground.backgroundColor = "";
  } else if (mergedPortfolio.site.backgroundImage) {
    mainBackground.backgroundColor = "";
  }

  return {
    ...mergedPortfolio,
    site: {
    ...mergedPortfolio.site,
    ...mainBackground,
    sectionBackgrounds,
    sectionStyles,
    },
  };
}
