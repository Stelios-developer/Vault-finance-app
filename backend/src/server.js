import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import categoriesRoutes from './categories/categories.routes.js';
import transactionsRoutes from './transactions/transactions.routes.js';
import budgetsRoutes from './budgets/budgets.routes.js';

const app = express();
const port = 5000;

app.use(cors());
app.use(express.json());

app.use('/categories', categoriesRoutes);
app.use('/transactions', transactionsRoutes);
app.use('/budgets', budgetsRoutes);

// ==================== START SERVER ====================
app.get('/', (req, res) => res.send('🚀 Ultimate Finance Manager Backend is LIVE!'));

app.listen(port, () => {
    console.log(`🔥 Server τρέχει στο http://localhost:${port}`);
});
