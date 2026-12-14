export const myTemplateConfig = {
  name: "My Template",
  description: "A clean one-column layout.",
  features: {
    picture: true,
    socialLinks: { max: 3 },   // links beyond this are dropped
    skills: { max: 8 },
  },
  defaultFont: "Helvetica",
  hiddenSections: ["Certifications"],
  demoData: {                  // what "sample data" fills in
    "First-Name": "Adam",
    "Last-Name": "Elmi",
    "Title": "Full-Stack Developer",
  },
  defaults: {                  // shown while a field is empty
    profile: { firstName: "First Name" },
    titles: { experience: "EXPERIENCE" },
    experience: { position: "Job Title", company: "Company Name" },
  },
};
