import { validationResult, body, query, param } from 'express-validator';

function handleValidationErrors(req, res, next) {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(400).json({
            message: 'Validation failed',
            details: errors.array()
        });
    }

    next();
}

export const validateLogin = [
    body('username')
        .isLength({ min: 3, max: 20 })
        .withMessage('Username must be 3-20 characters')
        .matches(/^[a-zA-Z0-9_]+$/)
        .withMessage('Username can only contain letters, numbers, and underscores'),

    body('password')
        .isLength({ min: 6, max: 100 })
        .withMessage('Password must be 6-100 characters'),

    handleValidationErrors
];

export const validateGuess = [
    body('position')
        .isInt()
        .withMessage('Position must be an integer'),

    handleValidationErrors
];