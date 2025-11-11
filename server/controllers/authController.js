import jwt from "jsonwebtoken"
import dotenv from "dotenv"
import User from "../models/User"

dotenv.config();

const signAccessToken = (user) => 
    jwt.sign({id : user._id , role : user.role}, process.env.JWT_SECRET, {
        expiresIn : process.env.ACCESS_TOKEN_EXP || "15m",
    })

const signRefreshToken = (user) => 
    jwt.sign({ id : user._id} , process.env.JWT_SECRET , {expiresIn : process.env.REFRESH_TOKEN_EXP || "7d" ,});

//cookie options:

const cookieOptions = {
    httpOnly : true ,
    secure : process.env.NODE_ENV === "production", //set true in production (requires HTTPS)
    sameSite : "lax",
    domain : process.env.COOKIE_DOMAIN || undefined,

}

export const issueTokensAndRedirect = (req,res) => {
    const user = req.user;
    if(!user) {
        return res.status(400).send("User not found");
    }

    const accessToken = signAccessToken(user);
    const refreshToken = signRefreshToken(user);

    //set cookies (httpOnly)
    res.cookie("accessToken" , accessToken , { ...cookieOptions , maxAge : 15*60*1000});
    res.cookie("refreshToken" , refreshToken , { ...cookieOptions , maxAge : 7*24*60*60*1000});


    //redirect to client dashboard
    res.redirect(`${process.env.CLIENT_URL}/auth/callback`);

};


export const getCurrentUser = async (req,res) => {
    try {
        const { accessToken } = req.cookies;
        if(!accessToken) {
            return res.status(401).json ({ message : "Not authorized"});
        }

        const decoded = jwt.verify (accessToken , process.env.JWT_SECRET);
        const user = await User.findById (decoded.id).select("- __v");
        if(!user){
            return res.status(401).json ({ message : "User not found "});
        }

        res.json ({
            id : user._id,
            name : user.name,
            email : user.email,
            photo : user.photo,
            role : user.role,
        })

    }
    catch(err){
        return res.status(401).json ({ message : "Invalid/expired Token"});
    }
}


export const refreshAccessToken = (req,res) => {
    try {
        const { refreshToken } = req.cookies;
        if(!refreshToken) {
            return res.status(401).json ({ message : "No refresh token"});

        }

        const decoded = jwt.verify (refreshToken , process.env.JWT_SECRET);

        const accessToken = jwt.sign ({id : decoded.id} , process.env.JWT_SECRET, {expiresIn : process.env.ACCESS_TOKEN_EXP || "15m"})

        res.cookie("accessToken", accessToken , {...cookieOptions , maxAge : 15*60*1000});
        res.json({ accessToken });
    }
    catch(err){
        return res.status(401).json ({ message : "Invalid refresh Token"});
    }

  
}

export const logout = (req,res) => {
    res.clearCookie ("accessToken" , { domain : process.env.COOKIE_DOMAIN || undefined});
    res.clearCookie ("refreshToken" , { domain : process.env.COOKIE_DOMAIN || undefined});

    req.logout?.(() => {});
    res.redirect(process.env.CLIENT_URL);

}