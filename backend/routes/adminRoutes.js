const express = require('express');
const router = express.Router();
const {
    getUsers,
    updateToPremium,
    deleteUser,
    addProduct,
    updateProduct,
    deleteProduct,
    getStats
} = require('../controllers/adminController');
const { protect, admin } = require('../middleware/authMiddleware');
const { loginUser } = require('../controllers/authController');

// Admin Login (using the same loginUser controller but used specifically for admin check on frontend or backend)
router.post('/login', loginUser);

// All these routes require admin privileges
router.use(protect);
router.use(admin);

router.get('/users', getUsers);
router.put('/users/:id/premium', updateToPremium);
router.delete('/users/:id', deleteUser);

router.get('/stats', getStats);

router.post('/products', addProduct);
router.put('/products/:id', updateProduct);
router.delete('/products/:id', deleteProduct);

module.exports = router;
