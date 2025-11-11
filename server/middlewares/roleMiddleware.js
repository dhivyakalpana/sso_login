

export const authorizeRoles = (... roles) => {
    return (req,res,next) => {
        if(!roles.includes(req.user.role)) {
            return res.status(403).json({ message : "Access denied. Insufficient role"});
        }
        next();
    }
}

//authorizeRoles is to restrict access based on roles

// See Protect is to Validates the JWT Token
// and authorizeRoles () is to restrict access by role
//By combination of protect and authorizeRoles Gives full control over who can access what