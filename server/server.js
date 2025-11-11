import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import cookieParser from "cookie-parser"
import passport from "passport"
import session from "express-session"
import connectDB from "./config/db"
import authRoutes from "./routes/authRoutes"
import adminRoutes from "./routes/adminRoutes"
import "./utils/passportConfig"

dotenv.config();
connectDB();

const app = express();

//CORS = allow credentials and client origin
app.use(
    cors({
        origin : process.env.CLIENT_URL,
        credentials:true,
    })
)

app.use(express.json());
app.use(cookieParser());


app.use (session ({
    secret : process.env.JWT_SECRET || "session_secret",
    resave : false,
    saveUninitialized : false,
}));

app.use (passport.initialize());
app.use(passport.session());

app.use("/auth", authRoutes);
app.use("/admin", adminRoutes);

app.get("/", (req,res) => res.send("SSO Backend ok"));

//global error handler
app.use((err,req,res,next) => {
    console.error (err.stack);
    res.status(500).json ({ message : "Server error"});
});

const PORT = process.env.PORT || 5000;
app.listen (PORT , () => console.log (`Server running on ${PORT}`));

