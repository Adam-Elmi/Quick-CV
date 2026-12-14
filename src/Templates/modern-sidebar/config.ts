import { demoData } from "../demoData";
import { placeholderDefaults } from "../defaults";

export const modernSidebarConfig = {
  name: "Modern Sidebar",
  description: "A two-column layout with a dark sidebar for contact, skills and languages.",
  features: {
    picture: true,
    socialLinks: {
      max: 4
    },
    skills: {
      max: 12
    }
  },
  requiredFields: ["First-Name", "Last-Name", "Email-1", "Title"],
  defaultFont: "Helvetica",
  demoData,
  defaults: { ...placeholderDefaults, profile: { ...placeholderDefaults.profile, sectionTitle: "CONTACT" } },
};
