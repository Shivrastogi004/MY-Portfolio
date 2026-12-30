# Shiv Rastogi: portfolio

**[Open the site](https://my-portfolio-six-pi-37.vercel.app)**

A full-screen 3D story. A 3D version of me walks visitors through my career and work, chapter by chapter. In the last chapter you point at anything and he walks over and explains it.

## How it is made

- **The character** is built entirely in code with Three.js, with no model files. His face is painted on a canvas, so he can blink, talk and look at the pointer.
- **Each chapter** has its own animation, and a halftone wipe drawn in a shader links them.
- **Accessible:** it works with keyboard, touch and reduced motion, and the text still shows without WebGL.

| Path | What it is |
|:--|:--|
| [`index.html`](index.html), [`story/`](story) | The 3D story |
| [`classic.html`](classic.html), [`components/`](components) | My earlier React and Framer Motion portfolio, live at [/classic.html](https://my-portfolio-six-pi-37.vercel.app/classic.html) |

## Run it

```bash
git clone https://github.com/Shivrastogi004/MY-Portfolio.git
cd MY-Portfolio
npm install
npm run dev
```

Three.js is MIT licensed and the Archivo font uses the SIL Open Font License.
