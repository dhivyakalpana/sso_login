import passport from "passport"
import { Strategy as GoogleStrategy } from "passport-google-oauth20"
import { Strategy as GitHubStrategy } from "passport-github2"
import dotenv from "dotenv"
import User from "../models/User"
dotenv.config()


passport.use (
    new GoogleStrategy(
        {
            clientID : process.env.GOOGLE_CLIENT_ID ,
            clientSecret : process.env.GOOGLE_CLIENT_SECRET,
            callbackURL : "http://localhost:5000/auth/google/callback",

        },

        async (accessToken , refreshToken , profile , done) => {
            try {
                let user = await User.findOne ({ googleId : profile.id });
                if(!user) {
                    user = await User.create ({
                        googleId : profile.id,
                        name : profile.displayName,
                        email : profile.emails[0].value,
                        photo : profile.photos[0].value,
                    })

                }

                return done(null , user);
            }

            catch(err){
                console.error ("Error in Google Strategy:", err);
                done (err , null);
            }
        }
    )
)

//accessToken is to acess Google API like Calender , Gmail etc
//refreshToken is to refresh the access Token later (ususally stored if you need long sessions)
//Profile Contains user Information from Google


passport.use(
    new GitHubStrategy(
        {
            clientID : process.env.GITHUB_CLIENT_ID,
            clientSecret : process.env.GITHUB_CLIENT_SECRET,
            callbackURL : process.env.GITHUB_CALLBACK,
            scope : ["user : email"],
        },
        async (accessToken , refreshToken, profile, done) => {
            try {
                const providerId = profile.id;
                let email = profile.emails ?.[0]?.value;

                let user = await User.findOne ({ provider : "github" , providerId});
                let (!user) {
                    user = await User.create ({
                       
                            provider : "github",
                            providerId,
                            name : profile.displayName || profile.username,
                            email,
                            photo : profile.photo?.[0]?.value,
                       
                    })
                }

                done (null , user);
            }
            catch(err){
                
                done (err, null);
            }
        }
    )
)


passport.serializeUser ((user,done) => {
    done (null , user.id);
})

//Purpose of serializeUser is , when authentication succeeds , Passport stores only the userID in the session (to keep it small)

passport.deserializeUser (async (id, done) => {
    try {
        const user = await User.findById(id);
        done(null , user);
    }
    catch(err){
        done(err , null);
    }
})

//Purpose of deserializeUser is, when request comes with a valid session , Passport retrieves the full user Object from database using that id




