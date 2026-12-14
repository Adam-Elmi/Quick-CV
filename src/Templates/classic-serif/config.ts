import { demoData } from "../demoData";
import { placeholderDefaults } from "../defaults";

export const classicSerifConfig = {
  name: "Classic Serif",
  description: "A traditional single-column layout in a serif font, with dates in a left column. No photo, so recruiting software reads it easily.",
  features: {
    picture: false,
    socialLinks: {
      max: 4
    },
    skills: {
      max: 12
    }
  },
  requiredFields: ["First-Name", "Last-Name", "Email-1"],
  // This layout has no heading above the contact details
  hiddenFields: ["Section-Title-Profile"],
  defaultFont: "Times-Roman",
  demoData,
  defaults: placeholderDefaults,
};
