import express from "express"
import { protect } from "../middlewares/authMiddleware"
import { authorizeRoles } from "../middlewares/roleMiddleware"

const router = express.Router();

router.get ("/dashboard" , 
             protect , 
             authorizeRoles("admin") ,
            (req , res) => {
                res.json ({ message : "Welcome to Admin Dashboard"});
                user : req.user,
            } );

export default router;


//Only users with role : "admin" can access /admin/dashboard
