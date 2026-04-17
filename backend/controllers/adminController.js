const User = require('../models/User');
const Product = require('../models/Product');

const getUsers = async (req, res) => {
    try {
        const users = await User.find({}).select('-password');
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

const updateToPremium = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (user) {
            user.role = user.role === 'premium' ? 'user' : 'premium';
            await user.save();
            res.json({ message: `User status updated to ${user.role}` });
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

const deleteUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (user) {
            await user.deleteOne();
            res.json({ message: 'User removed' });
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

const addProduct = async (req, res) => {
    try {
        const { name, brand, price, image, description, premiumOnly } = req.body;
        const product = new Product({
            name, brand, price, image, description, premiumOnly
        });
        const createdProduct = await product.save();
        res.status(201).json(createdProduct);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

const updateProduct = async (req, res) => {
    try {
        const { name, brand, price, image, description, premiumOnly } = req.body;
        const product = await Product.findById(req.params.id);
        if (product) {
            product.name = name || product.name;
            product.brand = brand || product.brand;
            product.price = price || product.price;
            product.image = image || product.image;
            product.description = description || product.description;
            product.premiumOnly = premiumOnly !== undefined ? premiumOnly : product.premiumOnly;

            const updatedProduct = await product.save();
            res.json(updatedProduct);
        } else {
            res.status(404).json({ message: 'Product not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

const deleteProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (product) {
            await product.deleteOne();
            res.json({ message: 'Product removed' });
        } else {
            res.status(404).json({ message: 'Product not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

const getStats = async (req, res) => {
    try {
        const userCount = await User.countDocuments({});
        const productCount = await Product.countDocuments({});
        res.json({ userCount, productCount });
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

module.exports = {
    getUsers,
    updateToPremium,
    deleteUser,
    addProduct,
    updateProduct,
    deleteProduct,
    getStats
};
