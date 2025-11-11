import jwt from "jsonwebtoken"
import dotenv from "dotenv"
dotenv.config()

export const protect = (req , res , next ) => {
    try {
        let token = null;
        if(req.cookies?.accessToken) token = req.cookies.accessToken;
        
        //fallback to authorization header
        if (!token && req.headers.authorization?.startsWith("Bearer ")){
            token = req.headers.authorization.split(" ")[1];

        }
        if (!token){
            return res.status(401).json ({ message : "Unauthorized"});

        }

        const decoded = jwt.verify(token , process.env.JWT_SECRET);
        req.user = { id : decoded.id , role : decoded.role || "user"};
        next();
    }

    catch(err){
        return res.status(401).json ({ message : "Invalid or Expired Token"});
    }
}

export const authorizeRoles = (...roles) => (req,res,next) => {
    if(!req.user){
        return res.status(401).json ({ message : "Unauthorized"});
    }
    if(!roles.includes(req.user.role)){
        return res.status(403).json ({ message : "Forbidden"});
        next();
    }
}
