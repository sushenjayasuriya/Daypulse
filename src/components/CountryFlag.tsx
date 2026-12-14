import { useEffect, useState } from 'react';

interface CountryFlagProps {
  code: string;
  name?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<CountryFlagProps['size']>, string> = {
  xs: 'h-3.5 w-5 text-[9px]',
  sm: 'h-4 w-6 text-[10px]',
  md: 'h-5 w-7 text-[11px]',
  lg: 'h-7 w-10 text-xs',
};

export function CountryFlag({
  code,
  name,
  size = 'sm',
  className = '',
}: CountryFlagProps) {
  const [imgError, setImgError] = useState(false);
  const lower = code.toLowerCase();

  useEffect(() => {
    setImgError(false);
  }, [lower]);

  if (imgError) {
    return (
      <span
        aria-hidden="true"
        className={`inline-flex shrink-0 items-center justify-center rounded-[4px] border border-slate-900/15 bg-slate-900/5 font-mono font-bold uppercase text-slate-700 dark:border-white/15 dark:bg-white/10 dark:text-slate-200 ${SIZE_CLASSES[size]} ${className}`}
      >
        {code.toUpperCase()}
      </span>
    );
  }

  return (
    <img
      src={`https://flagcdn.com/w40/${lower}.png`}
      srcSet={`https://flagcdn.com/w80/${lower}.png 2x`}
      alt={name ? `${name} flag` : ''}
      aria-hidden={name ? undefined : true}
      loading="lazy"
      onError={() => setImgError(true)}
      className={`inline-block shrink-0 rounded-[4px] object-cover ring-1 ring-slate-900/15 dark:ring-white/20 ${SIZE_CLASSES[size]} ${className}`}
    />
  );
}
