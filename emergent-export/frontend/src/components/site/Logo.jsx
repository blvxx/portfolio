import { Link } from "react-router-dom";

export const LogoMark = ({ className = "h-9 w-9" }) => (
  <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="blvxx-g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#8B5CF6" />
        <stop offset="1" stopColor="#3B1A86" />
      </linearGradient>
    </defs>
    <rect width="64" height="64" rx="18" fill="url(#blvxx-g)" />
    <path d="M20 14v36" stroke="#F5F3FF" strokeWidth="7" strokeLinecap="round" />
    <circle cx="34" cy="38" r="11" fill="none" stroke="#F5F3FF" strokeWidth="7" />
    <circle cx="47" cy="17" r="4" fill="#E9D5FF" />
  </svg>
);

export const Logo = () => (
  <Link to="/" className="group flex items-center gap-2.5" data-testid="nav-logo-link" aria-label="blvxx — на главную">
    <span className="transition-transform duration-500 group-hover:rotate-[-8deg]"><LogoMark /></span>
    <span className="font-display text-lg font-bold tracking-tight wordmark">blvxx</span>
  </Link>
);
