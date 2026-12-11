import { createElement, useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import {
  Award,
  ArrowDownToLine,
  ArrowLeft,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  FileImage,
  Film,
  GripVertical,
  GraduationCap,
  LayoutDashboard,
  Link as LinkIcon,
  Moon,
  Palette,
  Plus,
  Save,
  Send,
  ShieldCheck,
  Sun,
  Trash2,
  UserRound,
  Wrench,
} from "lucide-react";
import { getDefaultSkillPosition } from "../data/portfolio";
import {
  colorPalettes,
  getColorPalette,
  getPaletteThemeColors,
  getPaletteThemeVariables,
} from "../data/colorPalettes";
import { PortfolioContext, usePortfolio } from "../data/PortfolioContext";
import Navbar from "../components/Navbar";
import PortfolioSection from "../components/PortfolioSection";
import Hero from "../Hero/Hero";
import Profile from "../Profile/Profilee";
import SkillShowcase from "../Skill/SkillShowcase";
import ProjectArea from "../Projectpage/ProjectArea";
import CertificatesSection from "../Certificates/CertificatesSection";
import Contact from "../components/Contact";
import Footer from "../Hero/Footer";
import ResumePage from "../Resume/ResumePage";
import { getElementTextStyle } from "../utils/textStyles";
import "./admin.css";

const REPO_SETTINGS_KEY = "portfolio-github-settings";
const MAX_IMAGE_SIZE = 2 * 1024 * 1024;
const MAX_VIDEO_SIZE = 10 * 1024 * 1024;
const MAX_OTHER_MEDIA_SIZE = 10 * 1024 * 1024;
const FONT_FAMILIES = [
  { label: "Georgia", value: "Georgia, serif" },
  { label: "System UI", value: "system-ui, sans-serif" },
  { label: "Arial", value: "Arial, Helvetica, sans-serif" },
  { label: "Verdana", value: "Verdana, Geneva, sans-serif" },
  { label: "Tahoma", value: "Tahoma, Geneva, sans-serif" },
  { label: "Segoe UI", value: '"Segoe UI", sans-serif' },
  { label: "Trebuchet MS", value: '"Trebuchet MS", sans-serif' },
  { label: "Palatino Linotype", value: '"Palatino Linotype", "Book Antiqua", serif' },
  { label: "Garamond", value: "Garamond, serif" },
  { label: "Times New Roman", value: '"Times New Roman", serif' },
  { label: "Courier New", value: '"Courier New", monospace' },
];
const DEFAULT_PORTFOLIO_FONT = "Georgia, serif";
const DEFAULT_RESUME_FONT = "system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif";
const mediaPathSuggestions = {
  image: [
    "/media/images/ayo.png", "/media/images/logos/ChatGPT.png", "/media/images/logos/css.png",
    "/media/images/logos/figma.png", "/media/images/logos/git.png", "/media/images/logos/html.png",
    "/media/images/logos/java.png", "/media/images/logos/mongo.png", "/media/images/logos/mysql.png",
    "/media/images/logos/pintrest.png", "/media/images/logos/react.png", "/media/images/logos/rive.png",
    "/media/images/logos/spb.png", "/media/images/logos/tail.png", "/media/images/logos/vs-code.png",
  ],
  video: [
    "/media/videos/ayo.mp4",
    "/media/videos/insta.mp4", "/media/videos/linkedin.mp4", "/media/videos/pintrest.mp4", "/media/videos/whatsapp.mp4",
  ],
  rive: [
    "/media/rive/contact.riv", "/media/rive/parallax_hero.riv",
  ],
  audio: [],
};
const previewPanelElements = new Set([
  "heroVisualPanel", "heroContentPanel", "profileContentPanel", "profileDiaryPanel",
  "projectIntroPanel", "projectCardsPanel", "certificateIntroPanel", "certificateGalleryPanel",
  "contactAnimationPanel", "contactFormPanel", "footerInfoPanel", "footerVisualPanel",
]);
const sections = [
  { id: "overview", label: "Overview", icon: LayoutDashboard, group: "Overview" },
  { id: "personal", label: "Personal information", icon: UserRound, group: "Portfolio content" },
  { id: "hero", label: "Home page", icon: UserRound, group: "Portfolio content" },
  { id: "about", label: "About & timeline", icon: GraduationCap, group: "Portfolio content" },
  { id: "skills", label: "Skills", icon: Wrench, group: "Portfolio content" },
  { id: "projects", label: "Projects", icon: BriefcaseBusiness, group: "Portfolio content" },
  { id: "certificates", label: "Certificates", icon: Award, group: "Portfolio content" },
  { id: "contact", label: "Contact", icon: LinkIcon, group: "Portfolio content" },
  { id: "footer", label: "Footer", icon: UserRound, group: "Portfolio content" },
  { id: "navbar", label: "Navigation", icon: LayoutDashboard, group: "Website settings" },
  { id: "resume", label: "Resume", icon: FileImage, group: "Website settings" },
  { id: "design", label: "Brand & design", icon: Palette, group: "Website settings" },
];
const previewVisibilityKeys = {
  hero: "home",
  about: "profile",
  skills: "skills",
  projects: "projects",
  certificates: "certificates",
  contact: "contact",
  footer: "footer",
};

function collectPortfolioUrls(value, urls = new Set()) {
  if (typeof value === "string" && /^(https?:\/\/|mailto:|tel:|#)/i.test(value)) urls.add(value);
  else if (Array.isArray(value)) value.forEach((item) => collectPortfolioUrls(item, urls));
  else if (value && typeof value === "object") Object.values(value).forEach((item) => collectPortfolioUrls(item, urls));
  return urls;
}

function useSortableList(items, onChange) {
  const draggedIndex = useRef(null);

  const move = (from, to) => {
    if (from < 0 || from >= items.length || to < 0 || to >= items.length || from === to) return;
    const reordered = [...items];
    const [item] = reordered.splice(from, 1);
    reordered.splice(to, 0, item);
    onChange(reordered);
  };

  return {
    move,
    onDragStart(event, index) {
      draggedIndex.current = index;
      event.dataTransfer.effectAllowed = "move";
      event.dataTransfer.setData("text/plain", String(index));
    },
    onDragEnd() {
      draggedIndex.current = null;
    },
    onDragOver(event) {
      event.preventDefault();
      event.dataTransfer.dropEffect = "move";
    },
    onDrop(event, to) {
      event.preventDefault();
      const draggedValue = event.dataTransfer.getData("text/plain");
      const from = draggedValue === "" ? draggedIndex.current : Number(draggedValue);
      if (Number.isInteger(from)) move(from, to);
      draggedIndex.current = null;
    },
  };
}

function SortControls({ index, count, sort, label }) {
  return (
    <div className="admin-sort-controls">
      <button
        type="button"
        className="admin-drag-handle"
        draggable="true"
        aria-label={`Drag to reorder ${label}`}
        title="Drag to reorder"
        onDragStart={(event) => sort.onDragStart(event, index)}
        onDragEnd={sort.onDragEnd}
      >
        <GripVertical size={17} />
      </button>
      <div className="admin-sort-arrows">
        <button type="button" aria-label={`Move ${label} up`} title="Move up" disabled={index === 0} onClick={() => sort.move(index, index - 1)}><ChevronUp size={14} /></button>
        <button type="button" aria-label={`Move ${label} down`} title="Move down" disabled={index === count - 1} onClick={() => sort.move(index, index + 1)}><ChevronDown size={14} /></button>
      </div>
    </div>
  );
}

function Field({ label, value, onChange, multiline = false, type = "text", hint = "" }) {
  const portfolio = usePortfolio();
  const listId = useId();
  const suggestions = useMemo(() => {
    if (type !== "url") return [];
    return [...new Set([
      "#home", "#profile", "#skills", "#projects", "#certificates", "#contact",
      ...collectPortfolioUrls(portfolio),
    ])];
  }, [portfolio, type]);
  const Control = multiline ? "textarea" : "input";
  return (
    <label className="admin-field">
      <span>{label}</span>
      <Control
        type={multiline ? undefined : type}
        rows={multiline ? 4 : undefined}
        value={value ?? ""}
        list={type === "url" ? listId : undefined}
        onChange={(event) => onChange(event.target.value)}
      />
      {type === "url" && <datalist id={listId}>{suggestions.map((suggestion) => <option key={suggestion} value={suggestion} />)}</datalist>}
      {hint && <small>{hint}</small>}
    </label>
  );
}

function MediaField({ label, value, onChange, kind, accept, defaultName }) {
  const pathListId = useId();
  const [error, setError] = useState("");

  const readMedia = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const matchesByExtension = kind === "image"
      ? /\.(avif|bmp|gif|jpe?g|png|svg|webp)$/i.test(file.name)
      : kind === "video" && /\.(m4v|mov|mp4|ogv|webm)$/i.test(file.name);
    if (kind !== "rive" && !file.type.startsWith(`${kind}/`) && !matchesByExtension) {
      setError(`Choose a ${kind} file.`);
      event.target.value = "";
      return;
    }
    const maxSize = kind === "image" ? MAX_IMAGE_SIZE : kind === "video" ? MAX_VIDEO_SIZE : MAX_OTHER_MEDIA_SIZE;
    if (file.size > maxSize) {
      setError(`Files must be ${Math.round(maxSize / (1024 * 1024))} MB or smaller.`);
      event.target.value = "";
      return;
    }
    setError("");
    const reader = new FileReader();
    reader.onload = () => onChange(String(reader.result));
    reader.onerror = () => setError(`The ${kind} file could not be read.`);
    reader.readAsDataURL(file);
    event.target.value = "";
  };

  const mediaFolder = kind === "image" ? "images" : kind === "video" ? "videos" : kind;
  const pathSuggestions = mediaPathSuggestions[kind] ?? [];
  const recommendedPath = pathSuggestions.includes(defaultName) ? defaultName : "";
  const shownValue = value?.startsWith("data:") ? `Selected file — saved to public/media/${mediaFolder}/ when published` : value ?? "";

  return (
    <div className="admin-field">
      <span>{label}</span>
      <div className="admin-image-row">
        {value && kind === "image" ? (
          <img className="admin-image-preview" src={value} alt={`${label} preview`} />
        ) : value && kind === "video" ? (
          <video className="admin-video-preview" src={value} muted controls preload="metadata" />
        ) : value && kind === "audio" ? (
          <audio className="admin-audio-preview" src={value} controls preload="metadata" />
        ) : (
          <span className="admin-image-empty">{kind === "video" ? <Film size={20} /> : <FileImage size={20} />}</span>
        )}
        <div className="admin-image-controls">
          <input
            aria-label={`${label} URL`}
            value={shownValue}
            onFocus={(event) => event.target.select()}
            onChange={(event) => onChange(event.target.value)}
            placeholder="Paste a project asset path or URL"
            list={pathListId}
          />
          <datalist id={pathListId}>
            {pathSuggestions.map((suggestion) => <option key={suggestion} value={suggestion} />)}
          </datalist>
          <label className="admin-upload-button">
            <ArrowDownToLine size={15} /> Upload {kind}
            <input type="file" accept={accept} onChange={readMedia} />
          </label>
        </div>
      </div>
      {error && <small className="admin-error">{error}</small>}
      <small>{value?.startsWith("data:") ? "Uploads are committed to public/media/ when you publish." : recommendedPath ? `Recommended existing file: ${recommendedPath}` : "Suggestions list files that already exist in public/media/."}</small>
    </div>
  );
}

function ImageField({ label, value, onChange, defaultName }) {
  return <MediaField label={label} value={value} onChange={onChange} kind="image" accept="image/*,.svg,image/svg+xml" defaultName={defaultName} />;
}

function VideoField({ label, value, onChange, hint = "", defaultName }) {
  return (
    <>
      <MediaField label={label} value={value} onChange={onChange} kind="video" accept="video/*" defaultName={defaultName} />
      {hint && <small className="admin-media-hint">{hint}</small>}
    </>
  );
}

function AudioField({ label, value, onChange, defaultName }) {
  return <MediaField label={label} value={value} onChange={onChange} kind="audio" accept="audio/*" defaultName={defaultName} />;
}

function RiveField({ label, value, onChange, defaultName }) {
  return <MediaField label={label} value={value} onChange={onChange} kind="rive" accept=".riv,application/octet-stream" defaultName={defaultName} />;
}

function SectionMediaEditor({ label, value, onChange }) {
  const update = (key, nextValue) => {
    onChange({ ...value, [key]: nextValue });
  };
  const sectionName = label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const mediaType = value.video ? "video" : "image";
  const changeMediaType = (type) => onChange({
    ...value,
    type,
    image: type === "image" ? value.image : "",
    video: type === "video" ? value.video : "",
    color: "",
  });
  return (
    <div className="admin-section-media">
      <h3>{label} content container background</h3>
      <label className="admin-checkbox">
        <input type="checkbox" checked={value.enabled !== false} onChange={(event) => update("enabled", event.target.checked)} />
        Enable custom background
      </label>
      {value.enabled !== false && (
        <>
      <label className="admin-field">
        <span>Background type</span>
        <select value={mediaType} onChange={(event) => changeMediaType(event.target.value)}>
          <option value="image">Image / GIF / SVG</option>
          <option value="video">Video</option>
        </select>
      </label>
      {mediaType === "image" && <ImageField label={`${label} background image / GIF / SVG`} value={value.image} defaultName={`/media/images/${sectionName}-background.png`} onChange={(image) => update("image", image)} />}
      {mediaType === "video" && <VideoField label={`${label} background video`} value={value.video} defaultName={`/media/videos/${sectionName}-background.mp4`} onChange={(video) => update("video", video)} />}
      <label className="admin-field admin-opacity-field">
        <span>Background opacity: {Math.round((Number(value.opacity ?? 0.24)) * 100)}%</span>
        <input
          type="range"
          min="0"
          max="100"
          step="1"
          value={Math.round((Number(value.opacity ?? 0.24)) * 100)}
          onChange={(event) => update("opacity", Number(event.target.value) / 100)}
        />
      </label>
        </>
      )}
    </div>
  );
}

function SectionAppearanceEditor({ section, label, portfolio, onChange }) {
  const sectionName = ({ hero: "home", about: "profile" })[section] || section;
  const background = portfolio.site.sectionBackgrounds[sectionName];
  const updateBackground = (value) => onChange((current) => {
    const nextBackground = { ...value };
    if (nextBackground.image) nextBackground.video = "";
    if (nextBackground.video) nextBackground.image = "";
    return {
      ...current,
      site: {
        ...current.site,
        sectionBackgrounds: { ...current.site.sectionBackgrounds, [sectionName]: nextBackground },
      },
    };
  });

  return (
    <section className="admin-section-appearance">
      <SectionHeading title={`${label} background`} description="The selected 60 / 30 / 10 palette controls interface colors. Add an image, GIF, SVG, or video here if needed." />
      <SectionMediaEditor label={label} value={background} onChange={updateBackground} />
    </section>
  );
}

function SectionPreview({ section, portfolio, isDarkTheme, onChange, editable = true }) {
  const sectionName = ({ hero: "home", about: "profile" })[section] || section;
  const activePalette = getColorPalette(portfolio.site);
  const paletteThemeColors = getPaletteThemeColors(activePalette);
  const paletteVariables = {
    ...getPaletteThemeVariables(activePalette),
    "--bg-main": isDarkTheme ? activePalette.base : activePalette.surface,
    "--text-main": isDarkTheme ? paletteThemeColors.textDark : paletteThemeColors.textLight,
  };
  const visibilityKey = previewVisibilityKeys[section];
  const appearance = portfolio.site.sectionStyles[sectionName];
  const background = portfolio.site.sectionBackgrounds[sectionName];
  const viewportRef = useRef(null);
  const gestureRef = useRef(null);
  const pointerSelectionRef = useRef(false);
  const [selectedPreviewElement, setSelectedPreviewElement] = useState("");
  const [selectedPreviewIndex, setSelectedPreviewIndex] = useState(-1);
  const [selectedPreviewMeta, setSelectedPreviewMeta] = useState({});
  const [editPanelOpen, setEditPanelOpen] = useState(false);
  const sectionClassName = {
    hero: "pt-16 md:pt-24 pb-8",
    about: "py-8 md:py-10",
    skills: "py-3 md:py-4",
    projects: "py-8 md:py-10",
    certificates: "py-8 md:py-10",
    contact: "py-8 md:py-10",
    footer: "pt-8 pb-4",
  }[section] || "";
  const PreviewComponent = {
    hero: Hero,
    about: Profile,
    skills: SkillShowcase,
    projects: ProjectArea,
    certificates: CertificatesSection,
    contact: Contact,
    footer: Footer,
  }[section];
  const getPreviewValue = useCallback((element) => {
    if (section === "skills" && element.startsWith("skill-")) {
      return portfolio.skills[Number(element.slice(6))] ?? {};
    }
    if (section === "skills" && element === "skillImage") {
      return portfolio.skills[selectedPreviewIndex] ?? {};
    }
    if (section === "hero" && ["greeting", "name", "role"].includes(element)) {
      return portfolio.hero[`${element}Style`] ?? {};
    }
    if (element === "sectionSurface") return appearance ?? {};
    return appearance.elements?.[element] ?? {};
  }, [appearance, portfolio, section, selectedPreviewIndex]);
  const updatePreviewValue = (element, update) => onChange((current) => {
    if (section === "hero" && ["greeting", "name", "role"].includes(element)) {
      const styleKey = `${element}Style`;
      return {
        ...current,
        hero: {
          ...current.hero,
          [styleKey]: { ...current.hero[styleKey], ...update(current.hero[styleKey] ?? {}) },
        },
      };
    }
    if (section === "skills" && element.startsWith("skill-")) {
      const index = Number(element.slice(6));
      return { ...current, skills: current.skills.map((skill, itemIndex) => itemIndex === index ? { ...skill, ...update(skill) } : skill) };
    }
    if (section === "skills" && element === "skillImage" && selectedPreviewIndex >= 0) {
      return { ...current, skills: current.skills.map((skill, index) => index === selectedPreviewIndex ? { ...skill, ...update(skill) } : skill) };
    }
    if (section === "hero" && ["greeting", "name", "role"].includes(element)) {
      return {
        ...current,
        hero: {
          ...current.hero,
          [`${element}Style`]: { ...current.hero[`${element}Style`], ...update(current.hero[`${element}Style`] ?? {}) },
        },
      };
    }
    if (element === "sectionSurface") {
      return {
        ...current,
        site: {
          ...current.site,
          sectionStyles: {
            ...current.site.sectionStyles,
            [sectionName]: {
              ...current.site.sectionStyles[sectionName],
              ...update(current.site.sectionStyles[sectionName] ?? {}),
            },
          },
        },
      };
    }
    return {
      ...current,
      site: {
        ...current.site,
        sectionStyles: {
          ...current.site.sectionStyles,
          [sectionName]: {
            ...current.site.sectionStyles[sectionName],
            elements: {
              ...current.site.sectionStyles[sectionName].elements,
              [element]: { ...current.site.sectionStyles[sectionName].elements[element], ...update(current.site.sectionStyles[sectionName].elements[element] ?? {}) },
            },
          },
        },
      },
    };
  });
  const selectedStyle = getPreviewValue(selectedPreviewElement);
  const isSkillElement = section === "skills" && selectedPreviewElement.startsWith("skill-");
  const isSkillImage = section === "skills" && selectedPreviewElement === "skillImage";
  const isSkillAsset = isSkillElement || isSkillImage;
  const isSurfaceElement = selectedPreviewElement === "sectionSurface";
  const isPanelElement = previewPanelElements.has(selectedPreviewElement);
  const isImageElement = selectedPreviewMeta.tag === "IMG"
    || ["image", "portrait", "projectImage", "certificateImage", "logoImage", "skillImage"].includes(selectedPreviewElement);
  const isVideoElement = selectedPreviewMeta.tag === "VIDEO" || selectedPreviewElement === "socialVideo";
  const isRiveElement = ["skillRive", "contactRive"].includes(selectedPreviewElement);
  const isVectorElement = selectedPreviewMeta.tag === "SVG";
  const isInteractiveElement = ["A", "BUTTON", "INPUT", "TEXTAREA", "SELECT"].includes(selectedPreviewMeta.tag);
  const isCardElement = ["projectCard", "certificateCard"].includes(selectedPreviewElement);
  const getPreviewText = (element) => {
    if (appearance.elements?.[element]?.text !== undefined) return appearance.elements[element].text;
    if (section === "hero") {
      if (element === "greeting") return portfolio.hero.greeting;
      if (element === "name") return portfolio.personal.name;
      if (element === "role") return portfolio.personal.role;
      if (element === "primaryButton") return portfolio.hero.primaryButton;
      if (element === "secondaryButton") return portfolio.hero.secondaryButton;
      if (element === "description") return portfolio.hero.descriptions?.[0] ?? "";
    }
    if (section === "about") {
      const fields = { title: portfolio.about.title, heading: portfolio.about.heading, description: portfolio.about.description };
      if (fields[element] !== undefined) return fields[element];
    }
    if (section === "projects") {
      const fields = { heading: portfolio.site.projectsTitle, intro: portfolio.site.projectsDescription };
      if (["projectName", "projectDescription"].includes(element)) return portfolio.projects[selectedPreviewIndex]?.[element === "projectName" ? "name" : "description"];
      if (element === "projectTags") return portfolio.projects[selectedPreviewIndex]?.tags?.[selectedPreviewMeta.tagIndex];
      if (element === "projectLink") return portfolio.site.projectLinkLabel || "Visit Project";
      if (element === "githubButton") return portfolio.site.githubButtonLabel;
      if (fields[element] !== undefined) return fields[element];
    }
    if (section === "certificates") {
      const certificate = portfolio.certificates[selectedPreviewIndex];
      if (certificate && ["certificateName", "issuer", "certificateDate", "certificateDescription"].includes(element)) {
        return certificate[{
          certificateName: "name",
          issuer: "issuer",
          certificateDate: "date",
          certificateDescription: "description",
        }[element]];
      }
      if (element === "certificateLink") return certificate?.linkLabel || "View certificate";
      if (element === "certificateMoreLink" || element === "certificateMoreButton") return portfolio.certificateSection.buttonLabel;
      const fields = {
        eyebrow: portfolio.certificateSection.eyebrow,
        heading: portfolio.certificateSection.title,
        intro: portfolio.certificateSection.description,
      };
      if (fields[element] !== undefined) return fields[element];
    }
    if (section === "contact" && element === "title") return portfolio.contact.title;
    if (section === "contact" && element === "formFields") return portfolio.contact.formLabels?.[selectedPreviewMeta.fieldName];
    if (section === "contact" && element === "submitButton") return portfolio.contact.formLabels?.submitButton || "Submit Message";
    if (section === "contact" && ["socialIcon", "socialLabel"].includes(element)) return portfolio.contact.socials[selectedPreviewIndex]?.label;
    if (section === "footer") {
      if (element === "footerSocialIcon") return portfolio.contact.socials[selectedPreviewIndex]?.label;
      if (element === "details") return portfolio.personal[selectedPreviewMeta.fieldName || "address"];
      const fields = {
        name: portfolio.personal.name,
        role: portfolio.personal.role,
        quote: portfolio.footer.quote,
        description: portfolio.footer.description,
      };
      return fields[element];
    }
    if (section === "skills" && element.startsWith("skill-")) return portfolio.skills[Number(element.slice(6))]?.name;
    if (section === "navbar" && element === "link" && selectedPreviewMeta.section) {
      const id = selectedPreviewMeta.section;
      return portfolio.site.navLabels?.[id] || id.charAt(0).toUpperCase() + id.slice(1);
    }
    if (section === "about") {
      if (element === "timelineTitle" && selectedPreviewMeta.fieldName) return portfolio.about[selectedPreviewMeta.fieldName];
      if (["timelinePeriod", "timelineDetail"].includes(element)) {
        const collection = selectedPreviewMeta.collection;
        const entry = portfolio.about[collection]?.[selectedPreviewIndex];
        return element === "timelinePeriod"
          ? entry?.duration || entry?.period || [entry?.startDate, entry?.endDate].filter(Boolean).join(" – ")
          : collection === "education"
            ? entry?.course || entry?.detail
            : entry?.role || entry?.detail;
      }
    }
    if (selectedStyle.text !== undefined) return selectedStyle.text;
    return undefined;
  };
  const canEditTextStyle = !isImageElement && !isVideoElement && !isSurfaceElement && !isRiveElement
    && !isVectorElement
    && !["socialIcon", "footerSocialIcon"].includes(selectedPreviewElement)
    && !(isSkillElement && portfolio.skills[selectedPreviewIndex]?.image)
    && selectedPreviewMeta.tag !== "CANVAS"
    && (getPreviewText(selectedPreviewElement) !== undefined || selectedPreviewMeta.hasText);
  const canEditBoxStyle = canEditTextStyle || isImageElement || isVideoElement || isInteractiveElement || isCardElement || isVectorElement || isPanelElement;
  const opacityValue = Number.isFinite(Number(selectedStyle.opacity))
    ? Number(selectedStyle.opacity)
    : Number(selectedPreviewMeta.opacity) || 100;
  const updatePreviewText = (element, value) => onChange((current) => {
    if (section === "hero") {
      if (element === "greeting") return { ...current, hero: { ...current.hero, greeting: value } };
      if (element === "name") return { ...current, personal: { ...current.personal, name: value } };
      if (element === "role") return { ...current, personal: { ...current.personal, role: value } };
      if (element === "primaryButton") return { ...current, hero: { ...current.hero, primaryButton: value } };
      if (element === "secondaryButton") return { ...current, hero: { ...current.hero, secondaryButton: value } };
      if (element === "description") return { ...current, hero: { ...current.hero, descriptions: [value, ...current.hero.descriptions.slice(1)] } };
    }
    if (section === "about" && ["title", "heading", "description"].includes(element)) {
      return { ...current, about: { ...current.about, [element]: value } };
    }
    if (section === "projects" && element === "heading") return { ...current, site: { ...current.site, projectsTitle: value } };
    if (section === "projects" && element === "intro") return { ...current, site: { ...current.site, projectsDescription: value } };
    if (section === "projects" && element === "githubButton") return { ...current, site: { ...current.site, githubButtonLabel: value } };
    if (section === "projects" && element === "projectLink") return { ...current, site: { ...current.site, projectLinkLabel: value } };
    if (section === "projects" && ["projectName", "projectDescription"].includes(element)) {
      const key = element === "projectName" ? "name" : "description";
      return { ...current, projects: current.projects.map((project, index) => index === selectedPreviewIndex ? { ...project, [key]: value } : project) };
    }
    if (section === "projects" && element === "projectTags") {
      return {
        ...current,
        projects: current.projects.map((project, index) => index === selectedPreviewIndex
          ? { ...project, tags: (project.tags ?? []).map((tag, tagIndex) => tagIndex === selectedPreviewMeta.tagIndex ? value : tag) }
          : project),
      };
    }
    if (section === "certificates") {
      const fields = { eyebrow: "eyebrow", heading: "title", intro: "description" };
      if (fields[element]) return { ...current, certificateSection: { ...current.certificateSection, [fields[element]]: value } };
      const certificateFields = {
        certificateName: "name",
        issuer: "issuer",
        certificateDate: "date",
        certificateDescription: "description",
        certificateLink: "linkLabel",
      };
      if (certificateFields[element]) {
        return {
          ...current,
          certificates: current.certificates.map((certificate, index) => index === selectedPreviewIndex
            ? { ...certificate, [certificateFields[element]]: value }
            : certificate),
        };
      }
      if (["certificateMoreLink", "certificateMoreButton"].includes(element)) {
        return { ...current, certificateSection: { ...current.certificateSection, buttonLabel: value } };
      }
    }
    if (section === "contact" && element === "title") return { ...current, contact: { ...current.contact, title: value } };
    if (section === "contact" && ["formFields", "submitButton"].includes(element)) {
      const field = element === "submitButton" ? "submitButton" : selectedPreviewMeta.fieldName;
      return { ...current, contact: { ...current.contact, formLabels: { ...current.contact.formLabels, [field]: value } } };
    }
    if (section === "contact" && ["socialIcon", "socialLabel"].includes(element)) {
      return { ...current, contact: { ...current.contact, socials: current.contact.socials.map((link, index) => index === selectedPreviewIndex ? { ...link, label: value } : link) } };
    }
    if (section === "footer" && element === "footerSocialIcon") {
      return { ...current, contact: { ...current.contact, socials: current.contact.socials.map((link, index) => index === selectedPreviewIndex ? { ...link, label: value } : link) } };
    }
    if (section === "footer" && element === "name") return { ...current, personal: { ...current.personal, name: value } };
    if (section === "footer" && element === "role") return { ...current, personal: { ...current.personal, role: value } };
    if (section === "footer" && element === "details") {
      return { ...current, personal: { ...current.personal, [selectedPreviewMeta.fieldName || "address"]: value } };
    }
    if (section === "skills" && element.startsWith("skill-")) {
      const index = Number(element.slice(6));
      return { ...current, skills: current.skills.map((skill, itemIndex) => itemIndex === index ? { ...skill, name: value } : skill) };
    }
    if (section === "footer" && ["quote", "description"].includes(element)) return { ...current, footer: { ...current.footer, [element]: value } };
    if (section === "navbar" && element === "link" && selectedPreviewMeta.section) {
      return { ...current, site: { ...current.site, navLabels: { ...current.site.navLabels, [selectedPreviewMeta.section]: value } } };
    }
    if (section === "about" && element === "timelineTitle" && selectedPreviewMeta.fieldName) {
      return { ...current, about: { ...current.about, [selectedPreviewMeta.fieldName]: value } };
    }
    if (section === "about" && ["timelinePeriod", "timelineDetail"].includes(element)) {
      const collection = selectedPreviewMeta.collection;
      const key = element === "timelinePeriod" ? "duration" : collection === "education" ? "course" : "role";
      return {
        ...current,
        about: {
          ...current.about,
          [collection]: current.about[collection].map((entry, index) => index === selectedPreviewIndex ? { ...entry, [key]: value } : entry),
        },
      };
    }
    if (selectedPreviewMeta.hasText) {
      return {
        ...current,
        site: {
          ...current.site,
          sectionStyles: {
            ...current.site.sectionStyles,
            [sectionName]: {
              ...current.site.sectionStyles[sectionName],
              elements: {
                ...current.site.sectionStyles[sectionName].elements,
                [element]: { ...current.site.sectionStyles[sectionName].elements[element], text: value },
              },
            },
          },
        },
      };
    }
    return current;
  });
  const updatePreviewUrl = (element, value) => onChange((current) => {
    if (section === "hero" && element === "primaryButton") return { ...current, hero: { ...current.hero, primaryButtonUrl: value } };
    if (section === "hero" && element === "secondaryButton") return { ...current, hero: { ...current.hero, secondaryButtonUrl: value } };
    if (section === "projects" && element === "githubButton") return { ...current, personal: { ...current.personal, github: value } };
    if (section === "projects" && selectedPreviewIndex >= 0) {
      return { ...current, projects: current.projects.map((project, index) => index === selectedPreviewIndex ? { ...project, link: value } : project) };
    }
    if (section === "certificates" && element === "certificateMoreLink") {
      return { ...current, certificateSection: { ...current.certificateSection, buttonUrl: value } };
    }
    if (section === "certificates" && element === "certificateLink" && selectedPreviewIndex >= 0) {
      return { ...current, certificates: current.certificates.map((certificate, index) => index === selectedPreviewIndex ? { ...certificate, link: value } : certificate) };
    }
    if (section === "contact" && selectedPreviewIndex >= 0) {
      return { ...current, contact: { ...current.contact, socials: current.contact.socials.map((link, index) => index === selectedPreviewIndex ? { ...link, url: value } : link) } };
    }
    if (section === "footer" && element === "footerSocialIcon" && selectedPreviewIndex >= 0) {
      return { ...current, contact: { ...current.contact, socials: current.contact.socials.map((link, index) => index === selectedPreviewIndex ? { ...link, url: value } : link) } };
    }
    return current;
  });
  const updatePreviewImage = (value) => onChange((current) => {
    if (section === "hero" && selectedPreviewElement === "image") {
      return { ...current, hero: { ...current.hero, image: value } };
    }
    if (section === "about" && selectedPreviewElement === "portrait") {
      return { ...current, about: { ...current.about, portrait: value } };
    }
    if (section === "footer" && selectedPreviewElement === "portrait") {
      return { ...current, footer: { ...current.footer, portrait: value } };
    }
    if (section === "projects" && selectedPreviewElement === "projectImage") {
      return { ...current, projects: current.projects.map((project, index) => index === selectedPreviewIndex ? { ...project, bgImage: value } : project) };
    }
    if (section === "projects" && selectedPreviewElement === "projectVideo") {
      return { ...current, projects: current.projects.map((project, index) => index === selectedPreviewIndex ? { ...project, bgVideo: value } : project) };
    }
    if (section === "certificates" && selectedPreviewElement === "certificateImage") {
      return { ...current, certificates: current.certificates.map((certificate, index) => index === selectedPreviewIndex ? { ...certificate, image: value } : certificate) };
    }
    if (section === "skills" && isSkillElement) {
      const index = Number(selectedPreviewElement.slice(6));
      return { ...current, skills: current.skills.map((skill, itemIndex) => itemIndex === index ? { ...skill, image: value } : skill) };
    }
    if (section === "skills" && selectedPreviewElement === "skillImage" && selectedPreviewIndex >= 0) {
      return { ...current, skills: current.skills.map((skill, index) => index === selectedPreviewIndex ? { ...skill, image: value } : skill) };
    }
    if (section === "contact" && selectedPreviewElement === "socialVideo") {
      return { ...current, contact: { ...current.contact, socials: current.contact.socials.map((link, index) => index === selectedPreviewIndex ? { ...link, video: value } : link) } };
    }
    if (section === "navbar" && selectedPreviewElement === "logoImage" && selectedPreviewMeta.fieldName) {
      return { ...current, site: { ...current.site, [selectedPreviewMeta.fieldName]: value } };
    }
    if (selectedPreviewMeta.auto) {
      return {
        ...current,
        site: {
          ...current.site,
          sectionStyles: {
            ...current.site.sectionStyles,
            [sectionName]: {
              ...current.site.sectionStyles[sectionName],
              elements: {
                ...current.site.sectionStyles[sectionName].elements,
                [selectedPreviewElement]: { ...current.site.sectionStyles[sectionName].elements[selectedPreviewElement], src: value },
              },
            },
          },
        },
      };
    }
    return current;
  });
  const updateSectionBackground = (key, value) => onChange((current) => {
    const nextBackground = { ...current.site.sectionBackgrounds[sectionName], [key]: value };
    if (key === "image" && value) nextBackground.video = "";
    if (key === "video" && value) nextBackground.image = "";
    if (key === "type") {
      nextBackground.image = value === "image" ? nextBackground.image : "";
      nextBackground.video = value === "video" ? nextBackground.video : "";
      nextBackground.color = "";
    }
    if (key === "image" && value) nextBackground.type = "image";
    if (key === "video" && value) nextBackground.type = "video";
    return {
      ...current,
      site: {
        ...current.site,
        sectionBackgrounds: {
          ...current.site.sectionBackgrounds,
          [sectionName]: nextBackground,
        },
      },
    };
  });
  const updatePanelBackground = (key, value) => onChange((current) => {
    const currentElements = current.site.sectionStyles[sectionName].elements;
    const existing = currentElements[selectedPreviewElement]?.background ?? {};
    const backgroundValue = { ...existing, [key]: value };
    if (key === "type") {
      backgroundValue.image = value === "image" ? backgroundValue.image : "";
      backgroundValue.video = value === "video" ? backgroundValue.video : "";
      backgroundValue.color = "";
    }
    if (key === "image" && value) {
      backgroundValue.type = "image";
      backgroundValue.video = "";
      backgroundValue.color = "";
    }
    if (key === "video" && value) {
      backgroundValue.type = "video";
      backgroundValue.image = "";
      backgroundValue.color = "";
    }
    return {
      ...current,
      site: {
        ...current.site,
        sectionStyles: {
          ...current.site.sectionStyles,
          [sectionName]: {
            ...current.site.sectionStyles[sectionName],
            elements: {
              ...currentElements,
              [selectedPreviewElement]: {
                ...currentElements[selectedPreviewElement],
                background: backgroundValue,
              },
            },
          },
        },
      },
    };
  });
  const updateRiveSource = (value) => onChange((current) => ({
    ...current,
    site: { ...current.site, [section === "skills" ? "skillRive" : "contactRive"]: value },
  }));
  const resolvePreviewTarget = (node) => {
    const source = node instanceof Element ? node : node?.parentElement;
    const target = source?.closest("[data-preview-element], img, svg, video, canvas, button, a, input, textarea, select, form, article, h1, h2, h3, h4, p, [role='button']");
    if (target?.dataset.previewElement === "skillImage") {
      return target.closest('[data-preview-element^="skill-"]') || target;
    }
    return target
      || viewportRef.current?.querySelector('[data-preview-element="sectionSurface"]');
  };
  const selectTarget = (target) => {
    if (!target || !viewportRef.current?.contains(target)) return false;
    let element = target.dataset.previewElement;
    let isAuto = false;
    if (!element) {
      const candidates = [...viewportRef.current.querySelectorAll("img, svg, video, canvas, button, a, input, textarea, select, form, article, h1, h2, h3, h4, p, [role='button']")];
      element = `auto-${target.tagName.toLowerCase()}-${candidates.indexOf(target)}`;
      target.dataset.previewElement = element;
      target.dataset.previewAuto = "true";
      isAuto = true;
    }
    const skillIndex = element?.match(/^skill-(\d+)$/)?.[1];
    const index = Number(target.dataset.previewIndex ?? target.closest("[data-preview-index]")?.dataset.previewIndex ?? skillIndex ?? -1);
    const styleTarget = target.dataset.previewElement?.startsWith("skill-") ? target.firstElementChild || target : target;
    const computed = window.getComputedStyle(styleTarget);
    const hasDirectText = [...target.childNodes].some((node) => node.nodeType === Node.TEXT_NODE && node.nodeValue.trim());
    const meta = {
      auto: isAuto || target.dataset.previewAuto === "true",
      tag: target.tagName,
      fieldName: target.dataset.previewField,
      section: target.dataset.previewSection,
      collection: target.dataset.previewCollection,
      tagIndex: Number(target.dataset.previewTagIndex ?? -1),
      source: target.currentSrc || target.getAttribute("src") || "",
      text: target.textContent?.trim() || "",
      color: computed.color,
      backgroundColor: computed.backgroundColor,
      fontFamily: computed.fontFamily,
      fontSize: computed.fontSize,
      fontWeight: computed.fontWeight,
      letterSpacing: computed.letterSpacing,
      lineHeight: computed.lineHeight,
      textTransform: computed.textTransform,
      textShadow: computed.textShadow,
      boxShadow: computed.boxShadow,
      borderColor: computed.borderTopColor,
      borderWidth: computed.borderTopWidth,
      borderRadius: computed.borderTopLeftRadius,
      opacity: Number(computed.opacity) * 100,
      width: target.getBoundingClientRect().width,
      height: target.getBoundingClientRect().height,
      parentWidth: target.parentElement?.getBoundingClientRect().width || target.getBoundingClientRect().width,
      hasText: hasDirectText && target.tagName !== "IMG" && target.tagName !== "VIDEO" && target.tagName !== "SVG",
    };
    setSelectedPreviewElement(element);
    setSelectedPreviewIndex(index);
    setSelectedPreviewMeta(meta);
    setEditPanelOpen(false);
    target.tabIndex = 0;
    return true;
  };
  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    viewport.querySelectorAll("[data-preview-element]").forEach((target) => {
      const element = target.dataset.previewElement;
      const value = getPreviewValue(element);
      if (value.text !== undefined) {
        const walker = document.createTreeWalker(target, NodeFilter.SHOW_TEXT);
        const textNode = walker.nextNode();
        if (textNode) textNode.nodeValue = value.text;
      }
      if (value.src && target.matches("img, video, audio")) target.setAttribute("src", value.src);
      if (element.startsWith("skill-") || element === "skillImage" || element === "sectionSurface") return;
      const style = getElementTextStyle(value);
      Object.entries(style).forEach(([key, nextValue]) => {
        if (nextValue === undefined) return;
        if (key.startsWith("--")) target.style.setProperty(key, nextValue);
        else target.style[key] = nextValue;
      });
      if (value.layout?.height !== undefined) target.style.height = `${value.layout.height}px`;
      if (["IMG", "VIDEO"].includes(target.tagName)) target.style.objectFit = "contain";
      if (target.tagName === "SVG" && value.color) target.style.fill = value.color;
    });
  }, [getPreviewValue, portfolio.site.sectionStyles, selectedPreviewElement]);
  const startPreviewGesture = (event) => {
    if (event.button !== 0 || !viewportRef.current) return;
    const target = resolvePreviewTarget(event.target);
    if (!selectTarget(target)) return;
    pointerSelectionRef.current = true;
    const element = target.dataset.previewElement;
    const bounds = target.parentElement?.getBoundingClientRect();
    const targetBounds = target.getBoundingClientRect();
    const stageBounds = viewportRef.current.getBoundingClientRect();
    const dragBounds = bounds?.width && bounds?.height ? bounds : stageBounds;
    const value = getPreviewValue(element);
    gestureRef.current = {
      element,
      target,
      startX: event.clientX,
      startY: event.clientY,
      bounds: dragBounds,
      targetWidth: targetBounds.width,
      targetHeight: targetBounds.height,
      startValue: {
        ...value,
        layout: value.layout ? { ...value.layout } : {},
      },
      resize: event.clientX >= targetBounds.right - 14 && event.clientY >= targetBounds.bottom - 14,
      moved: false,
      pending: null,
    };
    viewportRef.current.querySelectorAll("[data-preview-selected]").forEach((item) => {
      item.removeAttribute("data-preview-selected");
      if (item.dataset.previewPositionChanged !== undefined) {
        item.style.position = item.dataset.previewPositionChanged;
        delete item.dataset.previewPositionChanged;
      }
    });
    target.dataset.previewSelected = "true";
    target.tabIndex = 0;
    if (window.getComputedStyle(target).position === "static") {
      target.dataset.previewPositionChanged = target.style.position;
      target.style.position = "relative";
    }
    viewportRef.current.setPointerCapture(event.pointerId);
  };
  const movePreviewGesture = (event) => {
    const gesture = gestureRef.current;
    if (!gesture) return;
    const deltaX = event.clientX - gesture.startX;
    const deltaY = event.clientY - gesture.startY;
    if (!gesture.moved && Math.abs(deltaX) < 3 && Math.abs(deltaY) < 3) return;
    gesture.moved = true;
    event.preventDefault();
    const skillIndex = gesture.element.startsWith("skill-") ? Number(gesture.element.slice(6)) : -1;
    if (skillIndex >= 0) {
      const minX = Math.min(50, (gesture.targetWidth / 2 / gesture.bounds.width) * 100);
      const minY = Math.min(50, (gesture.targetHeight / 2 / gesture.bounds.height) * 100);
      gesture.pending = gesture.resize
        ? { size: Math.min(120, Math.max(36, (Number(gesture.startValue.size) || gesture.targetWidth) + deltaX)) }
        : {
            x: Math.round(Math.min(100 - minX, Math.max(minX, (Number(gesture.startValue.x) || 0) + (deltaX / gesture.bounds.width) * 100))),
            y: Math.round(Math.min(100 - minY, Math.max(minY, (Number(gesture.startValue.y) || 0) + (deltaY / gesture.bounds.height) * 100))),
          };
      if (gesture.resize) {
        const badge = gesture.target.firstElementChild;
        if (badge) {
          badge.style.width = `${gesture.pending.size}px`;
          badge.style.height = `${gesture.pending.size}px`;
        }
      } else {
        gesture.target.style.left = `${gesture.pending.x}%`;
        gesture.target.style.top = `${gesture.pending.y}%`;
      }
      return;
    }
    const layout = gesture.startValue.layout ?? {};
    gesture.pending = gesture.resize
      ? {
          layout: {
            ...layout,
            width: Math.min(100, Math.max(12, (Number(layout.width) || (gesture.targetWidth / gesture.bounds.width) * 100) + (deltaX / gesture.bounds.width) * 100)),
            height: Math.min(400, Math.max(36, (Number(layout.height) || gesture.targetHeight) + deltaY)),
          },
        }
      : {
          layout: {
            ...layout,
            x: Math.min(90, Math.max(-40, (Number(layout.x) || 0) + (deltaX / gesture.bounds.width) * 100)),
            y: Math.min(90, Math.max(-40, (Number(layout.y) || 0) + (deltaY / gesture.bounds.height) * 100)),
          },
        };
    if (gesture.resize) {
      gesture.target.style.width = `${gesture.pending.layout.width}%`;
      gesture.target.style.minHeight = `${gesture.pending.layout.height}px`;
      if (["IMG", "VIDEO"].includes(gesture.target.tagName)) gesture.target.style.height = `${gesture.pending.layout.height}px`;
    } else {
      gesture.target.style.left = `${gesture.pending.layout.x}%`;
      gesture.target.style.top = `${gesture.pending.layout.y}%`;
    }
  };
  const finishPreviewGesture = () => {
    const gesture = gestureRef.current;
    if (gesture?.moved && gesture.pending) {
      if (!gesture.element.startsWith("skill-")) delete gesture.target.dataset.previewPositionChanged;
      updatePreviewValue(gesture.element, () => gesture.pending);
    }
    gestureRef.current = null;
  };
  const movePreviewWithKeyboard = (event) => {
    const target = resolvePreviewTarget(event.target);
    if (!target || !["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)) return;
    event.preventDefault();
    const element = target.dataset.previewElement;
    const amount = event.shiftKey ? 5 : 1;
    const deltaX = event.key === "ArrowLeft" ? -amount : event.key === "ArrowRight" ? amount : 0;
    const deltaY = event.key === "ArrowUp" ? -amount : event.key === "ArrowDown" ? amount : 0;
    if (element.startsWith("skill-")) {
      const targetBounds = target.getBoundingClientRect();
      const bounds = target.parentElement?.getBoundingClientRect() || viewportRef.current.getBoundingClientRect();
      const minX = Math.min(50, (targetBounds.width / 2 / bounds.width) * 100);
      const minY = Math.min(50, (targetBounds.height / 2 / bounds.height) * 100);
      updatePreviewValue(element, (skill) => ({
        x: Math.min(100 - minX, Math.max(minX, (Number(skill.x) || 0) + deltaX)),
        y: Math.min(100 - minY, Math.max(minY, (Number(skill.y) || 0) + deltaY)),
      }));
      return;
    }
    updatePreviewValue(element, (style) => ({
      layout: {
        ...style.layout,
        x: Math.min(90, Math.max(-40, (Number(style.layout?.x) || 0) + deltaX)),
        y: Math.min(90, Math.max(-40, (Number(style.layout?.y) || 0) + deltaY)),
      },
    }));
  };
  const preventPreviewNavigation = (event) => {
    if (event.target.closest('[data-preview-interaction="safe"], .admin-preview-edit-button')) return;
    if (event.target.closest("a, button")) {
      event.preventDefault();
      event.stopPropagation();
    }
  };
  const selectPreviewElement = (event) => {
    if (event.detail > 0 && pointerSelectionRef.current) {
      pointerSelectionRef.current = false;
      preventPreviewNavigation(event);
      return;
    }
    selectTarget(resolvePreviewTarget(event.target));
    preventPreviewNavigation(event);
  };
  const preventPreviewSubmit = (event) => {
    event.preventDefault();
    event.stopPropagation();
  };

  return (
    <>
    {editable && visibilityKey && (
      <label className="admin-checkbox admin-section-visibility-toggle">
        <input
          type="checkbox"
          checked={portfolio.site.sectionVisibility?.[visibilityKey] !== false}
          onChange={(event) => onChange((current) => ({
            ...current,
            site: {
              ...current.site,
              sectionVisibility: {
                ...(current.site.sectionVisibility ?? {}),
                [visibilityKey]: event.target.checked,
              },
            },
          }))}
        />
        Show this section on the portfolio
      </label>
    )}
    <div className="admin-live-preview">
      <div className="admin-list-heading">
        <strong>Section preview</strong>
        <span>Website-rendered section. Drag to move, use the lower corner to resize, or focus and use arrow keys.</span>
      </div>
      <div
        ref={viewportRef}
        className={`admin-preview-viewport portfolio-shell${isDarkTheme ? " dark" : ""}`}
        data-preview-section={section}
        style={{
          ...paletteVariables,
          "--portfolio-font-family": portfolio.site.fontFamily || DEFAULT_PORTFOLIO_FONT,
          "--resume-font-family": portfolio.site.resumeFontFamily || DEFAULT_RESUME_FONT,
          fontFamily: portfolio.site.fontFamily || DEFAULT_PORTFOLIO_FONT,
          backgroundColor: isDarkTheme ? activePalette.base : activePalette.surface,
        }}
        onPointerDownCapture={editable ? startPreviewGesture : undefined}
        onPointerMoveCapture={editable ? movePreviewGesture : undefined}
        onPointerUpCapture={editable ? finishPreviewGesture : undefined}
        onPointerCancelCapture={editable ? finishPreviewGesture : undefined}
        onKeyDownCapture={editable ? movePreviewWithKeyboard : undefined}
        onClickCapture={editable ? selectPreviewElement : preventPreviewNavigation}
        onSubmitCapture={preventPreviewSubmit}
      >
        {portfolio.site.backgroundVideo && (
          <video
            className="admin-preview-global-background"
            src={portfolio.site.backgroundVideo}
            autoPlay
            muted
            loop
            playsInline
            aria-hidden="true"
            style={{ opacity: portfolio.site.backgroundVideoOpacity ?? 0.18 }}
          />
        )}
        {portfolio.site.backgroundImage && !portfolio.site.backgroundVideo && (
          <div
            className="admin-preview-global-background admin-preview-global-background-image"
            style={{ backgroundImage: `url("${portfolio.site.backgroundImage}")` }}
            aria-hidden="true"
          />
        )}
        {section === "navbar" ? (
          <Navbar
            preview
            onAdminOpen={() => {}}
          />
        ) : section === "resume" ? (
          <ResumePage onReturn={() => {}} />
        ) : PreviewComponent ? (
          <main className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <PortfolioSection
              background={background}
              appearance={appearance}
              className={sectionClassName}
              playButtonSound={false}
            >
              <PreviewComponent />
            </PortfolioSection>
          </main>
        ) : null}
      </div>
      {editable && selectedPreviewElement && (
        <div className="admin-preview-edit-actions">
          <span>
            Selected: {selectedPreviewElement.replace(/([A-Z])/g, " $1").replace(/^./, (letter) => letter.toUpperCase())}
          </span>
          <button type="button" className="admin-preview-edit-button" onClick={() => setEditPanelOpen(true)}>
            Edit selected element
          </button>
        </div>
      )}
      {editable && editPanelOpen && selectedPreviewElement && (
        <div className="admin-preview-edit-panel">
          <div className="admin-list-heading">
            <strong>Edit {selectedPreviewElement.replace(/([A-Z])/g, " $1").replace(/^./, (letter) => letter.toUpperCase())}</strong>
            <button className="admin-text-button" type="button" onClick={() => setEditPanelOpen(false)}>Close</button>
          </div>
          {!isSurfaceElement && !isSkillAsset && !isRiveElement && !isImageElement && !isVideoElement
            && !canEditTextStyle && !isInteractiveElement && !isCardElement && !isVectorElement && !isPanelElement && (
            <small>This element has no editable attributes.</small>
          )}
          {isPanelElement && (
            <section className="admin-section-media">
              <h3>Panel background</h3>
              <label className="admin-checkbox">
                <input
                  type="checkbox"
                  checked={selectedStyle.background?.enabled !== false}
                  onChange={(event) => updatePanelBackground("enabled", event.target.checked)}
                />
                Enable custom background
              </label>
              {selectedStyle.background?.enabled !== false && (
                <>
                  <label className="admin-field">
                    <span>Background type</span>
                    <select
                      value={selectedStyle.background?.type === "video" ? "video" : "image"}
                      onChange={(event) => updatePanelBackground("type", event.target.value)}
                    >
                      <option value="image">Image / GIF / SVG</option>
                      <option value="video">Video</option>
                    </select>
                  </label>
                  {selectedStyle.background?.type !== "video" && (
                    <ImageField
                      label="Panel background image / GIF / SVG"
                      value={selectedStyle.background?.image || ""}
                      onChange={(value) => updatePanelBackground("image", value)}
                    />
                  )}
                  {selectedStyle.background?.type === "video" && (
                    <VideoField
                      label="Panel background video"
                      value={selectedStyle.background?.video || ""}
                      onChange={(value) => updatePanelBackground("video", value)}
                    />
                  )}
                  <label className="admin-field admin-opacity-field">
                    <span>Background opacity: {Math.round(Number(selectedStyle.background?.opacity ?? 0.24) * 100)}%</span>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={Math.round(Number(selectedStyle.background?.opacity ?? 0.24) * 100)}
                      onChange={(event) => updatePanelBackground("opacity", Number(event.target.value) / 100)}
                    />
                  </label>
                </>
              )}
            </section>
          )}
          {isSurfaceElement && (
            <section className="admin-section-media">
              <h3>Section background</h3>
              <label className="admin-checkbox">
                <input type="checkbox" checked={background.enabled !== false} onChange={(event) => updateSectionBackground("enabled", event.target.checked)} />
                Enable custom background
              </label>
              {background.enabled !== false && (
                <>
                  <label className="admin-field">
                    <span>Background type</span>
                    <select value={background.type === "video" ? "video" : "image"} onChange={(event) => updateSectionBackground("type", event.target.value)}>
                      <option value="image">Image / GIF / SVG</option>
                      <option value="video">Video</option>
                    </select>
                  </label>
                  {background.type !== "video" && (
                    <ImageField
                      label="Content container background image / GIF / SVG"
                      value={background.image}
                      onChange={(value) => updateSectionBackground("image", value)}
                    />
                  )}
                  {background.type === "video" && (
                    <VideoField
                      label="Content container background video"
                      value={background.video}
                      onChange={(value) => updateSectionBackground("video", value)}
                    />
                  )}
                  <label className="admin-field admin-opacity-field">
                    <span>Background opacity: {Math.round((background.opacity ?? 0.24) * 100)}%</span>
                    <input type="range" min="0" max="100" step="1" value={Math.round((background.opacity ?? 0.24) * 100)} onChange={(event) => updateSectionBackground("opacity", Number(event.target.value) / 100)} />
                  </label>
                </>
              )}
            </section>
          )}
          {(isImageElement || isSkillElement) && (
            <ImageField
              label={
                selectedPreviewElement === "image" ? "Home page image"
                  : selectedPreviewElement === "portrait" && section === "about" ? "Profile portrait"
                    : selectedPreviewElement === "portrait" ? "Footer portrait"
                    : selectedPreviewElement === "projectImage" ? "Project image"
                      : selectedPreviewElement === "certificateImage" ? "Certificate image"
                        : isSkillElement || selectedPreviewElement === "skillImage" ? "Skill image"
                          : selectedPreviewElement === "logoImage" ? "Navigation logo"
                            : "Selected image"
              }
              value={
                selectedPreviewElement === "image" ? portfolio.hero.image
                  : selectedPreviewElement === "portrait" && section === "about" ? portfolio.about.portrait
                    : selectedPreviewElement === "portrait" ? portfolio.footer.portrait
                    : section === "projects" && selectedPreviewElement === "projectImage" ? portfolio.projects[selectedPreviewIndex]?.bgImage
                      : section === "certificates" && selectedPreviewElement === "certificateImage" ? portfolio.certificates[selectedPreviewIndex]?.image
                        : isSkillElement ? portfolio.skills[Number(selectedPreviewElement.slice(6))]?.image
                          : selectedPreviewElement === "skillImage" ? portfolio.skills[selectedPreviewIndex]?.image
                          : selectedPreviewElement === "logoImage" ? portfolio.site[selectedPreviewMeta.fieldName]
                            : selectedStyle.src || selectedPreviewMeta.source
              }
              defaultName={
                selectedPreviewElement === "image" ? undefined
                  : selectedPreviewElement === "portrait" && section === "about" ? "/media/images/profile-portrait.png"
                    : selectedPreviewElement === "portrait" ? "/media/images/ayo.png"
                    : section === "projects" && selectedPreviewElement === "projectImage" ? portfolio.projects[selectedPreviewIndex]?.bgImage
                      : section === "certificates" && selectedPreviewElement === "certificateImage" ? portfolio.certificates[selectedPreviewIndex]?.image
                        : isSkillElement ? portfolio.skills[Number(selectedPreviewElement.slice(6))]?.image
                          : selectedPreviewElement === "logoImage" ? "/media/images/ayo.png"
                            : undefined
              }
              onChange={updatePreviewImage}
            />
          )}
          {isVideoElement && (
            <VideoField
              label={section === "contact" ? "Social link video" : section === "projects" ? "Project cover video" : "Selected video"}
              value={selectedPreviewElement === "socialVideo"
                ? portfolio.contact.socials[selectedPreviewIndex]?.video
                : selectedPreviewElement === "projectVideo"
                  ? portfolio.projects[selectedPreviewIndex]?.bgVideo
                  : selectedPreviewMeta.source}
              onChange={updatePreviewImage}
            />
          )}
          {["skillRive", "contactRive"].includes(selectedPreviewElement) && (
            <RiveField
              label={selectedPreviewElement === "skillRive" ? "Skills animation file" : "Contact animation file"}
              value={selectedPreviewElement === "skillRive" ? portfolio.site.skillRive : portfolio.site.contactRive}
              onChange={updateRiveSource}
            />
          )}
          {canEditTextStyle && (getPreviewText(selectedPreviewElement) !== undefined || selectedPreviewMeta.hasText) && (
            <Field
              label={selectedPreviewElement === "formFields" ? "Field placeholder" : "Text"}
              value={getPreviewText(selectedPreviewElement) ?? selectedPreviewMeta.text}
              onChange={(value) => updatePreviewText(selectedPreviewElement, value)}
            />
          )}
          {section === "hero" && ["primaryButton", "secondaryButton"].includes(selectedPreviewElement) && (
            <Field
              label="Button URL"
              value={selectedPreviewElement === "primaryButton" ? portfolio.hero.primaryButtonUrl : portfolio.hero.secondaryButtonUrl}
              onChange={(value) => updatePreviewUrl(selectedPreviewElement, value)}
              type="url"
              hint="Use an internal anchor such as #projects or a full URL."
            />
          )}
          {section === "projects" && ["projectCard", "projectLink"].includes(selectedPreviewElement) && selectedPreviewIndex >= 0 && portfolio.projects[selectedPreviewIndex] && (
            <Field label="Project URL" value={portfolio.projects[selectedPreviewIndex].link} onChange={(value) => updatePreviewUrl(selectedPreviewElement, value)} type="url" />
          )}
          {section === "projects" && selectedPreviewElement === "githubButton" && (
            <Field label="GitHub URL" value={portfolio.personal.github} onChange={(value) => updatePreviewUrl(selectedPreviewElement, value)} type="url" />
          )}
          {section === "certificates" && selectedPreviewElement === "certificateLink" && selectedPreviewIndex >= 0 && (
            <Field label="Certificate URL" value={portfolio.certificates[selectedPreviewIndex]?.link} onChange={(value) => updatePreviewUrl(selectedPreviewElement, value)} type="url" />
          )}
          {section === "certificates" && selectedPreviewElement === "certificateMoreLink" && (
            <Field label="More certificates URL" value={portfolio.certificateSection.buttonUrl} onChange={(value) => updatePreviewUrl(selectedPreviewElement, value)} type="url" />
          )}
          {((section === "contact" && ["socialIcon", "socialVideo"].includes(selectedPreviewElement))
            || (section === "footer" && selectedPreviewElement === "footerSocialIcon"))
            && selectedPreviewIndex >= 0 && portfolio.contact.socials[selectedPreviewIndex] && (
            <Field label="Social link URL" value={portfolio.contact.socials[selectedPreviewIndex].url} onChange={(value) => updatePreviewUrl(selectedPreviewElement, value)} type="url" />
          )}
          {section === "skills" && isSkillAsset && (
            <div className="admin-grid two">
              <label className="admin-field">
                <span>Badge size</span>
                <input type="range" min="36" max="120" value={selectedStyle.size || 64} onChange={(event) => updatePreviewValue(selectedPreviewElement, (value) => ({ ...value, size: Number(event.target.value) }))} />
              </label>
              <label className="admin-field">
                <span>Badge opacity: {opacityValue}%</span>
                <input type="range" min="0" max="100" value={opacityValue} onChange={(event) => updatePreviewValue(selectedPreviewElement, (value) => ({ ...value, opacity: Number(event.target.value) }))} />
              </label>
            </div>
          )}
          {!isSurfaceElement && !isSkillAsset && !isRiveElement && (
            <div className="admin-grid two">
              {canEditBoxStyle && (
                <label className="admin-field"><span>Element opacity: {opacityValue}%</span><input type="range" min="0" max="100" value={opacityValue} onChange={(event) => updatePreviewValue(selectedPreviewElement, (value) => ({ ...value, opacity: Number(event.target.value) }))} /></label>
              )}
              {canEditBoxStyle && (
                <>
                  <label className="admin-field"><span>Width</span><input type="range" min="10" max="100" value={selectedStyle.layout?.width ?? Math.min(100, Math.round((selectedPreviewMeta.width / (selectedPreviewMeta.parentWidth || selectedPreviewMeta.width || 1)) * 100))} onChange={(event) => updatePreviewValue(selectedPreviewElement, (value) => ({ ...value, layout: { ...value.layout, width: Number(event.target.value) } }))} /></label>
                  <label className="admin-field"><span>Height</span><input type="range" min="24" max="600" value={selectedStyle.layout?.height ?? Math.max(24, Math.min(600, Math.round(selectedPreviewMeta.height || 100)))} onChange={(event) => updatePreviewValue(selectedPreviewElement, (value) => ({ ...value, layout: { ...value.layout, height: Number(event.target.value) } }))} /></label>
                </>
              )}
              {section === "hero" && ["primaryButton", "secondaryButton"].includes(selectedPreviewElement) && (
                <label className="admin-field">
                  <span>Hover scale</span>
                  <input type="range" min="1" max="1.2" step="0.01" value={selectedStyle.hoverScale ?? 1.05} onChange={(event) => updatePreviewValue(selectedPreviewElement, (value) => ({ ...value, hoverScale: Number(event.target.value) }))} />
                </label>
              )}
            </div>
          )}
        </div>
      )}
    </div>
    </>
  );
}

function StringList({ title, items, onChange, placeholder }) {
  const safeItems = Array.isArray(items) ? items : [];
  const sort = useSortableList(safeItems, onChange);
  return (
    <div className="admin-list">
      <div className="admin-list-heading">
        <strong>{title}</strong>
        <button type="button" className="admin-icon-button" onClick={() => onChange([...safeItems, ""])}>
          <Plus size={16} /> Add
        </button>
      </div>
      {safeItems.map((item, index) => (
        <div
          className="admin-sortable-entry admin-list-row"
          key={`item-${index}`}
          onDragOver={sort.onDragOver}
          onDrop={(event) => sort.onDrop(event, index)}
        >
          <SortControls index={index} count={safeItems.length} sort={sort} label={`${title} ${index + 1}`} />
          <input
            aria-label={`${title} ${index + 1}`}
            value={item}
            placeholder={placeholder}
            onChange={(event) => onChange(safeItems.map((entry, i) => i === index ? event.target.value : entry))}
          />
          <button type="button" aria-label={`Remove ${title} ${index + 1}`} className="admin-remove" onClick={() => onChange(safeItems.filter((_, i) => i !== index))}>
            <Trash2 size={16} />
          </button>
        </div>
      ))}
    </div>
  );
}

function TimelineEditor({ title, items, onChange }) {
  const safeItems = Array.isArray(items) ? items : [];
  const sort = useSortableList(safeItems, onChange);
  const update = (index, key, value) => onChange(safeItems.map((item, i) => i === index ? { ...item, [key]: value } : item));
  const isEducation = title.toLowerCase().includes("education");
  return (
    <section className="admin-list admin-timeline-editor">
      <div className="admin-list-heading">
        <div>
          <strong>{title}</strong>
          <small>{isEducation ? "Add one record for each course or qualification." : "Add one record for each role or placement."}</small>
        </div>
        <button type="button" className="admin-icon-button" onClick={() => onChange([...safeItems, {
          period: "", detail: "", course: "", institution: "", score: "", company: "", role: "", location: "",
          startDate: "", endDate: "", duration: "", status: isEducation ? "Pursuing" : "Currently working", description: "",
        }])}>
          <Plus size={16} /> Add {isEducation ? "education" : "experience"}
        </button>
      </div>
      {safeItems.map((item, index) => (
        <div className="admin-sortable-entry admin-timeline-sortable" key={`${title}-${index}`} onDragOver={sort.onDragOver} onDrop={(event) => sort.onDrop(event, index)}>
          <SortControls index={index} count={safeItems.length} sort={sort} label={`${title} ${index + 1}`} />
          <article className="admin-repeat-card admin-timeline-card">
            <div className="admin-grid two admin-timeline-fields">
              {isEducation ? (
                <>
                  <Field label="Course / degree" value={item.course ?? item.detail} onChange={(value) => update(index, "course", value)} />
                  <Field label="Institution name" value={item.institution} onChange={(value) => update(index, "institution", value)} />
                  <Field label="Score / CGPA / percentage (optional)" value={item.score} onChange={(value) => update(index, "score", value)} />
                </>
              ) : (
                <>
                  <Field label="Role" value={item.role ?? item.detail} onChange={(value) => update(index, "role", value)} />
                  <Field label="Company / organization" value={item.company} onChange={(value) => update(index, "company", value)} />
                </>
              )}
              <Field label={isEducation ? "Study period" : "Employment period"} value={item.duration ?? item.period ?? [item.startDate, item.endDate].filter(Boolean).join(" – ")} onChange={(value) => update(index, "duration", value)} hint="For example: 2023–2027 or 2 years." />
              <Field label="Location / work arrangement" value={item.location} onChange={(value) => update(index, "location", value)} hint="For example: Pune, India or Remote." />
              <label className="admin-field">
                <span>Status</span>
                <select value={item.status || (isEducation ? "Completed" : "Currently working")} onChange={(event) => update(index, "status", event.target.value)}>
                  {(isEducation ? ["Completed", "Pursuing"] : ["Completed", "Currently working"]).map((status) => <option key={status} value={status}>{status}</option>)}
                </select>
              </label>
              <div className="admin-timeline-dates">
                <Field label="Start date (optional)" value={item.startDate} onChange={(value) => update(index, "startDate", value)} />
                <Field label="End date (optional)" value={item.endDate} onChange={(value) => update(index, "endDate", value)} />
              </div>
              {!isEducation && (
                <div className="admin-timeline-description-field">
                  <Field label="Responsibilities / achievements" value={item.description} onChange={(value) => update(index, "description", value)} multiline />
                </div>
              )}
            </div>
            <button type="button" aria-label={`Remove ${title} ${index + 1}`} className="admin-remove" onClick={() => onChange(safeItems.filter((_, i) => i !== index))}><Trash2 size={16} /></button>
          </article>
        </div>
      ))}
    </section>
  );
}

function ProjectEditor({ items, onChange }) {
  const safeItems = Array.isArray(items) ? items : [];
  const sort = useSortableList(safeItems, onChange);
  const update = (index, key, value) => onChange(safeItems.map((item, i) => i === index ? { ...item, [key]: value } : item));
  const updateCover = (index, key, value) => onChange(safeItems.map((item, i) => i === index
    ? { ...item, [key]: value, [key === "bgImage" ? "bgVideo" : "bgImage"]: value ? "" : item[key === "bgImage" ? "bgVideo" : "bgImage"] }
    : item));
  return (
    <div className="admin-list">
      <div className="admin-list-heading">
        <strong>Project cards</strong>
        <button type="button" className="admin-icon-button" onClick={() => onChange([...safeItems, { name: "", description: "", bgImage: "", link: "", tags: [], includeInResume: true }])}><Plus size={16} /> Add project</button>
      </div>
      {safeItems.map((project, index) => (
        <div className="admin-sortable-entry admin-sortable-project" key={`project-${index}`} onDragOver={sort.onDragOver} onDrop={(event) => sort.onDrop(event, index)}>
          <SortControls index={index} count={safeItems.length} sort={sort} label={`project ${index + 1}`} />
          <details className="admin-repeat-card admin-project-card">
            <summary>
              {project.name || `New project ${index + 1}`}
              <button type="button" aria-label={`Remove project ${index + 1}`} className="admin-remove" onClick={(event) => { event.preventDefault(); onChange(safeItems.filter((_, i) => i !== index)); }}>
                <Trash2 size={15} />
              </button>
            </summary>
            <div className="admin-grid two">
              <Field label="Project name" value={project.name} onChange={(value) => update(index, "name", value)} />
              <Field label="Project URL" value={project.link} onChange={(value) => update(index, "link", value)} type="url" />
            </div>
            <Field label="Description" value={project.description} onChange={(value) => update(index, "description", value)} multiline />
            <ImageField label="Cover image or GIF" value={project.bgImage} defaultName={`/media/images/project-${index + 1}-cover.png`} onChange={(value) => updateCover(index, "bgImage", value)} />
            <VideoField label="Cover video" value={project.bgVideo} defaultName={`/media/videos/project-${index + 1}-cover.mp4`} onChange={(value) => updateCover(index, "bgVideo", value)} hint="Only one cover image/GIF or video can be active at a time." />
            <StringList
              title="Technology tags"
              items={project.tags ?? []}
              onChange={(tags) => update(index, "tags", tags)}
              placeholder="Technology or tag"
            />
            <label className="admin-checkbox admin-resume-visibility">
              <input type="checkbox" checked={project.includeInResume !== false} onChange={(event) => update(index, "includeInResume", event.target.checked)} />
              Include this project on the resume
            </label>
          </details>
        </div>
      ))}
    </div>
  );
}

function CertificateEditor({ items, onChange }) {
  const certificates = Array.isArray(items) ? items : [];
  const sort = useSortableList(certificates, onChange);
  const update = (index, key, value) => onChange(certificates.map((item, i) => i === index ? { ...item, [key]: value } : item));

  return (
    <div className="admin-list">
      <div className="admin-list-heading">
        <strong>Certificate cards</strong>
        <button type="button" className="admin-icon-button" onClick={() => onChange([...certificates, { name: "", issuer: "", date: "", image: "", description: "", link: "", includeInResume: true }])}>
          <Plus size={16} /> Add certificate
        </button>
      </div>
      {certificates.map((certificate, index) => (
        <div
          className="admin-sortable-entry admin-sortable-project"
          key={`certificate-${index}`}
          onDragOver={sort.onDragOver}
          onDrop={(event) => sort.onDrop(event, index)}
        >
          <SortControls index={index} count={certificates.length} sort={sort} label={`certificate ${index + 1}`} />
          <details className="admin-repeat-card admin-project-card">
            <summary>
              {certificate.name || `New certificate ${index + 1}`}
              <button
                type="button"
                aria-label={`Remove certificate ${index + 1}`}
                className="admin-remove"
                onClick={(event) => {
                  event.preventDefault();
                  onChange(certificates.filter((_, itemIndex) => itemIndex !== index));
                }}
              >
                <Trash2 size={15} />
              </button>
            </summary>
            <div className="admin-grid two">
              <Field label="Certificate name" value={certificate.name} onChange={(value) => update(index, "name", value)} />
              <Field label="Issuing organization" value={certificate.issuer} onChange={(value) => update(index, "issuer", value)} />
              <Field label="Date or year" value={certificate.date} onChange={(value) => update(index, "date", value)} />
              <Field label="Certificate URL" value={certificate.link} onChange={(value) => update(index, "link", value)} type="url" />
            </div>
            <Field label="What I learned (optional)" value={certificate.description} onChange={(value) => update(index, "description", value)} multiline />
            <ImageField
              label="Certificate image"
              value={certificate.image}
              defaultName={`/media/certificates/certificate-${index + 1}.png`}
              onChange={(value) => update(index, "image", value)}
            />
            <label className="admin-checkbox admin-resume-visibility">
              <input type="checkbox" checked={certificate.includeInResume !== false} onChange={(event) => update(index, "includeInResume", event.target.checked)} />
              Include this certification on the resume
            </label>
          </details>
        </div>
      ))}
    </div>
  );
}

function SocialEditor({ items, onChange, description, showVideos = true }) {
  const safeItems = Array.isArray(items) ? items : [];
  const sort = useSortableList(safeItems, onChange);
  const update = (index, key, value) => onChange(safeItems.map((item, i) => i === index ? { ...item, [key]: value } : item));
  return (
    <div className="admin-list admin-social-links-list">
      <div className="admin-list-heading">
        <div>
          <strong>Social links</strong>
          {description && <small>{description}</small>}
        </div>
        <button type="button" className="admin-icon-button" onClick={() => onChange([...safeItems, { label: "", url: "", video: "" }])}><Plus size={16} /> Add link</button>
      </div>
      {safeItems.map((item, index) => (
        <div className="admin-sortable-entry" key={`social-${index}`} onDragOver={sort.onDragOver} onDrop={(event) => sort.onDrop(event, index)}>
          <SortControls index={index} count={safeItems.length} sort={sort} label={`social link ${index + 1}`} />
          <div className={`admin-repeat-card admin-social-card${showVideos ? "" : " admin-social-card-links-only"}`}>
            <input aria-label={`Social label ${index + 1}`} placeholder="Platform" value={item.label ?? ""} onChange={(event) => update(index, "label", event.target.value)} />
            <input aria-label={`Social URL ${index + 1}`} placeholder="https://..." value={item.url ?? ""} onChange={(event) => update(index, "url", event.target.value)} />
            {showVideos && <VideoField label={`${item.label || "Social"} icon video`} value={item.video} defaultName={`/media/videos/social-${index + 1}.mp4`} onChange={(value) => update(index, "video", value)} />}
            <button type="button" aria-label={`Remove social link ${index + 1}`} className="admin-remove" onClick={() => onChange(safeItems.filter((_, i) => i !== index))}><Trash2 size={16} /></button>
          </div>
        </div>
      ))}
    </div>
  );
}

function SkillImageControl({ value, onChange, index }) {
  const pathListId = useId();
  const [error, setError] = useState("");
  const upload = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Choose an image file.");
      event.target.value = "";
      return;
    }
    if (file.size > MAX_IMAGE_SIZE) {
      setError("Images must be 2 MB or smaller.");
      event.target.value = "";
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      onChange(String(reader.result));
      setError("");
    };
    reader.onerror = () => setError("The image could not be read.");
    reader.readAsDataURL(file);
    event.target.value = "";
  };
  return (
    <div className="admin-skill-image-control">
      {value && <img src={value} alt="" />}
      <input
        aria-label={`Skill image ${index + 1}`}
        placeholder="Paste an existing project image path"
        list={pathListId}
        value={value?.startsWith("data:") ? "Uploaded image — saved on publish" : value ?? ""}
        onChange={(event) => onChange(event.target.value)}
      />
      <datalist id={pathListId}>{mediaPathSuggestions.image.map((path) => <option key={path} value={path} />)}</datalist>
      <label className="admin-upload-button">Upload      <input type="file" accept="image/*,.svg,image/svg+xml" onChange={upload} /></label>
      {error && <small className="admin-error">{error}</small>}
    </div>
  );
}

function SkillsEditor({ items, onChange }) {
  const skills = Array.isArray(items) ? items : [];
  const sort = useSortableList(skills, onChange);
  const update = (index, key, value) => onChange(skills.map((skill, i) => i === index ? { ...skill, [key]: value } : skill));

  return (
    <div className="admin-skills-list">
      {skills.map((skill, index) => (
        <div className="admin-sortable-entry admin-skill-entry" key={`skill-${index}`} onDragOver={sort.onDragOver} onDrop={(event) => sort.onDrop(event, index)}>
          <SortControls index={index} count={skills.length} sort={sort} label={skill.name || `skill ${index + 1}`} />
          <details className="admin-skill-card">
            <summary>
              {skill.image && <img src={skill.image} alt="" />}
              <span>{skill.name || `Skill ${index + 1}`}</span>
              <small>{skill.percent ?? 0}%</small>
            </summary>
            <div className="admin-skill-row">
              <input aria-label={`Skill name ${index + 1}`} placeholder="Skill name" value={skill.name ?? ""} onChange={(event) => update(index, "name", event.target.value)} />
              <SkillImageControl value={skill.image} index={index} onChange={(value) => update(index, "image", value)} />
              <input aria-label={`Skill proficiency ${index + 1}`} type="number" min="0" max="100" value={skill.percent ?? 0} onChange={(event) => update(index, "percent", Math.min(100, Math.max(0, Number(event.target.value))))} />
              <button type="button" aria-label={`Remove ${skill.name || `skill ${index + 1}`}`} className="admin-remove" onClick={() => onChange(skills.filter((_, i) => i !== index))}><Trash2 size={16} /></button>
            </div>
            <label className="admin-checkbox admin-resume-visibility">
              <input type="checkbox" checked={skill.includeInResume !== false} onChange={(event) => update(index, "includeInResume", event.target.checked)} />
              Include this skill on the resume
            </label>
          </details>
        </div>
      ))}
      <button type="button" className="admin-secondary-button" onClick={() => onChange([...skills, { name: "", image: "", percent: 50, ...getDefaultSkillPosition(skills.length) }])}>
        <Plus size={16} /> Add skill
      </button>
    </div>
  );
}

function encodeBase64(value) {
  const bytes = new TextEncoder().encode(value);
  let binary = "";
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

function getMediaCategory(path, mime) {
  const field = path.split(".").pop().toLowerCase();
  if (mime.startsWith("image/") && path.toLowerCase().includes("certificates")) return "certificates";
  if (mime.startsWith("image/")) return "images";
  if (mime.startsWith("video/")) return "videos";
  if (mime.startsWith("audio/")) return "audio";
  if (field.toLowerCase().includes("rive") || field === "skillrive" || field === "contactrive") return "rive";
  return "files";
}

function getMediaExtension(mime) {
  const extensions = {
    "image/jpeg": "jpg",
    "image/png": "png",
    "image/gif": "gif",
    "image/webp": "webp",
    "image/svg+xml": "svg",
    "video/mp4": "mp4",
    "video/webm": "webm",
    "audio/mpeg": "mp3",
    "audio/mp4": "m4a",
    "audio/wav": "wav",
    "audio/ogg": "ogg",
    "application/octet-stream": "riv",
  };
  if (extensions[mime]) return extensions[mime];
  const subtype = mime.split("/")[1]?.split("+")[0]?.replace(/^x-/, "").replace(/[^a-zA-Z0-9]/g, "");
  return subtype || "bin";
}

function collectEmbeddedMedia(portfolio) {
  const result = JSON.parse(JSON.stringify(portfolio));
  const uploads = [];
  const walk = (value, path = []) => {
    if (typeof value === "string") {
      const match = value.match(/^data:([^;,]+);base64,(.+)$/s);
      if (!match) return;
      const [, mime, content] = match;
      const fieldPath = path.join(".");
      const fieldName = path.map((part) => String(part).replace(/([a-z])([A-Z])/g, "$1-$2").replace(/[^a-zA-Z0-9-]/g, "-")).join("-");
      const category = getMediaCategory(fieldPath, mime);
      const qrFilename = {
        "qrCodes.portfolioImage": "portfolio_qrcode",
        "qrCodes.resumeImage": "resume_qrcode",
      }[fieldPath];
      const filePath = `public/media/${category}/${qrFilename || fieldName}.${getMediaExtension(mime)}`;
      const publicPath = `/${filePath.slice("public/".length)}`;
      let target = result;
      path.slice(0, -1).forEach((part) => { target = target[part]; });
      target[path[path.length - 1]] = publicPath;
      uploads.push({ path: filePath, content, mime });
      return;
    }
    if (Array.isArray(value)) {
      value.forEach((item, index) => walk(item, [...path, index]));
    } else if (value && typeof value === "object") {
      Object.entries(value).forEach(([key, item]) => walk(item, [...path, key]));
    }
  };
  walk(result);
  return { portfolio: result, uploads };
}

function githubContentsUrl(owner, repo, path) {
  const encodedPath = path.split("/").map(encodeURIComponent).join("/");
  return `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/contents/${encodedPath}`;
}

export default function AdminPortal({
  portfolio,
  onChange,
  onClose,
  draftError,
  hasLocalDraft,
  isDarkTheme,
  onThemeChange,
  listDrafts,
  saveDraft,
  deleteDraft,
}) {
  const [credentials, setCredentials] = useState(() => {
    try {
      return { owner: "Professor134", repo: "demoresume", branch: "main", ...JSON.parse(localStorage.getItem(REPO_SETTINGS_KEY) || "{}") };
    } catch {
      return { owner: "Professor134", repo: "demoresume", branch: "main" };
    }
  });
  const [token, setToken] = useState("");
  const [connected, setConnected] = useState(false);
  const [activeSection, setActiveSection] = useState("overview");
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [commitMessage, setCommitMessage] = useState("");
  const [savedDrafts, setSavedDrafts] = useState([]);
  const [draftName, setDraftName] = useState("");
  const [selectedDraftId, setSelectedDraftId] = useState("");
  const [previewDraft, setPreviewDraft] = useState(null);
  const [customPaletteDraft, setCustomPaletteDraft] = useState({
    label: "",
    base: "#0B0B0C",
    surface: "#8A8D93",
    accent: "#C81023",
  });

  const change = (section, key, value) => onChange((current) => ({ ...current, [section]: { ...current[section], [key]: value } }));
  const saveSettings = () => localStorage.setItem(REPO_SETTINGS_KEY, JSON.stringify(credentials));

  useEffect(() => {
    let active = true;
    listDrafts()
      .then((drafts) => {
        if (active) setSavedDrafts(drafts);
      })
      .catch((requestError) => {
        if (active) setError(requestError.message || "Could not load named drafts.");
      });
    return () => {
      active = false;
    };
  }, [listDrafts]);

  const saveNamedDraft = async (event) => {
    event.preventDefault();
    const name = draftName.trim();
    if (!name) {
      setError("Enter a name for this draft.");
      return;
    }
    const draft = {
      id: selectedDraftId || `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      name,
      portfolio: JSON.parse(JSON.stringify(portfolio)),
      updatedAt: Date.now(),
      type: "named",
    };
    try {
      await saveDraft(draft);
      setSavedDrafts((current) => [draft, ...current.filter((item) => item.id !== draft.id)].sort((a, b) => b.updatedAt - a.updatedAt));
      setSelectedDraftId(draft.id);
      setPreviewDraft(draft);
      setNotice(`Saved "${name}" as a named draft on this device.`);
      setError("");
    } catch (requestError) {
      setError(requestError.message || "Could not save this named draft.");
    }
  };

  const removeNamedDraft = async (draft) => {
    if (!window.confirm(`Delete the "${draft.name}" draft? This cannot be undone.`)) return;
    try {
      await deleteDraft(draft.id);
      setSavedDrafts((current) => current.filter((item) => item.id !== draft.id));
      if (selectedDraftId === draft.id) {
        setSelectedDraftId("");
        setDraftName("");
      }
      if (previewDraft?.id === draft.id) setPreviewDraft(null);
      setNotice(`Deleted "${draft.name}".`);
      setError("");
    } catch (requestError) {
      setError(requestError.message || "Could not delete this named draft.");
    }
  };

  const exportNamedDraft = (draft) => {
    const blob = new Blob([`${JSON.stringify(draft.portfolio, null, 2)}\n`], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `${draft.name.replace(/[^a-z0-9-_]+/gi, "-").replace(/^-|-$/g, "") || "portfolio-draft"}.json`;
    anchor.click();
    URL.revokeObjectURL(url);
  };

  const connect = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const response = await fetch(`https://api.github.com/repos/${encodeURIComponent(credentials.owner)}/${encodeURIComponent(credentials.repo)}`, {
        headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" },
      });
      if (!response.ok) throw new Error(response.status === 401 ? "GitHub rejected that token." : response.status === 404 ? "Repository not found or token cannot access it." : `GitHub sign-in failed (${response.status}).`);
      const repository = await response.json();
      if (!repository.permissions?.push) throw new Error("This GitHub account needs write access to this repository.");
      saveSettings();
      setConnected(true);
      setNotice(`Connected to ${credentials.owner}/${credentials.repo}.`);
    } catch (requestError) {
      setError(requestError.message || "Could not connect to GitHub.");
    } finally {
      setBusy(false);
    }
  };

  const publish = async () => {
    setBusy(true);
    setError("");
    setNotice("");
    let targetBranch = "";
    let branchCreated = false;
    try {
      const headers = { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" };
      const apiUrl = githubContentsUrl(credentials.owner, credentials.repo, "public/portfolio.json");
      const baseBranch = credentials.branch.trim();
      if (!baseBranch) throw new Error("Enter a base branch before publishing.");
      const repoApiUrl = `https://api.github.com/repos/${encodeURIComponent(credentials.owner)}/${encodeURIComponent(credentials.repo)}`;
      const baseResponse = await fetch(`${repoApiUrl}/branches/${encodeURIComponent(baseBranch)}`, { headers });
      if (!baseResponse.ok) {
        throw new Error(baseResponse.status === 404
          ? `Base branch "${baseBranch}" was not found in this repository.`
          : `Could not verify base branch "${baseBranch}" (${baseResponse.status}).`);
      }
      const baseBranchInfo = await baseResponse.json();
      const { portfolio: publishablePortfolio, uploads } = collectEmbeddedMedia(portfolio);
      targetBranch = `portfolio-update-${new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z").toLowerCase()}-${Math.random().toString(36).slice(2, 8)}`;
      const createBranchResponse = await fetch(`${repoApiUrl}/git/refs`, {
        method: "POST",
        headers,
        body: JSON.stringify({ ref: `refs/heads/${targetBranch}`, sha: baseBranchInfo.commit.sha }),
      });
      if (!createBranchResponse.ok) {
        const result = await createBranchResponse.json().catch(() => ({}));
        throw new Error(result.message || `GitHub could not create publishing branch "${targetBranch}" (${createBranchResponse.status}).`);
      }
      branchCreated = true;
      setNotice(`Created branch "${targetBranch}" from "${baseBranch}". Publishing changes there...`);

      const message = commitMessage.trim() || "Update portfolio from admin dashboard";
      for (let index = 0; index < uploads.length; index += 1) {
        const upload = uploads[index];
        setNotice(`Uploading media ${index + 1} of ${uploads.length}...`);
        const mediaUrl = githubContentsUrl(credentials.owner, credentials.repo, upload.path);
        const existing = await fetch(`${mediaUrl}?ref=${encodeURIComponent(targetBranch)}`, { headers });
        let mediaSha;
        if (existing.ok) {
          mediaSha = (await existing.json()).sha;
        } else if (existing.status !== 404) {
          throw new Error(`Could not check ${upload.path} (${existing.status}).`);
        }
        const mediaUpdate = {
          message: `${message} (media)`,
          content: upload.content,
          branch: targetBranch,
        };
        if (mediaSha) mediaUpdate.sha = mediaSha;
        const mediaResponse = await fetch(mediaUrl, {
          method: "PUT",
          headers,
          body: JSON.stringify(mediaUpdate),
        });
        if (!mediaResponse.ok) {
          const result = await mediaResponse.json().catch(() => ({}));
          throw new Error(result.message || `GitHub could not save ${upload.path} (${mediaResponse.status}).`);
        }
      }

      const current = await fetch(`${apiUrl}?ref=${encodeURIComponent(targetBranch)}`, { headers });
      let sha;
      if (current.ok) {
        const file = await current.json();
        sha = file.sha;
      } else if (current.status !== 404) {
        throw new Error(`Could not read the content file (${current.status}).`);
      }

      const update = {
        message,
        content: encodeBase64(`${JSON.stringify(publishablePortfolio, null, 2)}\n`),
        branch: targetBranch,
      };
      if (sha) update.sha = sha;
      const response = await fetch(apiUrl, {
        method: "PUT",
        headers,
        body: JSON.stringify(update),
      });
      if (!response.ok) {
        const result = await response.json().catch(() => ({}));
        throw new Error(result.message || `GitHub could not save the content (${response.status}).`);
      }
      onChange(() => publishablePortfolio);
      setNotice(`Published on "${targetBranch}" from "${baseBranch}"! GitHub saved the portfolio${uploads.length ? ` and ${uploads.length} media file${uploads.length === 1 ? "" : "s"}` : ""}. Review and merge this branch to deploy the update.`);
    } catch (requestError) {
      const failure = requestError.message || "Publishing failed. Your local draft is still saved in this browser.";
      const branchStatus = branchCreated
        ? ` No writes were made to base branch "${credentials.branch}"; inspect "${targetBranch}" for any partial upload.`
        : "";
      setError(`${failure}${branchStatus}`);
    } finally {
      setBusy(false);
    }
  };

  const exportJson = () => {
    const blob = new Blob([`${JSON.stringify(portfolio, null, 2)}\n`], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "portfolio.json";
    anchor.click();
    URL.revokeObjectURL(url);
  };

  const renderPublishingControls = () => (
    <section className="admin-overview-panel">
      <SectionHeading title="Publish changes" description="Publishing creates a new branch in GitHub; review and merge it to deploy your portfolio." />
      <div className="admin-publish-card">
        <span className="admin-status-dot" />
        <div><strong>{credentials.owner}/{credentials.repo}</strong><p>Base branch: {credentials.branch} · Token stays in this page session</p></div>
        <Field label="Commit comment" value={commitMessage} onChange={setCommitMessage} hint="Used for the portfolio and media commits." />
        <button className="admin-primary-button" disabled={busy} onClick={publish}><Send size={16} /> {busy ? "Publishing..." : "Publish changes"}</button>
      </div>
      <div className="admin-info-card">
        <strong>What happens when you publish?</strong>
        <p>Media uploads are committed into public/media, then portfolio.json is saved on a new branch. No changes are written directly to the base branch.</p>
      </div>
    </section>
  );

  const renderSection = () => {
    switch (activeSection) {
      case "personal":
        return (
          <>
            <SectionHeading title="Personal information" description="Manage your profile, contact details and social destinations. Contact-section videos are configured separately." />
            <div className="admin-grid two">
              <Field label="Full name" value={portfolio.personal.name} onChange={(value) => change("personal", "name", value)} />
              <Field label="Professional title" value={portfolio.personal.role} onChange={(value) => change("personal", "role", value)} />
              <Field label="Date of birth" value={portfolio.personal.dateOfBirth} onChange={(value) => change("personal", "dateOfBirth", value)} type="date" />
              <Field label="Email" value={portfolio.personal.email} onChange={(value) => change("personal", "email", value)} type="email" />
              <Field label="Phone" value={portfolio.personal.phone} onChange={(value) => change("personal", "phone", value)} />
              <Field label="Address / location" value={portfolio.personal.address} onChange={(value) => change("personal", "address", value)} />
              <Field label="GitHub profile URL" value={portfolio.personal.github} onChange={(value) => change("personal", "github", value)} type="url" />
              <label className="admin-field">
                <span>Marital status</span>
                <select value={portfolio.personal.maritalStatus ?? ""} onChange={(event) => change("personal", "maritalStatus", event.target.value)}>
                  <option value="">Not specified</option>
                  {["Single", "Married", "Divorced", "Widowed", "Prefer not to say"].map((status) => <option key={status} value={status}>{status}</option>)}
                </select>
              </label>
            </div>
            <SocialEditor
              items={portfolio.contact.socials}
              onChange={(value) => change("contact", "socials", value)}
              description="These URLs are shared with Contact. Configure their icon videos in the Contact section."
              showVideos={false}
            />
          </>
        );
      case "hero":
        return (
          <>
            <SectionHeading title="Home page" description="Update the introduction visitors see first." />
            <SectionPreview section="hero" portfolio={portfolio} isDarkTheme={isDarkTheme} onChange={onChange} />
            <div className="admin-grid two">
              <Field label="Greeting" value={portfolio.hero.greeting} onChange={(value) => change("hero", "greeting", value)} />
              <Field label="Primary button" value={portfolio.hero.primaryButton} onChange={(value) => change("hero", "primaryButton", value)} />
              <Field label="Primary button URL" value={portfolio.hero.primaryButtonUrl} onChange={(value) => change("hero", "primaryButtonUrl", value)} type="url" hint="Use an internal anchor such as #projects or a full URL." />
              <Field label="Secondary button" value={portfolio.hero.secondaryButton} onChange={(value) => change("hero", "secondaryButton", value)} />
              <Field label="Secondary button URL" value={portfolio.hero.secondaryButtonUrl} onChange={(value) => change("hero", "secondaryButtonUrl", value)} type="url" hint="Use an internal anchor such as #contact or a full URL." />
            </div>
            <ImageField label="Home page illustration" value={portfolio.hero.image} onChange={(value) => change("hero", "image", value)} />
            <StringList title="Intro sentences" items={portfolio.hero.descriptions} onChange={(value) => change("hero", "descriptions", value)} placeholder="A short introduction" />
            <SectionAppearanceEditor section="hero" label="Home page" portfolio={portfolio} onChange={onChange} />
          </>
        );
      case "about":
        return (
          <>
            <SectionHeading title="About & timeline" description="Edit your biography, education and work experience." />
            <SectionPreview section="about" portfolio={portfolio} isDarkTheme={isDarkTheme} onThemeChange={onThemeChange} onChange={onChange} />
            <div className="admin-grid two">
              <Field label="Section title" value={portfolio.about.title} onChange={(value) => change("about", "title", value)} />
              <Field label="About heading" value={portfolio.about.heading} onChange={(value) => change("about", "heading", value)} />
              <Field label="Education heading" value={portfolio.about.educationTitle} onChange={(value) => change("about", "educationTitle", value)} />
              <Field label="Experience heading" value={portfolio.about.experienceTitle} onChange={(value) => change("about", "experienceTitle", value)} />
            </div>
            <div className="admin-grid two">
              <ImageField label="Profile portrait" value={portfolio.about.portrait} defaultName="/media/images/profile-portrait.png" onChange={(value) => change("about", "portrait", value)} />
              <label className="admin-field admin-color-field">
                <span>Portrait background (transparent by default)</span>
                <div className="admin-portrait-background-control">
                  <input type="color" value={portfolio.about.portraitBackground || "#ffffff"} onChange={(event) => change("about", "portraitBackground", event.target.value)} />
                  <button type="button" className="admin-secondary-button" onClick={() => change("about", "portraitBackground", "")}>Use transparent background</button>
                </div>
              </label>
            </div>
            <Field label="Biography" value={portfolio.about.description} onChange={(value) => change("about", "description", value)} multiline />
            <TimelineEditor title="Education" items={portfolio.about.education} onChange={(value) => change("about", "education", value)} />
            <TimelineEditor title="Experience" items={portfolio.about.experience} onChange={(value) => change("about", "experience", value)} />
            <SectionAppearanceEditor section="about" label="About" portfolio={portfolio} onChange={onChange} />
          </>
        );
      case "skills":
        return (
          <>
            <SectionHeading title="Skills" description="Drag and resize badges in the preview. Expand a skill below to edit its name, icon or proficiency." />
            <SectionPreview section="skills" portfolio={portfolio} isDarkTheme={isDarkTheme} onThemeChange={onThemeChange} onChange={onChange} />
            <button
              type="button"
              className="admin-secondary-button admin-reset-skill-positions"
              onClick={() => onChange((current) => ({
                ...current,
                skills: current.skills.map((skill, index) => ({ ...skill, ...getDefaultSkillPosition(index) })),
              }))}
            >
              Restore default badge positions
            </button>
            <SkillsEditor
              items={portfolio.skills}
              onChange={(skills) => onChange((current) => ({ ...current, skills }))}
            />
            <SectionAppearanceEditor section="skills" label="Skills" portfolio={portfolio} onChange={onChange} />
          </>
        );
      case "projects":
        return (
          <>
            <SectionHeading title="Projects" description="Manage every project card, image, technology tag and destination link." />
            <SectionPreview section="projects" portfolio={portfolio} isDarkTheme={isDarkTheme} onThemeChange={onThemeChange} onChange={onChange} />
            <div className="admin-grid two">
              <Field label="Projects heading" value={portfolio.site.projectsTitle} onChange={(value) => change("site", "projectsTitle", value)} />
              <Field label="Projects introduction" value={portfolio.site.projectsDescription} onChange={(value) => change("site", "projectsDescription", value)} />
              <Field label="GitHub button label" value={portfolio.site.githubButtonLabel} onChange={(value) => change("site", "githubButtonLabel", value)} />
              <Field label="GitHub button URL" value={portfolio.personal.github} onChange={(value) => change("personal", "github", value)} type="url" />
            </div>
            <ProjectEditor items={portfolio.projects} onChange={(value) => onChange((current) => ({ ...current, projects: value }))} />
            <SectionAppearanceEditor section="projects" label="Projects" portfolio={portfolio} onChange={onChange} />
          </>
        );
      case "certificates":
        return (
          <>
            <SectionHeading title="Certificates" description="Add certificates, upload their artwork and arrange the horizontally scrolling portfolio gallery." />
            <SectionPreview section="certificates" portfolio={portfolio} isDarkTheme={isDarkTheme} onThemeChange={onThemeChange} onChange={onChange} />
            <div className="admin-grid two">
              <Field label="Eyebrow" value={portfolio.certificateSection.eyebrow} onChange={(value) => change("certificateSection", "eyebrow", value)} />
              <Field label="Section heading" value={portfolio.certificateSection.title} onChange={(value) => change("certificateSection", "title", value)} />
              <Field label="Button label" value={portfolio.certificateSection.buttonLabel} onChange={(value) => change("certificateSection", "buttonLabel", value)} />
              <Field label="Button destination (optional)" value={portfolio.certificateSection.buttonUrl} onChange={(value) => change("certificateSection", "buttonUrl", value)} type="url" />
            </div>
            <Field label="Section introduction" value={portfolio.certificateSection.description} onChange={(value) => change("certificateSection", "description", value)} multiline />
            <CertificateEditor
              items={portfolio.certificates}
              onChange={(certificates) => onChange((current) => ({ ...current, certificates }))}
            />
            <SectionAppearanceEditor section="certificates" label="Certificates" portfolio={portfolio} onChange={onChange} />
          </>
        );
      case "contact":
        return (
          <>
            <SectionHeading title="Contact" description="Edit the contact details, social destinations and contact form." />
            <SectionPreview section="contact" portfolio={portfolio} isDarkTheme={isDarkTheme} onThemeChange={onThemeChange} onChange={onChange} />
            <div className="admin-grid two">
              <Field label="Contact form title" value={portfolio.contact.title} onChange={(value) => change("contact", "title", value)} />
            </div>
            <SocialEditor
              items={portfolio.contact.socials}
              onChange={(value) => change("contact", "socials", value)}
              description="Shared with the social URLs in Personal information and displayed on the Contact section."
            />
            <SectionAppearanceEditor section="contact" label="Contact" portfolio={portfolio} onChange={onChange} />
          </>
        );
      case "footer":
        return (
          <>
            <SectionHeading title="Footer" description="Edit the closing message and portrait. Shared contact information is managed in Personal information." />
            <SectionPreview section="footer" portfolio={portfolio} isDarkTheme={isDarkTheme} onThemeChange={onThemeChange} onChange={onChange} />
            <div className="admin-grid two">
              <Field label="Footer quote" value={portfolio.footer.quote} onChange={(value) => change("footer", "quote", value)} />
              <Field label="Footer short bio" value={portfolio.footer.description} onChange={(value) => change("footer", "description", value)} />
            </div>
            <ImageField label="Footer portrait" value={portfolio.footer.portrait} defaultName="/media/images/ayo.png" onChange={(value) => change("footer", "portrait", value)} />
            <SectionAppearanceEditor section="footer" label="Footer" portfolio={portfolio} onChange={onChange} />
          </>
        );
      case "navbar":
        return (
          <>
            <SectionHeading title="Navigation" description="Edit the navigation labels and preview the responsive website header." />
            <SectionPreview section="navbar" portfolio={portfolio} isDarkTheme={isDarkTheme} onThemeChange={onThemeChange} onChange={onChange} />
            <div className="admin-grid two">
              {Object.entries(portfolio.site.navLabels).map(([key, value]) => (
                <Field key={key} label={`${key.charAt(0).toUpperCase() + key.slice(1)} link label`} value={value} onChange={(next) => change("site", "navLabels", { ...portfolio.site.navLabels, [key]: next })} />
              ))}
            </div>
            <SectionAppearanceEditor section="navbar" label="Navigation" portfolio={portfolio} onChange={onChange} />
          </>
        );
      case "resume":
        return (
          <>
            <SectionHeading title="Resume" description="The resume uses a standardized, non-editable professional layout. Configure only its QR destinations below." />
            <SectionPreview section="resume" portfolio={portfolio} isDarkTheme={isDarkTheme} onThemeChange={onThemeChange} onChange={onChange} />
            <div className="admin-grid two">
              <ImageField label="Portfolio QR SVG or image" value={portfolio.qrCodes?.portfolioImage} defaultName="/media/images/portfolio_qrcode.svg" onChange={(value) => change("qrCodes", "portfolioImage", value)} />
              <ImageField label="Resume QR SVG or image" value={portfolio.qrCodes?.resumeImage} defaultName="/media/images/resume_qrcode.svg" onChange={(value) => change("qrCodes", "resumeImage", value)} />
              <Field label="Portfolio URL" value={portfolio.qrCodes?.portfolioUrl || ""} onChange={(value) => change("qrCodes", "portfolioUrl", value)} type="url" hint="Leave blank to use the current portfolio URL." />
            </div>
            <small className="admin-qr-hint">Upload SVG QR artwork for each destination. If a custom image is not set, a QR is generated automatically. Uploaded SVGs are saved as portfolio_qrcode.svg or resume_qrcode.svg.</small>
          </>
        );
      case "design": {
        const availablePalettes = [...colorPalettes, ...(portfolio.site.customPalettes ?? [])];
        const activePalette = getColorPalette(portfolio.site);
        const applyPalette = (paletteOrId) => {
          const palette = typeof paletteOrId === "string"
            ? availablePalettes.find((item) => item.id === paletteOrId)
            : paletteOrId;
          if (!palette) return;
          onChange((current) => ({
            ...current,
            site: {
              ...current.site,
              colorPaletteId: palette.id,
              mainBackgroundLight: palette.surface,
              mainBackgroundDark: palette.base,
              accentLight: palette.accent,
              accentDark: palette.accent,
              themeColors: getPaletteThemeColors(palette),
            },
          }));
        };
        const deleteCustomPalette = (palette) => {
          if (!window.confirm(`Delete the "${palette.label}" color combination?`)) return;
          onChange((current) => {
            const customPalettes = (current.site.customPalettes ?? []).filter((item) => item.id !== palette.id);
            if (current.site.colorPaletteId !== palette.id) {
              return { ...current, site: { ...current.site, customPalettes } };
            }
            const fallback = colorPalettes.find((item) => item.id === "midnight-champagne") ?? colorPalettes[0];
            return {
              ...current,
              site: {
                ...current.site,
                customPalettes,
                colorPaletteId: fallback.id,
                mainBackgroundLight: fallback.surface,
                mainBackgroundDark: fallback.base,
                accentLight: fallback.accent,
                accentDark: fallback.accent,
                themeColors: getPaletteThemeColors(fallback),
              },
            };
          });
          setNotice(`${palette.label} color combination deleted.`);
        };
        const saveCustomPalette = () => {
          const label = customPaletteDraft.label.trim();
          if (!label) {
            setError("Enter a name for your color combination.");
            return;
          }
          if (availablePalettes.some((item) => item.label.toLowerCase() === label.toLowerCase())) {
            setError("A color combination with that name already exists.");
            return;
          }
          const palette = {
            ...customPaletteDraft,
            id: `custom-${Date.now()}`,
            label,
          };
          onChange((current) => ({
            ...current,
            site: {
              ...current.site,
              customPalettes: [...(current.site.customPalettes ?? []), palette],
            },
          }));
          applyPalette(palette);
          setCustomPaletteDraft((current) => ({ ...current, label: "" }));
          setError("");
          setNotice(`${label} color combination saved and applied.`);
        };
        const changeMainBackground = (key, value) => onChange((current) => {
          const nextSite = { ...current.site, [key]: value };
          const typeByField = { backgroundImage: "image", backgroundVideo: "video" };
          if (typeByField[key] && value) {
            nextSite.backgroundType = typeByField[key];
            nextSite.backgroundEnabled = true;
            if (key !== "backgroundImage") nextSite.backgroundImage = "";
            if (key !== "backgroundVideo") nextSite.backgroundVideo = "";
          } else if (key === "backgroundType") {
            nextSite.backgroundImage = "";
            nextSite.backgroundVideo = "";
            nextSite.backgroundColor = "";
            nextSite.backgroundOpacity = 18;
          }
          return { ...current, site: nextSite };
        });
        return (
          <>
            <SectionHeading title="Brand & design" description="Set the portfolio palette, branding, intro media, background and Rive animations." />
            <Field label="Website title" value={portfolio.site.title} onChange={(value) => change("site", "title", value)} />
            <label className="admin-field">
              <span>Portfolio font family</span>
              <select value={portfolio.site.fontFamily || DEFAULT_PORTFOLIO_FONT} onChange={(event) => change("site", "fontFamily", event.target.value)}>
                {FONT_FAMILIES.map((font) => <option value={font.value} key={font.value}>{font.label}</option>)}
              </select>
              <small>Applies to portfolio pages and their live previews. Georgia is the default.</small>
            </label>
            <label className="admin-field">
              <span>Resume and dashboard font family</span>
              <select value={portfolio.site.resumeFontFamily || DEFAULT_RESUME_FONT} onChange={(event) => change("site", "resumeFontFamily", event.target.value)}>
                {FONT_FAMILIES.map((font) => <option value={font.value} key={font.value}>{font.label}</option>)}
              </select>
              <small>Applies to the resume and dashboard UI, independently of the portfolio font.</small>
            </label>
            <label className="admin-field">
              <span>Website color combination (60 / 30 / 10)</span>
              <select value={portfolio.site.colorPaletteId || "midnight-champagne"} onChange={(event) => applyPalette(event.target.value)}>
                {availablePalettes.map((palette) => <option value={palette.id} key={palette.id}>{palette.label}</option>)}
              </select>
              <small>60% base, 30% surface, 10% accent. Your palette is applied to both light and dark preview modes.</small>
            </label>
            <div className="admin-palette-preview" aria-label="Selected palette colors">
              {activePalette && (
                <>
                  <span style={{ backgroundColor: activePalette.base }} title="60% primary" />
                  <span style={{ backgroundColor: activePalette.surface }} title="30% secondary" />
                  <span style={{ backgroundColor: activePalette.accent }} title="10% accent" />
                </>
              )}
            </div>
            <section className="admin-section-media admin-custom-palette">
              <h3>Create a color combination</h3>
              <Field label="Combination name" value={customPaletteDraft.label} onChange={(value) => setCustomPaletteDraft((current) => ({ ...current, label: value }))} />
              <div className="admin-grid two">
                {[
                  ["base", "Primary color · 60%"],
                  ["surface", "Secondary color · 30%"],
                  ["accent", "Accent color · 10%"],
                ].map(([key, label]) => (
                  <label className="admin-field admin-color-field" key={key}>
                    <span>{label}</span>
                    <input type="color" value={customPaletteDraft[key]} onChange={(event) => setCustomPaletteDraft((current) => ({ ...current, [key]: event.target.value }))} />
                  </label>
                ))}
              </div>
              <button type="button" className="admin-primary-button compact" onClick={saveCustomPalette} disabled={!customPaletteDraft.label.trim()}>
                <Plus size={16} /> Save and apply combination
              </button>
              {(portfolio.site.customPalettes ?? []).length > 0 && (
                <div className="admin-custom-palette-list">
                  <strong>Saved color combinations</strong>
                  {(portfolio.site.customPalettes ?? []).map((palette) => (
                    <div className="admin-custom-palette-item" key={palette.id}>
                      <span>{palette.label}</span>
                      <button type="button" className="admin-icon-button admin-danger-button" aria-label={`Delete ${palette.label} color combination`} onClick={() => deleteCustomPalette(palette)}>
                        <Trash2 size={15} /> Delete
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </section>
            <div className="admin-grid two">
              <ImageField
                label="Portfolio logo (shared across themes)"
                value={portfolio.site.logoLight}
                defaultName="/media/images/ayo.png"
                onChange={(value) => onChange((current) => ({
                  ...current,
                  site: { ...current.site, logoLight: value, logoDark: value },
                }))}
              />
              <VideoField label="Desktop intro video" value={portfolio.site.introVideo} defaultName="/media/videos/ayo.mp4" onChange={(value) => change("site", "introVideo", value)} />
              <VideoField label="Mobile intro video (optional)" value={portfolio.site.introVideoMobile} defaultName="/media/videos/ayo-mobile.mp4" onChange={(value) => change("site", "introVideoMobile", value)} hint="Used on screens 767px wide or narrower. Leave blank to use the desktop intro." />
              <AudioField label="Main theme background music" value={portfolio.site.backgroundMusic} defaultName="/media/audio/Blinks_sake.mp3" onChange={(value) => change("site", "backgroundMusic", value)} />
            </div>
            <section className="admin-section-media">
              <h3>Main website background</h3>
              <label className="admin-checkbox">
                <input type="checkbox" checked={Boolean(portfolio.site.backgroundEnabled)} onChange={(event) => changeMainBackground("backgroundEnabled", event.target.checked)} />
                Enable custom background
              </label>
              {portfolio.site.backgroundEnabled && (
                <>
                  <label className="admin-field">
                    <span>Background type</span>
                    <select value={portfolio.site.backgroundType === "video" ? "video" : "image"} onChange={(event) => changeMainBackground("backgroundType", event.target.value)}>
                      <option value="image">Image / GIF / SVG</option>
                      <option value="video">Video</option>
                    </select>
                  </label>
                  {portfolio.site.backgroundType !== "video" && <ImageField label="Website background image / GIF / SVG" value={portfolio.site.backgroundImage} defaultName="/media/images/site-background.png" onChange={(value) => changeMainBackground("backgroundImage", value)} />}
                  {portfolio.site.backgroundType === "video" && <VideoField label="Website background video" value={portfolio.site.backgroundVideo} defaultName="/media/videos/site-background.mp4" onChange={(value) => changeMainBackground("backgroundVideo", value)} />}
                  <label className="admin-field admin-opacity-field">
                    <span>Background opacity: {portfolio.site.backgroundOpacity ?? 18}%</span>
                    <input type="range" min="0" max="100" value={portfolio.site.backgroundOpacity ?? 18} onChange={(event) => change("site", "backgroundOpacity", Number(event.target.value))} />
                  </label>
                  <div className="admin-grid two">
                    <label className="admin-field">
                      <span>Background position</span>
                      <select value={portfolio.site.backgroundPosition || "center"} onChange={(event) => change("site", "backgroundPosition", event.target.value)}>
                        {["center", "top", "bottom", "left", "right"].map((position) => <option key={position} value={position}>{position}</option>)}
                      </select>
                    </label>
                    <label className="admin-field">
                      <span>Background size</span>
                      <select value={portfolio.site.backgroundSize || "cover"} onChange={(event) => change("site", "backgroundSize", event.target.value)}>
                        {["cover", "contain", "auto"].map((size) => <option key={size} value={size}>{size}</option>)}
                      </select>
                    </label>
                  </div>
                </>
              )}
            </section>
            <label className="admin-checkbox">
              <input type="checkbox" disabled={!portfolio.site.backgroundEnabled || portfolio.site.backgroundType !== "video"} checked={portfolio.site.backgroundVideoScroll !== false} onChange={(event) => change("site", "backgroundVideoScroll", event.target.checked)} />
              Scrub background video with page scrolling
            </label>
            <small className="admin-media-hint">When enabled, scrolling forward or backward scrubs through the video. Turn it off to play the video normally on a loop.</small>
            <label className="admin-field admin-opacity-field">
              <span>Background video scroll speed: {(Number(portfolio.site.backgroundVideoSpeed) || 1).toFixed(2)}×</span>
              <input type="range" min="0.25" max="3" step="0.05" value={portfolio.site.backgroundVideoSpeed ?? 1} onChange={(event) => change("site", "backgroundVideoSpeed", Number(event.target.value))} />
              <small>Adjust how quickly the video advances as you scroll; the full clip still spans the page.</small>
            </label>
            <div className="admin-divider" />
            <SectionHeading title="Dashboard appearance" description="Choose a light or dark control-room display." />
            <div className="admin-grid two">
              <div className="admin-field">
                <span>Dashboard theme</span>
                <button
                  type="button"
                  className="admin-theme-toggle"
                  aria-pressed={portfolio.site.dashboardTheme === "dark"}
                  onClick={() => change("site", "dashboardTheme", portfolio.site.dashboardTheme === "dark" ? "light" : "dark")}
                >
                  {portfolio.site.dashboardTheme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
                  Switch to {portfolio.site.dashboardTheme === "dark" ? "light" : "dark"} dashboard theme
                </button>
              </div>
            </div>
            <div className="admin-divider" />
            <SectionHeading title="Rive animations" description="Upload section Rive files into public/media/rive/ or enter a public path." />
            <div className="admin-grid two">
              <RiveField label="Skills Rive file" value={portfolio.site.skillRive} defaultName="/media/rive/parallax_hero.riv" onChange={(value) => change("site", "skillRive", value)} />
              <Field label="Skills state machine" value={portfolio.site.skillRiveStateMachine} onChange={(value) => change("site", "skillRiveStateMachine", value)} />
              <RiveField label="Contact Rive file" value={portfolio.site.contactRive} defaultName="/media/rive/contact.riv" onChange={(value) => change("site", "contactRive", value)} />
              <Field label="Contact state machine" value={portfolio.site.contactRiveStateMachine} onChange={(value) => change("site", "contactRiveStateMachine", value)} />
            </div>
            <label className="admin-checkbox"><input type="checkbox" checked={Boolean(portfolio.site.showIntro)} onChange={(event) => change("site", "showIntro", event.target.checked)} /> Play the intro video on page load</label>
          </>
        );
      }
      default:
        return (
          <>
            <SectionHeading title={`Welcome, ${portfolio.personal.name}`} description="Manage your portfolio content from one place. Changes are saved as a draft in this browser as you edit." />
            <div className="admin-stat-grid">
              <StatCard label="Projects" value={portfolio.projects.length} icon={BriefcaseBusiness} />
              <StatCard label="Skills" value={portfolio.skills.length} icon={Wrench} />
              <StatCard label="Certificates" value={portfolio.certificates.length} icon={Award} />
              <StatCard label="Education entries" value={portfolio.about.education.length} icon={GraduationCap} />
              <StatCard label="Social links" value={portfolio.contact.socials.length} icon={LinkIcon} />
            </div>
            <div className="admin-info-card">
              <strong>{hasLocalDraft ? "Your draft is saved on this device" : "Start editing your portfolio"}</strong>
              <p>Your working copy autosaves here. Create named snapshots below to preview or restore earlier versions.</p>
            </div>
            <section className="admin-overview-panel">
              <SectionHeading title="Saved drafts" description="Named snapshots stay in this browser. Download any one as its own JSON file for backup or sharing." />
              <form className="admin-draft-save-form" onSubmit={saveNamedDraft}>
                <Field label="Draft name" value={draftName} onChange={setDraftName} hint={selectedDraftId ? "Saving updates the selected draft." : "Choose a name that helps you recognize this version."} />
                <button className="admin-primary-button" type="submit"><Save size={16} /> {selectedDraftId ? "Update draft" : "Save a draft"}</button>
                {selectedDraftId && <button className="admin-secondary-button" type="button" onClick={() => { setSelectedDraftId(""); setDraftName(""); setPreviewDraft(null); }}>New draft</button>}
              </form>
              {savedDrafts.length ? (
                <div className="admin-draft-list">
                  {savedDrafts.map((draft) => (
                    <article className="admin-draft-card" key={draft.id}>
                      <div>
                        <strong>{draft.name}</strong>
                        <small>{new Date(draft.updatedAt).toLocaleString()} · {draft.portfolio.projects?.length ?? 0} projects · {draft.portfolio.skills?.length ?? 0} skills</small>
                      </div>
                      <div className="admin-draft-actions">
                        <button className="admin-secondary-button" type="button" onClick={() => { setPreviewDraft(draft); setSelectedDraftId(draft.id); setDraftName(draft.name); }}>Preview</button>
                        <button className="admin-secondary-button" type="button" onClick={() => { onChange(() => JSON.parse(JSON.stringify(draft.portfolio))); setSelectedDraftId(draft.id); setDraftName(draft.name); setNotice(`Loaded "${draft.name}" into the editor. Save to update the named draft.`); setError(""); }}>Edit draft</button>
                        <button className="admin-secondary-button" type="button" onClick={() => { onChange(() => JSON.parse(JSON.stringify(draft.portfolio))); setNotice(`Applied "${draft.name}" to the working portfolio.`); setError(""); }}>Apply</button>
                        <button className="admin-secondary-button" type="button" onClick={() => exportNamedDraft(draft)}><ArrowDownToLine size={14} /> JSON</button>
                        <button className="admin-remove" type="button" aria-label={`Delete ${draft.name}`} onClick={() => removeNamedDraft(draft)}><Trash2 size={15} /></button>
                      </div>
                    </article>
                  ))}
                </div>
              ) : <p className="admin-empty-drafts">No named drafts yet. Save the current version to create one.</p>}
              {previewDraft && (
                <div className="admin-draft-preview">
                  <div className="admin-list-heading">
                    <strong>Preview: {previewDraft.name}</strong>
                    <button className="admin-text-button" type="button" onClick={() => setPreviewDraft(null)}>Close preview</button>
                  </div>
                  <PortfolioContext.Provider value={previewDraft.portfolio}>
                    <SectionPreview section="hero" portfolio={previewDraft.portfolio} isDarkTheme={isDarkTheme} onThemeChange={() => {}} onChange={() => {}} editable={false} />
                    <SectionPreview section="about" portfolio={previewDraft.portfolio} isDarkTheme={isDarkTheme} onThemeChange={() => {}} onChange={() => {}} editable={false} />
                    <SectionPreview section="skills" portfolio={previewDraft.portfolio} isDarkTheme={isDarkTheme} onThemeChange={() => {}} onChange={() => {}} editable={false} />
                    <SectionPreview section="projects" portfolio={previewDraft.portfolio} isDarkTheme={isDarkTheme} onThemeChange={() => {}} onChange={() => {}} editable={false} />
                    <SectionPreview section="certificates" portfolio={previewDraft.portfolio} isDarkTheme={isDarkTheme} onThemeChange={() => {}} onChange={() => {}} editable={false} />
                    <SectionPreview section="contact" portfolio={previewDraft.portfolio} isDarkTheme={isDarkTheme} onThemeChange={() => {}} onChange={() => {}} editable={false} />
                    <SectionPreview section="footer" portfolio={previewDraft.portfolio} isDarkTheme={isDarkTheme} onThemeChange={() => {}} onChange={() => {}} editable={false} />
                  </PortfolioContext.Provider>
                </div>
              )}
            </section>
            {renderPublishingControls()}
          </>
        );
    }
  };

  if (!connected) {
    return (
      <main className="admin-login-screen">
        <button className="admin-back-link" onClick={onClose}><ArrowLeft size={16} /> Back to portfolio</button>
        <div className="admin-login-card">
          <div className="admin-login-icon"><ShieldCheck size={26} /></div>
          <span className="admin-eyebrow">PORTFOLIO CONTROL ROOM</span>
          <h1>Welcome back</h1>
          <p>Sign in with a fine-grained GitHub token that can access this repository.</p>
          <form onSubmit={connect}>
            <Field label="GitHub owner" value={credentials.owner} onChange={(value) => setCredentials({ ...credentials, owner: value })} />
            <Field label="Repository" value={credentials.repo} onChange={(value) => setCredentials({ ...credentials, repo: value })} />
            <Field label="Base branch" value={credentials.branch} onChange={(value) => setCredentials({ ...credentials, branch: value })} />
            <Field label="Fine-grained GitHub token" value={token} onChange={setToken} type="password" hint="Requires Contents: Read and write access to this repository." />
            {error && <p className="admin-message error">{error}</p>}
            <button className="admin-primary-button full" disabled={busy || !token.trim()}>{busy ? "Verifying access..." : "Sign in securely"}</button>
          </form>
          <a className="admin-help-link" href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noreferrer">Create a fine-grained token <ExternalLink size={14} /></a>
          <div className="admin-login-footer">
            <button onClick={exportJson}><ArrowDownToLine size={15} /> Export current content</button>
            <span>Token is not stored in your browser or website content.</span>
          </div>
        </div>
      </main>
    );
  }

  const currentLabel = sections.find((section) => section.id === activeSection)?.label ?? "Overview";
  return (
    <main
      className={`admin-layout ${portfolio.site.dashboardTheme === "dark" ? "admin-layout-dark" : ""}`}
      style={{ "--admin-accent": getColorPalette(portfolio.site).accent }}
    >
      <aside className="admin-sidebar">
        <div className="admin-brand"><div className="admin-brand-mark">P</div><div><strong>Portfolio</strong><small>CONTROL ROOM</small></div></div>
        <div className="admin-sidebar-label">DASHBOARD</div>
        <nav aria-label="Dashboard sections">
          {["Overview", "Portfolio content", "Website settings"].map((group) => (
            <div className="admin-nav-group" key={group}>
              <span className="admin-nav-group-label">{group}</span>
              {sections.filter((section) => section.group === group).map(({ id, label, icon: Icon }) => (
                <button
                  type="button"
                  key={id}
                  className={activeSection === id ? "active" : ""}
                  aria-current={activeSection === id ? "page" : undefined}
                  onClick={() => { setActiveSection(id); setError(""); setNotice(""); }}
                >
                  {createElement(Icon, { size: 18 })}<span>{label}</span>{activeSection === id && <span className="admin-nav-indicator" />}
                </button>
              ))}
            </div>
          ))}
        </nav>
      </aside>
      <section className="admin-main">
        <header className="admin-topbar">
          <div><span className="admin-breadcrumb">Dashboard /</span><strong>{currentLabel}</strong></div>
          <div className="admin-top-actions">
            <button type="button" className="admin-secondary-button" onClick={onClose}><ArrowLeft size={16} /> Back to portfolio</button>
            <button
              type="button"
              className="admin-theme-toggle"
              aria-label={`Switch portfolio preview to ${isDarkTheme ? "light" : "dark"} theme`}
              aria-pressed={isDarkTheme}
              onClick={() => onThemeChange(!isDarkTheme)}
            >
              {isDarkTheme ? <Sun size={16} /> : <Moon size={16} />}
              <span>{isDarkTheme ? "Dark preview" : "Light preview"}</span>
            </button>
            <button className="admin-primary-button compact" onClick={exportJson}><Save size={16} /> Export JSON</button>
          </div>
        </header>
        <div className="admin-content">
          {draftError && <p className="admin-message error">{draftError}</p>}
          {error && <p className="admin-message error">{error}</p>}
          {notice && <p className="admin-message success"><Check size={16} />{notice}</p>}
          {renderSection()}
        </div>
        <footer className="admin-save-bar">
          <span><span className="admin-status-dot" /> {hasLocalDraft ? "Draft saved automatically on this device" : "Changes will save on this device as you edit"}</span>
        </footer>
      </section>
    </main>
  );
}

function SectionHeading({ title, description }) {
  return <div className="admin-section-heading"><h1>{title}</h1><p>{description}</p></div>;
}

function StatCard({ label, value, icon: Icon }) {
  return <div className="admin-stat-card"><span>{createElement(Icon, { size: 18 })}</span><strong>{value}</strong><small>{label}</small></div>;
}
