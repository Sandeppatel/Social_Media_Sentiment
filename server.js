import app from './src/app.js';
import http from 'http';    
import config from "./src/config/config.js";
import connecToDB from "./src/db/db.js";

connecToDB();

const server = http.createServer(app);
const PORT = config.port;

server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});