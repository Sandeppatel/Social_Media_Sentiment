import dotEnv from 'dotenv';

dotEnv.config();
const  _config = {
    port: process.env.PORT || 3000,
    MONGO_URI: process.env.MONGO_URI || 'mongodb://0.0.0.0/sentiment_app',
    // jwtSecret: process.env.JWT
};

const config = Object.freeze(_config);

export default config;