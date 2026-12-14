import type { TemplateDefaults } from "../Utilities/cvDataStore";

// Text shown while a field is empty. A template can spread this and change what it needs:
//   defaults: { ...placeholderDefaults, titles: { ...placeholderDefaults.titles, skills: "TOOLS" } }
export const placeholderDefaults: TemplateDefaults = {
  link: "https://your-link.com",
  profile: {
    firstName: "First Name",
    lastName:  "Last Name",
    title:     "Your Professional Title",
    email:     "email@example.com",
    phone:     "+1 234 567 890",
    city:      "City",
    country:   "Country",
  },
  titles: {
    education:      "EDUCATION",
    experience:     "EXPERIENCE",
    skills:         "SKILLS",
    projects:       "PROJECTS",
    languages:      "LANGUAGES",
    awards:         "AWARDS",
    certifications: "CERTIFICATIONS",
  },
  education:      { school: "University Name", degree: "Degree / Field of Study", city: "City", start: "Start Year", end: "End Year" },
  experience:     { position: "Job Title", company: "Company Name", city: "City", start: "Start Year", end: "End Year" },
  skills:         { name: "Skill" },
  projects:       { name: "Project Name", tech: "Tech Stack", link: "Project Link", description: "Brief description of the project" },
  languages:      { name: "Language", level: "Proficiency Level" },
  awards:         { name: "Award Name", org: "Issuing Organization", date: "Date Received" },
  certifications: { name: "Certification Name", issuer: "Issuing Organization", issueDate: "Issue Date", expiryDate: "Expiry Date" },
};
