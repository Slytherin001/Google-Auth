import passport from "passport";
import googleLogin from "./strategies/google-login.js";


googleLogin(passport)

export default passport