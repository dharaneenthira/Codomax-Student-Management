import { Menu, UserPlus, Users } from 'lucide-react';

const VIEW_TITLES = {
  dashboard: {
    title: 'Overview Dashboard',
    subtitle: 'Real-time enrollment insights and student administration',
  },
  students: {
    title: 'Student Directory',
    subtitle: 'Search, filter, inspect, edit, and manage student records',
  },
  register: {
    title: 'Student Registration',
    subtitle: 'Enroll a new student into the academic registry',
  },
  edit: {
    title: 'Edit Student Record',
    subtitle: 'Update student information and validate academic details',
  },
};

export default function Navbar({
  activeView,
  onToggleSidebar,
  onQuickRegister,
  onViewDirectory,
}) {
  const meta = VIEW_TITLES[activeView] || VIEW_TITLES.dashboard;

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button
          type="button"
          className="menu-toggle-btn"
          onClick={onToggleSidebar}
          aria-label="Open navigation menu"
        >
          <Menu size={20} />
        </button>
        <div>
          <h1 className="topbar-title">{meta.title}</h1>
          <p className="topbar-subtitle">{meta.subtitle}</p>
        </div>
      </div>

      <div className="topbar-actions">
        {activeView !== 'students' && (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onViewDirectory}
          >
            <Users size={16} />
            <span>View Directory</span>
          </button>
        )}
        {activeView !== 'register' && activeView !== 'edit' && (
          <button
            type="button"
            className="btn btn-primary"
            onClick={onQuickRegister}
          >
            <UserPlus size={16} />
            <span>Register Student</span>
          </button>
        )}
      </div>
    </header>
  );
}
