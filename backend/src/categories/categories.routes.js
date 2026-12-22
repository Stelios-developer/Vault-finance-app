import { Router } from 'express';
import db from '../database/connection.js';

const router = Router();

// ==================== CATEGORIES ====================
router.get('/', (req, res) => {
    db.query('SELECT * FROM categories', (err, results) => {
        if (err) return res.status(500).json({ error: 'Database error' });
        res.json(results);
    });
});

router.post('/', (req, res) => {
    const { name, type, icon } = req.body;
    db.query('INSERT INTO categories (name, type, icon) VALUES (?, ?, ?)',
        [name, type, icon || 'cart'],
        (err, results) => {
            if (err) return res.status(500).json({ error: 'Could not save category' });
            res.json({ message: 'Category added!', id: results.insertId });
        });
});

export default router;
