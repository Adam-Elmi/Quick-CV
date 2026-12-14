import { useRef } from "react";
import html from "./contributing/Contributing.arcm?html";

// The section is static HTML built from ArcMoon at build time (see vite-plugin-arcmoon.ts).
// Only the copy buttons need code, so one click handler covers all of them.
export default function Contributing() {
  const resetTimer = useRef<number>();

  const onClick = async (e: React.MouseEvent<HTMLDivElement>) => {
    const button = (e.target as HTMLElement).closest<HTMLButtonElement>("button[data-copy]");
    const code = button?.closest("figure")?.querySelector("pre");
    if (!button || !code) return;
    try {
      await navigator.clipboard.writeText(code.innerText.replace(/\s+$/, ""));
      button.textContent = "Copied";
    } catch {
      button.textContent = "Failed";
    }
    window.clearTimeout(resetTimer.current);
    resetTimer.current = window.setTimeout(() => { button.textContent = "Copy"; }, 1500);
  };

  return <div onClick={onClick} dangerouslySetInnerHTML={{ __html: html }} />;
}
