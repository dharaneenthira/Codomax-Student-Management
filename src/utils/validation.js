export const DEPARTMENTS = [
  'Electronics and Communication Engineering',
  'Computer Science Engineering',
  'Electrical and Electronics Engineering',
  'Mechanical Engineering',
  'Civil Engineering',
  'Information Technology',
];

export const YEARS_OF_STUDY = [
  'First Year',
  'Second Year',
  'Third Year',
  'Fourth Year',
];

export const GENDERS = ['Male', 'Female', 'Non-Binary', 'Prefer not to say'];

export const INITIAL_FORM_STATE = {
  studentId: '',
  fullName: '',
  email: '',
  phone: '',
  gender: '',
  department: '',
  year: '',
  dob: '',
  address: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const STUDENT_ID_REGEX = /^[A-Za-z0-9-_]+$/;
const PHONE_ALLOWED_CHARS_REGEX = /^[+\d\s()-]+$/;

/**
 * Validates all student registration form fields.
 * Checks required fields, formats, DOB age bounds, and Student ID uniqueness.
 *
 * @param {object} values - Current form field values
 * @param {Array} existingStudents - Currently stored student records
 * @param {string|null} editingRecordId - Internal record id when editing, else null
 * @returns {{ errors: object, isValid: boolean }}
 */
export function validateStudentForm(values, existingStudents = [], editingRecordId = null) {
  const errors = {};

  const studentId = (values.studentId || '').trim();
  const fullName = (values.fullName || '').trim();
  const email = (values.email || '').trim();
  const phone = (values.phone || '').trim();
  const gender = (values.gender || '').trim();
  const department = (values.department || '').trim();
  const year = (values.year || '').trim();
  const dob = (values.dob || '').trim();
  const address = (values.address || '').trim();

  // Student ID validation + uniqueness check
  if (!studentId) {
    errors.studentId = 'Student ID is required.';
  } else if (studentId.length < 3 || studentId.length > 20) {
    errors.studentId = 'Student ID must be between 3 and 20 characters.';
  } else if (!STUDENT_ID_REGEX.test(studentId)) {
    errors.studentId = 'Student ID can only contain letters, numbers, hyphens, and underscores.';
  } else {
    const normalizedId = studentId.toLowerCase();
    const isDuplicate = existingStudents.some(
      (student) =>
        student.id !== editingRecordId &&
        (student.studentId || '').trim().toLowerCase() === normalizedId
    );
    if (isDuplicate) {
      errors.studentId = `Student ID "${studentId}" is already assigned to another student.`;
    }
  }

  // Full Name validation
  if (!fullName) {
    errors.fullName = 'Full Name is required.';
  } else if (fullName.length < 2) {
    errors.fullName = 'Full Name must be at least 2 characters.';
  } else if (fullName.length > 80) {
    errors.fullName = 'Full Name cannot exceed 80 characters.';
  }

  // Email validation
  if (!email) {
    errors.email = 'Email Address is required.';
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Please enter a valid email address (e.g., name@domain.com).';
  }

  // Phone number validation (10 to 15 digits)
  const digitsOnly = phone.replace(/\D/g, '');
  if (!phone) {
    errors.phone = 'Phone Number is required.';
  } else if (!PHONE_ALLOWED_CHARS_REGEX.test(phone)) {
    errors.phone = 'Phone Number contains invalid characters.';
  } else if (digitsOnly.length < 10 || digitsOnly.length > 15) {
    errors.phone = 'Phone Number must contain between 10 and 15 digits.';
  }

  // Gender validation
  if (!gender) {
    errors.gender = 'Please select a gender.';
  } else if (!GENDERS.includes(gender)) {
    errors.gender = 'Please select a valid gender option.';
  }

  // Department validation
  if (!department) {
    errors.department = 'Please select a department.';
  } else if (!DEPARTMENTS.includes(department)) {
    errors.department = 'Please select a valid department.';
  }

  // Year of Study validation
  if (!year) {
    errors.year = 'Please select a year of study.';
  } else if (!YEARS_OF_STUDY.includes(year)) {
    errors.year = 'Please select a valid year of study.';
  }

  // Date of Birth validation
  if (!dob) {
    errors.dob = 'Date of Birth is required.';
  } else {
    const parsedDob = new Date(`${dob}T00:00:00`);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (Number.isNaN(parsedDob.getTime())) {
      errors.dob = 'Please enter a valid date of birth.';
    } else if (parsedDob > today) {
      errors.dob = 'Date of Birth cannot be in the future.';
    } else {
      let age = today.getFullYear() - parsedDob.getFullYear();
      const monthDiff = today.getMonth() - parsedDob.getMonth();
      if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < parsedDob.getDate())) {
        age -= 1;
      }
      if (age < 15) {
        errors.dob = 'Student must be at least 15 years old.';
      } else if (age > 100) {
        errors.dob = 'Please enter a realistic date of birth.';
      }
    }
  }

  // Address validation
  if (!address) {
    errors.address = 'Address is required.';
  } else if (address.length < 5) {
    errors.address = 'Please enter a complete address (at least 5 characters).';
  } else if (address.length > 250) {
    errors.address = 'Address cannot exceed 250 characters.';
  }

  return {
    errors,
    isValid: Object.keys(errors).length === 0,
  };
}

/**
 * Formats a normalized student payload from validated form values.
 */
export function normalizeStudentPayload(values) {
  return {
    studentId: values.studentId.trim().toUpperCase(),
    fullName: values.fullName.trim().replace(/\s+/g, ' '),
    email: values.email.trim().toLowerCase(),
    phone: values.phone.trim(),
    gender: values.gender.trim(),
    department: values.department.trim(),
    year: values.year.trim(),
    dob: values.dob.trim(),
    address: values.address.trim(),
  };
}
