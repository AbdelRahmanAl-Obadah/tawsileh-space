// ===================================================
// icons.js — SVG stroke icons (no emoji), currentColor
// ===================================================

const svgStart = (extraClass = '') =>
  `<svg class="icon-svg ${extraClass}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">`;

export const icons = {
  home: `${svgStart()}<path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><path d="M9 22V12h6v10"/></svg>`,
  car: `${svgStart()}<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 002 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/></svg>`,
  plus: `${svgStart()}<path d="M12 5v14M5 12h14"/></svg>`,
  user: `${svgStart()}<path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
  bell: `${svgStart()}<path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/></svg>`,
  search: `${svgStart()}<circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>`,
  mapPin: `${svgStart()}<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
  flag: `${svgStart()}<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>`,
  calendar: `${svgStart()}<rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
  clock: `${svgStart()}<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>`,
  settings: `${svgStart()}<circle cx="12" cy="12" r="3"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>`,
  sparkles: `${svgStart()}<path d="M12 3l1.09 3.36L16.5 8l-3.41 1.64L12 13l-1.09-3.36L7.5 8l3.41-1.64L12 3z"/><path d="M5 19l.77-2.26L8 16l-2.23-.74L5 13l-.77 2.26L2 16l2.23.74L5 19z"/><path d="M19 21l-.77-2.26L16 18l2.23-.74L19 15l.77 2.26L22 18l-2.23.74L19 21z"/></svg>`,
  wallet: `${svgStart()}<path d="M21 12V7H5a2 2 0 010-4h14v4"/><path d="M3 5v14a2 2 0 002 2h16v-5"/><path d="M18 12a2 2 0 100 4h4v-4h-4z"/></svg>`,
  lock: `${svgStart()}<rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>`,
  zap: `${svgStart()}<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
  book: `${svgStart()}<path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></svg>`,
  smartphone: `${svgStart()}<rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>`,
  route: `${svgStart()}<circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a2.5 2.5 0 000-5H9"/><path d="M3 6.5A2.5 2.5 0 015.5 4H17"/><circle cx="18" cy="5" r="3"/></svg>`,
  arrowLeft: `${svgStart()}<path d="M19 12H5M12 19l-7-7 7-7"/></svg>`,
  arrowRight: `${svgStart()}<path d="M5 12h14M12 5l7 7-7 7"/></svg>`,
  chevronDown: `${svgStart()}<path d="M6 9l6 6 6-6"/></svg>`,
  logOut: `${svgStart()}<path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>`,
  mail: `${svgStart()}<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>`,
  phone: `${svgStart()}<path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/></svg>`,
  key: `${svgStart()}<path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 11-7.778 7.778 5.5 5.5 0 017.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/></svg>`,
  eye: `${svgStart()}<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`,
  eyeOff: `${svgStart()}<path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`,
  refresh: `${svgStart()}<path d="M23 4v6h-6"/><path d="M1 20v-6h6"/><path d="M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15"/></svg>`,
  users: `${svgStart()}<path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>`,
  megaphone: `${svgStart()}<path d="M3 11l18-5v12L3 13v-2z"/><path d="M11.6 16.8a3 3 0 11-5.8-1.6"/></svg>`,
  save: `${svgStart()}<path d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>`,
  edit: `${svgStart()}<path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>`,
  trash: `${svgStart()}<polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>`,
  check: `${svgStart()}<polyline points="20 6 9 17 4 12"/></svg>`,
  x: `${svgStart()}<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
  alert: `${svgStart()}<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`,
  loader: `${svgStart()}<line x1="12" y1="2" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="22"/><line x1="4.93" y1="4.93" x2="7.76" y2="7.76"/><line x1="16.24" y1="16.24" x2="19.07" y2="19.07"/><line x1="2" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="22" y2="12"/><line x1="4.93" y1="19.07" x2="7.76" y2="16.24"/><line x1="16.24" y1="7.76" x2="19.07" y2="4.93"/></svg>`,
  seat: `${svgStart()}<path d="M4 10V6a2 2 0 012-2h2"/><path d="M14 4h2a2 2 0 012 2v4"/><path d="M4 14v4a2 2 0 002 2h2"/><path d="M14 18h2a2 2 0 002-2v-4"/><rect x="8" y="8" width="8" height="8" rx="1"/></svg>`,
  userCheck: `${svgStart()}<path d="M16 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="8.5" cy="7" r="4"/><polyline points="17 11 19 13 23 9"/></svg>`,
  play: `${svgStart()}<polygon points="5 3 19 12 5 21 5 3"/></svg>`,
  circleDot: `${svgStart()}<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/></svg>`,
  venusMars: `${svgStart()}<circle cx="8" cy="8" r="3"/><path d="M12 5l3-3"/><path d="M15 2h3v3"/><circle cx="16" cy="16" r="3"/><path d="M8 11v2a4 4 0 004 4"/></svg>`,
  cigarette: `${svgStart()}<line x1="4" y1="20" x2="16" y2="20"/><line x1="6" y1="16" x2="14" y2="16"/><path d="M8 12h6a2 2 0 012 2v2"/></svg>`,
  ban: `${svgStart()}<circle cx="12" cy="12" r="10"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/></svg>`,
  inbox: `${svgStart()}<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11L2 12v6a2 2 0 002 2h16a2 2 0 002-2v-6l-3.45-6.89A2 2 0 0016.76 4H7.24a2 2 0 00-1.79 1.11z"/></svg>`,
  preview: `${svgStart()}<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`,
  lightbulb: `${svgStart()}<path d="M9 18h6M10 22h4M12 2a7 7 0 00-4 12.33V17h8v-2.67A7 7 0 0012 2z"/></svg>`,
  briefcase: `${svgStart()}<rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16"/></svg>`,
  steering: `${svgStart()}<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/></svg>`,
  logIn: `${svgStart()}<path d="M15 3h4a2 2 0 012 2v14a2 2 0 01-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/></svg>`,
  externalLink: `${svgStart()}<path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
  chart: `${svgStart()}<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`,
  send: `${svgStart()}<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>`,
};

/** Wrap icon for mobile nav / inline */
export function navIcon(name) {
  const h = icons[name];
  if (!h) return '';
  return `<span class="nav-ic">${h}</span>`;
}
