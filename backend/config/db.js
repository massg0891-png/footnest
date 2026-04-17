const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

let mongoServer;

const connectDB = async () => {
    try {
        const uri = process.env.MONGO_URI;

        if (uri) {
            await mongoose.connect(uri);
            console.log('MongoDB Connected to persistent storage');
        } else {
            mongoServer = await MongoMemoryServer.create();
            const mongoUri = mongoServer.getUri();
            await mongoose.connect(mongoUri);
            console.log(`MongoDB Connected to Memory Server: ${mongoUri}`);
        }
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

const disconnectDB = async () => {
    try {
        await mongoose.connection.close();
        if (mongoServer) {
            await mongoServer.stop();
        }
    } catch (error) {
        console.error(`Error: ${error.message}`);
    }
};

module.exports = { connectDB, disconnectDB };
