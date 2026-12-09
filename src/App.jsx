import { useMemo, useState } from 'react';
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
    addStudent,
    updateStudent,
    deleteStudent,
    clearSampleStudents,
    loadSampleStudents,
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

  const filteredStudents = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return students.filter((student) => {
      const matchesQuery =
        !query ||
        student.studentId.toLowerCase().includes(query) ||
        student.fullName.toLowerCase().includes(query) ||
        student.email.toLowerCase().includes(query) ||
        student.department.toLowerCase().includes(query);

      const matchesDepartment =
        departmentFilter === 'ALL' || student.department === departmentFilter;

      const matchesYear = yearFilter === 'ALL' || student.year === yearFilter;

      const matchesRecordType =
        recordFilter === 'ALL' ||
        (recordFilter === 'OFFICIAL' && !student.isSample) ||
        (recordFilter === 'SAMPLE' && student.isSample);

      return matchesQuery && matchesDepartment && matchesYear && matchesRecordType;
    });
  }, [students, searchQuery, departmentFilter, yearFilter, recordFilter]);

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

  const handleFormSubmit = (payload) => {
    if (editingStudent) {
      updateStudent(editingStudent.id, payload);
      showToast(
        'success',
        'Student Updated',
        `${payload.fullName} (${payload.studentId}) has been updated successfully.`
      );
      setEditingStudent(null);
      setActiveView('students');
    } else {
      addStudent(payload);
      showToast(
        'success',
        'Student Registered',
        `${payload.fullName} (${payload.studentId}) has been added to the directory.`
      );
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

  const handleConfirmAction = () => {
    if (confirmState.type === 'DELETE_STUDENT' && confirmState.student) {
      const target = confirmState.student;
      deleteStudent(target.id);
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
    } else if (confirmState.type === 'CLEAR_SAMPLES') {
      clearSampleStudents();
      showToast(
        'info',
        'Sample Data Cleared',
        'All sample test records have been removed. Your official records remain intact.'
      );
    }

    setConfirmState({ isOpen: false, type: null, student: null });
  };

  const handleLoadSamples = () => {
    loadSampleStudents();
    showToast(
      'info',
      'Sample Data Loaded',
      'Sample test records (clearly labeled "Sample") are now loaded.'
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
