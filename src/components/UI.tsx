import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

export const PageContainer: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => (
  <div className={`space-y-6 sm:space-y-8 ${className}`}>{children}</div>
);

export const Surface: React.FC<{
  children: React.ReactNode;
  className?: string;
  subtle?: boolean;
  onClick?: () => void;
}> = ({ children, className = '', subtle = false, onClick }) => {
  const Tag = onClick ? 'button' : 'div';
  return (
    <Tag
      {...(onClick ? { type: 'button' as const, onClick } : {})}
      className={`rounded-2xl border border-[#E8E6F0] ${
        subtle
          ? 'bg-[#EFEEF5]'
          : 'bg-white shadow-[0_2px_10px_rgba(18,19,26,0.045)]'
      } ${
        onClick
          ? 'w-full text-left cursor-pointer transition-all hover:border-[#D5D2E0] hover:shadow-[0_4px_14px_rgba(18,19,26,0.07)] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E53E4D]'
          : ''
      } ${className}`}
    >
      {children}
    </Tag>
  );
};

export const ProgressBar: React.FC<{
  value: number;
  max?: number;
  heightClass?: string;
  accent?: boolean;
}> = ({ value, max = 100, heightClass = 'h-1.5', accent = true }) => {
  const pct = max > 0 ? Math.min(100, Math.max(0, Math.round((value / max) * 100))) : 0;
  return (
    <div
      className={`w-full overflow-hidden rounded-full bg-[#F3F4F6] ${heightClass}`}
      role="progressbar"
      aria-valuenow={pct}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className={`h-full rounded-full transition-transform duration-200 origin-left ${
          accent ? 'bg-gradient-to-r from-[#E53E4D] to-[#FF6B78]' : 'bg-[#12131A]'
        }`}
        style={{ transform: `scaleX(${pct / 100})` }}
      />
    </div>
  );
};

export const SectionHeader: React.FC<{
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  as?: 'h1' | 'h2';
}> = ({ title, subtitle, action, as = 'h2' }) => {
  const Heading = as;
  const headingClass =
    as === 'h1'
      ? 'text-2xl sm:text-[26px] font-semibold tracking-tight text-[#111111] leading-tight'
      : 'text-base sm:text-lg font-semibold tracking-tight text-[#111111] leading-snug';
  return (
    <div className="flex flex-wrap items-end justify-between gap-3 mb-4">
      <div className="min-w-0 max-w-2xl">
        <Heading className={headingClass}>{title}</Heading>
        {subtitle && (
          <p className="text-sm text-[#6B7280] mt-1 leading-relaxed">{subtitle}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
};

export const Button: React.FC<
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
    size?: 'sm' | 'md' | 'lg';
  }
> = ({ variant = 'primary', size = 'md', className = '', children, ...props }) => {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all whitespace-nowrap shrink-0 disabled:opacity-45 disabled:pointer-events-none active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E53E4D] focus-visible:ring-offset-2';
  const sizing =
    size === 'sm'
      ? 'min-h-[42px] px-3.5 text-xs'
      : size === 'lg'
        ? 'min-h-[48px] px-6 text-sm'
        : 'min-h-[44px] px-5 text-sm';
  const variants = {
    primary: 'bg-[#E53E4D] text-white shadow-[0_4px_12px_rgba(229,62,77,0.25)] hover:bg-[#C92F3A] active:bg-[#B22530]',
    secondary: 'bg-[#12131A] text-white hover:bg-[#262734] active:bg-[#000000]',
    outline: 'bg-white text-[#12131A] border border-[#E8E6F0] hover:bg-[#EFEEF5]',
    ghost: 'bg-transparent text-[#686B7B] hover:text-[#12131A] hover:bg-[#EFEEF5]',
    danger: 'bg-[#FDECEF] text-[#C92F3A] border border-[#F5C7CC] hover:bg-[#F9D8DA]',
  };
  return (
    <button className={`${base} ${sizing} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

export const IconButton: React.FC<
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    tone?: 'neutral' | 'danger';
    size?: 'sm' | 'md';
  }
> = ({ tone = 'neutral', size = 'sm', className = '', children, ...props }) => {
  const dims = size === 'md' ? 'h-11 w-11' : 'h-10 w-10';
  const color =
    tone === 'danger'
      ? 'text-[#6B7280] hover:bg-[#FCEEEF] hover:text-[#C92F3A]'
      : 'text-[#6B7280] hover:bg-[#F3F4F6] hover:text-[#111111]';
  return (
    <button
      type="button"
      className={`inline-flex items-center justify-center rounded-lg transition-colors shrink-0 disabled:opacity-40 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5484D] ${dims} ${color} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export function SegmentedTabs<T extends string>({
  items,
  value,
  onChange,
  ariaLabel,
  className = '',
}: {
  items: ReadonlyArray<{ id: T; label: string }>;
  value: T;
  onChange: (next: T) => void;
  ariaLabel?: string;
  className?: string;
}) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={`flex flex-wrap items-center gap-1 p-1 bg-[#EFEEF5] rounded-xl w-fit max-w-full ${className}`}
    >
      {items.map((item) => {
        const active = value === item.id;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(item.id)}
            className={`min-h-[40px] px-2.5 sm:px-3.5 py-1.5 text-[11px] sm:text-xs font-semibold rounded-lg whitespace-nowrap shrink-0 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E53E4D] ${
              active
                ? 'bg-white text-[#C92F3A] shadow-[0_2px_6px_rgba(18,19,26,0.08)]'
                : 'text-[#686B7B] hover:text-[#12131A]'
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}

export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className = '', ...props }, ref) => (
  <input
    ref={ref}
    className={`w-full min-h-[44px] rounded-lg border border-[#E5E7EB] bg-white px-3.5 text-sm text-[#111111] placeholder-[#9CA3AF] focus:border-[#111111] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5484D]/25 disabled:bg-[#F3F4F6] disabled:text-[#9CA3AF] ${className}`}
    {...props}
  />
));
Input.displayName = 'Input';

export const Textarea: React.FC<React.TextareaHTMLAttributes<HTMLTextAreaElement>> = ({
  className = '',
  ...props
}) => (
  <textarea
    className={`w-full rounded-lg border border-[#E5E7EB] bg-white p-3.5 text-sm text-[#111111] placeholder-[#9CA3AF] focus:border-[#111111] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5484D]/25 disabled:bg-[#F3F4F6] disabled:text-[#9CA3AF] ${className}`}
    {...props}
  />
);

export const Select: React.FC<React.SelectHTMLAttributes<HTMLSelectElement>> = ({
  className = '',
  children,
  ...props
}) => (
  <select
    className={`w-full min-h-[44px] rounded-lg border border-[#E5E7EB] bg-white px-3.5 text-sm text-[#111111] focus:border-[#111111] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5484D]/25 disabled:bg-[#F3F4F6] disabled:text-[#9CA3AF] ${className}`}
    {...props}
  >
    {children}
  </select>
);

export const EmptyState: React.FC<{
  title: string;
  description: string;
  action?: React.ReactNode;
}> = ({ title, description, action }) => (
  <div className="rounded-xl border border-dashed border-[#D1D5DB] bg-white px-6 py-10 text-center">
    <p className="text-sm font-semibold text-[#111111]">{title}</p>
    <p className="text-sm text-[#6B7280] mt-1.5 max-w-sm mx-auto leading-relaxed">{description}</p>
    {action && <div className="mt-5 flex justify-center">{action}</div>}
  </div>
);

export const Modal: React.FC<{
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}> = ({ open, onClose, title, children }) => {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;
    previousFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const focusFirst = () => {
      const root = dialogRef.current;
      if (!root) return;
      const focusable = root.querySelectorAll<HTMLElement>(
        'input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length > 0) {
        const preferred = Array.from(focusable).find((el) => el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT');
        (preferred ?? focusable[0]).focus();
      } else {
        root.focus();
      }
    };

    const timer = window.setTimeout(focusFirst, 10);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        ).filter((el) => el.offsetParent !== null);
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKey);
      if (previousFocusRef.current && typeof previousFocusRef.current.focus === 'function') {
        previousFocusRef.current.focus();
      }
    };
  }, [open, onClose]);

  if (!open) return null;
  const modalNode = (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#111111]/55 p-0 sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="w-full max-w-lg rounded-t-2xl sm:rounded-2xl bg-white border border-[#E5E7EB] shadow-[0_12px_32px_rgba(17,17,17,0.14)] max-h-[90dvh] flex flex-col oyl-fade-up focus:outline-none"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E5E7EB] px-5 py-3.5 shrink-0">
          <h3 className="text-base font-semibold text-[#111111]">{title}</h3>
          <IconButton onClick={onClose} aria-label="Close modal">
            <X className="w-4 h-4" />
          </IconButton>
        </div>
        <div className="overflow-y-auto p-5 pb-safe">{children}</div>
      </div>
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(modalNode, document.body) : modalNode;
};
