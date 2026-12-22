import mysql from 'mysql2';

// ==================== DATABASE CONNECTION ====================
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: process.env.DB_PASSWORD,
    database: 'finance_manager'
});

db.connect((err) => {
    if (err) {
        console.error('❌ Σφάλμα σύνδεσης (Connection Error):', err.message);
        return;
    }
    console.log('✅ Συνδεθήκαμε επιτυχώς στη MySQL! (Connected to MySQL)');
});

export default db;
