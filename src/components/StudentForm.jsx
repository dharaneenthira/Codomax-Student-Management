import { useState } from 'react';
import {
  Save,
  UserPlus,
  RotateCcw,
  ArrowLeft,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import {
  DEPARTMENTS,
  GENDERS,
  INITIAL_FORM_STATE,
  YEARS_OF_STUDY,
  normalizeStudentPayload,
  validateStudentForm,
} from '../utils/validation';

function buildFormState(student) {
  if (!student) return INITIAL_FORM_STATE;
  return {
    studentId: student.studentId || '',
    fullName: student.fullName || '',
    email: student.email || '',
    phone: student.phone || '',
    gender: student.gender || '',
    department: student.department || '',
    year: student.year || '',
    dob: student.dob || '',
    address: student.address || '',
  };
}

export default function StudentForm({
  editingStudent,
  existingStudents,
  onSubmit,
  onCancel,
  onValidationError,
}) {
  const isEditMode = Boolean(editingStudent);

  const [formData, setFormData] = useState(() => buildFormState(editingStudent));
  const [errors, setErrors] = useState({});
  const [hasSubmitted, setHasSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    const nextData = { ...formData, [name]: value };
    setFormData(nextData);

    if (hasSubmitted || errors[name]) {
      const { errors: nextErrors } = validateStudentForm(
        nextData,
        existingStudents,
        editingStudent?.id || null
      );
      setErrors((prev) => ({
        ...prev,
        [name]: nextErrors[name] || '',
      }));
    }
  };

  const handleReset = () => {
    if (isEditMode && editingStudent) {
      setFormData({
        studentId: editingStudent.studentId || '',
        fullName: editingStudent.fullName || '',
        email: editingStudent.email || '',
        phone: editingStudent.phone || '',
        gender: editingStudent.gender || '',
        department: editingStudent.department || '',
        year: editingStudent.year || '',
        dob: editingStudent.dob || '',
        address: editingStudent.address || '',
      });
    } else {
      setFormData(INITIAL_FORM_STATE);
    }
    setErrors({});
    setHasSubmitted(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setHasSubmitted(true);

    const { errors: validationErrors, isValid } = validateStudentForm(
      formData,
      existingStudents,
      editingStudent?.id || null
    );

    if (!isValid) {
      setErrors(validationErrors);
      const firstErrorField = Object.keys(validationErrors)[0];
      if (firstErrorField) {
        const element = document.getElementById(`field-${firstErrorField}`);
        element?.focus();
      }
      if (onValidationError) {
        onValidationError('Please fix the highlighted form errors before submitting.');
      }
      return;
    }

    const payload = normalizeStudentPayload(formData);
    onSubmit(payload);

    if (!isEditMode) {
      setFormData(INITIAL_FORM_STATE);
      setErrors({});
      setHasSubmitted(false);
    }
  };

  const errorCount = Object.values(errors).filter(Boolean).length;

  return (
    <div className="form-page">
      <div className="form-page-top">
        <button type="button" className="btn btn-secondary" onClick={onCancel}>
          <ArrowLeft size={16} />
          <span>Back to Directory</span>
        </button>
        {isEditMode && editingStudent?.isSample && (
          <span className="badge badge-sample">
            Editing Sample Record (saving converts it to an Official record)
          </span>
        )}
      </div>

      <div className="panel-card form-card">
        <div className="panel-header form-card-header">
          <div>
            <h2 className="panel-title">
              {isEditMode ? `Edit Student: ${editingStudent.fullName}` : 'New Student Registration'}
            </h2>
            <p className="panel-subtitle">
              All fields marked with <span className="required-star">*</span> are mandatory. Student ID must be unique.
            </p>
          </div>
          <div className="form-mode-pill">
            {isEditMode ? (
              <>
                <CheckCircle2 size={15} />
                <span>Edit Mode</span>
              </>
            ) : (
              <>
                <UserPlus size={15} />
                <span>Registration Mode</span>
              </>
            )}
          </div>
        </div>

        {hasSubmitted && errorCount > 0 && (
          <div className="form-alert-error" role="alert">
            <AlertCircle size={18} />
            <span>
              There {errorCount === 1 ? 'is 1 validation error' : `are ${errorCount} validation errors`}.
              Please review the highlighted fields below.
            </span>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="student-form">
          <div className="form-grid">
            {/* Student ID */}
            <div className={`form-group ${errors.studentId ? 'has-error' : ''}`}>
              <label htmlFor="field-studentId" className="form-label">
                Student ID <span className="required-star">*</span>
              </label>
              <input
                id="field-studentId"
                name="studentId"
                type="text"
                className="form-input"
                placeholder="e.g., CDX-2026-006"
                value={formData.studentId}
                onChange={handleChange}
                aria-invalid={Boolean(errors.studentId)}
                aria-describedby={errors.studentId ? 'error-studentId' : undefined}
              />
              {errors.studentId && (
                <span id="error-studentId" className="field-error" role="alert">
                  {errors.studentId}
                </span>
              )}
            </div>

            {/* Full Name */}
            <div className={`form-group ${errors.fullName ? 'has-error' : ''}`}>
              <label htmlFor="field-fullName" className="form-label">
                Full Name <span className="required-star">*</span>
              </label>
              <input
                id="field-fullName"
                name="fullName"
                type="text"
                className="form-input"
                placeholder="e.g., Ananya Venkatesh"
                value={formData.fullName}
                onChange={handleChange}
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={errors.fullName ? 'error-fullName' : undefined}
              />
              {errors.fullName && (
                <span id="error-fullName" className="field-error" role="alert">
                  {errors.fullName}
                </span>
              )}
            </div>

            {/* Email Address */}
            <div className={`form-group ${errors.email ? 'has-error' : ''}`}>
              <label htmlFor="field-email" className="form-label">
                Email Address <span className="required-star">*</span>
              </label>
              <input
                id="field-email"
                name="email"
                type="email"
                className="form-input"
                placeholder="e.g., ananya.v@codomax.edu"
                value={formData.email}
                onChange={handleChange}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'error-email' : undefined}
              />
              {errors.email && (
                <span id="error-email" className="field-error" role="alert">
                  {errors.email}
                </span>
              )}
            </div>

            {/* Phone Number */}
            <div className={`form-group ${errors.phone ? 'has-error' : ''}`}>
              <label htmlFor="field-phone" className="form-label">
                Phone Number <span className="required-star">*</span>
              </label>
              <input
                id="field-phone"
                name="phone"
                type="tel"
                className="form-input"
                placeholder="e.g., +91 98765 43210"
                value={formData.phone}
                onChange={handleChange}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? 'error-phone' : undefined}
              />
              {errors.phone && (
                <span id="error-phone" className="field-error" role="alert">
                  {errors.phone}
                </span>
              )}
            </div>

            {/* Gender */}
            <div className={`form-group ${errors.gender ? 'has-error' : ''}`}>
              <label htmlFor="field-gender" className="form-label">
                Gender <span className="required-star">*</span>
              </label>
              <select
                id="field-gender"
                name="gender"
                className="form-select"
                value={formData.gender}
                onChange={handleChange}
                aria-invalid={Boolean(errors.gender)}
                aria-describedby={errors.gender ? 'error-gender' : undefined}
              >
                <option value="">Select gender...</option>
                {GENDERS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              {errors.gender && (
                <span id="error-gender" className="field-error" role="alert">
                  {errors.gender}
                </span>
              )}
            </div>

            {/* Date of Birth */}
            <div className={`form-group ${errors.dob ? 'has-error' : ''}`}>
              <label htmlFor="field-dob" className="form-label">
                Date of Birth <span className="required-star">*</span>
              </label>
              <input
                id="field-dob"
                name="dob"
                type="date"
                className="form-input"
                value={formData.dob}
                onChange={handleChange}
                aria-invalid={Boolean(errors.dob)}
                aria-describedby={errors.dob ? 'error-dob' : undefined}
              />
              {errors.dob && (
                <span id="error-dob" className="field-error" role="alert">
                  {errors.dob}
                </span>
              )}
            </div>

            {/* Department */}
            <div className={`form-group ${errors.department ? 'has-error' : ''}`}>
              <label htmlFor="field-department" className="form-label">
                Department <span className="required-star">*</span>
              </label>
              <select
                id="field-department"
                name="department"
                className="form-select"
                value={formData.department}
                onChange={handleChange}
                aria-invalid={Boolean(errors.department)}
                aria-describedby={errors.department ? 'error-department' : undefined}
              >
                <option value="">Select department...</option>
                {DEPARTMENTS.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </select>
              {errors.department && (
                <span id="error-department" className="field-error" role="alert">
                  {errors.department}
                </span>
              )}
            </div>

            {/* Year of Study */}
            <div className={`form-group ${errors.year ? 'has-error' : ''}`}>
              <label htmlFor="field-year" className="form-label">
                Year of Study <span className="required-star">*</span>
              </label>
              <select
                id="field-year"
                name="year"
                className="form-select"
                value={formData.year}
                onChange={handleChange}
                aria-invalid={Boolean(errors.year)}
                aria-describedby={errors.year ? 'error-year' : undefined}
              >
                <option value="">Select year of study...</option>
                {YEARS_OF_STUDY.map((yr) => (
                  <option key={yr} value={yr}>
                    {yr}
                  </option>
                ))}
              </select>
              {errors.year && (
                <span id="error-year" className="field-error" role="alert">
                  {errors.year}
                </span>
              )}
            </div>

            {/* Address (full width) */}
            <div className={`form-group form-group-full ${errors.address ? 'has-error' : ''}`}>
              <label htmlFor="field-address" className="form-label">
                Address <span className="required-star">*</span>
              </label>
              <textarea
                id="field-address"
                name="address"
                rows={3}
                className="form-textarea"
                placeholder="Enter full residential address including street, city, state, and postal code"
                value={formData.address}
                onChange={handleChange}
                aria-invalid={Boolean(errors.address)}
                aria-describedby={errors.address ? 'error-address' : undefined}
              />
              {errors.address && (
                <span id="error-address" className="field-error" role="alert">
                  {errors.address}
                </span>
              )}
            </div>
          </div>

          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={handleReset}>
              <RotateCcw size={16} />
              <span>{isEditMode ? 'Revert Changes' : 'Clear Form'}</span>
            </button>

            <div className="form-actions-right">
              <button type="button" className="btn btn-ghost" onClick={onCancel}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                {isEditMode ? <Save size={16} /> : <UserPlus size={16} />}
                <span>{isEditMode ? 'Update Student' : 'Register Student'}</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
