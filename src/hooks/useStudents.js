import { useCallback, useEffect, useState } from 'react';
import * as studentApi from '../services/studentApi';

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

/**
 * Custom React hook managing student records via the centralized studentApi service.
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
      const result = trimmed
        ? await studentApi.searchStudents(trimmed)
        : await studentApi.getStudents();
      const rows = Array.isArray(result.data) ? result.data : [];
      setStudents(rows.map(toFrontendStudent));
    } catch (error) {
      setApiError(error.message || 'Failed to load students from server.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    studentApi
      .getStudents()
      .then((result) => {
        if (!active) return;
        const rows = Array.isArray(result.data) ? result.data : [];
        setStudents(rows.map(toFrontendStudent));
        setApiError('');
      })
      .catch((error) => {
        if (!active) return;
        setApiError(error.message || 'Failed to load students from server.');
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const addStudent = async (studentData) => {
    const result = await studentApi.createStudent(toApiPayload(studentData));
    const created = toFrontendStudent(result.data);
    setStudents((prev) => [created, ...prev]);
    return created;
  };

  const updateStudent = async (recordId, updatedData) => {
    const result = await studentApi.updateStudent(recordId, toApiPayload(updatedData));
    const updated = toFrontendStudent(result.data);
    setStudents((prev) =>
      prev.map((student) => (student.id === recordId ? updated : student))
    );
    return updated;
  };

  const deleteStudent = async (recordId) => {
    await studentApi.deleteStudent(recordId);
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
