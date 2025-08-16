import express from 'express';
import passport from 'passport';
import { validateLogin } from '../middleware/validationMiddleware.mjs'

const router = express.Router();


router.post('/login',
    validateLogin,
    passport.authenticate('local'),
    (req, res) => {
        res.json(req.user);
    }
);

router.post('/logout', (req, res) => {
    req.logout((err) => {
        if (err) {
            console.error('Logout error:', err);
            return res.status(500).json({ message: 'Logout failed' });
        }

        delete req.session.gameState;

        res.end();
    });
});

router.get('/check', (req, res) => {
    if (req.isAuthenticated()) {
        res.json({
            authenticated: true,
            user: req.user
        });
    } else {
        res.json({ authenticated: false });
    }
});


export default router;
