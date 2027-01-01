import type { ReactNode } from 'react';

/** Icon drawings from the design system, on a 24 px grid. */
export const ICONS = {
  spark: <path d="M12 3c1 5.5 3.5 8 9 9-5.5 1-8 3.5-9 9-1-5.5-3.5-8-9-9 5.5-1 8-3.5 9-9z" />,
  chevron: <path d="M6 9l6 6 6-6" />,
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  flag: <path d="M6 21V4h11l-2.5 4L17 12H6" />,
  close: <path d="M7 7L17 17M17 7L7 17" />,
  search: <><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5" /></>,
  download: <path d="M12 4V15M8 11L12 15L16 11M4 15V18Q4 20 6 20H18Q20 20 20 18V15" />,
  upload: <path d="M12 15V4M8 8L12 4L16 8M4 15V18Q4 20 6 20H18Q20 20 20 18V15" />,
  more: <><circle cx="5" cy="12" r="1.9" /><circle cx="12" cy="12" r="1.9" /><circle cx="19" cy="12" r="1.9" /></>,
  send: <path d="M12 20V5M5.5 11L12 4.5l6.5 6.5" />,
  minus: <path d="M6 12H18" />,
  plus: <path d="M6 12H18M12 6V18" />,
  home: <><path d="M4 10.5L12 4l8 6.5V18a2 2 0 01-2 2H6a2 2 0 01-2-2z" /><path d="M9.5 16h5" /></>,
  projects: <path d="M3 7a2 2 0 012-2h4l2 2.5h8a2 2 0 012 2V17a2 2 0 01-2 2H5a2 2 0 01-2-2z" />,
  tasks: <><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" /><path d="M9 3h6v4H9zM9 12h6M9 16h4" /></>,
  clients: <><circle cx="12" cy="8" r="3.25" /><path d="M6 20v-1a6 6 0 0112 0v1M17.2 5a3 3 0 010 6M20 14.2c1.4 1 2.2 2.6 2.2 4.8M6.8 5a3 3 0 000 6M4 14.2c-1.4 1-2.2 2.6-2.2 4.8" /></>,
  calendar: <path d="M6 5.5h12a2 2 0 012 2V18a2 2 0 01-2 2H6a2 2 0 01-2-2V7.5a2 2 0 012-2zM4 10.5h16M8.5 3.5v4M15.5 3.5v4" />,
  finance: <><path d="M5.5 7.5h12a2 2 0 012 2V18a2 2 0 01-2 2h-12a2 2 0 01-2-2V7a2 2 0 012-2H16v2.5M19.5 11.5H16a2.25 2.25 0 000 4.5h3.5" /><path d="M3.5 7a.5.5 0 002 .5" /></>,
  analytics: <path d="M5 20v-7M12 20V5M19 20v-11" />,
  settings: <><path d="M9.71 5.7L9.92 2.99A9.25 9.25 0 0 1 14.08 2.99L14.29 5.7A6.7 6.7 0 0 1 16.31 6.87L18.77 5.69A9.25 9.25 0 0 1 20.85 9.3L18.6 10.84A6.7 6.7 0 0 1 18.6 13.16L20.85 14.7A9.25 9.25 0 0 1 18.77 18.31L16.31 17.13A6.7 6.7 0 0 1 14.29 18.3L14.08 21.01A9.25 9.25 0 0 1 9.92 21.01L9.71 18.3A6.7 6.7 0 0 1 7.69 17.13L5.23 18.31A9.25 9.25 0 0 1 3.15 14.7L5.4 13.16A6.7 6.7 0 0 1 5.4 10.84L3.15 9.3A9.25 9.25 0 0 1 5.23 5.69L7.69 6.87A6.7 6.7 0 0 1 9.71 5.7Z" /><circle cx="12" cy="12" r="3" /></>,
} satisfies Record<string, ReactNode>;
export type IconName = keyof typeof ICONS;
