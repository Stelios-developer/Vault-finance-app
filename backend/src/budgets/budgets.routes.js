import { Router } from 'express';
import db from '../database/connection.js';

const router = Router();

// ==================== BUDGETS (ULTIMATE FEATURE) ====================
router.get('/', (req, res) => {
    db.query('SELECT * FROM budgets', (err, results) => {
        if (err) return res.status(500).json({ error: 'Database error' });
        res.json(results);
    });
});

router.post('/', (req, res) => {
    const { category_id, budget_amount } = req.body;
    const amountInCents = Math.round(budget_amount * 100);

    // Advanced SQL trick to insert OR update if it already exists
    db.query(`
        INSERT INTO budgets (category_id, amount) 
        VALUES (?, ?) 
        ON DUPLICATE KEY UPDATE amount = ?
    `, [category_id, amountInCents, amountInCents],
        (err) => {
            if (err) return res.status(500).json({ error: 'Could not save budget' });
            res.json({ message: 'Budget saved!' });
        });
});

export default router;
