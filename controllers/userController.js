import db from '../database/db.js';
import createTable from './table.js';

// GET all users
export const getTableData = (req, res) => {

    const table = req.params.table;

    const sql = `SELECT * FROM ${table}`;

    db.query(sql, (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.send(createTable(result,table));
    });
};

// CREATE user
export const createUser = (req, res) => {

    const { name, email } = req.body;

    const sql = `
        INSERT INTO users()
        VALUES ()
    `;

    db.query(sql, [name, email], (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.status(201).json({
            message: 'User created'
        });
    });
};