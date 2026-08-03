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
    primary: 'bg-gold text-ink hover:bg-[#e0ae5d]',
    secondary:
      'border border-forest text-forest hover:bg-forest hover:text-white',
    light: 'border border-white/50 text-white hover:bg-white hover:text-forest',
  };
  return (
    <Link
      className={`inline-flex min-h-11 items-center justify-center rounded-full px-6 py-2.5 text-sm font-bold no-underline transition-colors ${styles[variant]} ${className}`}
      {...props}
    />
  );
}
