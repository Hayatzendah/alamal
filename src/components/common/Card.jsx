const Card = ({
  children,
  className = '',
  hoverable = true,
  onClick,
  ...props
}) => {
  const baseClasses = 'bg-white rounded-lg shadow-md overflow-hidden';
  const hoverClasses = hoverable ? 'card-hover' : '';
  const clickableClasses = onClick ? 'cursor-pointer' : '';
  return (
    <div
      className={`${baseClasses} ${hoverClasses} ${clickableClasses} ${className}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </div>
  );
};


export default Card;
