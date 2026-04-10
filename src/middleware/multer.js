// Отримаємо http запит (file)
// взяти цей файл і завантажити його в пам'ять
// multer > req.file

import multer from 'multer';

export const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 2 * 1024 * 1024,
  },
  fileFilter: (req, file, callback) => {
    if (!file.mimetype || !file.mimetype.startsWith('image/')) {
      return callback(new Error('Invalid file or file type!!!!'));
    }
    callback(null, true);
  },
});
