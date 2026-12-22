import { useCallback, useEffect, useState } from 'react';

const API_BASE_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

function toFrontendStudent(row) {
  return {
    id: row.id,
    studentId: row.student_id || '',
    fullName: row.full_name || '',
    email: row.email || '',
    phone: row.phone || '',
    gender: row.gender || '',
    department: row.department || '',
    year: row.year_of_study || '',
    dob: row.date_of_birth ? String(row.date_of_birth).slice(0, 10) : '',
    address: row.address || '',
    isSample: false,
    createdAt: row.created_at || null,
    updatedAt: row.updated_at || null,
  };
}

function toApiPayload(studentData) {
  return {
    student_id: studentData.studentId,
    full_name: studentData.fullName,
    email: studentData.email,
    phone: studentData.phone || null,
    gender: studentData.gender || null,
    department: studentData.department || null,
    year_of_study: studentData.year || null,
    date_of_birth: studentData.dob || null,
    address: studentData.address || null,
  };
}

async function requestJson(url, options = {}) {
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(payload.message || `Request failed with status ${response.status}`);
  }
  return payload;
}

/**
 * Custom React hook managing student records via the Express + MySQL REST API.
 */
export function useStudents() {
  const [students, setStudents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [apiError, setApiError] = useState('');

  const fetchStudents = useCallback(async (searchQuery = '') => {
    setIsLoading(true);
    setApiError('');
    try {
      const trimmed = searchQuery.trim();
      const endpoint = trimmed
        ? `${API_BASE_URL}/students/search?query=${encodeURIComponent(trimmed)}`
        : `${API_BASE_URL}/students`;
      const result = await requestJson(endpoint);
      const rows = Array.isArray(result.data) ? result.data : [];
      setStudents(rows.map(toFrontendStudent));
    } catch (error) {
      setApiError(error.message || 'Failed to load students from server.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStudents();
  }, [fetchStudents]);

  const addStudent = async (studentData) => {
    const result = await requestJson(`${API_BASE_URL}/students`, {
      method: 'POST',
      body: JSON.stringify(toApiPayload(studentData)),
    });
    const created = toFrontendStudent(result.data);
    setStudents((prev) => [created, ...prev]);
    return created;
  };

  const updateStudent = async (recordId, updatedData) => {
    const result = await requestJson(`${API_BASE_URL}/students/${recordId}`, {
      method: 'PUT',
      body: JSON.stringify(toApiPayload(updatedData)),
    });
    const updated = toFrontendStudent(result.data);
    setStudents((prev) =>
      prev.map((student) => (student.id === recordId ? updated : student))
    );
    return updated;
  };

  const deleteStudent = async (recordId) => {
    await requestJson(`${API_BASE_URL}/students/${recordId}`, {
      method: 'DELETE',
    });
    setStudents((prev) => prev.filter((student) => student.id !== recordId));
  };

  return {
    students,
    isLoading,
    apiError,
    fetchStudents,
    addStudent,
    updateStudent,
    deleteStudent,
  };
}
