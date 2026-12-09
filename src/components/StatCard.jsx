export default function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  accent = 'indigo',
  onClick,
}) {
  const Component = onClick ? 'button' : 'div';

  return (
    <Component
      type={onClick ? 'button' : undefined}
      className={`stat-card stat-card-${accent} ${onClick ? 'stat-card-clickable' : ''}`}
      onClick={onClick}
    >
      <div className="stat-card-body">
        <span className="stat-card-title">{title}</span>
        <strong className="stat-card-value">{value}</strong>
        {subtitle && <span className="stat-card-subtitle">{subtitle}</span>}
      </div>
      {Icon && (
        <div className="stat-card-icon" aria-hidden="true">
          <Icon size={22} />
        </div>
      )}
    </Component>
  );
}
