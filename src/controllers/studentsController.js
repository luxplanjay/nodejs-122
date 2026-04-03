import createHttpError from 'http-errors';
import { Student } from '../models/student.js';

export const getStudents = async (req, res) => {
  const { page = 1, perPage = 5, minAge, gender, search } = req.query;
  const skip = (page - 1) * perPage;

  const studentsQuery = Student.find({ userId: req.user._id });

  if (search) {
    studentsQuery.where({
      name: { $regex: search, $options: 'i' },
    });

    // studentsQuery.where({
    //   $text: { $search: search },
    // });

    // Abel Gibson-Jakubowski
    // Abel Gibson Jakubowski
    // bel
    // gib
    // ubow
  }
  if (minAge) {
    studentsQuery.where('age').gte(minAge);
  }
  if (gender) {
    studentsQuery.where('gender').equals(gender);
  }

  const [totalStudents, students] = await Promise.all([
    studentsQuery.clone().countDocuments(),
    studentsQuery.skip(skip).limit(perPage),
  ]);

  const totalPages = Math.ceil(totalStudents / perPage);

  res.status(200).json({
    page,
    perPage,
    totalStudents,
    totalPages,
    students,
  });
};

export const getStudentById = async (req, res) => {
  const { studentId } = req.params;
  const student = await Student.findOne({
    _id: studentId,
    userId: req.user._id,
  });

  if (!student) {
    throw createHttpError(404, 'Student not found!');
  }

  res.status(200).json(student);
};

export const createStudent = async (req, res) => {
  const student = await Student.create({
    ...req.body,
    userId: req.user._id,
  });
  res.status(201).json(student);
};

export const deleteStudent = async (req, res) => {
  const { studentId } = req.params;
  const student = await Student.findOneAndDelete({
    _id: studentId,
    userId: req.user._id,
  });

  if (!student) {
    throw createHttpError(404, 'Student not found');
  }

  res.status(200).json(student);
};

export const updateStudent = async (req, res) => {
  const { studentId } = req.params;

  const student = await Student.findOneAndUpdate(
    { _id: studentId, userId: req.user._id },
    req.body,
    {
      returnDocument: 'after',
    },
  );

  if (!student) {
    throw createHttpError(404, 'Student not found');
  }

  res.status(200).json(student);
};
