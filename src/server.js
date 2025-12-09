import express, { json, urlencoded } from 'express';
import env from "dotenv";
import cors from "cors";
import cookieParser from 'cookie-parser';
import route from './routes/auth.js';

const app = express();
env.config({
    path : ".env",
});
app.use(cors({
    origin : process.env.ORIGIN_URI,
    credentials : true,
}))

app.use(json({limit : "16kb"}));
app.use(urlencoded({extended : true, limit : "16kb"}));
app.use(express.static("public"));
app.use(cookieParser());

app.use("/api/v1",route);

export default app;