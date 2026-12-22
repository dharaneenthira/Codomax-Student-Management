import * as StudentModel from '../models/studentModel.js';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_ALLOWED_REGEX = /^[+\d\s()-]+$/;

function parsePositiveId(rawId) {
  const id = Number(rawId);
  if (!Number.isInteger(id) || id <= 0) {
    return null;
  }
  return id;
}

function validateStudentPayload(body = {}) {
  const errors = {};

  const student_id = typeof body.student_id === 'string' ? body.student_id.trim() : '';
  const full_name = typeof body.full_name === 'string' ? body.full_name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
  const gender = typeof body.gender === 'string' ? body.gender.trim() : '';
  const department = typeof body.department === 'string' ? body.department.trim() : '';
  const year_of_study = typeof body.year_of_study === 'string' ? body.year_of_study.trim() : '';
  const date_of_birth = typeof body.date_of_birth === 'string' ? body.date_of_birth.trim() : '';
  const address = typeof body.address === 'string' ? body.address.trim() : '';

  if (!student_id) {
    errors.student_id = 'student_id is required.';
  } else if (student_id.length > 30) {
    errors.student_id = 'student_id cannot exceed 30 characters.';
  }

  if (!full_name) {
    errors.full_name = 'full_name is required.';
  } else if (full_name.length > 100) {
    errors.full_name = 'full_name cannot exceed 100 characters.';
  }

  if (!email) {
    errors.email = 'email is required.';
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Please provide a valid email address.';
  } else if (email.length > 100) {
    errors.email = 'email cannot exceed 100 characters.';
  }

  if (phone) {
    const digits = phone.replace(/\D/g, '');
    if (!PHONE_ALLOWED_REGEX.test(phone) || digits.length < 10 || digits.length > 15) {
      errors.phone = 'phone must contain 10 to 15 digits.';
    }
  }

  if (date_of_birth) {
    const parsed = new Date(`${date_of_birth}T00:00:00`);
    if (Number.isNaN(parsed.getTime())) {
      errors.date_of_birth = 'date_of_birth must be a valid YYYY-MM-DD date.';
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    data: {
      student_id: student_id.toUpperCase(),
      full_name,
      email: email.toLowerCase(),
      phone: phone || null,
      gender: gender || null,
      department: department || null,
      year_of_study: year_of_study || null,
      date_of_birth: date_of_birth || null,
      address: address || null,
    },
  };
}

export async function getAllStudents(req, res, next) {
  try {
    const students = await StudentModel.findAll();
    return res.status(200).json({
      success: true,
      count: students.length,
      data: students,
    });
  } catch (error) {
    return next(error);
  }
}

export async function getStudentById(req, res, next) {
  try {
    const id = parsePositiveId(req.params.id);
    if (!id) {
      return res.status(400).json({
        success: false,
        message: 'Invalid student ID parameter. Expected a positive integer.',
      });
    }

    const student = await StudentModel.findById(id);
    if (!student) {
      return res.status(404).json({
        success: false,
        message: `Student with id ${id} was not found.`,
      });
    }

    return res.status(200).json({
      success: true,
      data: student,
    });
  } catch (error) {
    return next(error);
  }
}

export async function searchStudents(req, res, next) {
  try {
    const query = typeof req.query.query === 'string' ? req.query.query.trim() : '';
    if (!query) {
      const students = await StudentModel.findAll();
      return res.status(200).json({
        success: true,
        count: students.length,
        data: students,
      });
    }

    const students = await StudentModel.search(query);
    return res.status(200).json({
      success: true,
      count: students.length,
      query,
      data: students,
    });
  } catch (error) {
    return next(error);
  }
}

export async function createStudent(req, res, next) {
  try {
    const { isValid, errors, data } = validateStudentPayload(req.body);
    if (!isValid) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed. Please check the provided fields.',
        errors,
      });
    }

    const existingStudentId = await StudentModel.findByStudentId(data.student_id);
    if (existingStudentId) {
      return res.status(409).json({
        success: false,
        message: `Student ID "${data.student_id}" already exists.`,
      });
    }

    const existingEmail = await StudentModel.findByEmail(data.email);
    if (existingEmail) {
      return res.status(409).json({
        success: false,
        message: `Email "${data.email}" is already registered.`,
      });
    }

    const created = await StudentModel.create(data);
    return res.status(201).json({
      success: true,
      message: 'Student registered successfully.',
      data: created,
    });
  } catch (error) {
    return next(error);
  }
}

export async function updateStudent(req, res, next) {
  try {
    const id = parsePositiveId(req.params.id);
    if (!id) {
      return res.status(400).json({
        success: false,
        message: 'Invalid student ID parameter. Expected a positive integer.',
      });
    }

    const existing = await StudentModel.findById(id);
    if (!existing) {
      return res.status(404).json({
        success: false,
        message: `Student with id ${id} was not found.`,
      });
    }

    const { isValid, errors, data } = validateStudentPayload(req.body);
    if (!isValid) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed. Please check the provided fields.',
        errors,
      });
    }

    const duplicateStudentId = await StudentModel.findByStudentId(data.student_id, id);
    if (duplicateStudentId) {
      return res.status(409).json({
        success: false,
        message: `Student ID "${data.student_id}" is already assigned to another student.`,
      });
    }

    const duplicateEmail = await StudentModel.findByEmail(data.email, id);
    if (duplicateEmail) {
      return res.status(409).json({
        success: false,
        message: `Email "${data.email}" is already assigned to another student.`,
      });
    }

    const updated = await StudentModel.updateById(id, data);
    return res.status(200).json({
      success: true,
      message: 'Student record updated successfully.',
      data: updated,
    });
  } catch (error) {
    return next(error);
  }
}

export async function deleteStudent(req, res, next) {
  try {
    const id = parsePositiveId(req.params.id);
    if (!id) {
      return res.status(400).json({
        success: false,
        message: 'Invalid student ID parameter. Expected a positive integer.',
      });
    }

    const deleted = await StudentModel.removeById(id);
    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: `Student with id ${id} was not found.`,
      });
    }

    return res.status(200).json({
      success: true,
      message: `Student with id ${id} deleted successfully.`,
    });
  } catch (error) {
    return next(error);
  }
}
