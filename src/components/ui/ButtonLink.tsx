import Link from 'next/link';
import type { ComponentPropsWithoutRef } from 'react';
type Props = ComponentPropsWithoutRef<typeof Link> & {
  variant?: 'primary' | 'secondary' | 'light';
};
export function ButtonLink({
  className = '',
  variant = 'primary',
  ...props
}: Props) {
  const styles = {
    primary: 'bg-brand-primary text-white hover:bg-[#117d8b]',
    secondary:
      'border border-forest text-forest hover:bg-forest hover:text-white',
    light: 'border border-white/50 text-white hover:bg-white hover:text-forest',
  };
  return (
    <Link
      className={`inline-flex min-h-12 items-center justify-center rounded-full px-7 py-3 text-sm font-bold tracking-wide no-underline transition-all hover:-translate-y-0.5 ${styles[variant]} ${className}`}
      {...props}
    />
  );
}
