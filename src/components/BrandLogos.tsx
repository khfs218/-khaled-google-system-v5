import React from "react";

interface LogoProps {
  size?: number;
  style?: React.CSSProperties;
}

export const GoogleLogo: React.FC<LogoProps> = ({ size = 48, style }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" style={style}>
    <path
      fill="#EA4335"
      d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
    />
    <path
      fill="#4285F4"
      d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
    />
    <path
      fill="#FBBC05"
      d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
    />
    <path
      fill="#34A853"
      d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
    />
  </svg>
);

export const GeminiLogo: React.FC<LogoProps> = ({ size = 48, style }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" style={style}>
    <defs>
      <linearGradient id="gemInlineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#4285F4" />
        <stop offset="50%" stopColor="#9B72CB" />
        <stop offset="100%" stopColor="#D96570" />
      </linearGradient>
    </defs>
    <path
      fill="url(#gemInlineGrad)"
      d="M32 2C32 18.57 18.57 32 2 32C18.57 32 32 45.43 32 62C32 45.43 45.43 32 62 32C45.43 32 32 18.57 32 2Z"
    />
  </svg>
);

export const AIStudioLogo: React.FC<LogoProps> = ({ size = 48, style }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" style={style}>
    <defs>
      <linearGradient id="aisInlineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#00FF66" />
        <stop offset="100%" stopColor="#00C4FF" />
      </linearGradient>
    </defs>
    <rect
      x="6"
      y="6"
      width="52"
      height="52"
      rx="14"
      fill="rgba(0,255,102,0.08)"
      stroke="url(#aisInlineGrad)"
      strokeWidth="4.5"
    />
    <path
      fill="url(#aisInlineGrad)"
      d="M32 15C32 24.4 24.4 32 15 32C24.4 32 32 39.6 32 49C32 39.6 39.6 32 49 32C39.6 32 32 24.4 32 15Z"
    />
    <circle cx="47" cy="17" r="3.5" fill="#00FF66" />
  </svg>
);

export const AntigravityLogo: React.FC<LogoProps> = ({ size = 48, style }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" style={style}>
    <defs>
      <linearGradient id="agInlineGrad" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#4285F4" />
        <stop offset="45%" stopColor="#34A853" />
        <stop offset="75%" stopColor="#FBBC05" />
        <stop offset="100%" stopColor="#EA4335" />
      </linearGradient>
    </defs>
    <path
      fill="url(#agInlineGrad)"
      d="M32 7L54 55H43.5L32 29.5L20.5 55H10L32 7Z"
    />
    <path fill="#FFFFFF" opacity="0.92" d="M32 23L41 44H23L32 23Z" />
    <ellipse
      cx="32"
      cy="54"
      rx="18"
      ry="3.5"
      fill="none"
      stroke="url(#agInlineGrad)"
      strokeWidth="3"
    />
  </svg>
);

export const CodexLogo: React.FC<LogoProps> = ({ size = 48, style }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" style={style}>
    <defs>
      <linearGradient id="cdxInlineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FF9E00" />
        <stop offset="100%" stopColor="#FF4D00" />
      </linearGradient>
    </defs>
    <polygon
      points="32,5 56,18.5 56,45.5 32,59 8,45.5 8,18.5"
      fill="rgba(255,107,0,0.12)"
      stroke="url(#cdxInlineGrad)"
      strokeWidth="4.5"
      strokeLinejoin="round"
    />
    <path
      d="M25 24L17 32L25 40M39 24L47 32L39 40M35 21L29 43"
      fill="none"
      stroke="#FFFFFF"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const GitHubLogo: React.FC<LogoProps> = ({ size = 48, style }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" style={style}>
    <path
      fill="#FFFFFF"
      fillRule="evenodd"
      clipRule="evenodd"
      d="M32 4C16.53 4 4 16.53 4 32c0 12.38 8.03 22.88 19.16 26.58 1.4.26 1.91-.61 1.91-1.35 0-.66-.02-2.42-.04-4.76-7.79 1.69-9.44-3.76-9.44-3.76-1.27-3.24-3.11-4.1-3.11-4.1-2.55-1.74.19-1.71.19-1.71 2.81.2 4.3 2.89 4.3 2.89 2.5 4.29 6.56 3.05 8.16 2.33.25-1.81.98-3.05 1.78-3.75-6.22-.71-12.76-3.11-12.76-13.84 0-3.06 1.09-5.56 2.89-7.52-.29-.71-1.25-3.56.27-7.42 0 0 2.35-.75 7.71 2.87 2.24-.62 4.63-.93 7.02-.94 2.38.01 4.78.32 7.02.94 5.35-3.62 7.7-2.87 7.7-2.87 1.53 3.86.57 6.71.28 7.42 1.8 1.96 2.88 4.46 2.88 7.52 0 10.76-6.55 13.12-12.79 13.82 1.01.87 1.9 2.58 1.9 5.2 0 3.76-.03 6.79-.03 7.71 0 .75.51 1.62 1.93 1.35C51.98 54.87 60 44.38 60 32 60 16.53 47.47 4 32 4z"
    />
  </svg>
);

export const KhaledTechLogo: React.FC<LogoProps> = ({ size = 56, style }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" style={style}>
    <defs>
      <linearGradient id="ktInlineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#00D8FF" />
        <stop offset="100%" stopColor="#00FF88" />
      </linearGradient>
    </defs>
    <rect
      x="2"
      y="2"
      width="60"
      height="60"
      rx="16"
      fill="#0B131E"
      stroke="url(#ktInlineGrad)"
      strokeWidth="3.5"
    />
    <path
      d="M18 16V48M18 33L36 16M25 27L42 48"
      fill="none"
      stroke="#FFFFFF"
      strokeWidth="5.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M40 16H50M45 16V34"
      fill="none"
      stroke="url(#ktInlineGrad)"
      strokeWidth="4.5"
      strokeLinecap="round"
    />
  </svg>
);
