import { createElement, useEffect, useId, useRef, useState } from "react";
import {
  Award,
  ArrowDownToLine,
  ArrowLeft,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  ChevronUp,
  CloudUpload,
  ExternalLink,
  FileImage,
  Film,
  GripVertical,
  GraduationCap,
  LayoutDashboard,
  Link as LinkIcon,
  LogOut,
  Palette,
  Plus,
  Save,
  Send,
  ShieldCheck,
  Trash2,
  UserRound,
  Wrench,
} from "lucide-react";
import PcRive from "pc-rive";
import { defaultPortfolio, getDefaultSkillPosition } from "../data/portfolio";
import { getElementTextStyle } from "../utils/textStyles";
import "./admin.css";

const REPO_SETTINGS_KEY = "portfolio-github-settings";
const MAX_IMAGE_SIZE = 2 * 1024 * 1024;
const MAX_VIDEO_SIZE = 10 * 1024 * 1024;
const MAX_OTHER_MEDIA_SIZE = 10 * 1024 * 1024;
const palette = ["#16a34a", "#7c3aed", "#2563eb", "#e11d48", "#d97706", "#0891b2", "#db2777", "#334155"];

const sections = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "hero", label: "Home page", icon: UserRound },
  { id: "about", label: "About & timeline", icon: GraduationCap },
  { id: "skills", label: "Skills", icon: Wrench },
  { id: "projects", label: "Projects", icon: BriefcaseBusiness },
  { id: "certificates", label: "Certificates", icon: Award },
  { id: "contact", label: "Contact", icon: LinkIcon },
  { id: "footer", label: "Footer", icon: UserRound },
  { id: "navbar", label: "Navigation", icon: LayoutDashboard },
  { id: "resume", label: "Resume", icon: FileImage },
  { id: "design", label: "Brand & design", icon: Palette },
  { id: "publishing", label: "Publishing", icon: CloudUpload },
];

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
  const Control = multiline ? "textarea" : "input";
  return (
    <label className="admin-field">
      <span>{label}</span>
      <Control
        type={multiline ? undefined : type}
        rows={multiline ? 4 : undefined}
        value={value ?? ""}
        onChange={(event) => onChange(event.target.value)}
      />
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
    if (kind !== "rive" && !file.type.startsWith(`${kind}/`)) {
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
  const fallbackName = `/media/${mediaFolder}/default.${kind === "image" ? "png" : kind === "video" ? "mp4" : kind === "audio" ? "mp3" : "riv"}`;
  const pathSuggestions = [
    defaultName || fallbackName,
    `/media/${mediaFolder}/`,
    ...(kind === "image" ? ["/media/images/logos/"] : []),
  ];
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
            placeholder={defaultName || fallbackName}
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
      <small>{value ? "Uploads are committed to public/media/ when you publish." : `Default file: ${defaultName || fallbackName}`}</small>
    </div>
  );
}

function ImageField({ label, value, onChange, defaultName }) {
  return <MediaField label={label} value={value} onChange={onChange} kind="image" accept="image/*" defaultName={defaultName} />;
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
    const next = { ...value, [key]: nextValue };
    if (key === "image" && nextValue) next.video = "";
    if (key === "video" && nextValue) next.image = "";
    onChange(next);
  };
  const sectionName = label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return (
    <div className="admin-section-media">
      <h3>{label} background</h3>
      <ImageField label={`${label} background image`} value={value.image} defaultName={`/media/images/${sectionName}-background.png`} onChange={(image) => update("image", image)} />
      <VideoField label={`${label} background video`} value={value.video} defaultName={`/media/videos/${sectionName}-background.mp4`} onChange={(video) => update("video", video)} hint="Upload a video up to 10 MB, or paste a hosted URL/public path. Video takes priority over the image." />
      <label className="admin-field admin-opacity-field">
        <span>Media opacity: {Math.round((Number(value.opacity) || 0) * 100)}%</span>
        <input
          type="range"
          min="0"
          max="0.85"
          step="0.05"
          value={value.opacity ?? 0.24}
          onChange={(event) => update("opacity", Number(event.target.value))}
        />
        <input
          aria-label={`${label} background opacity percentage`}
          type="number"
          min="0"
          max="85"
          step="1"
          value={Math.round((Number(value.opacity) || 0) * 100)}
          onChange={(event) => update("opacity", Math.min(0.85, Math.max(0, Number(event.target.value) || 0) / 100))}
        />
      </label>
    </div>
  );
}

function SectionAppearanceEditor({ section, label, portfolio, onChange }) {
  const sectionName = ({ hero: "home", about: "profile" })[section] || section;
  const appearance = portfolio.site.sectionStyles[sectionName];
  const background = portfolio.site.sectionBackgrounds[sectionName];
  const updateStyle = (key, value) => onChange((current) => {
    const sectionBackground = current.site.sectionBackgrounds[sectionName];
    const nextAppearance = { ...current.site.sectionStyles[sectionName], [key]: value };
    if (value && key === "buttonColor") nextAppearance.buttonBackgroundImage = "";
    if (value && key === "buttonBackgroundImage") nextAppearance.buttonColor = "";
    return {
      ...current,
      site: {
        ...current.site,
        sectionStyles: {
          ...current.site.sectionStyles,
          [sectionName]: nextAppearance,
        },
        sectionBackgrounds: key === "backgroundColor" && value
          ? { ...current.site.sectionBackgrounds, [sectionName]: { ...sectionBackground, image: "", video: "" } }
          : current.site.sectionBackgrounds,
      },
    };
  });
  const updateBackground = (value) => onChange((current) => {
    const nextBackground = { ...value };
    if (nextBackground.image) nextBackground.video = "";
    if (nextBackground.video) nextBackground.image = "";
    const activeMedia = Boolean(nextBackground.image || nextBackground.video);
    return {
      ...current,
      site: {
        ...current.site,
        sectionBackgrounds: { ...current.site.sectionBackgrounds, [sectionName]: nextBackground },
        sectionStyles: activeMedia
          ? { ...current.site.sectionStyles, [sectionName]: { ...current.site.sectionStyles[sectionName], backgroundColor: "" } }
          : current.site.sectionStyles,
      },
    };
  });

  return (
    <>
      <SectionHeading title={`${label} appearance`} description="Edit this section's background, typography, colors and button sound." />
      <div className="admin-grid two">
        <label className="admin-field">
          <span>Section font</span>
          <select value={appearance.fontFamily} onChange={(event) => updateStyle("fontFamily", event.target.value)}>
            <option value="">Use site default</option>
            <option value="Inter, sans-serif">Inter</option>
            <option value="Arial, sans-serif">Arial</option>
            <option value="Georgia, serif">Georgia</option>
            <option value="system-ui, sans-serif">System</option>
            <option value="'Trebuchet MS', sans-serif">Trebuchet MS</option>
          </select>
        </label>
        <label className="admin-field">
          <span>Base text size</span>
          <select value={appearance.fontSize} onChange={(event) => updateStyle("fontSize", event.target.value)}>
            <option value="">Use component defaults</option>
            {[12, 14, 16, 18, 20, 24, 28, 32, 36, 40, 48].map((size) => <option key={size} value={size}>{size}px</option>)}
          </select>
        </label>
        {[
          ["backgroundColor", "Background color", "#ffffff"],
          ["textColor", "Text color", "#172033"],
          ["buttonColor", "Button background", "#16a34a"],
          ["buttonTextColor", "Button text", "#ffffff"],
        ].map(([key, title, fallback]) => (
          <label className="admin-field admin-color-field" key={key}>
            <span>{title}</span>
            <input type="color" value={appearance[key] || fallback} onChange={(event) => updateStyle(key, event.target.value)} />
            {appearance[key] && <button type="button" className="admin-text-button" onClick={() => updateStyle(key, "")}>Use theme default</button>}
          </label>
        ))}
        <label className="admin-field admin-opacity-field">
          <span>Background color opacity: {appearance.backgroundOpacity ?? 100}%</span>
          <input type="range" min="0" max="100" step="1" value={appearance.backgroundOpacity ?? 100} onChange={(event) => updateStyle("backgroundOpacity", Number(event.target.value))} />
          <input aria-label="Section background color opacity percentage" type="number" min="0" max="100" value={appearance.backgroundOpacity ?? 100} onChange={(event) => updateStyle("backgroundOpacity", Math.min(100, Math.max(0, Number(event.target.value) || 0)))} />
        </label>
        <label className="admin-field">
          <span>Section border color</span>
          <input type="color" aria-label="Section border color" value={appearance.borderColor || "#e1e6ed"} onChange={(event) => updateStyle("borderColor", event.target.value)} />
        </label>
        <label className="admin-field">
          <span>Section border width</span>
          <select value={appearance.borderWidth ?? 0} onChange={(event) => updateStyle("borderWidth", Number(event.target.value))}>
            {[0, 1, 2, 3, 4, 6].map((size) => <option key={size} value={size}>{size === 0 ? "None" : `${size}px`}</option>)}
          </select>
        </label>
        <label className="admin-field">
          <span>Section corner radius</span>
          <select value={appearance.borderRadius ?? ""} onChange={(event) => updateStyle("borderRadius", event.target.value)}>
            <option value="">Theme default</option>
            {["0px", "4px", "8px", "12px", "16px", "24px", "50%"].map((radius) => <option key={radius} value={radius}>{radius}</option>)}
          </select>
        </label>
        <label className="admin-field">
          <span>Button corner radius</span>
          <select value={appearance.buttonBorderRadius ?? ""} onChange={(event) => updateStyle("buttonBorderRadius", event.target.value)}>
            <option value="">Theme default</option>
            {["0px", "4px", "8px", "12px", "16px", "24px", "999px"].map((radius) => <option key={radius} value={radius}>{radius}</option>)}
          </select>
        </label>
        <label className="admin-field">
          <span>Button transparency: {appearance.buttonOpacity ?? 100}%</span>
          <input type="number" min="0" max="100" value={appearance.buttonOpacity ?? 100} onChange={(event) => updateStyle("buttonOpacity", Math.min(100, Math.max(0, Number(event.target.value) || 0)))} />
        </label>
      </div>
      <ImageField
        label={`${label} button background image`}
        value={appearance.buttonBackgroundImage}
        defaultName={`/media/images/${sectionName}-button-background.png`}
        onChange={(value) => updateStyle("buttonBackgroundImage", value)}
      />
      <AudioField
        label={`${label} button click sound`}
        value={appearance.buttonClickSound}
        onChange={(value) => updateStyle("buttonClickSound", value)}
        defaultName={`/media/audio/${sectionName}-click.mp3`}
      />
      <SectionMediaEditor label={label} value={background} onChange={updateBackground} />
      <LiveSectionPreview section={section} portfolio={portfolio} onChange={onChange} />
    </>
  );
}

function HeroTextStyleEditor({ label, value, onChange }) {
  const update = (key, next) => onChange({ ...value, [key]: next });
  return (
    <div className="admin-grid two admin-hero-style-grid">
      <label className="admin-field">
        <span>{label} size</span>
        <select value={value.fontSize} onChange={(event) => update("fontSize", event.target.value)}>
          <option value="">Use component default</option>
          {[16, 20, 24, 28, 32, 40, 48, 56, 64].map((size) => <option key={size} value={`${size}px`}>{size}px</option>)}
        </select>
      </label>
      <label className="admin-field">
        <span>{label} font</span>
        <select value={value.fontFamily} onChange={(event) => update("fontFamily", event.target.value)}>
          <option value="">Use theme default</option>
          <option value="Inter, sans-serif">Inter</option>
          <option value="Arial, sans-serif">Arial</option>
          <option value="Georgia, serif">Georgia</option>
          <option value="'Trebuchet MS', sans-serif">Trebuchet MS</option>
        </select>
      </label>
      <label className="admin-field admin-color-field">
        <span>{label} color</span>
        <input type="color" value={value.color || "#334155"} onChange={(event) => update("color", event.target.value)} />
        {value.color && <button type="button" className="admin-text-button" onClick={() => update("color", "")}>Use theme default</button>}
      </label>
      <label className="admin-field">
        <span>{label} transparency: {value.opacity ?? 100}%</span>
        <input type="number" min="0" max="100" value={value.opacity ?? 100} onChange={(event) => update("opacity", Math.min(100, Math.max(0, Number(event.target.value) || 0)))} />
      </label>
      <label className="admin-field">
        <span>{label} width</span>
        <select value={value.width ?? ""} onChange={(event) => update("width", event.target.value)}>
          <option value="">Automatic</option>
          {["25%", "50%", "75%", "100%"].map((width) => <option key={width} value={width}>{width}</option>)}
        </select>
      </label>
      <label className="admin-field">
        <span>{label} border radius</span>
        <select value={value.borderRadius ?? ""} onChange={(event) => update("borderRadius", event.target.value)}>
          <option value="">Default</option>
          {["0px", "4px", "8px", "12px", "16px", "24px", "50%"].map((radius) => <option key={radius} value={radius}>{radius}</option>)}
        </select>
      </label>
      <label className="admin-field">
        <span>{label} border color</span>
        <input type="color" value={value.borderColor || "#e1e6ed"} onChange={(event) => update("borderColor", event.target.value)} />
      </label>
      <label className="admin-field">
        <span>{label} border width</span>
        <select value={value.borderWidth ?? 0} onChange={(event) => update("borderWidth", Number(event.target.value))}>
          {[0, 1, 2, 3, 4].map((width) => <option key={width} value={width}>{width === 0 ? "None" : `${width}px`}</option>)}
        </select>
      </label>
    </div>
  );
}

function SectionTextStyleEditor({ section, element, label, portfolio, onChange }) {
  const sectionName = ({ hero: "home", about: "profile" })[section] || section;
  const style = portfolio.site.sectionStyles[sectionName].elements[element] ?? { fontSize: "", fontFamily: "", color: "", opacity: 100 };
  const updateStyle = (value) => onChange((current) => ({
    ...current,
    site: {
      ...current.site,
      sectionStyles: {
        ...current.site.sectionStyles,
        [sectionName]: {
          ...current.site.sectionStyles[sectionName],
          elements: {
            ...current.site.sectionStyles[sectionName].elements,
            [element]: value,
          },
        },
      },
    },
  }));
  return (
    <details className="admin-text-style-details">
      <summary>Customize {label}</summary>
      <HeroTextStyleEditor label={label} value={style} onChange={updateStyle} />
    </details>
  );
}

function DraggablePreviewItem({ label, style = {}, selected, stageRef, onSelect, onChange, children }) {
  const gestureRef = useRef(null);
  const [draftLayout, setDraftLayout] = useState(style.layout ?? {});
  const layout = draftLayout ?? {};

  useEffect(() => {
    setDraftLayout(style.layout ?? {});
  }, [style.layout]);

  const startGesture = (event) => {
    if (event.button !== 0) return;
    const resizing = event.target.closest(".admin-preview-resize-handle");
    const currentLayout = style.layout ?? {};
    gestureRef.current = {
      mode: resizing ? "resize" : "move",
      startX: event.clientX,
      startY: event.clientY,
      baseLayout: { ...currentLayout },
      startLayout: {
        x: Number(currentLayout.x) || 0,
        y: Number(currentLayout.y) || 0,
        width: Number(currentLayout.width) || 72,
        height: Number(currentLayout.height) || 48,
      },
    };
    onSelect();
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const moveGesture = (event) => {
    const gesture = gestureRef.current;
    const bounds = stageRef.current?.getBoundingClientRect();
    if (!gesture || !bounds?.width || !bounds?.height) return;
    const deltaX = event.clientX - gesture.startX;
    const deltaY = event.clientY - gesture.startY;
    setDraftLayout(gesture.mode === "resize"
      ? {
          ...gesture.baseLayout,
          width: Math.min(100, Math.max(12, gesture.startLayout.width + (deltaX / bounds.width) * 100)),
          height: Math.min(400, Math.max(36, gesture.startLayout.height + deltaY)),
        }
      : {
          ...gesture.baseLayout,
          x: Math.min(90, Math.max(-40, gesture.startLayout.x + (deltaX / bounds.width) * 100)),
          y: Math.min(90, Math.max(-40, gesture.startLayout.y + (deltaY / bounds.height) * 100)),
        });
  };

  const finishGesture = () => {
    if (!gestureRef.current) return;
    gestureRef.current = null;
    onChange({ ...style, layout: draftLayout });
  };

  const itemStyle = {
    ...getElementTextStyle(style),
    position: "relative",
    left: layout.x ? `${layout.x}%` : undefined,
    top: layout.y ? `${layout.y}%` : undefined,
    width: layout.width ? `${layout.width}%` : undefined,
    minHeight: layout.height ? `${layout.height}px` : undefined,
    outline: selected ? "2px solid #16a34a" : undefined,
    outlineOffset: selected ? "3px" : undefined,
    borderRadius: style.borderRadius || undefined,
  };

  return (
    <div
      className={`admin-preview-item${selected ? " selected" : ""}`}
      style={itemStyle}
      role="group"
      aria-label={`Move or resize ${label}`}
      tabIndex={0}
      onPointerDown={startGesture}
      onPointerMove={moveGesture}
      onPointerUp={finishGesture}
      onPointerCancel={finishGesture}
      onKeyDown={(event) => {
        if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)) return;
        event.preventDefault();
        const distance = event.shiftKey ? 5 : 1;
        const nextLayout = {
          ...style.layout,
          x: Math.min(90, Math.max(-40, (Number(style.layout?.x) || 0) + (event.key === "ArrowLeft" ? -distance : event.key === "ArrowRight" ? distance : 0))),
          y: Math.min(90, Math.max(-40, (Number(style.layout?.y) || 0) + (event.key === "ArrowUp" ? -distance : event.key === "ArrowDown" ? distance : 0))),
        };
        onChange({ ...style, layout: nextLayout });
      }}
    >
      {children}
      {selected && <span className="admin-preview-resize-handle" aria-hidden="true" />}
    </div>
  );
}

function LiveSectionPreview({ section, portfolio, onChange }) {
  const sectionName = ({ hero: "home", about: "profile" })[section] || section;
  const appearance = portfolio.site.sectionStyles[sectionName];
  const textStyles = appearance.elements || {};
  const background = portfolio.site.sectionBackgrounds[sectionName];
  const stageRef = useRef(null);
  const [selectedElement, setSelectedElement] = useState("");
  const previewStyle = {
    backgroundColor: appearance.backgroundColor
      ? `color-mix(in srgb, ${appearance.backgroundColor} ${appearance.backgroundOpacity ?? 100}%, transparent)`
      : "#f8fafc",
    color: appearance.textColor || "#172033",
    fontFamily: appearance.fontFamily || "Inter, sans-serif",
    fontSize: appearance.fontSize ? `${appearance.fontSize}px` : undefined,
    border: appearance.borderWidth ? `${appearance.borderWidth}px solid ${appearance.borderColor || "currentColor"}` : undefined,
    borderRadius: appearance.borderRadius || undefined,
    "--section-button-color": appearance.buttonColor || undefined,
    "--section-button-text-color": appearance.buttonTextColor || undefined,
    "--section-button-image": appearance.buttonBackgroundImage ? `url("${appearance.buttonBackgroundImage}")` : undefined,
    "--section-button-radius": appearance.buttonBorderRadius || undefined,
    "--section-button-opacity": (appearance.buttonOpacity ?? 100) / 100,
  };
  const getStyle = (element) => {
    if (section === "hero" && ["greeting", "name", "role"].includes(element)) {
      return portfolio.hero[`${element}Style`] ?? {};
    }
    return textStyles[element] ?? {};
  };
  const updateStyle = (element, nextStyle) => onChange((current) => {
    if (section === "hero" && ["greeting", "name", "role"].includes(element)) {
      return { ...current, hero: { ...current.hero, [`${element}Style`]: nextStyle } };
    }
    return {
      ...current,
      site: {
        ...current.site,
        sectionStyles: {
          ...current.site.sectionStyles,
          [sectionName]: {
            ...current.site.sectionStyles[sectionName],
            elements: { ...current.site.sectionStyles[sectionName].elements, [element]: nextStyle },
          },
        },
      },
    };
  });
  const item = (element, label, content) => (
    <DraggablePreviewItem
      key={element}
      label={label}
      style={getStyle(element)}
      selected={selectedElement === element}
      stageRef={stageRef}
      onSelect={() => setSelectedElement(element)}
      onChange={(nextStyle) => updateStyle(element, nextStyle)}
    >
      <div>{content}</div>
    </DraggablePreviewItem>
  );
  return (
    <div className="admin-live-preview">
      <div className="admin-list-heading"><strong>Live {section === "hero" ? "Home" : section} preview</strong><span>Select, drag, resize, or use arrow keys; edits are saved to this section.</span></div>
      <div ref={stageRef} className="admin-preview-canvas" style={previewStyle}>
        {background.video && <video src={background.video} muted autoPlay loop playsInline />}
        {background.image && !background.video && <img className="admin-preview-background-image" src={background.image} alt="" />}
        {section === "hero" && (
          <div className="admin-preview-hero">
            {portfolio.hero.image && item("image", "Home illustration", <img src={portfolio.hero.image} alt="" />)}
            <div>
              {item("greeting", "Greeting", <small>{portfolio.hero.greeting}</small>)}
              {item("name", "Name", <h2>{portfolio.hero.name}</h2>)}
              {item("role", "Role", <strong>{portfolio.hero.role}</strong>)}
              {item("description", "Introduction", <p>{portfolio.hero.descriptions[0]}</p>)}
              {item("primaryButton", "Primary button", <button type="button">{portfolio.hero.primaryButton}</button>)}
              {item("secondaryButton", "Secondary button", <button type="button">{portfolio.hero.secondaryButton}</button>)}
            </div>
          </div>
        )}
        {section === "about" && <>{item("title", "Section title", <h2>{portfolio.about.title}</h2>)}{item("heading", "About heading", <h3>{portfolio.about.heading}</h3>)}{item("description", "Biography", <p>{portfolio.about.description}</p>)}{item("timelineTitle", "Timeline headings", <small>{portfolio.about.educationTitle} · {portfolio.about.education.length} entries</small>)}</>}
        {section === "skills" && <>{item("heading", "Skills heading", <h2>Skills</h2>)}{item("skills", "Skill badges", <div className="admin-preview-skill-list">{portfolio.skills.slice(0, 9).map((skill, index) => <span key={`${skill.name}-${index}`}>{skill.image && <img src={skill.image} alt="" />}{skill.name}</span>)}</div>)}</>}
        {section === "projects" && <>{item("heading", "Projects heading", <h2>{portfolio.site.projectsTitle}</h2>)}{item("intro", "Projects introduction", <p>{portfolio.site.projectsDescription}</p>)}{item("projectName", "Project cards", <div className="admin-preview-project-list">{portfolio.projects.slice(0, 3).map((project, index) => <span key={`${project.name}-${index}`}>{project.bgImage && <img src={project.bgImage} alt="" />}<b>{project.name}</b></span>)}</div>)}</>}
        {section === "certificates" && <>{item("heading", "Certificate heading", <h2>{portfolio.certificateSection.title}</h2>)}{item("intro", "Certificate introduction", <p>{portfolio.certificateSection.description}</p>)}{item("certificateName", "Certificate cards", <div className="admin-preview-project-list">{portfolio.certificates.slice(0, 3).map((certificate, index) => <span key={`${certificate.name}-${index}`}>{certificate.image && <img src={certificate.image} alt="" />}<b>{certificate.name || "Certificate title"}</b><small>{certificate.issuer}</small></span>)}</div>)}</>}
        {section === "contact" && <>{item("title", "Contact heading", <h2>{portfolio.contact.title}</h2>)}{item("formFields", "Contact details", <p>{portfolio.contact.email} · {portfolio.contact.phone}</p>)}{item("socialLabel", "Social links", <small>{portfolio.contact.socials.length} social links</small>)}</>}
        {section === "footer" && <>{item("name", "Footer name", <h2>{portfolio.footer.name}</h2>)}{item("role", "Footer role", <p>{portfolio.footer.role}</p>)}{item("quote", "Footer quote", <small>{portfolio.footer.quote}</small>)}</>}
        {section === "resume" && <>{item("name", "Resume name", <h2>{portfolio.hero.name}</h2>)}{item("body", "Resume content", <><p>{portfolio.hero.role}</p><small>Skills: {portfolio.skills.filter((skill) => skill.includeInResume !== false).slice(0, 5).map((skill) => skill.name).join(" · ")}</small></>)}<div className="admin-preview-resume-qr">{portfolio.resume.qrImage ? <img src={portfolio.resume.qrImage} alt="Resume QR preview" /> : <small>Portfolio QR code</small>}</div></>}
        {section === "navbar" && item("link", "Navigation", <div className="admin-preview-navbar"><b>{portfolio.site.title}</b><span>{Object.values(portfolio.site.navLabels).join(" / ")} / {portfolio.resume.navLabel}</span></div>)}
      </div>
    </div>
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
          key={`${index}-${item}`}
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
  return (
    <div className="admin-list">
      <div className="admin-list-heading">
        <strong>{title}</strong>
        <button type="button" className="admin-icon-button" onClick={() => onChange([...safeItems, { period: "", detail: "" }])}>
          <Plus size={16} /> Add
        </button>
      </div>
      {safeItems.map((item, index) => (
        <div className="admin-sortable-entry" key={`${title}-${index}`} onDragOver={sort.onDragOver} onDrop={(event) => sort.onDrop(event, index)}>
          <SortControls index={index} count={safeItems.length} sort={sort} label={`${title} ${index + 1}`} />
          <div className="admin-repeat-card">
            <input aria-label={`${title} period ${index + 1}`} placeholder="Year or date range" value={item.period ?? ""} onChange={(event) => update(index, "period", event.target.value)} />
            <input aria-label={`${title} details ${index + 1}`} placeholder="School, degree, role or organization" value={item.detail ?? ""} onChange={(event) => update(index, "detail", event.target.value)} />
            <button type="button" aria-label={`Remove ${title} ${index + 1}`} className="admin-remove" onClick={() => onChange(safeItems.filter((_, i) => i !== index))}><Trash2 size={16} /></button>
          </div>
        </div>
      ))}
    </div>
  );
}

function ProjectEditor({ items, onChange }) {
  const safeItems = Array.isArray(items) ? items : [];
  const sort = useSortableList(safeItems, onChange);
  const update = (index, key, value) => onChange(safeItems.map((item, i) => i === index ? { ...item, [key]: value } : item));
  return (
    <div className="admin-list">
      <div className="admin-list-heading">
        <strong>Project cards</strong>
        <button type="button" className="admin-icon-button" onClick={() => onChange([...safeItems, { name: "", description: "", bgImage: "", link: "", tags: [], includeInResume: true }])}><Plus size={16} /> Add project</button>
      </div>
      {safeItems.map((project, index) => (
        <div className="admin-sortable-entry admin-sortable-project" key={`${index}-${project.name}`} onDragOver={sort.onDragOver} onDrop={(event) => sort.onDrop(event, index)}>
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
            <ImageField label="Cover image" value={project.bgImage} defaultName={`/media/images/project-${index + 1}-cover.png`} onChange={(value) => update(index, "bgImage", value)} />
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
          key={`${index}-${certificate.name}`}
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
            <Field label="Short description (optional)" value={certificate.description} onChange={(value) => update(index, "description", value)} multiline />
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

function SocialEditor({ items, onChange }) {
  const safeItems = Array.isArray(items) ? items : [];
  const sort = useSortableList(safeItems, onChange);
  const update = (index, key, value) => onChange(safeItems.map((item, i) => i === index ? { ...item, [key]: value } : item));
  return (
    <div className="admin-list">
      <div className="admin-list-heading">
        <strong>Social links</strong>
        <button type="button" className="admin-icon-button" onClick={() => onChange([...safeItems, { label: "", url: "", video: "" }])}><Plus size={16} /> Add link</button>
      </div>
      {safeItems.map((item, index) => (
        <div className="admin-sortable-entry" key={`${index}-${item.label}`} onDragOver={sort.onDragOver} onDrop={(event) => sort.onDrop(event, index)}>
          <SortControls index={index} count={safeItems.length} sort={sort} label={`social link ${index + 1}`} />
          <div className="admin-repeat-card admin-social-card">
            <input aria-label={`Social label ${index + 1}`} placeholder="Platform" value={item.label ?? ""} onChange={(event) => update(index, "label", event.target.value)} />
            <input aria-label={`Social URL ${index + 1}`} placeholder="https://..." value={item.url ?? ""} onChange={(event) => update(index, "url", event.target.value)} />
            <VideoField label={`${item.label || "Social"} icon video`} value={item.video} defaultName={`/media/videos/social-${index + 1}.mp4`} onChange={(value) => update(index, "video", value)} />
            <button type="button" aria-label={`Remove social link ${index + 1}`} className="admin-remove" onClick={() => onChange(safeItems.filter((_, i) => i !== index))}><Trash2 size={16} /></button>
          </div>
        </div>
      ))}
    </div>
  );
}

function SkillImageControl({ value, onChange, index }) {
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
        placeholder={`/media/images/skill-${index + 1}.png`}
        value={value?.startsWith("data:") ? "Uploaded image — saved on publish" : value ?? ""}
        onChange={(event) => onChange(event.target.value)}
      />
      <label className="admin-upload-button">Upload<input type="file" accept="image/*" onChange={upload} /></label>
      {error && <small className="admin-error">{error}</small>}
    </div>
  );
}

function getSkillPositions(skills) {
  return skills.map((skill, index) => {
    const position = getDefaultSkillPosition(index);
    return {
      x: Number.isFinite(skill.x) ? Math.min(95, Math.max(5, skill.x)) : position.x,
      y: Number.isFinite(skill.y) ? Math.min(92, Math.max(8, skill.y)) : position.y,
      size: Number.isFinite(skill.size) ? Math.min(120, Math.max(36, skill.size)) : undefined,
    };
  });
}

function SkillsEditor({ items, onChange }) {
  const skills = Array.isArray(items) ? items : [];
  const sort = useSortableList(skills, onChange);
  const update = (index, key, value) => onChange(skills.map((skill, i) => i === index ? { ...skill, [key]: value } : skill));

  return (
    <div className="admin-skills-list">
      <div className="admin-skill-columns" aria-hidden="true">
        <span>Name</span><span>Icon image</span><span>Level</span><span>X%</span><span>Y%</span><span>Order</span>
      </div>
      {skills.map((skill, index) => (
        <div className="admin-sortable-entry admin-skill-entry" key={`${skill.name}-${index}`} onDragOver={sort.onDragOver} onDrop={(event) => sort.onDrop(event, index)}>
          <div className="admin-skill-row">
            <input aria-label={`Skill name ${index + 1}`} placeholder="Skill name" value={skill.name ?? ""} onChange={(event) => update(index, "name", event.target.value)} />
            <SkillImageControl value={skill.image} index={index} onChange={(value) => update(index, "image", value)} />
            <input aria-label={`Skill proficiency ${index + 1}`} type="number" min="0" max="100" value={skill.percent ?? 0} onChange={(event) => update(index, "percent", Math.min(100, Math.max(0, Number(event.target.value))))} />
            <input aria-label={`Skill horizontal position ${index + 1}`} type="number" min="5" max="95" value={skill.x ?? 50} onChange={(event) => update(index, "x", Math.min(95, Math.max(5, Number(event.target.value))))} />
            <input aria-label={`Skill vertical position ${index + 1}`} type="number" min="8" max="92" value={skill.y ?? 50} onChange={(event) => update(index, "y", Math.min(92, Math.max(8, Number(event.target.value))))} />
            <div className="admin-skill-actions">
              <SortControls index={index} count={skills.length} sort={sort} label={skill.name || `skill ${index + 1}`} />
              <button type="button" aria-label={`Remove ${skill.name || `skill ${index + 1}`}`} className="admin-remove" onClick={() => onChange(skills.filter((_, i) => i !== index))}><Trash2 size={16} /></button>
            </div>
          </div>
          <details className="admin-skill-appearance-controls">
            <summary>Customize {skill.name || `skill ${index + 1}`} badge</summary>
            <div className="admin-grid two">
              <label className="admin-field">
                <span>Badge size</span>
                <select value={skill.size ?? ""} onChange={(event) => update(index, "size", event.target.value ? Number(event.target.value) : undefined)}>
                  <option value="">Responsive default</option>
                  {[40, 48, 56, 64, 72, 80, 96, 112].map((size) => <option key={size} value={size}>{size}px</option>)}
                </select>
              </label>
              <label className="admin-field">
                <span>Badge transparency: {skill.opacity ?? 100}%</span>
                <input type="number" min="0" max="100" value={skill.opacity ?? 100} onChange={(event) => update(index, "opacity", Math.min(100, Math.max(0, Number(event.target.value) || 0)))} />
              </label>
              <label className="admin-field">
                <span>Badge background color</span>
                <input type="color" value={skill.backgroundColor || "#ffffff"} onChange={(event) => update(index, "backgroundColor", event.target.value)} />
              </label>
              <label className="admin-field">
                <span>Badge corner radius</span>
                <select value={skill.borderRadius ?? ""} onChange={(event) => update(index, "borderRadius", event.target.value)}>
                  <option value="">Default</option>
                  {["8px", "12px", "16px", "24px", "50%"].map((radius) => <option key={radius} value={radius}>{radius}</option>)}
                </select>
              </label>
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

function SkillPositionEditor({ skills, onChange }) {
  const canvasRef = useRef(null);
  const draggingRef = useRef(null);
  const [draggingIndex, setDraggingIndex] = useState(null);
  const [positions, setPositions] = useState(() => getSkillPositions(skills));
  const positionsRef = useRef(positions);

  useEffect(() => {
    if (draggingRef.current !== null) return;
    const nextPositions = getSkillPositions(skills);
    positionsRef.current = nextPositions;
    setPositions(nextPositions);
  }, [skills]);

  const updatePosition = (event) => {
    const dragging = draggingRef.current;
    const canvas = canvasRef.current;
    if (dragging === null || !canvas) return;
    const bounds = canvas.getBoundingClientRect();
    const next = positionsRef.current.map((position, positionIndex) => {
      if (positionIndex !== dragging.index) return position;
      if (dragging.mode === "resize") {
        return {
          ...position,
          size: Math.min(120, Math.max(36, dragging.startSize + event.clientX - dragging.startX)),
        };
      }
      return {
        x: Math.round(Math.min(95, Math.max(5, ((event.clientX - bounds.left) / bounds.width) * 100))),
        y: Math.round(Math.min(92, Math.max(8, ((event.clientY - bounds.top) / bounds.height) * 100))),
      };
    });
    positionsRef.current = next;
    setPositions(next);
  };

  const finishPosition = () => {
    if (draggingRef.current === null) return;
    const nextPositions = positionsRef.current;
    draggingRef.current = null;
    setDraggingIndex(null);
    onChange((current) => ({
      ...current,
      skills: current.skills.map((skill, index) => ({ ...skill, ...(nextPositions[index] ?? {}) })),
    }));
  };

  return (
    <div className="admin-skill-position-editor">
      <div className="admin-list-heading">
        <strong>Section preview</strong>
        <span>Drag the icons to reposition them. Changes save when you release.</span>
      </div>
      <div
        ref={canvasRef}
        className="admin-skill-canvas"
        onPointerMove={updatePosition}
        onPointerUp={finishPosition}
        onPointerCancel={finishPosition}
      >
        <PcRive src="/media/rive/parallax_hero.riv" stateMachines="MainStateMachine" autoplay={true} className="admin-skill-rive" />
        {skills.map((skill, index) => {
          const position = positions[index] ?? { x: 50, y: 50 };
          return (
            <button
              type="button"
              key={`${skill.name}-${index}`}
              className={`admin-preview-skill${draggingIndex === index ? " dragging" : ""}`}
              aria-label={`Drag ${skill.name || `skill ${index + 1}`} to reposition`}
              title={`${skill.name} · X ${position.x}% · Y ${position.y}%`}
              style={{
                left: `${position.x}%`,
                top: `${position.y}%`,
                width: position.size ? `${position.size}px` : undefined,
                height: position.size ? `${position.size}px` : undefined,
                opacity: skill.opacity === undefined ? undefined : skill.opacity / 100,
                backgroundColor: skill.backgroundColor || undefined,
                borderRadius: skill.borderRadius || undefined,
              }}
              onPointerDown={(event) => {
                event.preventDefault();
                draggingRef.current = { index, mode: "move" };
                setDraggingIndex(index);
                event.currentTarget.setPointerCapture(event.pointerId);
              }}
            >
              {skill.image
                ? <img src={skill.image} alt="" draggable="false" />
                : <span>{skill.name?.slice(0, 2) || "?"}</span>}
              <span
                className="admin-preview-skill-resize"
                title="Drag to resize"
                onPointerDown={(event) => {
                  event.preventDefault();
                  event.stopPropagation();
                  draggingRef.current = {
                    index,
                    mode: "resize",
                    startX: event.clientX,
                    startSize: position.size ?? 54,
                  };
                  setDraggingIndex(index);
                  event.currentTarget.parentElement.setPointerCapture(event.pointerId);
                }}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}

function AccentPicker({ label, value, onChange }) {
  return (
    <div className="admin-field">
      <span>{label}</span>
      <div className="admin-palette">
        {palette.map((color) => (
          <button
            type="button"
            key={color}
            aria-label={`${label}: use ${color}`}
            aria-pressed={value === color}
            style={{ backgroundColor: color }}
            onClick={() => onChange(color)}
          />
        ))}
        <label className="admin-color-custom">
          Custom
          <input type="color" value={value} onChange={(event) => onChange(event.target.value)} />
        </label>
      </div>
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
      const filePath = `public/media/${category}/${fieldName}.${getMediaExtension(mime)}`;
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

export default function AdminPortal({ portfolio, onChange, onClose, draftError, hasLocalDraft }) {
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

  const change = (section, key, value) => onChange((current) => ({ ...current, [section]: { ...current[section], [key]: value } }));
  const saveSettings = () => localStorage.setItem(REPO_SETTINGS_KEY, JSON.stringify(credentials));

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

  const signOut = () => {
    setConnected(false);
    setToken("");
    setNotice("");
  };

  const publish = async () => {
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const headers = { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" };
      const apiUrl = githubContentsUrl(credentials.owner, credentials.repo, "public/portfolio.json");
      const branchUrl = `https://api.github.com/repos/${encodeURIComponent(credentials.owner)}/${encodeURIComponent(credentials.repo)}/branches/${encodeURIComponent(credentials.branch)}`;
      const branchResponse = await fetch(branchUrl, { headers });
      if (!branchResponse.ok) {
        throw new Error(branchResponse.status === 404
          ? `Branch "${credentials.branch}" was not found in this repository.`
          : `Could not verify branch "${credentials.branch}" (${branchResponse.status}).`);
      }

      const { portfolio: publishablePortfolio, uploads } = collectEmbeddedMedia(portfolio);
      const message = commitMessage.trim() || "Update portfolio from admin dashboard";
      for (let index = 0; index < uploads.length; index += 1) {
        const upload = uploads[index];
        setNotice(`Uploading media ${index + 1} of ${uploads.length}...`);
        const mediaUrl = githubContentsUrl(credentials.owner, credentials.repo, upload.path);
        const existing = await fetch(`${mediaUrl}?ref=${encodeURIComponent(credentials.branch)}`, { headers });
        let mediaSha;
        if (existing.ok) {
          mediaSha = (await existing.json()).sha;
        } else if (existing.status !== 404) {
          throw new Error(`Could not check ${upload.path} (${existing.status}).`);
        }
        const mediaUpdate = {
          message: `${message} (media)`,
          content: upload.content,
          branch: credentials.branch,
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

      const current = await fetch(`${apiUrl}?ref=${encodeURIComponent(credentials.branch)}`, { headers });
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
        branch: credentials.branch,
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
      setNotice(`Published! GitHub saved the portfolio${uploads.length ? ` and ${uploads.length} media file${uploads.length === 1 ? "" : "s"}` : ""}. Your hosting provider will deploy the update.`);
    } catch (requestError) {
      setError(requestError.message || "Publishing failed. Your local draft is still saved in this browser.");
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

  const renderSection = () => {
    switch (activeSection) {
      case "hero":
        return (
          <>
            <SectionHeading title="Home page" description="Update the introduction visitors see first." />
            <div className="admin-grid two">
              <Field label="Greeting" value={portfolio.hero.greeting} onChange={(value) => change("hero", "greeting", value)} />
              <Field label="Name" value={portfolio.hero.name} onChange={(value) => change("hero", "name", value)} />
              <Field label="Role or tagline" value={portfolio.hero.role} onChange={(value) => change("hero", "role", value)} />
              <Field label="Primary button" value={portfolio.hero.primaryButton} onChange={(value) => change("hero", "primaryButton", value)} />
              <Field label="Secondary button" value={portfolio.hero.secondaryButton} onChange={(value) => change("hero", "secondaryButton", value)} />
            </div>
            <HeroTextStyleEditor label="Greeting" value={portfolio.hero.greetingStyle} onChange={(value) => change("hero", "greetingStyle", value)} />
            <HeroTextStyleEditor label="Name" value={portfolio.hero.nameStyle} onChange={(value) => change("hero", "nameStyle", value)} />
            <HeroTextStyleEditor label="Role" value={portfolio.hero.roleStyle} onChange={(value) => change("hero", "roleStyle", value)} />
            <SectionTextStyleEditor section="hero" element="image" label="Home illustration" portfolio={portfolio} onChange={onChange} />
            <SectionTextStyleEditor section="hero" element="description" label="Introduction text" portfolio={portfolio} onChange={onChange} />
            <SectionTextStyleEditor section="hero" element="primaryButton" label="Primary button" portfolio={portfolio} onChange={onChange} />
            <SectionTextStyleEditor section="hero" element="secondaryButton" label="Secondary button" portfolio={portfolio} onChange={onChange} />
            <ImageField label="Home page illustration" value={portfolio.hero.image} defaultName="/media/images/images.webp" onChange={(value) => change("hero", "image", value)} />
            <StringList title="Intro sentences" items={portfolio.hero.descriptions} onChange={(value) => change("hero", "descriptions", value)} placeholder="A short introduction" />
            <SectionAppearanceEditor section="hero" label="Home page" portfolio={portfolio} onChange={onChange} />
          </>
        );
      case "about":
        return (
          <>
            <SectionHeading title="About & timeline" description="Edit your biography, education and work experience." />
            <div className="admin-grid two">
              <Field label="Section title" value={portfolio.about.title} onChange={(value) => change("about", "title", value)} />
              <Field label="About heading" value={portfolio.about.heading} onChange={(value) => change("about", "heading", value)} />
              <Field label="Education heading" value={portfolio.about.educationTitle} onChange={(value) => change("about", "educationTitle", value)} />
              <Field label="Experience heading" value={portfolio.about.experienceTitle} onChange={(value) => change("about", "experienceTitle", value)} />
            </div>
            <Field label="Biography" value={portfolio.about.description} onChange={(value) => change("about", "description", value)} multiline />
            <TimelineEditor title="Education" items={portfolio.about.education} onChange={(value) => change("about", "education", value)} />
            <TimelineEditor title="Experience" items={portfolio.about.experience} onChange={(value) => change("about", "experience", value)} />
            <SectionTextStyleEditor section="about" element="title" label="Section title" portfolio={portfolio} onChange={onChange} />
            <SectionTextStyleEditor section="about" element="heading" label="About heading" portfolio={portfolio} onChange={onChange} />
            <SectionTextStyleEditor section="about" element="description" label="Biography" portfolio={portfolio} onChange={onChange} />
            <SectionTextStyleEditor section="about" element="timelineTitle" label="Education and experience titles" portfolio={portfolio} onChange={onChange} />
            <SectionTextStyleEditor section="about" element="timelinePeriod" label="Timeline dates" portfolio={portfolio} onChange={onChange} />
            <SectionTextStyleEditor section="about" element="timelineDetail" label="Timeline details" portfolio={portfolio} onChange={onChange} />
            <SectionAppearanceEditor section="about" label="About" portfolio={portfolio} onChange={onChange} />
          </>
        );
      case "skills":
        return (
          <>
            <SectionHeading title="Skills" description="Arrange floating skill badges, set exact X/Y positions, or drag them in the live section preview." />
            <SkillPositionEditor skills={portfolio.skills} onChange={onChange} />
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
            <div className="admin-grid two">
              <Field label="Projects heading" value={portfolio.site.projectsTitle} onChange={(value) => change("site", "projectsTitle", value)} />
              <Field label="Projects introduction" value={portfolio.site.projectsDescription} onChange={(value) => change("site", "projectsDescription", value)} />
              <Field label="GitHub button label" value={portfolio.site.githubButtonLabel} onChange={(value) => change("site", "githubButtonLabel", value)} />
              <Field label="GitHub button URL" value={portfolio.footer.github} onChange={(value) => change("footer", "github", value)} type="url" />
            </div>
            <ProjectEditor items={portfolio.projects} onChange={(value) => onChange((current) => ({ ...current, projects: value }))} />
            <SectionTextStyleEditor section="projects" element="heading" label="Projects heading" portfolio={portfolio} onChange={onChange} />
            <SectionTextStyleEditor section="projects" element="intro" label="Projects introduction" portfolio={portfolio} onChange={onChange} />
            <SectionTextStyleEditor section="projects" element="projectName" label="Project names" portfolio={portfolio} onChange={onChange} />
            <SectionTextStyleEditor section="projects" element="projectDescription" label="Project descriptions" portfolio={portfolio} onChange={onChange} />
            <SectionTextStyleEditor section="projects" element="projectTags" label="Project tags" portfolio={portfolio} onChange={onChange} />
            <SectionAppearanceEditor section="projects" label="Projects" portfolio={portfolio} onChange={onChange} />
          </>
        );
      case "certificates":
        return (
          <>
            <SectionHeading title="Certificates" description="Add certificates, upload their artwork and arrange the horizontally scrolling portfolio gallery." />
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
            <SectionTextStyleEditor section="certificates" element="heading" label="Certificate heading" portfolio={portfolio} onChange={onChange} />
            <SectionTextStyleEditor section="certificates" element="intro" label="Certificate introduction" portfolio={portfolio} onChange={onChange} />
            <SectionTextStyleEditor section="certificates" element="certificateName" label="Certificate names" portfolio={portfolio} onChange={onChange} />
            <SectionTextStyleEditor section="certificates" element="issuer" label="Issuing organizations" portfolio={portfolio} onChange={onChange} />
            <SectionAppearanceEditor section="certificates" label="Certificates" portfolio={portfolio} onChange={onChange} />
          </>
        );
      case "contact":
        return (
          <>
            <SectionHeading title="Contact" description="Edit the contact details, social destinations and contact form." />
            <div className="admin-grid two">
              <Field label="Contact form title" value={portfolio.contact.title} onChange={(value) => change("contact", "title", value)} />
              <Field label="Contact email" value={portfolio.contact.email} onChange={(value) => change("contact", "email", value)} type="email" />
              <Field label="Phone" value={portfolio.contact.phone} onChange={(value) => change("contact", "phone", value)} />
              <Field label="Location" value={portfolio.contact.location} onChange={(value) => change("contact", "location", value)} />
            </div>
            <SocialEditor items={portfolio.contact.socials} onChange={(value) => change("contact", "socials", value)} />
            <SectionTextStyleEditor section="contact" element="title" label="Contact form title" portfolio={portfolio} onChange={onChange} />
            <SectionTextStyleEditor section="contact" element="formFields" label="Contact form fields" portfolio={portfolio} onChange={onChange} />
            <SectionTextStyleEditor section="contact" element="status" label="Contact form status" portfolio={portfolio} onChange={onChange} />
            <SectionTextStyleEditor section="contact" element="socialLabel" label="Social link labels" portfolio={portfolio} onChange={onChange} />
            <SectionAppearanceEditor section="contact" label="Contact" portfolio={portfolio} onChange={onChange} />
          </>
        );
      case "footer":
        return (
          <>
            <SectionHeading title="Footer" description="Edit the closing portfolio section and footer contact details." />
            <div className="admin-grid two">
              <Field label="Footer name" value={portfolio.footer.name} onChange={(value) => change("footer", "name", value)} />
              <Field label="Footer role" value={portfolio.footer.role} onChange={(value) => change("footer", "role", value)} />
              <Field label="Footer location" value={portfolio.footer.location} onChange={(value) => change("footer", "location", value)} />
              <Field label="Footer email" value={portfolio.footer.email} onChange={(value) => change("footer", "email", value)} type="email" />
              <Field label="Footer phone" value={portfolio.footer.phone} onChange={(value) => change("footer", "phone", value)} />
              <Field label="Footer GitHub URL" value={portfolio.footer.github} onChange={(value) => change("footer", "github", value)} type="url" />
              <Field label="Footer quote" value={portfolio.footer.quote} onChange={(value) => change("footer", "quote", value)} />
              <Field label="Footer short bio" value={portfolio.footer.description} onChange={(value) => change("footer", "description", value)} />
            </div>
            <ImageField label="Footer portrait" value={portfolio.footer.portrait} defaultName="/media/images/ayo.png" onChange={(value) => change("footer", "portrait", value)} />
            <SectionTextStyleEditor section="footer" element="name" label="Footer name" portfolio={portfolio} onChange={onChange} />
            <SectionTextStyleEditor section="footer" element="role" label="Footer role" portfolio={portfolio} onChange={onChange} />
            <SectionTextStyleEditor section="footer" element="details" label="Footer contact details" portfolio={portfolio} onChange={onChange} />
            <SectionTextStyleEditor section="footer" element="quote" label="Footer quote" portfolio={portfolio} onChange={onChange} />
            <SectionTextStyleEditor section="footer" element="description" label="Footer description" portfolio={portfolio} onChange={onChange} />
            <SectionAppearanceEditor section="footer" label="Footer" portfolio={portfolio} onChange={onChange} />
          </>
        );
      case "navbar":
        return (
          <>
            <SectionHeading title="Navigation" description="Edit the navigation labels and preview the responsive website header." />
            <div className="admin-grid two">
              {Object.entries(portfolio.site.navLabels).map(([key, value]) => (
                <Field key={key} label={`${key.charAt(0).toUpperCase() + key.slice(1)} link label`} value={value} onChange={(next) => change("site", "navLabels", { ...portfolio.site.navLabels, [key]: next })} />
              ))}
            </div>
            <Field label="Resume button label" value={portfolio.resume.navLabel || "Resume"} onChange={(value) => change("resume", "navLabel", value)} />
            <SectionTextStyleEditor section="navbar" element="link" label="Navigation link labels" portfolio={portfolio} onChange={onChange} />
            <SectionAppearanceEditor section="navbar" label="Navigation" portfolio={portfolio} onChange={onChange} />
          </>
        );
      case "resume":
        return (
          <>
            <SectionHeading title="Resume" description="The resume page uses your portfolio details in a concise, ATS-friendly layout. Download PDF opens the browser's print-to-PDF dialog." />
            <Field label="Professional summary" value={portfolio.resume.summary} onChange={(value) => change("resume", "summary", value)} multiline />
            <ImageField label="Custom portfolio QR image (optional)" value={portfolio.resume.qrImage} defaultName="/media/images/portfolio-qr.png" onChange={(value) => change("resume", "qrImage", value)} />
            <small className="admin-qr-hint">A portfolio QR is generated automatically. Upload an image here only if you want to use your own QR artwork on the portfolio and resume.</small>
            <SectionTextStyleEditor section="resume" element="name" label="Resume name" portfolio={portfolio} onChange={onChange} />
            <SectionTextStyleEditor section="resume" element="sectionHeading" label="Resume section headings" portfolio={portfolio} onChange={onChange} />
            <SectionTextStyleEditor section="resume" element="body" label="Resume body text" portfolio={portfolio} onChange={onChange} />
            <SectionAppearanceEditor section="resume" label="Resume" portfolio={portfolio} onChange={onChange} />
          </>
        );
      case "design": {
        const changeThemeColor = (key, value) => change("site", "themeColors", { ...portfolio.site.themeColors, [key]: value });
        const changeMainBackground = (key, value) => onChange((current) => {
          const nextSite = { ...current.site, [key]: value };
          if (value && key === "backgroundImage") {
            nextSite.backgroundVideo = "";
            nextSite.backgroundColor = "";
          } else if (value && key === "backgroundVideo") {
            nextSite.backgroundImage = "";
            nextSite.backgroundColor = "";
          } else if (value && key === "backgroundColor") {
            nextSite.backgroundImage = "";
            nextSite.backgroundVideo = "";
          }
          return { ...current, site: nextSite };
        });
        return (
          <>
            <SectionHeading title="Brand & design" description="Set site-wide branding, themes, music, intro media and Rive animations." />
            <Field label="Website title" value={portfolio.site.title} onChange={(value) => change("site", "title", value)} />
            <div className="admin-grid two">
              <ImageField label="Light-mode logo" value={portfolio.site.logoLight} defaultName="/media/images/logo-light.png" onChange={(value) => change("site", "logoLight", value)} />
              <ImageField label="Dark-mode logo" value={portfolio.site.logoDark} defaultName="/media/images/logo-dark.png" onChange={(value) => change("site", "logoDark", value)} />
              <ImageField label="Website background image" value={portfolio.site.backgroundImage} defaultName="/media/images/site-background.png" onChange={(value) => changeMainBackground("backgroundImage", value)} />
              <VideoField label="Main background video" value={portfolio.site.backgroundVideo} defaultName="/media/videos/site-background.mp4" onChange={(value) => changeMainBackground("backgroundVideo", value)} hint="Choose whether this video plays normally or is scrubbed as you scroll." />
              <VideoField label="Intro video" value={portfolio.site.introVideo} defaultName="/media/videos/ayo.mp4" onChange={(value) => change("site", "introVideo", value)} />
              <AudioField label="Main theme background music" value={portfolio.site.backgroundMusic} defaultName="/media/audio/background-music.mp3" onChange={(value) => change("site", "backgroundMusic", value)} />
            </div>
            <label className="admin-field admin-color-field">
              <span>Main background color</span>
              <input type="color" value={portfolio.site.backgroundColor || "#ffffff"} onChange={(event) => changeMainBackground("backgroundColor", event.target.value)} />
              {portfolio.site.backgroundColor && <button type="button" className="admin-text-button" onClick={() => changeMainBackground("backgroundColor", "")}>Clear background color</button>}
            </label>
            <label className="admin-field admin-opacity-field">
              <span>Main background color opacity: {portfolio.site.backgroundColorOpacity ?? 100}%</span>
              <input type="range" min="0" max="100" step="1" value={portfolio.site.backgroundColorOpacity ?? 100} onChange={(event) => change("site", "backgroundColorOpacity", Number(event.target.value))} />
              <input aria-label="Main background color opacity percentage" type="number" min="0" max="100" value={portfolio.site.backgroundColorOpacity ?? 100} onChange={(event) => change("site", "backgroundColorOpacity", Math.min(100, Math.max(0, Number(event.target.value) || 0)))} />
              <small>Backgrounds are exclusive: setting an image, video, or color clears the other two.</small>
            </label>
            <label className="admin-checkbox"><input type="checkbox" checked={Boolean(portfolio.site.introVideoSound)} onChange={(event) => change("site", "introVideoSound", event.target.checked)} /> Allow intro video sound (visitors can also enable it on the intro screen)</label>
            <label className="admin-field admin-opacity-field">
              <span>Main background video opacity: {Math.round((Number(portfolio.site.backgroundVideoOpacity) || 0) * 100)}%</span>
              <input type="range" min="0" max="0.65" step="0.05" value={portfolio.site.backgroundVideoOpacity ?? 0.18} onChange={(event) => change("site", "backgroundVideoOpacity", Number(event.target.value))} />
              <input aria-label="Main background video opacity percentage" type="number" min="0" max="65" value={Math.round((Number(portfolio.site.backgroundVideoOpacity) || 0) * 100)} onChange={(event) => change("site", "backgroundVideoOpacity", Math.min(0.65, Math.max(0, Number(event.target.value) || 0) / 100))} />
            </label>
            <label className="admin-checkbox">
              <input type="checkbox" checked={portfolio.site.backgroundVideoScroll !== false} onChange={(event) => change("site", "backgroundVideoScroll", event.target.checked)} />
              Scrub background video with page scrolling
            </label>
            <small className="admin-media-hint">When enabled, scrolling forward or backward scrubs through the video. Turn it off to play the video normally on a loop.</small>
            <label className="admin-field admin-opacity-field">
              <span>Background video scroll speed: {(Number(portfolio.site.backgroundVideoSpeed) || 1).toFixed(2)}×</span>
              <input type="range" min="0.25" max="3" step="0.05" value={portfolio.site.backgroundVideoSpeed ?? 1} onChange={(event) => change("site", "backgroundVideoSpeed", Number(event.target.value))} />
              <small>Adjust how quickly the video advances as you scroll; the full clip still spans the page.</small>
            </label>
            <div className="admin-divider" />
            <SectionHeading title="Dashboard appearance" description="Choose the dashboard color theme and accent. These settings only affect the control room." />
            <div className="admin-grid two">
              <label className="admin-field">
                <span>Dashboard theme</span>
                <select value={portfolio.site.dashboardTheme} onChange={(event) => change("site", "dashboardTheme", event.target.value)}>
                  <option value="light">Light</option>
                  <option value="dark">Dark</option>
                </select>
              </label>
              <Field label="Dashboard accent color" type="color" value={portfolio.site.dashboardAccent} onChange={(value) => change("site", "dashboardAccent", value)} />
            </div>
            <div className="admin-divider" />
            <SectionHeading title="Component colors" description="Change shared text, surface and border colors for both themes. Accent colors control buttons and highlights." />
            <div className="admin-grid two">
              {Object.entries({
                textLight: "Light theme text",
                textDark: "Dark theme text",
                mutedLight: "Light theme secondary text",
                mutedDark: "Dark theme secondary text",
                surfaceLight: "Light theme panel color",
                surfaceDark: "Dark theme panel color",
                borderLight: "Light theme border",
                borderDark: "Dark theme border",
              }).map(([key, label]) => (
                <Field key={key} label={label} type="color" value={portfolio.site.themeColors[key]} onChange={(value) => changeThemeColor(key, value)} />
              ))}
            </div>
            <div className="admin-divider" />
            <SectionHeading title="Rive animations" description="Upload Rive files into public/media/rive/ or enter a public path." />
            <div className="admin-grid two">
              <RiveField label="Skills Rive file" value={portfolio.site.skillRive} defaultName="/media/rive/parallax_hero.riv" onChange={(value) => change("site", "skillRive", value)} />
              <Field label="Skills state machine" value={portfolio.site.skillRiveStateMachine} onChange={(value) => change("site", "skillRiveStateMachine", value)} />
              <RiveField label="Contact Rive file" value={portfolio.site.contactRive} defaultName="/media/rive/contact.riv" onChange={(value) => change("site", "contactRive", value)} />
              <Field label="Contact state machine" value={portfolio.site.contactRiveStateMachine} onChange={(value) => change("site", "contactRiveStateMachine", value)} />
              <RiveField label="Dark/light theme switch Rive file" value={portfolio.site.themeSwitchRive} defaultName="/media/rive/dark_mode_lamp_switch.riv" onChange={(value) => change("site", "themeSwitchRive", value)} />
              <Field label="Theme switch state machine" value={portfolio.site.themeSwitchStateMachine} onChange={(value) => change("site", "themeSwitchStateMachine", value)} />
            </div>
            <div className="admin-grid two">
              <AccentPicker label="Light theme accent" value={portfolio.site.accentLight} onChange={(value) => change("site", "accentLight", value)} />
              <AccentPicker label="Dark theme accent" value={portfolio.site.accentDark} onChange={(value) => change("site", "accentDark", value)} />
            </div>
            <small className="admin-theme-hint">Choose each theme color independently. The defaults are green for light mode and purple for dark mode.</small>
            <label className="admin-checkbox"><input type="checkbox" checked={Boolean(portfolio.site.showIntro)} onChange={(event) => change("site", "showIntro", event.target.checked)} /> Play the intro video on page load</label>
          </>
        );
      }
      case "publishing":
        return (
          <>
            <SectionHeading title="GitHub publishing" description="Publish the portfolio, uploaded media files and your custom commit message to the selected branch." />
            {!connected ? (
              <form className="admin-publish-form" onSubmit={connect}>
                <p className="admin-security-note"><ShieldCheck size={18} /> Your token is used only in this browser session and is never written to the portfolio file.</p>
                <div className="admin-grid two">
                  <Field label="GitHub owner" value={credentials.owner} onChange={(value) => setCredentials({ ...credentials, owner: value })} />
                  <Field label="Repository" value={credentials.repo} onChange={(value) => setCredentials({ ...credentials, repo: value })} />
                  <Field label="Branch" value={credentials.branch} onChange={(value) => setCredentials({ ...credentials, branch: value })} />
                  <Field label="Fine-grained GitHub token" value={token} onChange={setToken} type="password" hint="Create a token with Contents: Read and write for this repository only." />
                </div>
                <button className="admin-primary-button" disabled={busy || !token.trim()}>{busy ? "Connecting..." : "Connect GitHub"}</button>
                <a className="admin-help-link" href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noreferrer">Create a GitHub token <ExternalLink size={14} /></a>
              </form>
            ) : (
              <div className="admin-publish-card">
                <span className="admin-status-dot" />
                <div><strong>{credentials.owner}/{credentials.repo}</strong><p>Branch: {credentials.branch} · File: public/portfolio.json</p></div>
                <button className="admin-secondary-button" onClick={signOut}>Sign out</button>
                <Field label="Commit comment" value={commitMessage} onChange={setCommitMessage} hint="This message is used for the published portfolio and media commits." />
                <button className="admin-primary-button" disabled={busy} onClick={publish}><Send size={16} /> {busy ? "Publishing..." : "Publish changes"}</button>
              </div>
            )}
            <div className="admin-info-card">
              <strong>What happens when you publish?</strong>
              <p>Media uploads are committed into public/media/images, videos, audio or rive, then portfolio.json is committed with those public paths. Each file is a GitHub commit; your hosting provider deploys them after publishing completes.</p>
            </div>
          </>
        );
      default:
        return (
          <>
            <SectionHeading title={`Welcome, ${portfolio.hero.name}`} description="Manage your portfolio content from one place. Changes are saved as a draft in this browser as you edit." />
            <div className="admin-stat-grid">
              <StatCard label="Projects" value={portfolio.projects.length} icon={BriefcaseBusiness} />
              <StatCard label="Skills" value={portfolio.skills.length} icon={Wrench} />
              <StatCard label="Certificates" value={portfolio.certificates.length} icon={Award} />
              <StatCard label="Education entries" value={portfolio.about.education.length} icon={GraduationCap} />
              <StatCard label="Social links" value={portfolio.contact.socials.length} icon={LinkIcon} />
            </div>
            <div className="admin-info-card">
              <strong>{hasLocalDraft ? "Your draft is saved on this device" : "Start editing your portfolio"}</strong>
              <p>Use Preview to see the portfolio with your edits. To make changes appear for visitors on your hosted website, connect GitHub and publish the JSON file.</p>
              <button className="admin-secondary-button" onClick={onClose}><ArrowLeft size={16} /> Back to portfolio</button>
            </div>
            <button className="admin-danger-button" onClick={() => { if (window.confirm("Reset this browser's draft to the original portfolio content?")) onChange(defaultPortfolio); }}>Reset content to defaults</button>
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
          <p>Sign in with a repository-scoped GitHub token to open your dashboard and publish website updates.</p>
          <form onSubmit={connect}>
            <Field label="GitHub owner" value={credentials.owner} onChange={(value) => setCredentials({ ...credentials, owner: value })} />
            <Field label="Repository" value={credentials.repo} onChange={(value) => setCredentials({ ...credentials, repo: value })} />
            <Field label="Branch" value={credentials.branch} onChange={(value) => setCredentials({ ...credentials, branch: value })} />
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
      style={{ "--admin-accent": portfolio.site.dashboardAccent }}
    >
      <aside className="admin-sidebar">
        <div className="admin-brand"><div className="admin-brand-mark">P</div><div><strong>Portfolio</strong><small>CONTROL ROOM</small></div></div>
        <div className="admin-sidebar-label">WORKSPACE</div>
        <nav aria-label="Dashboard sections">
          {sections.map(({ id, label, icon: Icon }) => (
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
        </nav>
        <div className="admin-sidebar-bottom">
          <span className="admin-draft-label"><span className="admin-status-dot" /> {hasLocalDraft ? "Draft saved locally" : "No local draft yet"}</span>
          <button onClick={signOut}><LogOut size={17} /> Sign out</button>
          <button onClick={onClose}><ArrowLeft size={17} /> Back to website</button>
        </div>
      </aside>
      <section className="admin-main">
        <header className="admin-topbar">
          <div><span className="admin-breadcrumb">Dashboard /</span><strong>{currentLabel}</strong></div>
          <div className="admin-top-actions">
            <button className="admin-quiet-button" onClick={onClose}>Preview website <ExternalLink size={14} /></button>
            <button className="admin-primary-button compact" onClick={exportJson}><Save size={16} /> Export JSON</button>
          </div>
        </header>
        <div className="admin-content">
          {draftError && <p className="admin-message error">{draftError}</p>}
          {error && <p className="admin-message error">{error}</p>}
          {notice && <p className="admin-message success"><Check size={16} />{notice}</p>}
          {renderSection()}
        </div>
        {activeSection !== "publishing" && (
          <footer className="admin-save-bar">
            <span><span className="admin-status-dot" /> {hasLocalDraft ? "Draft saved automatically on this device" : "Changes will save on this device as you edit"}</span>
            <button className="admin-primary-button compact" onClick={() => { setActiveSection("publishing"); setNotice(""); }}><CloudUpload size={16} /> Publish website</button>
          </footer>
        )}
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
