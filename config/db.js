const mongoose = require('mongoose');

const connectDB = async () => {
    try{
        mongoose.set('strictQuery', false);
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected');
    }catch(err){
        console.error('erreur de connexion a MongoDB: ', err.message);
        process.exit();
    }
}

module.exports = connectDB;