import map from "lodash/map.js";
import isEmpty from "lodash/isEmpty.js";
import keys from "lodash/keys.js";

export const utilDao = {
    
    get: (db, table, filter) => {
        let sql = `SELECT * FROM ${table} WHERE `;
        sql += map(filter, (_, k) => k + "=:" + k).join(' AND ');
        const stmt = db.prepare(sql);
        return stmt.get(filter);
    },

    getAll: (db, table, filter = {}) => {
        let sql = `SELECT * FROM ${table}`;
        if (filter && !isEmpty(filter)) {
            sql += " WHERE ";
            sql += map(filter, (_, k) => k + "=:" + k).join(' AND ');
        }
        const stmt = db.prepare(sql);
        return stmt.all(filter);
    },

    create: (db, table, data) => {
        let sql = `INSERT INTO ${table} (`;
        sql += keys(data).join(", ");
        sql += ") VALUES (";
        sql += map(data, (_, k) => ":" + k).join(", ");
        sql += ")";
        const stmt = db.prepare(sql);
        return stmt.run(data);
    },

    update: (db, table, filter, data) => {
        let sql = `UPDATE ${table} SET `;
        sql += map(data, (_, k) => k + "=:" + k).join(", ");
        sql += " WHERE ";
        sql += map(filter, (_, k) => k + "=:" + k).join(' AND ');
        const stmt = db.prepare(sql);
        return stmt.run({ ...data, ...filter });
    },

    remove: (db, table, filter) => {
        let sql = `DELETE FROM ${table} WHERE `;
        sql += map(filter, (_, k) => k + "=:" + k).join(' AND ');
        const stmt = db.prepare(sql);
        return stmt.run(filter);
    }
}

export default utilDao;