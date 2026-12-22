import { Router } from 'express';
import {
  createStudent,
  deleteStudent,
  getAllStudents,
  getStudentById,
  searchStudents,
  updateStudent,
} from '../controllers/studentController.js';

const router = Router();

// Search route must come before /:id to avoid matching "search" as an ID
router.get('/search', searchStudents);
router.get('/', getAllStudents);
router.get('/:id', getStudentById);
router.post('/', createStudent);
router.put('/:id', updateStudent);
router.delete('/:id', deleteStudent);

export default router;
