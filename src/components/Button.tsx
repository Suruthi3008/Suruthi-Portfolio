import type { ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';

type Variant = 'primary' | 'secondary';

interface ButtonProps {
  href: string;
  children: ReactNode;
  variant?: Variant;
  icon?: ReactNode;
  download?: boolean;
  external?: boolean;
  className?: string;
}

const variants: Record<Variant, string> = {
  primary:
    'bg-accent text-ink hover:bg-cyan-300 hover:shadow-glow',
  secondary:
    'glass text-slate-100 hover:border-accent/60 hover:text-accent',
};

/** Reusable link-styled button. Renders an anchor so it works for mailto, file and page links. */
export default function Button({
  href,
  children,
  variant = 'primary',
  icon,
  download,
  external,
  className = '',
}: ButtonProps) {
  const isExternal = external ?? /^https?:\/\//.test(href);

  return (
    <a
      href={href}
      download={download || undefined}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 ${variants[variant]} ${className}`}
    >
      {icon ?? (isExternal ? <ArrowUpRight size={16} aria-hidden="true" /> : null)}
      {children}
    </a>
  );
}
