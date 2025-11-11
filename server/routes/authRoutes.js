import express from "express"
import passport from "passport"
import {
    issueTokensAndRedirect,
    getCurrentUser,
    refreshAccessToken,
    logOut,
} from "../controllers/authController"

const router = express.Router();

//Google
router.get("/google" , passport.authenticate("google", {scope : ["profile","email"]}));
router.get("/google/callback", passport.authenticate("google",{session : false , failureRedirect : `${process.env.CLIENT_URL}`}),
issueTokensAndRedirect
);


//Github
router.get("/github" , passport.authenticate("/github" , { scope : ["user:email"]}));
router.get("/github/callback", passport.authenticate("github" , { session : false , failureRedirect : `${process.env.CLIENT_URL}`}),
issueTokensAndRedirect

);

//get current user (used by client to fetch profile)
router.get ("/user", getCurrentUser);

//refresh access token
router.get("/refresh", refreshAccessToken);

//logout
router.post("/logout", logout);

export default router;
