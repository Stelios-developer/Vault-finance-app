import { Router } from 'express';
import db from '../database/connection.js';

const router = Router();

// ==================== TRANSACTIONS ====================
router.get('/', (req, res) => {
    const sql = `
        SELECT t.id, t.amount, t.description, t.date, 
               c.name as category_name, c.type as category_type, c.icon
        FROM transactions t
        JOIN categories c ON t.category_id = c.id
        ORDER BY t.date DESC
    `;
    db.query(sql, (err, results) => {
        if (err) return res.status(500).json({ error: 'Database error' });
        res.json(results);
    });
});

router.post('/', (req, res) => {
    const { category_id, amount, description, date } = req.body;
    const amountInCents = Math.round(amount * 100);

    // FIXED: Removed the "user_id" constraint so it saves perfectly
    db.query(`
        INSERT INTO transactions 
        (category_id, amount, description, date) 
        VALUES (?, ?, ?, ?)
    `, [category_id, amountInCents, description || '', date],
        (err, results) => {
            if (err) return res.status(500).json({ error: 'Could not save transaction' });
            res.json({ message: 'Transaction saved!', id: results.insertId });
        });
});

router.delete('/:id', (req, res) => {
    db.query('DELETE FROM transactions WHERE id = ?', [req.params.id],
        (err) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ message: 'Transaction deleted!' });
        });
});

export default router;
