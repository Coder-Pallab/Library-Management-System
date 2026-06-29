const express = require('express');
const {
  issueBook,
  returnBook,
  getMyTransactions,
  getAllTransactions
} = require('../controllers/transactionController');
const { protect, admin } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/issue', protect, issueBook);
router.post('/return', protect, returnBook);
router.get('/my', protect, getMyTransactions);
router.get('/', protect, admin, getAllTransactions);

module.exports = router;
