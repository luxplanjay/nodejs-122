// 1. Перевірити наявність accessToken кукі (якщо немає то 401)
// 2. Знаходим сесію з цим accessToken (якщо немає то 401)
// 3. Перевіряємо строк діі токена (якщо строк вийшов то 401)
// 4. Шукаємо користувача (якшо користувача не існує то 401)
// 5. Додаємо на req властивість user (req.user = user) і викликаємо next

import createHttpError from 'http-errors';
import { Session } from '../models/session.js';
import { User } from '../models/user.js';

export const authenticate = async (req, res, next) => {
  const { accessToken } = req.cookies;
  if (!accessToken) {
    throw createHttpError(401, 'No token');
  }

  const session = await Session.findOne({ accessToken });
  if (!session) {
    throw createHttpError(401, 'No session');
  }

  const isTokenExpired = new Date() > new Date(session.accessTokenValidUntil);
  if (isTokenExpired) {
    throw createHttpError(401, 'Token expired');
  }

  const user = await User.findById(session.userId);
  if (!user) {
    throw createHttpError(401, 'No user');
  }

  req.user = user;

  next();
};
