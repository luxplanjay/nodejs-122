import { Joi, Segments } from 'celebrate';
import { isValidObjectId } from 'mongoose';

export const getStudentsSchema = {
  [Segments.QUERY]: Joi.object({
    page: Joi.number().integer().min(1),
    perPage: Joi.number().integer().min(3).max(15),
    minAge: Joi.number().integer().min(12).max(65),
    gender: Joi.string().valid('male', 'female', 'other'),
    search: Joi.string().trim().allow(''),
  }),
};

export const createStudentSchema = {
  [Segments.BODY]: Joi.object({
    name: Joi.string().min(2).max(40).required(),
    age: Joi.number().integer().min(6).max(65).required(),
    gender: Joi.string().valid('male', 'female', 'other').required(),
    avgMark: Joi.number().min(1).max(15).required(),
    onDuty: Joi.boolean(),
  }),
};

// isValidObjectId(someId)
// Якщо ок > true
// Якщо не ок > false
const objectIdValidator = (value, helpers) => {
  // Якщо не валідний ID повернути результат виклику helpers.message("Bad id")
  // Якщо валідний то повернути value
  return isValidObjectId(value) ? value : helpers.message('Bad id format');
};

export const studentIdSchema = {
  [Segments.PARAMS]: Joi.object({
    studentId: Joi.string().custom(objectIdValidator).required(),
  }),
};

export const updateStudentSchema = {
  [Segments.BODY]: Joi.object({
    name: Joi.string().min(2).max(40),
    age: Joi.number().integer().min(6).max(65),
    gender: Joi.string().valid('male', 'female', 'other'),
    avgMark: Joi.number().min(1).max(15),
    onDuty: Joi.boolean(),
  }).min(1),
  [Segments.PARAMS]: Joi.object({
    studentId: Joi.string().custom(objectIdValidator).required(),
  }),
};
