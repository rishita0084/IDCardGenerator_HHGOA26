# HH Goa 2026 Frame + ID Card Generator

**Merge-a-Rita selection project**

A polished web tool that turns uploaded photos into branded HH Goa 2026 graphics ready to download and share on X.

## What it does

- Supports both **Format A: PFP Frame** and **Format B: Builder ID Card**
- Upload a photo and see a branded HH Goa 2026 graphic instantly
- Handles portrait, landscape, and off-center photos with in-app positioning
- Supports **JPG, PNG, WEBP, and iPhone HEIC** uploads
- Generates a downloadable **PNG image file**
- Opens X with a pre-filled caption and hashtag `#FrameInGoa`
- Works cleanly on mobile with a responsive interface

## Key features

- **PFP frame mode**: wraps the uploaded photo in a custom Hacker House Goa 2026 profile frame
- **Builder ID card mode**: includes photo, name, stack/role, builder title, and a stylish event badge layout
- **Dark/light mode toggle** for better visual customization
- **Theme + trim controls** for more personalized frame styling
- **Card back + flip effect** in ID mode, with a generated manifest on the reverse side
- **Drag-to-reposition photo** so users can adjust image placement inside the frame

## Why this project stands out

- Extra polish beyond the base requirements: theme customization, dark/light mode, flip animation, and fine-grained photo positioning
- Strong event identity with custom HH Goa visual styling rather than a generic badge design
- Fast, one-pass experience from upload to share without login or gating

## Technology stack

- React + TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- Canvas rendering for final image generation
- Dynamic HEIC support via `heic2any`

## Getting started

```bash
npm install
npm run dev
```

Then open the local development URL shown by Vite.

## Team

**Merge-a-Rita**

## Notes

- The tool is built to generate real PNG downloads, not just on-screen visuals
- The X share action opens a pre-filled post caption so users can publish quickly
- The interface is intentionally compact and mobile-friendly for fast event-driven sharing
