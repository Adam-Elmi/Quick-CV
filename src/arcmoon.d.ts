declare module "arcmoon" {
  export interface ArcMoonOptions {
    src?: string;
    filename?: string;
    files?: Record<string, string>;
    baseUrl?: string;
    props?: Record<string, unknown>;
    env?: Record<string, string>;
    timeout?: number;
    removeComments?: boolean;
    onWarning?: (warning: { source: string; position: unknown; message: string }) => void;
  }
  export default class ArcMoon {
    constructor(options: ArcMoonOptions);
    compile(): Promise<string>;
    render(): Promise<DocumentFragment>;
  }
}

// Pages compiled to static HTML at build time by vite-plugin-arcmoon.ts
declare module "*.arcm?html" {
  const html: string;
  export default html;
}
