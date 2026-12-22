import pool from '../config/db.js';

export async function findAll() {
  const [rows] = await pool.query(
    'SELECT * FROM students ORDER BY created_at DESC, id DESC'
  );
  return rows;
}

export async function findById(id) {
  const [rows] = await pool.query('SELECT * FROM students WHERE id = ?', [id]);
  return rows[0] || null;
}

export async function findByStudentId(studentId, excludeId = null) {
  if (excludeId !== null) {
    const [rows] = await pool.query(
      'SELECT id, student_id FROM students WHERE LOWER(student_id) = LOWER(?) AND id != ?',
      [studentId, excludeId]
    );
    return rows[0] || null;
  }

  const [rows] = await pool.query(
    'SELECT id, student_id FROM students WHERE LOWER(student_id) = LOWER(?)',
    [studentId]
  );
  return rows[0] || null;
}

export async function findByEmail(email, excludeId = null) {
  if (excludeId !== null) {
    const [rows] = await pool.query(
      'SELECT id, email FROM students WHERE LOWER(email) = LOWER(?) AND id != ?',
      [email, excludeId]
    );
    return rows[0] || null;
  }

  const [rows] = await pool.query(
    'SELECT id, email FROM students WHERE LOWER(email) = LOWER(?)',
    [email]
  );
  return rows[0] || null;
}

export async function search(query) {
  const pattern = `%${query}%`;
  const [rows] = await pool.query(
    `SELECT * FROM students
     WHERE full_name LIKE ?
        OR student_id LIKE ?
        OR email LIKE ?
        OR department LIKE ?
     ORDER BY created_at DESC, id DESC`,
    [pattern, pattern, pattern, pattern]
  );
  return rows;
}

export async function create(studentData) {
  const {
    student_id,
    full_name,
    email,
    phone = null,
    gender = null,
    department = null,
    year_of_study = null,
    date_of_birth = null,
    address = null,
  } = studentData;

  const [result] = await pool.query(
    `INSERT INTO students
      (student_id, full_name, email, phone, gender, department, year_of_study, date_of_birth, address)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      student_id,
      full_name,
      email,
      phone,
      gender,
      department,
      year_of_study,
      date_of_birth,
      address,
    ]
  );

  return findById(result.insertId);
}

export async function updateById(id, studentData) {
  const {
    student_id,
    full_name,
    email,
    phone = null,
    gender = null,
    department = null,
    year_of_study = null,
    date_of_birth = null,
    address = null,
  } = studentData;

  await pool.query(
    `UPDATE students
     SET student_id = ?,
         full_name = ?,
         email = ?,
         phone = ?,
         gender = ?,
         department = ?,
         year_of_study = ?,
         date_of_birth = ?,
         address = ?
     WHERE id = ?`,
    [
      student_id,
      full_name,
      email,
      phone,
      gender,
      department,
      year_of_study,
      date_of_birth,
      address,
      id,
    ]
  );

  return findById(id);
}

export async function removeById(id) {
  const [result] = await pool.query('DELETE FROM students WHERE id = ?', [id]);
  return result.affectedRows > 0;
}
