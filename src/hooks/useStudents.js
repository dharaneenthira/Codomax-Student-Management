import { useEffect, useState } from 'react';
import { SAMPLE_STUDENTS } from '../data/sampleStudents';

const STORAGE_KEY = 'codomax_student_management_v1';

function isValidStudentRecord(item) {
  return (
    item &&
    typeof item === 'object' &&
    typeof item.id === 'string' &&
    typeof item.studentId === 'string' &&
    typeof item.fullName === 'string' &&
    typeof item.email === 'string' &&
    typeof item.department === 'string' &&
    typeof item.year === 'string'
  );
}

/**
 * Safely reads initial student records from LocalStorage.
 * - First visit (`null` in storage): seeds clearly labeled sample records.
 * - Valid JSON array: filters to well-formed records.
 * - Corrupted or unexpected data: logs warning and safely falls back to [].
 */
function loadInitialStudents() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === null) {
      return SAMPLE_STUDENTS;
    }

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      console.warn('Invalid student data format in LocalStorage. Resetting to empty list.');
      return [];
    }

    return parsed.filter(isValidStudentRecord);
  } catch (error) {
    console.warn('Failed to parse student records from LocalStorage:', error);
    return [];
  }
}

function generateId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `stu-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

/**
 * Custom React hook encapsulating student state and LocalStorage synchronization.
 */
export function useStudents() {
  const [students, setStudents] = useState(loadInitialStudents);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
    } catch (error) {
      console.error('Failed to persist student records to LocalStorage:', error);
    }
  }, [students]);

  const addStudent = (studentData) => {
    const now = new Date().toISOString();
    const newStudent = {
      id: generateId(),
      ...studentData,
      isSample: false,
      createdAt: now,
      updatedAt: now,
    };

    setStudents((prev) => [newStudent, ...prev]);
    return newStudent;
  };

  const updateStudent = (recordId, updatedData) => {
    const now = new Date().toISOString();
    let updatedRecord = null;

    setStudents((prev) =>
      prev.map((student) => {
        if (student.id !== recordId) return student;
        updatedRecord = {
          ...student,
          ...updatedData,
          isSample: false,
          updatedAt: now,
        };
        return updatedRecord;
      })
    );

    return updatedRecord;
  };

  const deleteStudent = (recordId) => {
    setStudents((prev) => prev.filter((student) => student.id !== recordId));
  };

  const clearSampleStudents = () => {
    setStudents((prev) => prev.filter((student) => !student.isSample));
  };

  const loadSampleStudents = () => {
    setStudents((prev) => {
      const existingIds = new Set(prev.map((s) => s.studentId.trim().toLowerCase()));
      const additions = SAMPLE_STUDENTS.filter(
        (sample) => !existingIds.has(sample.studentId.trim().toLowerCase())
      );
      return [...prev, ...additions];
    });
  };

  return {
    students,
    addStudent,
    updateStudent,
    deleteStudent,
    clearSampleStudents,
    loadSampleStudents,
  };
}
