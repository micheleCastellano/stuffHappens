import { getDatabase } from "../config/database.mjs";
import { hashPassword } from "../utils/crypto.mjs";
import utilDao from "./utilDao.mjs";

export const userDao = {
    findByUsername: (username) => {
        const db = getDatabase();
        return utilDao.get(db, 'users', { username });
    },
    findById: (id) => {
        const db = getDatabase();
        return utilDao.get(db, 'users', { id })
    },
    createAsync: async (username, password) => {
        const db = getDatabase();
        const hashedPassword = await hashPassword(password);
        const stmt = db.prepare('INSERT INTO users (username, password) VALUES (?, ?)');
        return stmt.run(username, hashedPassword);
    }
}

export const cardDao = {
    getRandom: (count, excludeIds = []) => {
        const db = getDatabase();
        if (excludeIds.length === 0) {
            const stmt = db.prepare('SELECT * FROM cards ORDER BY RANDOM() LIMIT ?');
            return stmt.all(count);
        }

        const placeholders = excludeIds.map(() => '?').join(',');
        const stmt = db.prepare(`
            SELECT * FROM cards 
            WHERE id NOT IN (${placeholders})
            ORDER BY RANDOM() 
            LIMIT ?
        `);

        return stmt.all(...excludeIds, count);
    },

    findById: (id) => {
        const db = getDatabase();
        return utilDao.get(db, 'cards', { id })
    }
}

export const gameDao = {
    create: (user_id) => {
        const db = getDatabase();
        return utilDao.create(db, 'games', { user_id });
    },
    update: (id, won, cards_collected, mistakes) => {
        const db = getDatabase();
        return utilDao.update(db, 'games', { id }, {
            won: won ? 1 : 0,
            completed: 1,
            cards_collected, mistakes
        })
    },
    addCard: (game_id, card_id, round_number = null, won = false, initial_card = false) => {
        const db = getDatabase();
        return utilDao.create(db, 'game_cards', {
            game_id, card_id, round_number,
            won: won ? 1 : 0,
            initial_card: initial_card ? 1 : 0
        });
    },
    getHistory: (userId) => {
        const db = getDatabase();
        const stmt = db.prepare(`
          SELECT 
            g.*,
            json_group_array(
              json_object(
                'id', c.id,
                'name', c.name,
                'image', c.image,
                'round_number', gc.round_number,
                'won', gc.won,
                'initial_card', gc.initial_card
              )
            ) as cards
          FROM games g
          JOIN game_cards gc ON g.id = gc.game_id
          JOIN cards c ON gc.card_id = c.id
          WHERE g.user_id = ? AND g.completed = 1
          GROUP BY g.id
          ORDER BY g.created_at DESC
        `);

        const games = stmt.all(userId);
        return games.map(game => ({
            ...game,
            won: game.won === 1,
            completed: game.completed === 1,
            cards: JSON.parse(game.cards).map(card => ({
                ...card,
                won: card.won === 1,
                initial_card: card.initial_card === 1
            }))
        }));
    }
}