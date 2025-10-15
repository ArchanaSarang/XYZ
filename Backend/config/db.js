const mongoose = require('mongoose');

const connectDB = async() => {
    try {
        await mongoose.connect(process.env.MONGODB_URL);
        console.log('connected with DB')
    } catch (error) {
        console.log('coneection error: ',error.message)
    }
}

module.exports = connectDB;