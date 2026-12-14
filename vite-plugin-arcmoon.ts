import { readdirSync, statSync } from "node:fs";
import path from "node:path";
import type { Plugin } from "vite";
import ArcMoon from "arcmoon";

/**
 * Compiles `*.arcm?html` imports to static HTML at build time.
 *
 *   import html from "./Contributing.arcm?html";   // a string of HTML
 *
 * The page's `${ }$` code runs here, in Node, once per build (e.g. to highlight code
 * with arcmoon-highlight), so none of it ships to the browser. Every file in the page's
 * folder is watched, so editing a component or a code sample reloads the page.
 */
export default function arcmoonStatic(): Plugin {
  let root = process.cwd();

  const filesIn = (dir: string): string[] =>
    readdirSync(dir).flatMap(name => {
      const full = path.join(dir, name);
      return statSync(full).isDirectory() ? filesIn(full) : [full];
    });

  return {
    name: "arcmoon-static",
    configResolved(config) {
      root = config.root;
    },
    async load(id) {
      const [file, query] = id.split("?");
      if (query !== "html" || !file.endsWith(".arcm")) return null;

      for (const f of filesIn(path.dirname(file))) this.addWatchFile(f);

      const warnings: string[] = [];
      const html = await new ArcMoon({
        filename: file,
        cwd: root,
        timeout: 20000,
        onWarning: (w: { message: string }) => warnings.push(w.message),
      } as any).compile();
      for (const w of warnings) this.warn(w);

      return `export default ${JSON.stringify(html)};`;
    },
  };
}
