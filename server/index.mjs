import 'dotenv/config'
import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import { promisify } from 'util';

//import configurations
import { initDatabase } from './config/database.mjs';
import { configureSession } from './config/session.mjs';
import { configurePassport } from './config/passport.mjs';


// import routes
import authRoutes from './routes/authRoutes.mjs'
import gameRoutes from './routes/gameRoutes.mjs'


const app = express();

app.use(morgan('dev'));

app.use(cors({
  origin: [process.env.CLIENT_URL || 'http://localhost:5173' ],
  credentials: true,
}));


app.use(express.json());

const db = initDatabase();
const sessionStore = configureSession(app);
configurePassport(app);

app.use(express.static("public"));

app.use('/api/auth', authRoutes);
app.use('/api/game', gameRoutes);

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`🌍 Environment: ${process.env.NODE_ENV}`);
});


const exitHandler = async (exitCode) => {
  try {
    const close = promisify(sessionStore.db.close).bind(sessionStore.db);
    await close();
    db.close();
    console.log("✅ Databases closed");
  } catch (err) {
    console.error("❌ Error closing databases:", err);
  } finally {
    process.exit(exitCode);
  }
};

process.on("SIGHUP", () => exitHandler(128 + 1));
process.on("SIGINT", () => exitHandler(128 + 2));
process.on("SIGTERM", () => exitHandler(128 + 15));