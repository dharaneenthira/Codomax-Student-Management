import { useEffect } from 'react';
import {
  X,
  Mail,
  Phone,
  Building2,
  GraduationCap,
  Calendar,
  MapPin,
  User,
  Hash,
  Pencil,
  Trash2,
} from 'lucide-react';

function formatDate(isoString) {
  if (!isoString) return '—';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return isoString;
  return date.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export default function StudentDetails({ student, onClose, onEdit, onDelete }) {
  useEffect(() => {
    if (!student) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [student, onClose]);

  if (!student) return null;

  const detailItems = [
    { label: 'Student ID', value: student.studentId, icon: Hash },
    { label: 'Gender', value: student.gender, icon: User },
    { label: 'Email Address', value: student.email, icon: Mail },
    { label: 'Phone Number', value: student.phone, icon: Phone },
    { label: 'Department', value: student.department, icon: Building2 },
    { label: 'Year of Study', value: student.year, icon: GraduationCap },
    { label: 'Date of Birth', value: formatDate(student.dob), icon: Calendar },
    { label: 'Registered On', value: formatDate(student.createdAt), icon: Calendar },
  ];

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="student-details-title"
    >
      <div className="modal-card modal-details" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="details-header-info">
            <div className="details-title-row">
              <h2 id="student-details-title" className="modal-title">
                {student.fullName}
              </h2>
              {student.isSample ? (
                <span className="badge badge-sample">Sample Record</span>
              ) : (
                <span className="badge badge-official">Official Record</span>
              )}
            </div>
            <p className="modal-subtitle">
              {student.studentId} • {student.department}
            </p>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close student details"
          >
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          <div className="details-grid">
            {detailItems.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="detail-item">
                  <div className="detail-label">
                    <Icon size={14} />
                    <span>{item.label}</span>
                  </div>
                  <div className="detail-value">{item.value || '—'}</div>
                </div>
              );
            })}

            <div className="detail-item detail-item-full">
              <div className="detail-label">
                <MapPin size={14} />
                <span>Residential Address</span>
              </div>
              <div className="detail-value">{student.address || '—'}</div>
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button
            type="button"
            className="btn btn-danger-outline"
            onClick={() => {
              onClose();
              onDelete(student);
            }}
          >
            <Trash2 size={15} />
            <span>Delete</span>
          </button>
          <div className="modal-footer-right">
            <button type="button" className="btn btn-ghost" onClick={onClose}>
              Close
            </button>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                onClose();
                onEdit(student);
              }}
            >
              <Pencil size={15} />
              <span>Edit Student</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
