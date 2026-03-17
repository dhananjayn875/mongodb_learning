const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const supplyRoutes = require('./routes/supply.routes');
require('dotenv').config({ path: path.resolve(__dirname, '.env') });

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use('/api/supply', supplyRoutes);

const connectDB = async () => {
    const mongoUri = process.env.MONGO_URI;

    if (!mongoUri) {
        throw new Error('MONGO_URI is not defined in .env');
    }

    await mongoose.connect(mongoUri);
    console.log('Database connected successfully');
};

const startServer = async () => {
    try {
        await connectDB();
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    } catch (error) {
        console.error('Startup failed', error.message);
        process.exit(1);
    }
};

startServer();

