import { useId } from 'react';

interface LogoProps {
  className?: string;
}

export function InstagramLogo({ className = 'h-14 w-14' }: LogoProps) {
  const gradientId = useId();

  return (
    <svg
      viewBox="0 0 96 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient
          id={gradientId}
          cx="0"
          cy="0"
          r="1"
          gradientUnits="userSpaceOnUse"
          gradientTransform="translate(26 88) rotate(-65) scale(112 104)"
        >
          <stop offset="0%" stopColor="#FED576" />
          <stop offset="22%" stopColor="#F47133" />
          <stop offset="52%" stopColor="#BC3081" />
          <stop offset="82%" stopColor="#7C3AED" />
          <stop offset="100%" stopColor="#4C63D2" />
        </radialGradient>
      </defs>

      <rect width="96" height="96" rx="24" fill={`url(#${gradientId})`} />

      {/* Outer rounded camera frame */}
      <rect
        x="22"
        y="22"
        width="52"
        height="52"
        rx="15"
        stroke="#FFFFFF"
        strokeWidth="5.5"
      />
      {/* Camera lens */}
      <circle
        cx="48"
        cy="48"
        r="12.5"
        stroke="#FFFFFF"
        strokeWidth="5.5"
      />
      {/* Flash dot */}
      <circle cx="62" cy="34" r="3.4" fill="#FFFFFF" />
    </svg>
  );
}

export function WhatsAppLogo({ className = 'h-14 w-14' }: LogoProps) {
  const gradientId = useId();

  return (
    <svg
      viewBox="0 0 96 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={gradientId}
          x1="14"
          y1="10"
          x2="84"
          y2="88"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#34E576" />
          <stop offset="100%" stopColor="#16A34A" />
        </linearGradient>
      </defs>

      <rect width="96" height="96" rx="24" fill={`url(#${gradientId})`} />

      {/* Authentic WhatsApp speech bubble + handset glyph */}
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M48.13 20C32.72 20 20.18 32.48 20.18 47.82C20.18 52.84 21.52 57.74 24.06 62.03L20 76.78L35.16 72.82C39.29 75.07 43.93 76.26 48.66 76.26H48.68C64.08 76.26 76.62 63.77 76.62 48.43C76.62 40.98 73.71 33.97 68.42 28.7C63.13 23.43 55.62 20 48.13 20ZM48.67 71.53H48.65C44.48 71.53 40.39 70.41 36.82 68.29L35.97 67.79L26.97 70.14L29.38 61.38L28.82 60.5C26.48 56.79 25.25 52.5 25.25 48.12C25.25 35.29 35.75 24.84 48.66 24.84C54.91 24.84 60.78 27.27 65.2 31.68C69.61 36.08 72.04 41.93 72.04 48.17C72.03 61.01 61.55 71.53 48.67 71.53ZM61.51 54.03C60.81 53.68 57.35 51.98 56.7 51.75C56.05 51.51 55.58 51.4 55.12 52.1C54.65 52.8 53.31 54.38 52.9 54.85C52.49 55.31 52.08 55.37 51.38 55.02C50.68 54.67 48.41 53.93 45.73 51.54C43.64 49.68 42.23 47.39 41.82 46.69C41.41 45.99 41.78 45.61 42.13 45.26C42.44 44.95 42.83 44.44 43.18 44.03C43.53 43.62 43.65 43.33 43.88 42.86C44.11 42.4 44 41.99 43.82 41.64C43.65 41.29 42.24 37.84 41.66 36.44C41.09 35.08 40.51 35.26 40.08 35.24C39.67 35.22 39.2 35.22 38.74 35.22C38.27 35.22 37.51 35.39 36.87 36.09C36.22 36.79 34.41 38.49 34.41 41.94C34.41 45.39 36.93 48.72 37.28 49.18C37.63 49.65 42.23 56.73 49.28 59.77C50.96 60.49 52.27 60.93 53.29 61.25C54.97 61.78 56.51 61.71 57.72 61.53C59.07 61.33 61.88 59.83 62.47 58.19C63.05 56.55 63.05 55.15 62.88 54.85C62.7 54.56 62.23 54.38 61.51 54.03Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}
