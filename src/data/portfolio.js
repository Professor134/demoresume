export const defaultPortfolio = {
  site: {
    title: "Parth Chavan | Portfolio",
    fontFamily: "Georgia, serif",
    resumeFontFamily: "system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif",
    colorPaletteId: "midnight-champagne",
    customPalettes: [],
    logoLight: "/media/images/ayo.png",
    logoDark: "/media/images/ayo.png",
    backgroundEnabled: false,
    backgroundType: "image",
    backgroundImage: "",
    backgroundColor: "",
    backgroundColorOpacity: 100,
    backgroundOpacity: 18,
    backgroundBorderWidth: 0,
    backgroundBorderColor: "#C2A05A",
    backgroundPosition: "center",
    backgroundSize: "cover",
    backgroundVideo: "",
    backgroundVideoOpacity: 0.18,
    backgroundVideoSpeed: 1,
    backgroundVideoScroll: true,
    sectionVisibility: {
      home: true,
      profile: true,
      skills: true,
      projects: true,
      certificates: true,
      contact: true,
      footer: true,
    },
    backgroundMusic: "/media/audio/Blinks_sake.mp3",
    dashboardTheme: "light",
    mainBackgroundLight: "#F7F5F0",
    mainBackgroundDark: "#111827",
    sectionBackgrounds: {
      home: { enabled: false, image: "", video: "", opacity: 0.24 },
      profile: { enabled: false, image: "", video: "", opacity: 0.24 },
      skills: { enabled: false, image: "", video: "", opacity: 0.24 },
      projects: { enabled: false, image: "", video: "", opacity: 0.24 },
      contact: { enabled: false, image: "", video: "", opacity: 0.24 },
      certificates: { enabled: false, image: "", video: "", opacity: 0.24 },
      footer: { enabled: false, image: "", video: "", opacity: 0.24 },
      navbar: { enabled: false, image: "", video: "", opacity: 0.24 },
      resume: { enabled: false, image: "", video: "", opacity: 0.24 },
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
      profile: "About",
      skills: "Skills",
      projects: "Projects",
      certificates: "Certificates",
      contact: "Contact",
      footer: "Footer",
    },
    themeColors: {
      textLight: "#0B0B0C",
      textDark: "#F4F4F5",
      mutedLight: "#475569",
      mutedDark: "#D1D5DB",
      surfaceLight: "#F7F5F0",
      surfaceDark: "#F7F5F0",
      borderLight: "#C2A05A",
      borderDark: "#C2A05A",
    },
    skillRive: "/media/rive/parallax_hero.riv",
    skillRiveStateMachine: "MainStateMachine",
    contactRive: "/media/rive/contact.riv",
    contactRiveStateMachine: "State Machine 1",
    introVideo: "/media/videos/ayo.mp4",
    introVideoMobile: "",
    showIntro: true,
    accentLight: "#C2A05A",
    accentDark: "#C2A05A",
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
    greetingStyle: { fontSize: "", fontFamily: "", color: "" },
    nameStyle: { fontSize: "", fontFamily: "", color: "" },
    roleStyle: { fontSize: "", fontFamily: "", color: "" },
    image: "",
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
    portrait: "/media/images/ayo.png",
    portraitBackground: "",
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
      bgImage: "",
      link: "https://your-portfolio.com",
    },
    {
      name: "Website",
      tags: ["React", "Tailwind", "Framer Motion", "Rive", "Bootstrap"],
      description: "A sleek and responsive portfolio to showcase my skills and work.",
      bgImage: "",
      link: "https://your-portfolio.com",
    },
    {
      name: "Poio Website",
      tags: ["React", "Tailwind", "Framer Motion", "Bootstrap"],
      description: "A sleek and responsive portfolio to showcase my skills and work.",
      bgImage: "",
      link: "https://your-portfolio.com",
    },
    {
      name: "Portfolio Website",
      tags: ["React", "Tailwind", "Framer Motion", "Rive", "Bootstrap"],
      description: "A sleek and responsive portfolio to showcase my skills and work.",
      bgImage: "",
      link: "https://your-portfolio.com",
    },
    {
      name: "Portfolio Website",
      tags: ["React", "Tailwind", "Framer Motion", "Rive", "Bootstrap"],
      description:
        "A sleek and responsive portfolio to showcase my skills and work. A sleek and responsive portfolio to showcase my skills and work.",
      bgImage: "",
      link: "https://your-portfolio.com",
    },
  ],
  contact: {
    title: "Contact Form",
    formLabels: {
      fullName: "Full Name",
      email: "Email",
      subject: "Subject",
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
    portrait: "",
    quote: "Develop to Learn. Learn to Develop.",
    description: "Passionate about building impactful digital experiences.",
  },
  resume: {
    summary: "",
  },
  qrCodes: {
    portfolioImage: "",
    resumeImage: "",
    portfolioUrl: "",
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
  if (savedSite.colorPaletteId === "ink-coral") {
    savedSite.colorPaletteId = "jet-cherry";
    savedSite.mainBackgroundLight = "#8A8D93";
    savedSite.mainBackgroundDark = "#0B0B0C";
    savedSite.accentLight = "#C81023";
    savedSite.accentDark = "#C81023";
    savedSite.themeColors = {
      ...(savedSite.themeColors ?? {}),
      textLight: "#111827",
      textDark: "#F8FAFC",
      mutedLight: "#475569",
      mutedDark: "#D1D5DB",
      surfaceLight: "#8A8D93",
      surfaceDark: "#8A8D93",
      borderLight: "#C81023",
      borderDark: "#C81023",
    };
  }
  savedSite.logoLight = savedSite.logoLight ?? savedSite.logoDark ?? defaultPortfolio.site.logoLight;
  savedSite.logoDark = savedSite.logoLight;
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
      fontFamily: savedSite.fontFamily || defaultPortfolio.site.fontFamily,
      resumeFontFamily: savedSite.resumeFontFamily || defaultPortfolio.site.resumeFontFamily,
      backgroundMusic: savedSite.backgroundMusic || defaultPortfolio.site.backgroundMusic,
      backgroundType: savedSite.backgroundType
        ?? (savedSite.backgroundVideo ? "video" : savedSite.backgroundColor ? "color" : "image"),
      backgroundOpacity: savedSite.backgroundOpacity
        ?? (savedSite.backgroundColor
          ? savedSite.backgroundColorOpacity ?? 100
          : savedSite.backgroundVideo
            ? Math.round((savedSite.backgroundVideoOpacity ?? 0.18) * 100)
            : 18),
      accentLight: savedSite.accentLight ?? savedSite.accent ?? defaultPortfolio.site.accentLight,
      accentDark: savedSite.accentDark ?? defaultPortfolio.site.accentDark,
      sectionVisibility: {
        ...defaultPortfolio.site.sectionVisibility,
        ...(savedSite.sectionVisibility ?? {}),
      },
      sectionBackgrounds: Object.fromEntries(
        Object.entries(defaultPortfolio.site.sectionBackgrounds).map(([section, defaults]) => [
          section,
          {
            ...defaults,
            ...(savedSite.sectionBackgrounds?.[section] ?? {}),
            enabled: savedSite.sectionBackgrounds?.[section]?.enabled
              ?? Boolean(savedSite.sectionBackgrounds?.[section]?.image || savedSite.sectionBackgrounds?.[section]?.video || savedSite.sectionBackgrounds?.[section]?.color),
          },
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
      customPalettes: Array.isArray(savedSite.customPalettes) ? savedSite.customPalettes : [],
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
  const savedBackground = migratedValue.site ?? {};
  const mainBackgroundEnabled = savedBackground.backgroundEnabled
    ?? Boolean(savedBackground.backgroundVideo || savedBackground.backgroundImage || savedBackground.backgroundColor);
  if (!mainBackgroundEnabled) {
    mainBackground.backgroundImage = "";
    mainBackground.backgroundVideo = "";
    mainBackground.backgroundColor = "";
  } else if (mergedPortfolio.site.backgroundType === "video" || mergedPortfolio.site.backgroundVideo) {
    mainBackground.backgroundImage = "";
    mainBackground.backgroundColor = "";
  } else if (mergedPortfolio.site.backgroundType === "image" || mergedPortfolio.site.backgroundImage) {
    mainBackground.backgroundColor = "";
    mainBackground.backgroundVideo = "";
  } else if (mergedPortfolio.site.backgroundType === "color") {
    mainBackground.backgroundImage = "";
    mainBackground.backgroundVideo = "";
  }

  return {
    ...mergedPortfolio,
    site: {
    ...mergedPortfolio.site,
    ...mainBackground,
    backgroundEnabled: mainBackgroundEnabled,
    sectionBackgrounds,
    sectionStyles,
    },
  };
}
