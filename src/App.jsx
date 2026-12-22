import { useEffect, useMemo, useState } from 'react';
import './App.css';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import StudentTable from './components/StudentTable';
import StudentForm from './components/StudentForm';
import StudentDetails from './components/StudentDetails';
import ConfirmDialog from './components/ConfirmDialog';
import Toast from './components/Toast';
import { useStudents } from './hooks/useStudents';

export default function App() {
  const {
    students,
    isLoading,
    apiError,
    fetchStudents,
    addStudent,
    updateStudent,
    deleteStudent,
  } = useStudents();

  const [activeView, setActiveView] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Search and filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('ALL');
  const [yearFilter, setYearFilter] = useState('ALL');
  const [recordFilter, setRecordFilter] = useState('ALL');

  // Selected records for modals / editing
  const [editingStudent, setEditingStudent] = useState(null);
  const [viewingStudent, setViewingStudent] = useState(null);
  const [confirmState, setConfirmState] = useState({
    isOpen: false,
    type: null,
    student: null,
  });

  // Toast notifications
  const [toasts, setToasts] = useState([]);

  const showToast = (type, title, message) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev, { id, type, title, message }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4200);
  };

  const dismissToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const officialCount = useMemo(
    () => students.filter((s) => !s.isSample).length,
    [students]
  );
  const sampleCount = students.length - officialCount;

  // Trigger backend search when searchQuery changes
  useEffect(() => {
    const timer = window.setTimeout(() => {
      fetchStudents(searchQuery);
    }, 250);
    return () => window.clearTimeout(timer);
  }, [searchQuery, fetchStudents]);

  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const matchesDepartment =
        departmentFilter === 'ALL' || student.department === departmentFilter;

      const matchesYear = yearFilter === 'ALL' || student.year === yearFilter;

      const matchesRecordType =
        recordFilter === 'ALL' ||
        (recordFilter === 'OFFICIAL' && !student.isSample) ||
        (recordFilter === 'SAMPLE' && student.isSample);

      return matchesDepartment && matchesYear && matchesRecordType;
    });
  }, [students, departmentFilter, yearFilter, recordFilter]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setDepartmentFilter('ALL');
    setYearFilter('ALL');
    setRecordFilter('ALL');
  };

  const handleNavigate = (view) => {
    if (view === 'register') {
      setEditingStudent(null);
    }
    setActiveView(view);
  };

  const handleStartRegister = () => {
    setEditingStudent(null);
    setActiveView('register');
  };

  const handleStartEdit = (student) => {
    setEditingStudent(student);
    setActiveView('edit');
  };

  const handleFilterDepartmentFromDashboard = (department) => {
    setSearchQuery('');
    setYearFilter('ALL');
    setRecordFilter('ALL');
    setDepartmentFilter(department);
    setActiveView('students');
  };

  const handleFormSubmit = async (payload) => {
    try {
      if (editingStudent) {
        await updateStudent(editingStudent.id, payload);
        showToast(
          'success',
          'Student Updated',
          `${payload.fullName} (${payload.studentId}) has been updated successfully.`
        );
        setEditingStudent(null);
        setActiveView('students');
      } else {
        await addStudent(payload);
        showToast(
          'success',
          'Student Registered',
          `${payload.fullName} (${payload.studentId}) has been added to the directory.`
        );
      }
    } catch (error) {
      showToast('error', 'API Error', error.message || 'Unable to save student record.');
    }
  };

  const handleRequestDeleteStudent = (student) => {
    setConfirmState({
      isOpen: true,
      type: 'DELETE_STUDENT',
      student,
    });
  };

  const handleRequestClearSamples = () => {
    setConfirmState({
      isOpen: true,
      type: 'CLEAR_SAMPLES',
      student: null,
    });
  };

  const handleConfirmAction = async () => {
    if (confirmState.type === 'DELETE_STUDENT' && confirmState.student) {
      const target = confirmState.student;
      try {
        await deleteStudent(target.id);
        if (editingStudent?.id === target.id) {
          setEditingStudent(null);
          setActiveView('students');
        }
        if (viewingStudent?.id === target.id) {
          setViewingStudent(null);
        }
        showToast(
          'success',
          'Student Deleted',
          `${target.fullName} (${target.studentId}) was removed from records.`
        );
      } catch (error) {
        showToast('error', 'Delete Failed', error.message || 'Unable to delete student.');
      }
    }

    setConfirmState({ isOpen: false, type: null, student: null });
  };

  const handleLoadSamples = () => {
    showToast(
      'info',
      'Backend Connected',
      'Student records are managed by the Express + MySQL API.'
    );
  };

  return (
    <div className="app-shell">
      <Sidebar
        activeView={activeView}
        onNavigate={handleNavigate}
        totalStudents={students.length}
        officialCount={officialCount}
        sampleCount={sampleCount}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <div className="app-main">
        <Navbar
          activeView={activeView}
          onToggleSidebar={() => setIsSidebarOpen((prev) => !prev)}
          onQuickRegister={handleStartRegister}
          onViewDirectory={() => handleNavigate('students')}
        />

        <main className="main-content">
          {apiError && (
            <div className="info-banner" role="alert" style={{ marginBottom: '16px' }}>
              <div className="info-banner-text">
                <span>
                  <strong>API Connection Notice:</strong> {apiError}
                </span>
              </div>
              <button
                type="button"
                className="btn btn-ghost-sm"
                onClick={() => fetchStudents(searchQuery)}
              >
                Retry
              </button>
            </div>
          )}

          {isLoading && students.length === 0 && (
            <div className="info-banner" role="status" style={{ marginBottom: '16px' }}>
              <div className="info-banner-text">
                <span>Loading student records from backend API...</span>
              </div>
            </div>
          )}

          {activeView === 'dashboard' && (
            <Dashboard
              students={students}
              onQuickRegister={handleStartRegister}
              onNavigateDirectory={() => handleNavigate('students')}
              onFilterDepartment={handleFilterDepartmentFromDashboard}
              onViewStudent={setViewingStudent}
              onEditStudent={handleStartEdit}
              onClearSamples={handleRequestClearSamples}
              onLoadSamples={handleLoadSamples}
            />
          )}

          {activeView === 'students' && (
            <StudentTable
              students={filteredStudents}
              totalCount={students.length}
              sampleCount={sampleCount}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              departmentFilter={departmentFilter}
              onDepartmentChange={setDepartmentFilter}
              yearFilter={yearFilter}
              onYearChange={setYearFilter}
              recordFilter={recordFilter}
              onRecordFilterChange={setRecordFilter}
              onResetFilters={handleResetFilters}
              onAddStudent={handleStartRegister}
              onViewStudent={setViewingStudent}
              onEditStudent={handleStartEdit}
              onDeleteStudent={handleRequestDeleteStudent}
              onClearSamples={handleRequestClearSamples}
              onLoadSamples={handleLoadSamples}
            />
          )}

          {(activeView === 'register' || activeView === 'edit') && (
            <StudentForm
              key={editingStudent?.id || 'new-student'}
              editingStudent={editingStudent}
              existingStudents={students}
              onSubmit={handleFormSubmit}
              onCancel={() => {
                setEditingStudent(null);
                setActiveView('students');
              }}
              onValidationError={(msg) => showToast('error', 'Validation Error', msg)}
            />
          )}
        </main>
      </div>

      <StudentDetails
        student={viewingStudent}
        onClose={() => setViewingStudent(null)}
        onEdit={handleStartEdit}
        onDelete={handleRequestDeleteStudent}
      />

      <ConfirmDialog
        isOpen={confirmState.isOpen}
        title={
          confirmState.type === 'CLEAR_SAMPLES'
            ? 'Clear All Sample Records?'
            : 'Delete Student Record?'
        }
        message={
          confirmState.type === 'CLEAR_SAMPLES'
            ? `This will remove all ${sampleCount} sample test record${sampleCount === 1 ? '' : 's'}. Official student registrations will not be affected.`
            : confirmState.student
              ? `Are you sure you want to permanently delete ${confirmState.student.fullName} (${confirmState.student.studentId})? This action cannot be undone.`
              : ''
        }
        confirmLabel={
          confirmState.type === 'CLEAR_SAMPLES' ? 'Clear Sample Data' : 'Delete Student'
        }
        onConfirm={handleConfirmAction}
        onCancel={() => setConfirmState({ isOpen: false, type: null, student: null })}
      />

      <Toast toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
