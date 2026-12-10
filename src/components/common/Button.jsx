import { Link } from 'react-router-dom';
import { cn } from '../../utils/cn';

const variants = {
  primary:
    'bg-[#2563EB] text-white hover:bg-[#1D4ED8] border border-transparent shadow-xs',
  dark:
    'bg-[#101828] text-white hover:bg-[#1D2939] border border-transparent shadow-xs',
  secondary:
    'bg-white text-[#101828] hover:bg-[#F8FAFC] border border-[#D0D5DD]',
  ghost:
    'bg-transparent text-[#344054] hover:text-[#101828] hover:bg-[#F8FAFC] border border-transparent',
};

const sizes = {
  sm: 'px-3.5 py-2 text-sm',
  md: 'px-5 py-2.5 text-sm sm:text-base',
  lg: 'px-6 py-3 text-base',
};

export default function Button({
  to,
  href,
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}) {
  const classes = cn(
    'inline-flex items-center justify-center gap-2 font-medium rounded-lg transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer',
    variants[variant],
    sizes[size],
    className
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
