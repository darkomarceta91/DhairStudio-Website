export default function Button({
  children,
  href,
  onClick,
  type = 'button',
  variant = 'primary',
  className = '',
  ...props
}) {
  const baseStyles =
    'inline-flex items-center justify-center gap-2 min-h-[44px] max-w-full px-4 sm:px-7 py-3 text-xs sm:text-[13px] font-medium tracking-[0.1em] sm:tracking-[0.16em] uppercase text-center sm:whitespace-nowrap shrink-0 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B5925F] focus-visible:ring-offset-2 focus-visible:ring-offset-white cursor-pointer';

  const variants = {
    primary:
      'bg-[#141416] text-white hover:bg-[#B5925F] hover:text-[#141416] active:scale-[0.99]',
    gold:
      'bg-[#C8A97E] text-[#141416] hover:bg-[#B5925F] active:scale-[0.99]',
    outlineDark:
      'border border-[#141416]/35 text-[#141416] hover:border-[#B5925F] hover:bg-[#141416] hover:text-white bg-white/75',
    outlineGold:
      'border border-[#C8A97E] text-[#141416] hover:bg-[#C8A97E] hover:text-[#141416] bg-transparent',
    dark:
      'bg-[#141416] text-white hover:bg-[#2A2A2E] active:scale-[0.99]',
  };

  const combinedClassName = `${baseStyles} ${variants[variant] || variants.primary} ${className}`;

  if (href) {
    return (
      <a href={href} onClick={onClick} className={combinedClassName} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={combinedClassName} {...props}>
      {children}
    </button>
  );
}
