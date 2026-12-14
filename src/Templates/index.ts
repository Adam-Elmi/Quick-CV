import { transpileCV, registerVirtualModule } from "../Utilities/arcmoonRenderer";
import { Font } from "@react-pdf/renderer";
import { FONTS } from "../Utilities/fonts";
import { TemplateConfig } from "../Utilities/cvDataStore";
import basic_cv_src from "./basic-cv/basic_cv.arcm?raw";
import modern_sidebar_src from "./modern-sidebar/modern_sidebar.arcm?raw";
import classic_serif_src from "./classic-serif/classic_serif.arcm?raw";
import { basicCvConfig } from "./basic-cv/config";
import { modernSidebarConfig } from "./modern-sidebar/config";
import { classicSerifConfig } from "./classic-serif/config";

// Every file in a template's sections/ folder, and in shared/, is registered by its path, so a
// layout can load it with [import = Name: "./sections/name.arcm" !] (or "../shared/If.arcm").
// No list to keep up to date.
const componentFiles = import.meta.glob(["./*/sections/**/*.arcm", "./shared/**/*.arcm"], { query: "?raw", import: "default", eager: true }) as Record<string, string>;
for (const [path, src] of Object.entries(componentFiles)) {
    registerVirtualModule("/templates/" + path.slice(2), src);
}

// Register web fonts from the central FONTS list (built-ins like Helvetica need no registration)
const _registeredFonts = new Set<string>();
FONTS.forEach(font => {
    if (font.src && !_registeredFonts.has(font.family)) {
        Font.register({ family: font.family, src: font.src });
        _registeredFonts.add(font.family);
    }
});


export interface Template {
    id: string;
    name: string;
    description: string;
    tags: string[];
    builder: (data: any, isLazy?: boolean) => Promise<string>;
    config: TemplateConfig;
}

export const TEMPLATES: Template[] = [
    {
        id: "basic",
        name: "Basic CV",
        description: basicCvConfig.description,
        tags: ["basic", "simple", "clean", "photo"],
        builder: async (data: any, isLazy: boolean = false) => {
            return await transpileCV(basic_cv_src, data, basicCvConfig, isLazy, "/templates/basic-cv/basic_cv.arcm");
        },
        config: basicCvConfig
    },
    {
        id: "modern-sidebar",
        name: "Modern Sidebar",
        description: modernSidebarConfig.description,
        tags: ["modern", "sidebar", "photo", "two-column"],
        builder: async (data: any, isLazy: boolean = false) => {
            return await transpileCV(modern_sidebar_src, data, modernSidebarConfig, isLazy, "/templates/modern-sidebar/modern_sidebar.arcm");
        },
        config: modernSidebarConfig
    },
    {
        id: "classic-serif",
        name: "Classic Serif",
        description: classicSerifConfig.description,
        tags: ["classic", "serif", "ats", "simple"],
        builder: async (data: any, isLazy: boolean = false) => {
            return await transpileCV(classic_serif_src, data, classicSerifConfig, isLazy, "/templates/classic-serif/classic_serif.arcm");
        },
        config: classicSerifConfig
    }
];
