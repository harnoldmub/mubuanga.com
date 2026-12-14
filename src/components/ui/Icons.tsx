import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export function ArrowUpRight(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden="true" {...props}>
      <path d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5" strokeLinecap="square" strokeLinejoin="miter" />
    </svg>
  );
}

export function ArrowRight(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden="true" {...props}>
      <path d="M2.5 8H13.5M13.5 8L9 3.5M13.5 8L9 12.5" strokeLinecap="square" />
    </svg>
  );
}

export function ArrowLeft(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden="true" {...props}>
      <path d="M13.5 8H2.5M2.5 8L7 3.5M2.5 8L7 12.5" strokeLinecap="square" />
    </svg>
  );
}

export function ArrowDown(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden="true" {...props}>
      <path d="M8 2.5V13.5M8 13.5L3.5 9M8 13.5L12.5 9" strokeLinecap="square" />
    </svg>
  );
}

export function ArrowUp(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden="true" {...props}>
      <path d="M8 13.5V2.5M8 2.5L3.5 7M8 2.5L12.5 7" strokeLinecap="square" />
    </svg>
  );
}

export function WhatsAppIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} aria-hidden="true" {...props}>
      <path
        d="M12 21a9 9 0 1 0-7.79-4.5L3 21l4.65-1.22A8.96 8.96 0 0 0 12 21Z"
        strokeLinejoin="round"
      />
      <path
        d="M9.5 8.8c.2-.4.4-.4.6-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4 0 .6l-.4.5c-.1.2-.1.3 0 .5.4.8 1.1 1.5 1.9 1.9.2.1.3.1.5 0l.5-.4c.2-.1.4-.1.6 0l1.6.7c.3.1.4.3.4.5v.5c0 .2 0 .4-.4.6-.5.3-1.5.6-2.7.1-1.3-.5-3-1.8-4.1-3.6-.9-1.5-.8-2.6-.6-3.1Z"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}

export function MonogramAMY(props: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" {...props}>
      <rect x="0.75" y="0.75" width="30.5" height="30.5" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M7.5 22L12.2 10H14L18.7 22M9.2 18.2H17M20.5 10L23.5 15.6L26.5 10M23.5 15.6V22"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}
