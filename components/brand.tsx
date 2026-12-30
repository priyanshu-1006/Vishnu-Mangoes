import { RouteLink as Link } from "./route-transition";

export function MangoMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true" focusable="false">
      <circle cx="24" cy="24" r="22" stroke="currentColor" strokeWidth="1.3" />
      <path d="M27.7 16.3c7.1-.2 11.7 4.6 10 10.9-1.8 6.5-9.2 11.9-16.5 11.9-6.4 0-10.5-4.3-9.6-10.1.8-5.6 6.7-12.4 16.1-12.7Z" fill="currentColor" />
      <path d="M27.4 17.4c1.1-5.7 5.4-9.1 10.9-9-2 5.2-5.5 8.4-10.9 9Z" fill="var(--mark-leaf, #f8e9ca)" />
      <path d="M16.1 31.2c-.2-3.7 3-8.2 7.2-9.9" stroke="var(--mark-vein, #483211)" strokeWidth="1.55" strokeLinecap="round" />
    </svg>
  );
}

export function Brand() {
  return (
    <Link className="wordmark" href="/" prefetch={false}>
      <MangoMark className="brand-mark" />
      <span className="brand-type"><span>Vishnu</span>{" "}<span>Mangoes</span></span>
    </Link>
  );
}
