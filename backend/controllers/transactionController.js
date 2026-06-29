const Transaction = require('../models/Transaction');
const Book = require('../models/Book');

// @desc    Issue a book
// @route   POST /api/transactions/issue
// @access  Private
const issueBook = async (req, res) => {
  try {
    const { bookId } = req.body;
    const userId = req.user._id;

    const book = await Book.findById(bookId);

    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    if (!book.availability) {
      return res.status(400).json({ message: 'Book is not available currently' });
    }

    // Check if user already has an active issue for this book
    const existingTransaction = await Transaction.findOne({ userId, bookId, status: 'Issued' });
    if (existingTransaction) {
      return res.status(400).json({ message: 'You have already issued this book' });
    }

    // Set due date to 7 days from now
    const issueDate = new Date();
    const returnDate = new Date();
    returnDate.setDate(issueDate.getDate() + 7);

    const transaction = new Transaction({
      userId,
      bookId,
      issueDate,
      returnDate,
      status: 'Issued'
    });

    await transaction.save();

    // Update book availability
    book.availability = false;
    await book.save();

    res.status(201).json(transaction);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Return a book
// @route   POST /api/transactions/return
// @access  Private
const returnBook = async (req, res) => {
  try {
    const { bookId } = req.body;
    const userId = req.user._id;

    const transaction = await Transaction.findOne({ userId, bookId, status: 'Issued' });

    if (!transaction) {
      return res.status(404).json({ message: 'No active issue record found for this book and user' });
    }

    transaction.status = 'Returned';
    await transaction.save();

    const book = await Book.findById(bookId);
    if (book) {
      book.availability = true;
      await book.save();
    }

    res.json({ message: 'Book returned successfully', transaction });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get user's transactions
// @route   GET /api/transactions/my
// @access  Private
const getMyTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find({ userId: req.user._id })
      .populate('bookId', 'title author imageUrl')
      .sort({ createdAt: -1 });
    res.json(transactions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all transactions
// @route   GET /api/transactions
// @access  Private/Admin
const getAllTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find({})
      .populate('userId', 'name email')
      .populate('bookId', 'title author')
      .sort({ createdAt: -1 });
    res.json(transactions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  issueBook,
  returnBook,
  getMyTransactions,
  getAllTransactions
};
