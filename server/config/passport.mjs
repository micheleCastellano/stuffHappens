import passport from "passport";
import LocalStrategy from "passport-local";
import { verifyPassword } from "../utils/crypto.mjs";
import { userDao } from "../dao/dao.mjs";
import _ from "lodash";


export function configurePassport(app) {
    passport.use(new LocalStrategy(async (username, password, done) => {
        try {
            const user = userDao.findByUsername(username);

            if (!user) {
                return done(null, false, { message: "Invalid credentials" });
            }

            const isValid = await verifyPassword(password, user.password);

            if (!isValid) {
                return done(null, false, { message: "Invalid credentials" });
            }

            return done(null, _.pick(user, ["id", "username"]));
        } catch (error) {
            return done(error);
        }
    }));

    passport.serializeUser((user, done) => done(null, user));
    passport.deserializeUser((user, done) => done(null, user));

    app.use(passport.authenticate('session'));


}

export default configurePassport;