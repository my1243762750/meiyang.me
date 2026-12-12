const icons = {
  code: <path d="m8 6-6 6 6 6m8-12 6 6-6 6m-2-15-4 18" />,
  folder: <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" />,
  book: <path d="M12 6v15M3 18V4h4a5 5 0 0 1 5 4 5 5 0 0 1 5-4h4v14h-4a5 5 0 0 0-5 3 5 5 0 0 0-5-3Z" />,
  arrow: <path d="M4 12h15m-6-6 6 6-6 6" />,
  back: <path d="M20 12H5m6-6-6 6 6 6" />,
  external: <path d="M6 18 18 6M8 6h10v10" />,
  exam: <><rect x="5" y="3" width="14" height="18" rx="2" /><path d="m8 12 3 3 5-6" /></>,
  photo: <><path d="M8 6l2-2h4l2 2h3a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z" /><circle cx="12" cy="13" r="3" /></>,
  chat: <path d="M21 11.5a8.4 8.4 0 0 1-8.5 8.5H4l1.8-3.5A8.2 8.2 0 0 1 4 11.5 8.4 8.4 0 0 1 12.5 3a8.4 8.4 0 0 1 8.5 8.5ZM8 12h.01m4 0h.01m4 0h.01" />,
  spark: <path d="M12 2c0 6.5 3.5 10 10 10-6.5 0-10 3.5-10 10 0-6.5-3.5-10-10-10 6.5 0 10-3.5 10-10Z" />,
  layers: <path d="m12 3 9 5-9 5-9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5" />,
  browser: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18M7 6.5h.01m3 0h.01m0 6-2 2 2 2m4-4 2 2-2 2" /></>,
  grid: <><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></>,
  video: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="m10 9 5 3-5 3Z" /></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4m8-4v4" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  cloud: <path d="M7 17h11a4 4 0 0 0 .6-7.95A6.5 6.5 0 0 0 6 10.2 3.5 3.5 0 0 0 7 17Z" />,
  network: <><rect x="9" y="3" width="6" height="6" rx="1" /><rect x="3" y="15" width="6" height="6" rx="1" /><rect x="15" y="15" width="6" height="6" rx="1" /><path d="M12 9v3m-6 3v-3h12v3" /></>,
  terminal: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="m7 9 3 3-3 3m6 0h4" /></>,
  phone: <><rect x="6" y="2" width="12" height="20" rx="3" /><path d="M11 18h2" /></>,
  branch: <><circle cx="6" cy="6" r="2" /><circle cx="6" cy="18" r="2" /><circle cx="18" cy="6" r="2" /><path d="M6 8v8m12-8c0 4-3 5-7 5H6" /></>,
  person: <><circle cx="12" cy="8" r="3" /><path d="M5 20v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2" /></>,
  compass: <><circle cx="12" cy="12" r="9" /><path d="m15.5 8.5-2 5-5 2 2-5Z" /></>,
}

export type SiteIconName = keyof typeof icons

export default function SiteIcon({ name }: { name: SiteIconName }) {
  return (
    <svg className="site-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
      {icons[name]}
    </svg>
  )
}
