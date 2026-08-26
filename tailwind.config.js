/** @type {import('tailwindcss').Config} */

/**
 * ESTO 2026 brand tokens — the single source of truth for colour and type.
 *
 * Every value here comes from `assets-source/ESTO26_BrandGuidelines.pdf` or
 * the client's own PowerPoint theme. A hex value written anywhere else in this
 * repo is a bug: change it here and the whole deck follows.
 */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        /**
         * Both ESTO typefaces are licensed and are NOT on Google Fonts, so each
         * stack names the real face first and a close free stand-in second.
         * Drop licensed .woff2 files into `public/esto/fonts/` and declare them
         * in `src/index.css` — nothing else has to change.
         *
         * Citrus Gothic Solid → headers and titles ONLY (brand guide, p.7).
         * Gotham → everything else. Book is body copy; Medium/Bold/Black carry
         * emphasis. Weight, never underlines or drop shadows.
         */
        citrus: ['"Citrus Gothic Solid"', 'Gabarito', '"Arial Rounded MT Bold"', 'sans-serif'],
        gotham: ['Gotham', 'Montserrat', 'Helvetica', 'Arial', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        esto: {
          /* PRIMARY — backgrounds, headlines, key graphics, signage */
          sky: '#00AEEF', // PMS 2995
          capitol: '#3256A6', // PMS 7687
          /* PRIMARY / WEB — nav, footers, text-heavy areas, overlays */
          navy: '#003055', // UST Brand Dark Blue, PMS 2965
          /* ACCENT — highlights, callouts, buttons, secondary graphics */
          coral: '#E64A34', // PMS 7417
          red: '#C02A22', // Liberty Red, PMS 1795
          /* Balance and breathing room */
          white: '#FFFFFF',
          /* Neutral fill, taken from the client's own PowerPoint theme
             (accent5). The only non-guideline colour in the system. */
          mist: '#EAEAEA',
        },
        /**
         * MMGY orange — the agency's own brand, not ESTO's.
         *
         * It is deliberately outside the `esto` scale so it can never be picked
         * up by `tone()` and land on a slide by accident. It is legal on the
         * website, which is MMGY's house; on the deck the agency mark is drawn
         * monochrome in the slide's ink instead, because this close to ESTO's
         * coral (#E64A34) and Liberty Red (#C02A22) it reads as a third red
         * that does not match either.
         */
        mmgy: {
          /* The real mark. Logo only. */
          DEFAULT: '#F8340D',
          /**
           * The same orange, darkened for anything carrying small text.
           *
           * White on #F8340D is 3.83:1 and orange-on-white is the same — both
           * under the 4.5:1 WCAG AA floor for text below 24px, which is every
           * button label, every eyebrow and the active nav item on this site.
           * #D62B08 reaches 4.99:1 in both directions and is the same colour to
           * look at. The logo keeps the true brand value; only functional text
           * and button fills use this.
           */
          ink: '#D62B08',
        },
      },
      borderRadius: {
        /* Primary CTA pill — brand guide, p.13 ("Rounded Corners: 35px"). */
        esto: '35px',
      },
      spacing: {
        /* The fixed slide canvas. See src/components/Slide.tsx. */
        canvasW: '1600px',
        canvasH: '900px',
      },
    },
  },
  plugins: [],
}
