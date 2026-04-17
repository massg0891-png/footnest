const express = require('express');
const router = express.Router();
const {
    getProducts,
    getProductById,
    addToWishlist,
    removeFromWishlist
} = require('../controllers/productController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', getProducts);
router.get('/:id', getProductById);
router.post('/:id/wishlist', protect, addToWishlist);
router.delete('/:id/wishlist', protect, removeFromWishlist);

module.exports = router;
