import { demoData } from "../demoData";
import { placeholderDefaults } from "../defaults";

export const basicCvConfig = {
  name: "Basic CV",
  description: "A clean single-column layout. Optional photo, dates on the right, skills as tags.",
  features: {
    picture: true,
    socialLinks: {
      max: 4
    },
    skills: {
      max: 15
    }
  },
  requiredFields: ["First-Name", "Last-Name", "Email-1", "picture"],
  defaultFont: "Helvetica",
  // This layout has no heading above the contact details
  hiddenFields: ["Section-Title-Profile"],
  demoData,
  defaults: placeholderDefaults,
};
