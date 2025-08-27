import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import User from "../../models/user.model.js";
import { generateRefreshToken } from "../generateTokens.js";
import { welcomeMail } from "../../mail/email.js";

const googleLogin = (passport) => {
  passport.use(
    new GoogleStrategy(
      {
        clientID: process.env.GOOGLE_CLIENT_ID,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        callbackURL: process.env.GOOGLE_CALLBACK_URL,
      },
      async (accessToken, googleRefreshToken, profile, done) => {
        try {
          // Check if user exists by googleId
          let user = await User.findOne({ googleId: profile.id });

          // Check if email exists with normal signup (has password but no googleId)
          const existingEmailUser = await User.findOne({
            email: profile.emails[0].value,
            password: { $exists: true, $ne: null },
            googleId: null,
          });

          if (existingEmailUser) {
            // User exists with normal signup - prevent Google login
            return done(null, false, {
              message: "Email already exists please provide the password",
            });
          }

          if (!user) {
            // Check if user exists by email but doesn't have googleId
            user = await User.findOne({
              email: profile.emails[0].value,
              googleId: null,
            });

            if (user) {
              // Update existing user with googleId
              user.googleId = profile.id;
              user.firstName = profile.name.givenName;
              user.lastName = profile.name.familyName;
              user.fullName = profile.displayName;
              user.photo = profile.photos[0].value;
              await user.save();
            } else {
              // Create new user
              user = await User.create({
                googleId: profile.id,
                firstName: profile.name.givenName,
                lastName: profile.name.familyName,
                fullName: profile.displayName,
                email: profile.emails[0].value,
                photo: profile.photos[0].value,
                isVerified: true,
              });
              await welcomeMail(
                profile.emails[0].value,
                profile.name.givenName
              );
            }
          } else {
            // Update existing Google user info
            user.firstName = profile.name.givenName;
            user.lastName = profile.name.familyName;
            user.fullName = profile.displayName;
            user.email = profile.emails[0].value;
            user.photo = profile.photos[0].value;
            await user.save();
          }

          // generate JWT using MongoDB _id
          const refreshToken = generateRefreshToken(user._id);
          return done(null, { user, refreshToken });
        } catch (error) {
          console.log(error.message);
          return done(error, null);
        }
      }
    )
  );
};

export default googleLogin;
