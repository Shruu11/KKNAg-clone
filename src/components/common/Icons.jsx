export function ChevronDown({ size = 12, ...props }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" fill="none" aria-hidden="true" {...props}>
      <path d="M1.5 4 6 8.5 10.5 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Hamburger(props) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" {...props}>
      <rect y="2" width="18" height="2.4" rx="1" fill="currentColor" />
      <rect y="7.8" width="18" height="2.4" rx="1" fill="currentColor" />
      <rect y="13.6" width="18" height="2.4" rx="1" fill="currentColor" />
    </svg>
  );
}

export function Close(props) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" {...props}>
      <path d="M3 3l12 12M15 3 3 15" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export function ArrowLeftSmall(props) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" {...props}>
      <circle cx="10" cy="10" r="10" fill="#fff" />
      <path d="M11.5 6 7.5 10l4 4" stroke="#56589c" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowRightSmall(props) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" {...props}>
      <circle cx="10" cy="10" r="10" fill="#fff" />
      <path d="M8.5 6l4 4-4 4" stroke="#56589c" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const SOCIAL_PATHS = {
  facebook:
    "M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8v3h2.6V21h2.9Z",
  x: "M17.3 3.5h2.9l-6.4 7.3 7.5 9.9h-5.9l-4.6-6-5.3 6H2.6l6.8-7.8L2.2 3.5h6l4.2 5.5 4.9-5.5Zm-1 15.5h1.6L7.8 5.1H6.1L16.3 19Z",
  instagram:
    "M12 7.4a4.6 4.6 0 1 0 0 9.2 4.6 4.6 0 0 0 0-9.2Zm0 7.6a3 3 0 1 1 0-6 3 3 0 0 1 0 6Zm4.8-8.9a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2ZM20.9 8c-.1-1.4-.4-2.7-1.4-3.6-1-1-2.2-1.3-3.6-1.4H8.1C6.7 3.1 5.4 3.4 4.5 4.4 3.5 5.3 3.2 6.6 3.1 8v7.9c.1 1.4.4 2.7 1.4 3.6 1 1 2.2 1.3 3.6 1.4h7.8c1.4-.1 2.7-.4 3.6-1.4 1-1 1.3-2.2 1.4-3.6V8Zm-2 10a3 3 0 0 1-1.7 1.7c-1.2.5-3.9.4-5.2.4s-4 .1-5.2-.4A3 3 0 0 1 5.1 18c-.5-1.2-.4-3.9-.4-5.2s-.1-4 .4-5.2A3 3 0 0 1 6.8 6c1.2-.5 3.9-.4 5.2-.4s4-.1 5.2.4A3 3 0 0 1 18.9 7.7c.5 1.2.4 3.9.4 5.2s.1 4-.4 5.1Z",
  youtube:
    "M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8ZM10 15V9l5.2 3-5.2 3Z",
  linkedin:
    "M6.9 8.9H3.6V20h3.3V8.9ZM5.2 3.5a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8ZM20.4 13.9c0-3-.6-5.3-4.1-5.3-1.7 0-2.8.9-3.3 1.8V8.9H9.8V20h3.3v-5.5c0-1.4.3-2.8 2.1-2.8 1.8 0 1.8 1.7 1.8 2.9V20h3.4v-6.1Z",
};

export function SocialIcon({ network, ...props }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path d={SOCIAL_PATHS[network]} fill="currentColor" />
    </svg>
  );
}
