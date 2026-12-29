import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import passport from "passport";
import { env } from "./env.js";

// NOTE:GOOGLE OAUTH
passport.use(
  new GoogleStrategy(
    {
      clientID: env.GOOGLE_OAUTH_CLIENT_ID,
      clientSecret: env.GOOGLE_OAUTH_CLIENT_SECRET,
      callbackURL: `/auth/google/callback`,
    },
    function (accessToken, refreshToken, profile, done) {
      done(null, profile);
    },
  ),
);

passport.serializeUser((user, done) => {
  done(null, user);
});

passport.deserializeUser((user, done) => {
  done(null, user as any);
});
