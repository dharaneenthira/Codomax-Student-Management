import {
  Users,
  UserCheck,
  Building2,
  FlaskConical,
  UserPlus,
  ArrowRight,
  Eye,
  Pencil,
  Trash2,
  Sparkles,
} from 'lucide-react';
import StatCard from './StatCard';
import { DEPARTMENTS, YEARS_OF_STUDY } from '../utils/validation';

function getInitials(name = '') {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'ST';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export default function Dashboard({
  students,
  onQuickRegister,
  onNavigateDirectory,
  onFilterDepartment,
  onViewStudent,
  onEditStudent,
  onClearSamples,
  onLoadSamples,
}) {
  const totalStudents = students.length;
  const sampleStudents = students.filter((s) => s.isSample);
  const officialStudents = students.filter((s) => !s.isSample);

  const departmentCounts = DEPARTMENTS.map((dept) => {
    const count = students.filter((s) => s.department === dept).length;
    const percentage = totalStudents > 0 ? Math.round((count / totalStudents) * 100) : 0;
    return { department: dept, count, percentage };
  });

  const activeDepartmentCount = departmentCounts.filter((d) => d.count > 0).length;

  const yearCounts = YEARS_OF_STUDY.map((year) => {
    const count = students.filter((s) => s.year === year).length;
    const percentage = totalStudents > 0 ? Math.round((count / totalStudents) * 100) : 0;
    return { year, count, percentage };
  });

  const recentStudents = [...students]
    .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))
    .slice(0, 5);

  return (
    <div className="dashboard-container">
      {/* Quick Action Banner */}
      <section className="hero-banner" aria-label="Quick actions">
        <div className="hero-content">
          <span className="hero-eyebrow">Academic Administration Portal</span>
          <h2 className="hero-title">Manage Student Records with Confidence</h2>
          <p className="hero-description">
            Register new students, track department-wise enrollment, search records instantly,
            and keep everything persisted safely in browser storage.
          </p>
        </div>
        <div className="hero-actions">
          <button
            type="button"
            className="btn btn-primary btn-lg"
            onClick={onQuickRegister}
          >
            <UserPlus size={18} />
            <span>Quick Registration</span>
          </button>
          <button
            type="button"
            className="btn btn-outline-light btn-lg"
            onClick={onNavigateDirectory}
          >
            <span>Manage Students</span>
            <ArrowRight size={18} />
          </button>
        </div>
      </section>

      {/* Sample Notice Banner when sample records are present */}
      {sampleStudents.length > 0 && (
        <div className="info-banner" role="status">
          <div className="info-banner-text">
            <FlaskConical size={18} />
            <span>
              <strong>{sampleStudents.length}</strong> clearly marked{' '}
              <span className="badge badge-sample">Sample</span> record
              {sampleStudents.length > 1 ? 's are' : ' is'} currently loaded for testing alongside{' '}
              <strong>{officialStudents.length}</strong> official registration
              {officialStudents.length === 1 ? '' : 's'}.
            </span>
          </div>
          <button
            type="button"
            className="btn btn-ghost-sm"
            onClick={onClearSamples}
          >
            <Trash2 size={14} />
            <span>Clear Sample Data</span>
          </button>
        </div>
      )}

      {/* KPI Summary Cards */}
      <section className="stats-grid" aria-label="Summary statistics">
        <StatCard
          title="Total Registered Students"
          value={totalStudents}
          subtitle={`${officialStudents.length} official · ${sampleStudents.length} sample`}
          icon={Users}
          accent="indigo"
          onClick={onNavigateDirectory}
        />
        <StatCard
          title="Official Registrations"
          value={officialStudents.length}
          subtitle="Submitted via registration form"
          icon={UserCheck}
          accent="emerald"
        />
        <StatCard
          title="Active Departments"
          value={`${activeDepartmentCount} / ${DEPARTMENTS.length}`}
          subtitle="Departments with enrolled students"
          icon={Building2}
          accent="sky"
        />
        <StatCard
          title="Sample Test Records"
          value={sampleStudents.length}
          subtitle={sampleStudents.length > 0 ? 'Marked with Sample badge' : 'No sample records loaded'}
          icon={FlaskConical}
          accent="amber"
        />
      </section>

      {/* Main Content Grid */}
      <div className="dashboard-grid">
        {/* Department Breakdown */}
        <section className="panel-card" aria-labelledby="dept-heading">
          <div className="panel-header">
            <div>
              <h3 id="dept-heading" className="panel-title">
                Students by Department
              </h3>
              <p className="panel-subtitle">
                Click any department to filter the student directory
              </p>
            </div>
            <button
              type="button"
              className="text-link-btn"
              onClick={onNavigateDirectory}
            >
              View All
            </button>
          </div>

          <div className="department-list">
            {departmentCounts.map(({ department, count, percentage }) => (
              <button
                key={department}
                type="button"
                className="department-row"
                onClick={() => onFilterDepartment(department)}
              >
                <div className="department-row-top">
                  <span className="department-name">{department}</span>
                  <span className="department-count">
                    <strong>{count}</strong> {count === 1 ? 'student' : 'students'} ({percentage}%)
                  </span>
                </div>
                <div className="progress-track" aria-hidden="true">
                  <div
                    className="progress-fill"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Recent Registrations */}
        <section className="panel-card" aria-labelledby="recent-heading">
          <div className="panel-header">
            <div>
              <h3 id="recent-heading" className="panel-title">
                Recent Registrations
              </h3>
              <p className="panel-subtitle">
                Latest {recentStudents.length} student records added to the system
              </p>
            </div>
            <button
              type="button"
              className="text-link-btn"
              onClick={onNavigateDirectory}
            >
              Manage All
            </button>
          </div>

          {recentStudents.length === 0 ? (
            <div className="empty-state compact-empty">
              <div className="empty-icon">
                <Users size={28} />
              </div>
              <h4>No students registered yet</h4>
              <p>Register your first student or load sample data to explore the dashboard.</p>
              <div className="empty-actions">
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={onQuickRegister}
                >
                  <UserPlus size={15} />
                  <span>Register Student</span>
                </button>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={onLoadSamples}
                >
                  <Sparkles size={15} />
                  <span>Load Sample Data</span>
                </button>
              </div>
            </div>
          ) : (
            <ul className="recent-list">
              {recentStudents.map((student) => (
                <li key={student.id} className="recent-item">
                  <div className="recent-item-left">
                    <div className="avatar-circle" aria-hidden="true">
                      {getInitials(student.fullName)}
                    </div>
                    <div className="recent-meta">
                      <div className="recent-name-row">
                        <span className="recent-name">{student.fullName}</span>
                        {student.isSample && (
                          <span className="badge badge-sample">Sample</span>
                        )}
                      </div>
                      <span className="recent-details">
                        {student.studentId} • {student.department} • {student.year}
                      </span>
                    </div>
                  </div>

                  <div className="recent-actions">
                    <button
                      type="button"
                      className="icon-btn"
                      onClick={() => onViewStudent(student)}
                      title={`View ${student.fullName}`}
                      aria-label={`View ${student.fullName}`}
                    >
                      <Eye size={15} />
                    </button>
                    <button
                      type="button"
                      className="icon-btn"
                      onClick={() => onEditStudent(student)}
                      title={`Edit ${student.fullName}`}
                      aria-label={`Edit ${student.fullName}`}
                    >
                      <Pencil size={15} />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      {/* Year-wise Student Count */}
      <section className="panel-card" aria-labelledby="year-heading">
        <div className="panel-header">
          <div>
            <h3 id="year-heading" className="panel-title">
              Students by Year of Study
            </h3>
            <p className="panel-subtitle">
              Distribution across academic years from MySQL records
            </p>
          </div>
          <button
            type="button"
            className="text-link-btn"
            onClick={onNavigateDirectory}
          >
            View Directory
          </button>
        </div>

        <div className="department-list">
          {yearCounts.map(({ year, count, percentage }) => (
            <div key={year} className="department-row">
              <div className="department-row-top">
                <span className="department-name">{year}</span>
                <span className="department-count">
                  <strong>{count}</strong> {count === 1 ? 'student' : 'students'} ({percentage}%)
                </span>
              </div>
              <div className="progress-track" aria-hidden="true">
                <div
                  className="progress-fill"
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
