import express from 'express';
import morgan from 'morgan';
import path from 'path';
import { fileURLToPath } from 'url';


import userRoutes from './routes/user.routs.js';

const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
// view engine
app.set("view engine", "ejs");

// views folder path
app.set("views", path.join(__dirname, "views"));

app.use(morgan('dev'));

app.use('/users', userRoutes);
    
app.use("/", userRoutes);

export default app;







