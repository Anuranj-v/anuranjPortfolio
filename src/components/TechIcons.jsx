// Authentic multi-color brand & analytics SVG icons

export function PowerBiIcon({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="pbi1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFE066" />
          <stop offset="100%" stopColor="#D99B00" />
        </linearGradient>
        <linearGradient id="pbi2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F5C418" />
          <stop offset="100%" stopColor="#B87600" />
        </linearGradient>
        <linearGradient id="pbi3" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E6A100" />
          <stop offset="100%" stopColor="#945700" />
        </linearGradient>
      </defs>
      <rect x="17" y="4" width="7.5" height="24" rx="2.2" fill="url(#pbi1)" />
      <rect x="11" y="10" width="7.5" height="18" rx="2.2" fill="url(#pbi2)" />
      <rect x="5" y="16" width="7.5" height="12" rx="2.2" fill="url(#pbi3)" />
    </svg>
  );
}

export function PythonIcon({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="pyBlue" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#5A9FD4" />
          <stop offset="100%" stopColor="#306998" />
        </linearGradient>
        <linearGradient id="pyYellow" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFD43B" />
          <stop offset="100%" stopColor="#E6A800" />
        </linearGradient>
      </defs>
      <path
        d="M15.88 3.2c-6.48 0-6.08 2.81-6.08 2.81l.01 2.91h6.19v.87H7.36s-4.16-.47-4.16 6.07c0 6.54 3.63 6.31 3.63 6.31h2.17v-3.04s-.12-3.63 3.57-3.63h6.15s3.45.06 3.45-3.34V6.64s.52-3.44-6.29-3.44zm-3.42 1.99c.62 0 1.12.5 1.12 1.12 0 .62-.5 1.12-1.12 1.12a1.12 1.12 0 0 1-1.12-1.12c0-.62.5-1.12 1.12-1.12z"
        fill="url(#pyBlue)"
      />
      <path
        d="M16.12 28.8c6.48 0 6.08-2.81 6.08-2.81l-.01-2.91h-6.19v-.87h8.64s4.16.47 4.16-6.07c0-6.54-3.63-6.31-3.63-6.31h-2.17v3.04s.12 3.63-3.57 3.63h-6.15s-3.45-.06-3.45 3.34v5.52s-.52 3.44 6.29 3.44zm3.42-1.99c-.62 0-1.12-.5-1.12-1.12 0-.62.5-1.12 1.12-1.12.62 0 1.12.5 1.12 1.12 0 .62-.5 1.12-1.12 1.12z"
        fill="url(#pyYellow)"
      />
    </svg>
  );
}

export function SqlIcon({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="sqlBody" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#1D4ED8" />
          <stop offset="50%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#1E40AF" />
        </linearGradient>
      </defs>
      <path d="M6 19.5V24c0 2.49 4.48 4.5 10 4.5s10-2.01 10-4.5v-4.5c-2.2 1.58-5.85 2.5-10 2.5s-7.8-.92-10-2.5z" fill="url(#sqlBody)" />
      <path d="M6 13.5V18c0 2.49 4.48 4.5 10 4.5s10-2.01 10-4.5v-4.5c-2.2 1.58-5.85 2.5-10 2.5s-7.8-.92-10-2.5z" fill="url(#sqlBody)" />
      <path d="M6 7.5V12c0 2.49 4.48 4.5 10 4.5s10-2.01 10-4.5V7.5H6z" fill="url(#sqlBody)" />
      <ellipse cx="16" cy="7.5" rx="10" ry="3.8" fill="#60A5FA" />
      <ellipse cx="16" cy="7.5" rx="7" ry="2.2" fill="#93C5FD" opacity="0.55" />
    </svg>
  );
}

export function ExcelIcon({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect x="11" y="4" width="17" height="24" rx="2" fill="#185C37" />
      <rect x="11" y="4" width="8.5" height="6" fill="#21A366" />
      <rect x="19.5" y="4" width="8.5" height="6" rx="1" fill="#33C481" />
      <rect x="11" y="10" width="8.5" height="6" fill="#107C41" />
      <rect x="19.5" y="10" width="8.5" height="6" fill="#21A366" />
      <rect x="11" y="16" width="8.5" height="6" fill="#185C37" />
      <rect x="19.5" y="16" width="8.5" height="6" fill="#107C41" />
      <rect x="11" y="22" width="17" height="6" rx="1" fill="#14492B" />
      <rect x="4" y="8.5" width="15" height="15" rx="2.5" fill="#107C41" stroke="#21A366" strokeWidth="0.8" />
      <path
        d="M8.6 12.2h2l1.45 2.55 1.45-2.55h1.95l-2.3 3.75 2.45 3.85h-2l-1.55-2.65-1.55 2.65H8.5l2.45-3.85-2.35-3.75z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function ReactIcon({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <circle cx="16" cy="16" r="2.6" fill="#61DAFB" />
      <ellipse cx="16" cy="16" rx="12.5" ry="4.8" stroke="#61DAFB" strokeWidth="1.4" />
      <ellipse cx="16" cy="16" rx="12.5" ry="4.8" stroke="#61DAFB" strokeWidth="1.4" transform="rotate(60 16 16)" />
      <ellipse cx="16" cy="16" rx="12.5" ry="4.8" stroke="#61DAFB" strokeWidth="1.4" transform="rotate(120 16 16)" />
    </svg>
  );
}

export function DjangoIcon({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <text
        x="16"
        y="22.5"
        textAnchor="middle"
        fill="#2BA977"
        fontFamily="Inter, system-ui, sans-serif"
        fontWeight="900"
        fontSize="19"
        letterSpacing="-1"
      >
        dj
      </text>
    </svg>
  );
}

export function MysqlPhpIcon({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path
        d="M25.4 20.8c-1.45-.03-2.58.26-3.54.68-.26.11-.71.15-.77.47.18.18.22.46.36.7.27.45.73.99 1.15 1.32.47.37.95.74 1.44 1.07.88.58 1.9.94 2.75 1.54.5.36.99.83 1.5 1.18.25.17.4.44.7.56v-.14c-.16-.2-.21-.5-.38-.7-.26-.34-.65-.63-.95-.93-.9-.91-2.01-1.7-3.09-2.36-.3-.19-.97-.47-1.12-.81 0 0-.09-.1-.14-.14.27-.03.65-.13.9-.2.45-.12.86-.11 1.34-.24.64-.17 1.29-.36 1.94-.56v-.37c-.56-.52-1.26-.88-2-1.17-.92-.36-1.92-.52-2.96-.83-.72-.22-1.3-.54-1.88-.93-1.29-.87-2.29-2.16-3.13-3.52-.63-1.02-.96-2.17-1.56-3.22-.43-.75-.89-1.41-1.45-2.06-1.03-1.17-2.22-1.94-3.78-2.45-.58-.19-1.42-.14-2.09-.24-.34-.06-.67-.22-.99-.32-.93-.28-2.2-.36-3.04-.06-.65.24-.97.71-.61 1.38.17.32.51.55.83.7.79.37 1.56.37 2.38.57.45.11.88.25 1.25.42.84.38 1.52.89 2.09 1.55.56.65 1.05 1.4 1.45 2.18.49.94.82 1.98 1.47 2.79.47.59 1.12 1.03 1.66 1.55-.18.42-.38.86-.53 1.31-.31.95-.53 1.96-.51 3.04.01.49.07.98.26 1.41.12.27.32.49.55.66.43.31.97.43 1.48.27.49-.16.82-.6.91-1.12.06-.37-.02-.74-.14-1.09-.23-.65-.54-1.27-.75-1.93-.08-.25-.14-.52-.12-.78.02-.28.14-.53.3-.75.24-.33.54-.61.87-.84.22.14.44.27.67.39 1.21.65 2.66.96 4.02.77.26-.04.51-.1.76-.19l.77-.42z"
        fill="#38BDF8"
      />
      <text
        x="10.5"
        y="27"
        fill="#777BB4"
        fontFamily="Inter, system-ui, sans-serif"
        fontWeight="800"
        fontSize="6.8"
      >
        MySQL
      </text>
    </svg>
  );
}

export function TableauIcon({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M16 3v5M13.5 5.5h5" stroke="#E97627" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M16 24v5M13.5 26.5h5" stroke="#5B9BD5" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M5.5 13.5v5M3 16h5" stroke="#59A14F" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M26.5 13.5v5M24 16h5" stroke="#EDC948" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M16 10.5v11M10.5 16h11" stroke="#E15759" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M9.2 7.2v3.6M7.4 9h3.6" stroke="#76B7B2" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M22.8 7.2v3.6M21 9h3.6" stroke="#F28E2B" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M9.2 21.2v3.6M7.4 23h3.6" stroke="#4E79A7" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M22.8 21.2v3.6M21 23h3.6" stroke="#E97627" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function DashboardIcon({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect x="4" y="17" width="4.8" height="10" rx="1.4" fill="#34D399" />
      <rect x="11" y="13" width="4.8" height="14" rx="1.4" fill="#10B981" />
      <rect x="18" y="9" width="4.8" height="18" rx="1.4" fill="#059669" />
      <rect x="25" y="5" width="4.5" height="22" rx="1.4" fill="#6EE7B7" />
      <path d="M5.5 12L12.5 8L19.5 10.5L27 4.5" stroke="#FBBF24" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="27" cy="4.5" r="2" fill="#FDE68A" />
    </svg>
  );
}

export function DaxIcon({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect x="3.5" y="5" width="25" height="22" rx="4" fill="#451A03" stroke="#F59E0B" strokeWidth="1.5" />
      <text
        x="16"
        y="21"
        textAnchor="middle"
        fill="#FCD34D"
        fontFamily="Georgia, serif"
        fontStyle="italic"
        fontWeight="700"
        fontSize="14"
      >
        DAX
      </text>
    </svg>
  );
}

export function PowerQueryIcon({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M4 6h24l-9 10.5v8.2l-6 2.8V16.5L4 6z" fill="#FF6D00" />
      <path d="M6.5 8h19l-7.2 8.2v6.6l-4.6 2V16.2L6.5 8z" fill="#FDBA74" opacity="0.4" />
      <circle cx="24" cy="23" r="4" fill="#38BDF8" />
      <path d="M22.5 23h3M24 21.5v3" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function EdaIcon({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M5 25V7M5 25h22" stroke="#94A3B8" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="10" cy="19" r="2.2" fill="#38BDF8" />
      <circle cx="14.5" cy="14" r="2.2" fill="#60A5FA" />
      <circle cx="19.5" cy="16.5" r="2.2" fill="#818CF8" />
      <circle cx="24.5" cy="9.5" r="2.5" fill="#FBBF24" />
      <path d="M9 20l5.5-5.5 5 2 5-7" stroke="#38BDF8" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function DataCleanIcon({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect x="4" y="6" width="18" height="20" rx="3" fill="#3B0764" stroke="#C084FC" strokeWidth="1.4" />
      <path d="M8 12h10M8 16.5h7M8 21h9" stroke="#E9D5FF" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M24 6l1.1 3.1L28 10.2l-2.9 1.1L24 14.4l-1.1-3.1-2.9-1.1 2.9-1.1L24 6z" fill="#38BDF8" />
      <path d="M25 19l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7.7-1.8z" fill="#FDE047" />
    </svg>
  );
}
