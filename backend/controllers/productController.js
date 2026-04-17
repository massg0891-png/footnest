const Product = require('../models/Product');
const User = require('../models/User');

const getProducts = async (req, res) => {
    try {
        const products = await Product.find({});
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

const getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (product) {
            res.json(product);
        } else {
            res.status(404).json({ message: 'Product not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

const addToWishlist = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);
        if (user) {
            if (user.wishlist.includes(req.params.id)) {
                return res.status(400).json({ message: 'Product already in wishlist' });
            }
            user.wishlist.push(req.params.id);
            await user.save();
            res.json({ message: 'Product added to wishlist' });
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

const removeFromWishlist = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);
        if (user) {
            user.wishlist = user.wishlist.filter(id => id.toString() !== req.params.id);
            await user.save();
            res.json({ message: 'Product removed from wishlist' });
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

module.exports = { getProducts, getProductById, addToWishlist, removeFromWishlist };
