import {
  Eye,
  Pencil,
  Trash2,
  UserPlus,
  Users,
  SearchX,
  Sparkles,
  FlaskConical,
} from 'lucide-react';
import SearchBar from './SearchBar';

const DEPT_SHORT_LABELS = {
  'Electronics and Communication Engineering': 'ECE',
  'Computer Science Engineering': 'CSE',
  'Electrical and Electronics Engineering': 'EEE',
  'Mechanical Engineering': 'MECH',
  'Civil Engineering': 'CIVIL',
  'Information Technology': 'IT',
};

export default function StudentTable({
  students,
  totalCount,
  sampleCount,
  searchQuery,
  onSearchChange,
  departmentFilter,
  onDepartmentChange,
  yearFilter,
  onYearChange,
  recordFilter,
  onRecordFilterChange,
  onResetFilters,
  onAddStudent,
  onViewStudent,
  onEditStudent,
  onDeleteStudent,
  onClearSamples,
  onLoadSamples,
}) {
  return (
    <div className="directory-container">
      {/* Directory Header & Actions */}
      <div className="directory-toolbar">
        <div>
          <h2 className="section-heading">Registered Students</h2>
          <p className="section-subheading">
            Complete academic registry persisted in your browser
          </p>
        </div>

        <div className="directory-toolbar-actions">
          {sampleCount > 0 ? (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClearSamples}
            >
              <FlaskConical size={16} />
              <span>Clear Sample ({sampleCount})</span>
            </button>
          ) : (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onLoadSamples}
            >
              <Sparkles size={16} />
              <span>Load Sample Data</span>
            </button>
          )}

          <button
            type="button"
            className="btn btn-primary"
            onClick={onAddStudent}
          >
            <UserPlus size={16} />
            <span>Add Student</span>
          </button>
        </div>
      </div>

      {/* Search & Filters */}
      <SearchBar
        searchQuery={searchQuery}
        onSearchChange={onSearchChange}
        departmentFilter={departmentFilter}
        onDepartmentChange={onDepartmentChange}
        yearFilter={yearFilter}
        onYearChange={onYearChange}
        recordFilter={recordFilter}
        onRecordFilterChange={onRecordFilterChange}
        onResetFilters={onResetFilters}
        filteredCount={students.length}
        totalCount={totalCount}
      />

      {/* Table or Empty State */}
      <div className="panel-card table-card">
        {totalCount === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">
              <Users size={34} />
            </div>
            <h3>No Students Registered</h3>
            <p>
              Your student directory is currently empty. Add a new student record or load
              clearly labeled sample records to test the system.
            </p>
            <div className="empty-actions">
              <button type="button" className="btn btn-primary" onClick={onAddStudent}>
                <UserPlus size={16} />
                <span>Register First Student</span>
              </button>
              <button type="button" className="btn btn-secondary" onClick={onLoadSamples}>
                <Sparkles size={16} />
                <span>Load Sample Data</span>
              </button>
            </div>
          </div>
        ) : students.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">
              <SearchX size={34} />
            </div>
            <h3>No Matching Students Found</h3>
            <p>
              No student records match your current search query or filter selections.
            </p>
            <div className="empty-actions">
              <button type="button" className="btn btn-secondary" onClick={onResetFilters}>
                Reset Search & Filters
              </button>
            </div>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="student-table">
              <thead>
                <tr>
                  <th>Student ID</th>
                  <th>Student Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Department</th>
                  <th>Year</th>
                  <th className="th-actions">Actions</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student) => (
                  <tr key={student.id}>
                    <td data-label="Student ID">
                      <span className="student-id-pill">{student.studentId}</span>
                    </td>
                    <td data-label="Student Name">
                      <div className="table-name-cell">
                        <span className="table-student-name">{student.fullName}</span>
                        {student.isSample && (
                          <span className="badge badge-sample" title="Sample test record">
                            Sample
                          </span>
                        )}
                      </div>
                    </td>
                    <td data-label="Email" className="cell-muted">
                      {student.email}
                    </td>
                    <td data-label="Phone" className="cell-nowrap">
                      {student.phone}
                    </td>
                    <td data-label="Department">
                      <span className="dept-chip" title={student.department}>
                        <span className="dept-code">
                          {DEPT_SHORT_LABELS[student.department] || 'DEPT'}
                        </span>
                        <span className="dept-full">{student.department}</span>
                      </span>
                    </td>
                    <td data-label="Year">
                      <span className="year-pill">{student.year}</span>
                    </td>
                    <td data-label="Actions" className="td-actions">
                      <div className="table-actions">
                        <button
                          type="button"
                          className="action-btn action-view"
                          onClick={() => onViewStudent(student)}
                          title="View full details"
                          aria-label={`View details for ${student.fullName}`}
                        >
                          <Eye size={15} />
                        </button>
                        <button
                          type="button"
                          className="action-btn action-edit"
                          onClick={() => onEditStudent(student)}
                          title="Edit student"
                          aria-label={`Edit ${student.fullName}`}
                        >
                          <Pencil size={15} />
                        </button>
                        <button
                          type="button"
                          className="action-btn action-delete"
                          onClick={() => onDeleteStudent(student)}
                          title="Delete student"
                          aria-label={`Delete ${student.fullName}`}
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
