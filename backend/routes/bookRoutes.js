const express = require('express');
const { getBooks, getBookById, createBook, updateBook, deleteBook } = require('../controllers/bookController');
const { protect, admin } = require('../middleware/authMiddleware');
const { upload } = require('../middleware/uploadMiddleware');

const router = express.Router();

router.route('/')
  .get(getBooks)
  .post(protect, admin, upload.single('image'), createBook);

router.route('/:id')
  .get(getBookById)
  .put(protect, admin, upload.single('image'), updateBook)
  .delete(protect, admin, deleteBook);

module.exports = router;
