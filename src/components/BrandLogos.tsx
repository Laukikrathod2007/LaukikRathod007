import type { ReactNode } from 'react';
import { BrandMark } from './BrandMark';

interface LogoProps {
  className?: string;
}

export function GoogleLogo({ className = 'h-5 w-5' }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47a5.54 5.54 0 0 1-2.4 3.63v3.02h3.88c2.27-2.09 3.54-5.17 3.54-8.89Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.07 7.94-2.91l-3.88-3.02c-1.07.72-2.44 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.95H1.28v3.11A12 12 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.27A7.2 7.2 0 0 1 4.9 12c0-.79.14-1.56.38-2.27V6.62H1.28A12 12 0 0 0 0 12c0 1.94.46 3.77 1.28 5.38l4-3.11Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.78c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.28 6.62l4 3.11c.95-2.84 3.6-4.95 6.72-4.95Z"
      />
    </svg>
  );
}

export function NvidiaLogo({ className = 'h-5 w-5' }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#76B900"
        d="M9.6 7.82V6.34c.16-.01.32-.02.49-.03 4.56-.14 7.55 3.92 7.55 3.92s-3.23 4.49-6.69 4.49c-.49 0-.94-.08-1.35-.22V9.98c1.77.21 2.13 1 3.19 2.78l2.37-2c-.98-2.06-2.86-3.16-5.56-2.94Zm0-4.7v2.05c.16-.01.32-.02.49-.02 6.37-.21 10.52 5.21 10.52 5.21s-4.77 5.79-9.73 5.79c-.45 0-.87-.04-1.28-.12v1.27c.35.04.72.07 1.11.07 4.62 0 7.97-2.36 11.21-5.15.54.43 2.74 1.48 3.2 1.94-3.09 2.58-10.28 4.66-14.37 4.66-.4 0-.77-.02-1.14-.06v2.04H24V3.12H9.6Zm0 11.38V16.01c-4.27-.76-5.45-5.18-5.45-5.18s2.05-2.27 5.45-2.64v1.79h-.01c-1.78-.21-3.18 1.45-3.18 1.45s.78 2.81 3.19 3.07Zm-7.01-3.83S5.1 6.96 9.6 6.34V5.17C4.29 5.59 0 10.09 0 10.09s2.52 7.28 9.6 7.95v-1.26C4.4 16.12 2.59 10.67 2.59 10.67Z"
      />
    </svg>
  );
}

export function InfosysLogo({ className = 'h-5 w-12' }: LogoProps) {
  return (
    <svg viewBox="0 0 88 28" className={`${className} text-[#007CC3] dark:text-[#38BDF8]`} aria-hidden="true">
      <text
        x="44"
        y="20.5"
        textAnchor="middle"
        fill="currentColor"
        fontSize="21"
        fontWeight="700"
        fontFamily="system-ui, -apple-system, 'Segoe UI', sans-serif"
        letterSpacing="-0.03em"
      >
        Infosys
      </text>
      <circle cx="24.2" cy="5.6" r="1.75" fill="currentColor" />
    </svg>
  );
}

export function IITRoparLogo({ className = 'h-6 w-6' }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="9.5" fill="none" stroke="#1E40AF" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="4.2" fill="#1E40AF" />
      <path
        d="M12 2.5v3.2M12 18.3v3.2M2.5 12h3.2M18.3 12h3.2M5.28 5.28l2.26 2.26M16.46 16.46l2.26 2.26M18.72 5.28l-2.26 2.26M7.54 16.46l-2.26 2.26"
        stroke="#2563EB"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="12" cy="12" r="2.1" fill="#F59E0B" />
    </svg>
  );
}

export function OpenSourceConnectLogo({ className = 'h-6 w-6' }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#3DA639"
        d="M12 2a10 10 0 0 0-3.55 19.35l2.33-6.21a3.45 3.45 0 1 1 2.44 0l2.33 6.21A10 10 0 0 0 12 2Z"
      />
    </svg>
  );
}

export function ICPCLogo({ className = 'h-5 w-5' }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect x="2.5" y="4" width="4.8" height="16" rx="1.2" fill="#1D63DC" />
      <rect x="9.6" y="7" width="4.8" height="13" rx="1.2" fill="#F5B81D" />
      <rect x="16.7" y="10" width="4.8" height="10" rx="1.2" fill="#DC2626" />
    </svg>
  );
}

export function CollegeCrestLogo({ className = 'h-6 w-6' }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M12 2.5L4 6v5.8c0 5 3.4 9.5 8 10.7 4.6-1.2 8-5.7 8-10.7V6l-8-3.5Z"
        fill="#1D4ED8"
        fillOpacity="0.16"
        stroke="#2563EB"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M8.5 11.5L12 8.5l3.5 3M12 8.5v7"
        stroke="#2563EB"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function GitHubLogo({ className = 'h-5 w-5' }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 1.27a11 11 0 0 0-3.48 21.46c.55.09.73-.24.73-.53v-1.85c-3.03.66-3.67-1.45-3.67-1.45-.5-1.29-1.21-1.63-1.21-1.63-.99-.68.07-.67.07-.67 1.1.08 1.68 1.13 1.68 1.13.97 1.67 2.55 1.19 3.17.91.1-.71.38-1.19.69-1.46-2.42-.28-4.96-1.21-4.96-5.38 0-1.19.42-2.16 1.12-2.92-.11-.28-.49-1.4.11-2.92 0 0 .92-.29 3 1.12a10.4 10.4 0 0 1 5.46 0c2.08-1.41 3-1.12 3-1.12.6 1.52.22 2.64.11 2.92.7.76 1.12 1.73 1.12 2.92 0 4.18-2.55 5.1-4.97 5.37.39.34.74 1.01.74 2.03v3.01c0 .29.19.63.74.53A11 11 0 0 0 12 1.27Z"
      />
    </svg>
  );
}

export function LinkedInLogo({ className = 'h-5 w-5' }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#0A66C2"
        d="M20.45 2H3.55A1.55 1.55 0 0 0 2 3.55v16.9A1.55 1.55 0 0 0 3.55 22h16.9A1.55 1.55 0 0 0 22 20.45V3.55A1.55 1.55 0 0 0 20.45 2Z"
      />
      <path
        fill="#FFFFFF"
        d="M7.96 9.54H5.3V18.1h2.66V9.54ZM6.63 5.32a1.54 1.54 0 1 0 0 3.08 1.54 1.54 0 0 0 0-3.08ZM18.7 13.06c0-2.55-1.36-3.74-3.17-3.74-1.46 0-2.12.8-2.48 1.37V9.54h-2.66c.04.76 0 8.56 0 8.56h2.66v-4.78c0-.26.02-.51.1-.7.2-.51.67-1.04 1.46-1.04 1.03 0 1.44.78 1.44 1.93v4.59H18.7v-5.04Z"
      />
    </svg>
  );
}

export function GmailLogo({ className = 'h-5 w-5' }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path fill="#4285F4" d="M2 18.5V7.9l4.2 3.15v7.45H3.3A1.3 1.3 0 0 1 2 17.2v1.3Z" />
      <path fill="#34A853" d="M17.8 18.5v-7.45L22 7.9v10.6a1.3 1.3 0 0 1-1.3 1.3h-2.9v-1.3Z" />
      <path fill="#FBBC05" d="M17.8 5.2v5.85L22 7.9V6.5a1.8 1.8 0 0 0-2.88-1.44L17.8 5.2Z" />
      <path fill="#EA4335" d="M6.2 11.05V5.2l5.8 4.35 5.8-4.35v5.85L12 15.4l-5.8-4.35Z" />
      <path fill="#C5221F" d="M2 6.5v1.4l4.2 3.15V5.2L4.88 4.21A1.8 1.8 0 0 0 2 5.65v.85Z" />
    </svg>
  );
}

export function HuggingFaceLogo({ className = 'h-5 w-5' }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle cx="12" cy="11.2" r="8.2" fill="#FFD21E" />
      <circle cx="9.2" cy="9.8" r="1.2" fill="#1F2937" />
      <circle cx="14.8" cy="9.8" r="1.2" fill="#1F2937" />
      <circle cx="7.4" cy="11.8" r="1.15" fill="#FF9D0B" fillOpacity="0.55" />
      <circle cx="16.6" cy="11.8" r="1.15" fill="#FF9D0B" fillOpacity="0.55" />
      <path d="M8.9 13.1c.9 1.4 2.1 2.05 3.1 2.05s2.2-.65 3.1-2.05" stroke="#1F2937" strokeWidth="1.45" strokeLinecap="round" fill="none" />
      <path
        d="M5 15.2c-.85 0-1.45.7-1.15 1.55.35 1.05 1.55 2.45 3.35 2.45.95 0 1.65-.45 1.65-1.15 0-.75-.8-1.05-1.6-1.35-.6-.2-1.35-1.5-2.25-1.5Zm14 0c.85 0 1.45.7 1.15 1.55-.35 1.05-1.55 2.45-3.35 2.45-.95 0-1.65-.45-1.65-1.15 0-.75.8-1.05 1.6-1.35.6-.2 1.35-1.5 2.25-1.5Z"
        fill="#FF9D0B"
      />
    </svg>
  );
}

/** X (formerly Twitter) mark, in the theme text colour. */
export function XLogo({ className = 'h-5 w-5' }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

/** Medium wordmark dots (ellipse + two narrowing ellipses), in the theme text colour. */
export function MediumLogo({ className = 'h-5 w-5' }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <ellipse cx="7" cy="12" rx="5.6" ry="5.8" />
      <ellipse cx="16.1" cy="12" rx="2.8" ry="5.4" />
      <ellipse cx="21.1" cy="12" rx="1" ry="4.9" />
    </svg>
  );
}

/** Google Developers "< >" bracket mark in Google brand colours. */
export function GoogleDevLogo({ className = 'h-5 w-5' }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" strokeWidth="2.6" strokeLinecap="round">
      <path d="M8.6 6.4 3.2 12" stroke="#EA4335" />
      <path d="M3.2 12l5.4 5.6" stroke="#4285F4" />
      <path d="M15.4 6.4 20.8 12" stroke="#34A853" />
      <path d="M20.8 12l-5.4 5.6" stroke="#FBBC04" />
    </svg>
  );
}

export function CodolioLogo({ className = 'h-5 w-5' }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M17.5 7.1A7.5 7.5 0 1 0 17.5 16.9"
        fill="none"
        stroke="#F97316"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <circle cx="17.8" cy="12" r="2.2" fill="#F97316" />
    </svg>
  );
}

export function LeetCodeLogo({ className = 'h-4 w-4' }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M16.1 4.2L9.4 10.9c-2 2-2 5.2 0 7.2 2 2 5.2 2 7.2 0l1.9-1.9"
        fill="none"
        stroke="#FFA116"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M13.5 1.8L6.6 8.7c-3.3 3.3-3.3 8.6 0 11.8 1.5 1.5 3.4 2.3 5.4 2.4"
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.65"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M11.6 13.8h8.1"
        stroke="#B3B3B3"
        strokeWidth="2.3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CodeforcesLogo({ className = 'h-4 w-4' }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect x="2.5" y="9" width="4.8" height="11" rx="1.2" fill="#F4C430" />
      <rect x="9.6" y="4" width="4.8" height="16" rx="1.2" fill="#1F8ACB" />
      <rect x="16.7" y="11" width="4.8" height="9" rx="1.2" fill="#E82C20" />
    </svg>
  );
}

export function CodeChefLogo({ className = 'h-4 w-4' }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M6.5 10.5c-1.7 0-3-1.3-3-3s1.4-3 3.1-2.8c.8-1.6 2.5-2.7 4.5-2.7h1.8c2 0 3.7 1.1 4.5 2.7 1.7-.2 3.1 1.1 3.1 2.8s-1.3 3-3 3v3.5H6.5v-3.5Z"
        fill="#7B4B2A"
      />
      <rect x="6" y="15" width="12" height="3.2" rx="1.1" fill="#A16207" />
      <path d="M9.5 7.5v3.5M12 6.8v4.2M14.5 7.5v3.5" stroke="#FEF3C7" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

export function AtCoderLogo({ className = 'h-4 w-4' }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M12 3.2L4.2 19.5h3.2l1.8-4h5.6l1.8 4h3.2L12 3.2Zm0 5.6l1.8 4.2h-3.6L12 8.8Z"
        fill="currentColor"
      />
      <circle cx="12" cy="18.2" r="1.4" fill="#E82C20" />
    </svg>
  );
}

export function PythonLogo({ className = 'h-4 w-4' }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#3776AB"
        d="M11.9 2C7.4 2 7.7 3.95 7.7 3.95v2.02h4.3v.6H6s-3-.34-3 4.3c0 4.65 2.62 4.48 2.62 4.48h1.56v-2.15s-.08-2.62 2.58-2.62h4.42s2.48.04 2.48-2.4V4.52S16.98 2 11.9 2Zm-2.43 1.45a.78.78 0 1 1 0 1.56.78.78 0 0 1 0-1.56Z"
      />
      <path
        fill="#FFD43B"
        d="M12.1 22c4.5 0 4.2-1.95 4.2-1.95v-2.02H12v-.6h6s3 .34 3-4.3c0-4.65-2.62-4.48-2.62-4.48h-1.56v2.15s.08 2.62-2.58 2.62H9.82s-2.48-.04-2.48 2.4v3.66S7.02 22 12.1 22Zm2.43-1.45a.78.78 0 1 1 0-1.56.78.78 0 0 1 0 1.56Z"
      />
    </svg>
  );
}

export function TypeScriptLogo({ className = 'h-4 w-4' }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="3" fill="#3178C6" />
      <path
        fill="#FFFFFF"
        d="M13.3 12.2v1.6h-2.1v6.4H9.4v-6.4H7.3v-1.6h6Zm5.9 5.9c0 1.4-1.1 2.3-2.9 2.3-1 0-1.9-.2-2.5-.6v-1.7c.6.4 1.5.7 2.3.7.8 0 1.2-.3 1.2-.7 0-.5-.4-.7-1.4-1-1.3-.4-2.2-1-2.2-2.3 0-1.4 1.1-2.3 2.8-2.3.9 0 1.7.2 2.3.5v1.6c-.6-.3-1.3-.5-2-.5-.7 0-1.1.3-1.1.7 0 .5.4.7 1.4 1 1.4.4 2.1 1 2.1 2.3Z"
      />
    </svg>
  );
}

export function CppLogo({ className = 'h-4 w-4' }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path fill="#00599C" d="M12 2L3.5 6.9v10.2L12 22l8.5-4.9V6.9L12 2Z" />
      <path
        fill="#FFFFFF"
        d="M11.6 14.3a2.6 2.6 0 1 1 0-4.6l1.2-1.4a4.4 4.4 0 1 0 0 7.4l-1.2-1.4Zm3.8-2.9h-1v-1h-.8v1h-1v.8h1v1h.8v-1h1v-.8Zm3.3 0h-1v-1h-.8v1h-1v.8h1v1h.8v-1h1v-.8Z"
      />
    </svg>
  );
}

export function PyTorchLogo({ className = 'h-4 w-4' }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#EE4C2C"
        d="M17.2 7.2a7.5 7.5 0 1 1-10.4 0L12 2l1.6 1.6-5.2 5.2a5.2 5.2 0 1 0 7.2 0l1.6-1.6Z"
      />
      <circle cx="15.3" cy="5.7" r="1.2" fill="#EE4C2C" />
    </svg>
  );
}

export function ReactLogo({ className = 'h-4 w-4' }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" fill="none" stroke="#61DAFB" strokeWidth="1.3" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" fill="none" stroke="#61DAFB" strokeWidth="1.3" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" fill="none" stroke="#61DAFB" strokeWidth="1.3" transform="rotate(120 12 12)" />
    </svg>
  );
}

export function NextJsLogo({ className = 'h-4 w-4' }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="currentColor" />
      <path
        d="M8.5 16.5V8l8.8 11.2"
        fill="none"
        strokeWidth="1.7"
        strokeLinecap="round"
        className="stroke-white dark:stroke-[#0E0E0F]"
      />
      <path
        d="M15.4 8v5.8"
        fill="none"
        strokeWidth="1.7"
        strokeLinecap="round"
        className="stroke-white dark:stroke-[#0E0E0F]"
      />
    </svg>
  );
}

export function FastAPILogo({ className = 'h-4 w-4' }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="#009688" />
      <path fill="#FFFFFF" d="M12.7 5.5L7.5 13.3h4.1l-.5 5.2 5.4-7.8h-4.1l.3-5.2Z" />
    </svg>
  );
}

export function PostgreSQLLogo({ className = 'h-4 w-4' }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#336791"
        d="M17.3 5.2c-1.4-1.5-4.3-2-6.9-1.1C7.6 5 5.8 7.5 6.1 10.6c.2 2.3 1.2 4.1 2.4 5.2l-.2 3.3c0 .8.6 1.4 1.4 1.4.8 0 1.4-.6 1.4-1.4v-2c.6.1 1.2.1 1.8 0v2.5c0 .8.6 1.4 1.4 1.4s1.4-.6 1.4-1.4v-3.5c1.8-1.4 2.9-3.7 2.7-6.1-.1-1.8-.4-3.7-1.1-4.8Z"
      />
      <circle cx="10.1" cy="9.6" r="1" fill="#FFFFFF" />
      <circle cx="14.1" cy="9.6" r="1" fill="#FFFFFF" />
    </svg>
  );
}

export function RedisLogo({ className = 'h-4 w-4' }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path fill="#DC382D" d="M12 4L3 8.2 12 12.4l9-4.2L12 4Z" />
      <path fill="#A41E11" d="M3 11.8l9 4.2 9-4.2-2.2-1-6.8 3.2-6.8-3.2-2.2 1Zm0 3.7l9 4.2 9-4.2-2.2-1-6.8 3.2-6.8-3.2-2.2 1Z" />
    </svg>
  );
}

export function DockerLogo({ className = 'h-4 w-4' }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#2496ED"
        d="M13.5 9h2.2V7h-2.2v2Zm-2.8 0h2.2V7h-2.2v2Zm-2.8 0h2.2V7H7.9v2Zm-2.8 0h2.2V7H5.1v2Zm5.6-2.5h2.2V4.5h-2.2v2Zm2.8 0h2.2V4.5h-2.2v2Zm-5.6 0h2.2V4.5H7.9v2Zm13.1 4.1c-.4-.3-1.3-.4-2.1-.2-.2-1.1-.9-1.9-1.8-2.4l-.4-.2-.3.4c-.5.6-.7 1.6-.5 2.4.1.4.3.9.7 1.3-.5.3-1.3.4-2.1.4H3.1l-.1.6c-.2 1.8.3 3.7 1.5 5 1.2 1.3 3 2 5.3 2 4.6 0 8.2-2.1 9.8-6.2.8 0 2.3-.1 3-1.4.1-.1.3-.6.1-.8l-.6-.9Z"
      />
    </svg>
  );
}

export function GeminiLogo({ className = 'h-4 w-4' }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="gemini-grad" x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4285F4" />
          <stop offset="55%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#EC4899" />
        </linearGradient>
      </defs>
      <path
        fill="url(#gemini-grad)"
        d="M12 2c.6 5.4 4.6 9.4 10 10-5.4.6-9.4 4.6-10 10-.6-5.4-4.6-9.4-10-10 5.4-.6 9.4-4.6 10-10Z"
      />
    </svg>
  );
}

export function VercelLogo({ className = 'h-4 w-4' }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 4L21.5 20H2.5L12 4Z" />
    </svg>
  );
}

export function RenderLogo({ className = 'h-4 w-4' }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M18.2 3.5a4.8 4.8 0 0 0-4.8 4.8v1.2a2.5 2.5 0 0 1-2.5 2.5H6V20h5.4v-4.2c0-1.2.9-2.1 2.1-2.1h4.7A4.8 4.8 0 0 0 23 8.9V8.3a4.8 4.8 0 0 0-4.8-4.8ZM6 4a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z"
      />
    </svg>
  );
}

export function ThreeJsLogo({ className = 'h-4 w-4' }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden="true">
      <path d="M4 4.5l16 4.4-11.2 11.4L4 4.5Z" strokeLinejoin="round" />
      <path d="M9.6 12.2L15 7.8l-1.5 7.6-3.9-3.2Z" strokeLinejoin="round" />
      <path d="M6.8 8.3l6.4 1.8" strokeLinecap="round" />
    </svg>
  );
}

export function LangChainLogo({ className = 'h-4 w-4' }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="2.5" y="7.5" width="9" height="9" rx="4.5" stroke="#1C3C3C" className="dark:stroke-[#34D399]" strokeWidth="2" />
      <rect x="12.5" y="7.5" width="9" height="9" rx="4.5" stroke="#10B981" strokeWidth="2" />
      <path d="M9 12h6" stroke="#10B981" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function QdrantLogo({ className = 'h-4 w-4' }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path fill="#DC244C" fillOpacity="0.18" stroke="#DC244C" strokeWidth="1.8" d="M12 3l7.8 4.5v9L12 21l-7.8-4.5v-9L12 3Z" />
      <path fill="#DC244C" d="M12 7.5L15.9 9.75v4.5L12 16.5l-3.9-2.25v-4.5L12 7.5Z" />
      <path stroke="#DC244C" strokeWidth="2" strokeLinecap="round" d="M15.5 15.5L20 19.5" />
    </svg>
  );
}

export function ScikitLearnLogo({ className = 'h-4 w-4' }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle cx="9.6" cy="13.2" r="5.8" fill="#F89939" fillOpacity="0.92" />
      <circle cx="15.4" cy="9.4" r="4.6" fill="#3499CD" fillOpacity="0.92" />
    </svg>
  );
}

export function OllamaLogo({ className = 'h-4 w-4' }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={className} aria-hidden="true">
      <path
        d="M7.5 19.5v-2.4A5.5 5.5 0 0 1 6 13.3V8.2c0-2 1.2-3.7 2.6-3.7.9 0 1.4.8 1.6 2.1h3.6c.2-1.3.7-2.1 1.6-2.1 1.4 0 2.6 1.7 2.6 3.7v5.1a5.5 5.5 0 0 1-1.5 3.8v2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="9.8" cy="11.5" r="0.9" fill="currentColor" stroke="none" />
      <circle cx="14.2" cy="11.5" r="0.9" fill="currentColor" stroke="none" />
      <path d="M11 14.3l1 .8 1-.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function WhisperLogo({ className = 'h-4 w-4' }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="9.5" fill="#10A37F" fillOpacity="0.14" stroke="#10A37F" strokeWidth="1.4" />
      <path d="M7 12v0M9.5 8.5v7M12 6.5v11M14.5 8.5v7M17 12v0" stroke="#10A37F" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function SQLAlchemyLogo({ className = 'h-4 w-4' }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <ellipse cx="12" cy="6.8" rx="7" ry="2.8" fill="#D71F00" fillOpacity="0.2" stroke="#D71F00" strokeWidth="1.6" />
      <path d="M5 6.8v5.1c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8V6.8" fill="none" stroke="#D71F00" strokeWidth="1.6" />
      <path d="M5 11.9v5.1c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8v-5.1" fill="none" stroke="#D71F00" strokeWidth="1.6" />
    </svg>
  );
}

export function PayKavachLogo({ className = 'h-6 w-6' }: LogoProps) {
  return (
    <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
      <path
        d="M14 2.5L4.5 6.4v7.4c0 5.6 4.1 10.6 9.5 11.7 5.4-1.1 9.5-6.1 9.5-11.7V6.4L14 2.5Z"
        fill="#0E0E0F"
        stroke="#E82C20"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M10.5 14l2.3 2.3 4.7-4.8"
        fill="none"
        stroke="#EDEDEA"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="21" cy="7" r="2.2" fill="#E82C20" />
    </svg>
  );
}

export function OilIndiaLogo({ className = 'h-6 w-6' }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M12 3.5c3.5 4.7 5.6 7.5 5.6 10.5a5.6 5.6 0 1 1-11.2 0C6.4 11 8.5 8.2 12 3.5Z" fill="#E82C20" />
      <circle cx="10.2" cy="14.2" r="1.4" fill="#EDEDEA" />
    </svg>
  );
}

export function DataAxleLogo({ className = 'h-6 w-6' }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M6.2 18L11.4 6h1.3L18 18h-2.4l-1.1-2.6H9.6L8.5 18H6.2Zm4.1-4.6h3.5L12 9.1l-1.7 4.3Z" fill="currentColor" />
      <rect x="17" y="15.2" width="2.8" height="2.8" fill="#E82C20" />
    </svg>
  );
}

export function MidnightCiphersLogo({ className = 'h-6 w-6' }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M14.8 5.2a6.4 6.4 0 1 0 3.6 9.5 5 5 0 0 1-3.6-9.5Z" fill="currentColor" />
      <circle cx="17.2" cy="7.8" r="1.8" fill="#E82C20" />
    </svg>
  );
}

export function LightGBMLogo({ className = 'h-4 w-4' }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M6 19V5l6.5 4.8L6 13.8m6.5-4L19 19H6" fill="none" stroke="#0EA5E9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="12.5" cy="9.8" r="2.1" fill="#F59E0B" />
    </svg>
  );
}

export function XGBoostLogo({ className = 'h-4 w-4' }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M5 5l14 14M19 5L5 19" stroke="#189AB4" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="12" cy="12" r="2.2" fill="#E82C20" />
    </svg>
  );
}

export function OrganizationLogo({ org, className }: { org: string; className?: string }) {
  const key = org.toLowerCase();
  if (key.includes('independent') || key.includes('freelance')) {
    return <BrandMark className={className || 'h-5 w-auto'} />;
  }
  if (key.includes('infosys')) {
    return <InfosysLogo className={className || 'h-4 w-10'} />;
  }
  if (key.includes('ropar') || key.includes('vled')) {
    return <IITRoparLogo className={className || 'h-6 w-6'} />;
  }
  if (key.includes('google')) {
    return <GoogleLogo className={className || 'h-5 w-5'} />;
  }
  if (key.includes('nvidia')) {
    return <NvidiaLogo className={className || 'h-5 w-5'} />;
  }
  if (key.includes('girlscript') || key.includes('gssoc')) {
    return (
      <span className={`inline-flex items-center justify-center font-mono text-[9px] font-bold tracking-tight ${className || ''}`}>
        GS
      </span>
    );
  }
  if (key.includes('open source')) {
    return <OpenSourceConnectLogo className={className || 'h-5 w-5'} />;
  }
  if (key.includes('midnight')) {
    return <MidnightCiphersLogo className={className || 'h-5 w-5'} />;
  }
  if (key.includes('icpc')) {
    return <ICPCLogo className={className || 'h-5 w-5'} />;
  }
  if (key.includes('oil') || key.includes('sih')) {
    return <OilIndiaLogo className={className || 'h-5 w-5'} />;
  }
  if (key.includes('data axle')) {
    return <DataAxleLogo className={className || 'h-5 w-5'} />;
  }
  return <CollegeCrestLogo className={className || 'h-5 w-5'} />;
}

export function TechLogo({ name, className = 'h-4 w-4' }: { name: string; className?: string }): ReactNode {
  switch (name) {
    case 'Python':
      return <PythonLogo className={className} />;
    case 'TypeScript':
      return <TypeScriptLogo className={className} />;
    case 'C++':
      return <CppLogo className={className} />;
    case 'PyTorch':
      return <PyTorchLogo className={className} />;
    case 'React':
      return <ReactLogo className={className} />;
    case 'Next.js':
      return <NextJsLogo className={className} />;
    case 'three.js':
      return <ThreeJsLogo className={className} />;
    case 'FastAPI':
      return <FastAPILogo className={className} />;
    case 'PostgreSQL':
      return <PostgreSQLLogo className={className} />;
    case 'Redis':
      return <RedisLogo className={className} />;
    case 'Docker':
      return <DockerLogo className={className} />;
    case 'Gemini':
      return <GeminiLogo className={className} />;
    case 'Vercel':
      return <VercelLogo className={className} />;
    case 'Render':
      return <RenderLogo className={className} />;
    case 'LangGraph':
    case 'LangChain':
      return <LangChainLogo className={className} />;
    case 'Qdrant':
      return <QdrantLogo className={className} />;
    case 'scikit-learn':
      return <ScikitLearnLogo className={className} />;
    case 'LightGBM':
      return <LightGBMLogo className={className} />;
    case 'XGBoost':
      return <XGBoostLogo className={className} />;
    case 'Ollama':
      return <OllamaLogo className={className} />;
    case 'Whisper':
      return <WhisperLogo className={className} />;
    case 'SQLAlchemy':
      return <SQLAlchemyLogo className={className} />;
    default:
      return null;
  }
}
