# Sanjeevani Family Clinic — Public Website

A responsive, multilingual, accessible public-facing clinic website built with React, TypeScript, and Tailwind CSS.

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL in your browser. To build for production:

```bash
npm run build
npm run preview
```

> This code was authored in a sandboxed environment without internet access, so dependencies could not be
> installed or the build verified here. Please run `npm install` followed by `npm run dev` / `npm run build`
> on your machine to install packages and confirm everything compiles. The code follows standard
> Vite + React + TypeScript + Tailwind conventions throughout.

## Pages

- `/` — Home (Hero, Doctor Intro, Why Choose Us, Services Overview, Appointment CTA, Testimonials, Gallery,
  Working Hours, Contact Info, Google Map, Footer)
- `/about-doctor` — About Doctor
- `/services` — Services
- `/contact` — Contact Us
- `/book-appointment` — Book Appointment
- `/patient-login` — Patient Login (placeholder, non-functional auth)
- `/privacy-policy` — Privacy Policy
- `/terms-and-conditions` — Terms & Conditions

## Features

- **Multi-language**: English (default), Hindi, Marathi — switch via the header dropdown. Preference is saved
  in `localStorage`.
- **Accessibility**: text size +/- (4 steps, saved), light/dark mode toggle (saved), visible focus states,
  `prefers-reduced-motion` respected.
- **Smart phone numbers**: tapping a phone number opens the dialer on mobile; on desktop it copies the number
  and shows a toast notification instead.
- **Google Maps**: embedded iframe plus a "Get Directions" button that opens Google Maps directions in a new tab.
- **Doctor profile card** and **clinic info card** components are reusable across the Home, About Doctor, and
  Contact pages and use clearly-labelled placeholder data in `src/types/clinic.ts` — update that file with the
  clinic's real details before launch.

## Project structure

```
src/
  components/      Reusable UI building blocks (Header, Footer, cards, sections, etc.)
  context/         React context providers: language, theme, accessibility, toast
  i18n/            Translation strings for en / hi / mr
  pages/           One file per route
  types/           Shared TypeScript types + placeholder clinic/doctor data
```

## Notes

- All placeholder content (doctor details, clinic address, phone, email, testimonials, gallery images) lives in
  `src/types/clinic.ts` and `src/i18n/translations.ts` — replace before going live.
- The "Patient Login" and "Book Appointment" forms are front-end only; wire them up to a real backend/API before
  production use.
- Gallery and hero images are placeholder stock photos from Unsplash; replace with real clinic photography.
