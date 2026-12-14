import ArcMoon from "arcmoon";
import type { TemplateConfig, TemplateDefaults } from "./cvDataStore";

// ArcMoon "files in memory": templates and their section components are registered
// here by path, so `[import = ... ]` works in the browser without a disk.
const virtualFiles: Record<string, string> = {};

export const registerVirtualModule = (path: string, src: string) => {
  virtualFiles[path] = src;
};

const escapeHTML = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// getCVData wraps styled fields as <span style="...">value</span>. ArcMoon escapes every
// value, so a styled field is passed as { raw } instead: the style is kept, and the user's
// text is escaped here (never trusted as HTML).
const STYLED = /^<span style="([^"]*)">([\s\S]*)<\/span>$/;

const rich = (value: unknown): string | { raw: string } => {
  const text = typeof value === "string" ? value : "";
  const m = STYLED.exec(text);
  if (!m) return text;
  return { raw: `<span style="${escapeHTML(m[1])}">${escapeHTML(m[2])}</span>` };
};

const isEmpty = (v: unknown) => v === "" || v === undefined || v === null;

/** A field with the template's fallback applied when it is empty. */
const field = (value: unknown, fallback = "") => {
  const v = rich(value);
  return isEmpty(v) ? fallback : v;
};

/** Maps one stored entry onto its keys, filling each empty key from the template defaults. */
const entry = (source: any, keys: Record<string, string>, defaults: Record<string, string> = {}) => {
  const out: Record<string, any> = {};
  for (const [outKey, srcKey] of Object.entries(keys)) {
    out[outKey] = field(source?.[srcKey], defaults[outKey] ?? "");
  }
  return out;
};

/** A list of entries. An empty list shows one placeholder entry so the template still previews. */
const list = (items: any[] | undefined, keys: Record<string, string>, defaults?: Record<string, string>, max?: number) => {
  const source = items && items.length ? items : [{}];
  return (max ? source.slice(0, max) : source).map(item => entry(item, keys, defaults));
};

const LAZY_PIXEL =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg==";

/**
 * Turns the stored CV data into the props a template reads with ArcMoon.props().
 * Lists stay lists: templates loop over them with [for-each], so there are no entry limits.
 *
 * @param lazyImage - Use a 1x1 pixel instead of the real picture to keep the compile light.
 */
export const prepareProps = (data: any, config?: Partial<TemplateConfig>, lazyImage = false) => {
  const d: TemplateDefaults = config?.defaults ?? {};
  const p = data.profile ?? {};
  const t = d.titles ?? {};

  const picture = lazyImage ? LAZY_PIXEL : p.picture || d.picture || "";

  return {
    picture,
    profile: {
      firstName: field(p.firstName, d.profile?.firstName),
      lastName: field(p.lastName, d.profile?.lastName),
      title: field(p.title, d.profile?.title),
      email: field(p.email1, d.profile?.email),
      phone: field(p.phone1, d.profile?.phone),
      // Optional fields: empty when the user left them blank, so a template can skip them
      email2: field(p.email2),
      phone2: field(p.phone2),
      street1: field(p.street1),
      street2: field(p.street2),
      city: field(p.city, d.profile?.city),
      country: field(p.country, d.profile?.country),
      summary: field(p.summary),
      sectionTitle: field(p.sectionTitle, d.profile?.sectionTitle),
    },
    titles: {
      education: field(data.educationTitle, t.education),
      experience: field(data.experienceTitle, t.experience),
      skills: field(data.skillsTitle, t.skills),
      projects: field(data.projectsTitle, t.projects),
      languages: field(data.languagesTitle, t.languages),
      awards: field(data.awardsTitle, t.awards),
      certifications: field(data.certificationsTitle, t.certifications),
    },
    links: list(
      p.links?.length ? p.links.filter((l: any) => l.value) : [],
      { url: "value" },
      { url: d.link ?? "" },
      config?.features?.socialLinks?.max
    ),
    experience: list(
      data.experience,
      { position: "position", company: "company", city: "city", start: "startDate", end: "endDate", description: "responsibilities" },
      d.experience
    ),
    education: list(
      data.education,
      { school: "school", degree: "degree", city: "city", start: "startDate", end: "endDate", description: "description" },
      d.education
    ),
    skills: list(data.skills, { name: "name" }, d.skills, config?.features?.skills?.max),
    projects: list(
      data.projects,
      { name: "name", tech: "techStack", link: "link", description: "description" },
      d.projects
    ),
    languages: list(data.languages, { name: "language", level: "proficiency" }, d.languages),
    awards: list(
      data.awards,
      { name: "name", org: "organization", date: "date", description: "description" },
      d.awards
    ),
    certifications: list(
      data.certifications,
      { name: "name", issuer: "issuer", issueDate: "issueDate", expiryDate: "expiryDate", id: "credentialId", url: "credentialUrl" },
      d.certifications
    ),
  };
};

/**
 * Compiles a CV template with the user's data and returns an HTML fragment
 * (a <style> block followed by the page body).
 *
 * @param filename - Path of the template inside the virtual files, e.g. "/templates/basic-cv/basic_cv.arcm"
 */
export const transpileCV = async (
  templateSrc: string,
  data: any,
  config?: Partial<TemplateConfig>,
  lazyImage = false,
  filename = "/anonymous.arcm"
) => {
  if (!templateSrc) return "";
  return await new ArcMoon({
    src: templateSrc,
    filename,
    files: virtualFiles,
    props: prepareProps(data, config, lazyImage),
  }).compile();
};
