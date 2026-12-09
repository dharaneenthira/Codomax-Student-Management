import {
  GraduationCap,
  LayoutDashboard,
  Users,
  UserPlus,
  X,
  Database,
} from 'lucide-react';

export default function Sidebar({
  activeView,
  onNavigate,
  totalStudents,
  officialCount,
  sampleCount,
  isOpen,
  onClose,
}) {
  const navItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: LayoutDashboard,
    },
    {
      id: 'students',
      label: 'Student Directory',
      icon: Users,
      badge: totalStudents,
    },
    {
      id: 'register',
      label: 'Register Student',
      icon: UserPlus,
    },
  ];

  const handleNavClick = (viewId) => {
    onNavigate(viewId);
    onClose();
  };

  return (
    <>
      {isOpen && (
        <div
          className="sidebar-backdrop"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside className={`sidebar ${isOpen ? 'sidebar-open' : ''}`} aria-label="Primary navigation">
        <div className="sidebar-header">
          <div className="brand">
            <div className="brand-logo" aria-hidden="true">
              <GraduationCap size={22} />
            </div>
            <div className="brand-text">
              <span className="brand-name">Codomax</span>
              <span className="brand-subtitle">Student Admin</span>
            </div>
          </div>

          <button
            type="button"
            className="sidebar-close-btn"
            onClick={onClose}
            aria-label="Close navigation menu"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="sidebar-nav">
          <p className="sidebar-section-label">Management</p>
          <ul className="nav-list">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive =
                activeView === item.id ||
                (item.id === 'register' && activeView === 'edit');

              return (
                <li key={item.id}>
                  <button
                    type="button"
                    className={`nav-item ${isActive ? 'nav-item-active' : ''}`}
                    onClick={() => handleNavClick(item.id)}
                  >
                    <Icon size={18} className="nav-icon" />
                    <span className="nav-label">{item.label}</span>
                    {typeof item.badge === 'number' && (
                      <span className="nav-badge">{item.badge}</span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="sidebar-footer">
          <div className="storage-card">
            <div className="storage-card-header">
              <Database size={15} />
              <span>LocalStorage Sync</span>
            </div>
            <p className="storage-card-meta">
              <strong>{officialCount}</strong> registered ·{' '}
              <strong>{sampleCount}</strong> sample
            </p>
            <span className="storage-status-pill">Auto-saved locally</span>
          </div>
          <p className="internship-credit">Codomax Digital Solutions • Week 2</p>
        </div>
      </aside>
    </>
  );
}
