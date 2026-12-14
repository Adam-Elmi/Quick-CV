import { transpileCV } from "../Utilities/arcmoonRenderer";
import { myTemplateConfig } from "./my-template/config";
import my_template_src from "./my-template/my_template.arcm?raw";

export const TEMPLATES = [
  // ... existing templates
  {
    id: "my-template",
    name: myTemplateConfig.name,
    description: myTemplateConfig.description,
    tags: ["custom"],
    config: myTemplateConfig,
    builder: async (data, isLazy = false) =>
      transpileCV(my_template_src, data, myTemplateConfig, isLazy,
        "/templates/my-template/my_template.arcm"),
  },
];
