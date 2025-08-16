import crypto from 'crypto'
import { promisify } from 'util'

const scrypt = promisify(crypto.scrypt);

export async function hashPassword(password) {
    const salt = crypto.randomBytes(16).toString('hex');
    const hash = await scrypt(password, salt, 64);
    return `${salt}:${hash.toString('hex')}`;
}

export async function verifyPassword(password, hashedPassword) {
    try {
        const [salt, hash] = hashedPassword.split(':');
        const verifyHash = await scrypt(password, salt, 64);
        return hash === verifyHash.toString('hex');
    } catch (error) {
        console.error(error);
        return false;
    }
}