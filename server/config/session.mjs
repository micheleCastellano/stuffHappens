import session from 'express-session';
import connectSqlite3 from 'connect-sqlite3';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const SQLiteStore = connectSqlite3(session);

export function configureSession(app) {
    const dbDir = join(__dirname, '..', 'database');

    const store = new SQLiteStore({
        table: 'sessions',
        db: 'sessions.sqlite',
        dir: dbDir,
        createDirIfNotExists: true,
        concurrentDb: false,
    });

    app.use(session({
        store,
        name: 'gameSession',
        secret: process.env.SESSION_SECRET || 'stuff-happens-secret-key',
        resave: false,  // Don't save session if unmodified
        saveUninitialized: false,  // Don't create session until something stored
        rolling: true,  // Reset expiration on every request
        cookie: {
            secure: process.env.NODE_ENV === 'production', //(requires HTTPS)
            maxAge: 24 * 60 * 60 * 1000, // Session duration (24 hours)
            httpOnly: true,  // Prevent client-side JS access to cookies
            sameSite: process.env.NODE_ENV === 'production' ? 'strict' : 'lax' // CSRF protection
        }
    }));

    return store;
}

export default configureSession;