# Quick CV

A free CV builder that runs in your browser. Pick a template, fill in your details, watch the PDF update as you type, and download it.

No account, no server. Your data stays on your device.

## Features

- Sections for profile, education, experience, skills, projects, languages, awards and certifications
- Live PDF preview
- Bold, italic, color and size for any text
- A4 or Letter pages, and a choice of fonts
- Demo data to try a template quickly
- Three templates: Basic CV, Modern Sidebar and Classic Serif

## Templates are written in ArcMoon

[ArcMoon](https://adam-elmi.github.io/ArcMoon-Site/docs/) is a template language for web pages. You write `.arcm` files and ArcMoon builds them into plain HTML.

Every CV layout in Quick CV is an ArcMoon template. Your details arrive as plain lists, and each part of the CV is a loop.

## Add your own template

The steps are in the app, on the **Docs** page (`/docs`). In short:

1. Fork and clone this repo.
2. Add a folder in `src/Templates/` with a layout (`.arcm`) and a `config.ts`.
3. Register it in `src/Templates/index.ts`.
4. Open a pull request.

## Run it locally

```bash
npm install
npm run dev
```

Build for production with `npm run build`.

## Built with

React, TypeScript, Vite, Tailwind CSS, ArcMoon, and react-pdf for the PDF.

## License

MIT
