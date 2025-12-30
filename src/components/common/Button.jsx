import { Link } from 'react-router-dom';
const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  onClick,
  href,
  type = 'button',
  className = '',
  icon = null,
  iconPosition = 'left',
  ...props
}) => {
  const baseClasses = 'btn-base inline-flex items-center justify-center gap-2 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2';
  const variantClasses = {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
    outline: 'btn-outline',
  };
  const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };
  const classes = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;
  if (href && href.startsWith('/')) {
    return (
      <Link to={href} className={classes} {...props}>
        {icon && iconPosition === 'right' && <span className="order-2">{icon}</span>}
        <span>{children}</span>
        {icon && iconPosition === 'left' && icon}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer" {...props}>
        {icon && iconPosition === 'right' && <span className="order-2">{icon}</span>}
        <span>{children}</span>
        {icon && iconPosition === 'left' && icon}
      </a>
    );
  }
  return (
    <button type={type} onClick={onClick} className={classes} {...props}>
      {icon && iconPosition === 'right' && <span className="order-2">{icon}</span>}
      <span>{children}</span>
      {icon && iconPosition === 'left' && icon}
    </button>
  );
};


export default Button;
