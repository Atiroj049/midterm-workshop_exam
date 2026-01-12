const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// 👇 แก้บรรทัดนี้: ให้มันหาไฟล์ products.db ที่อยู่ข้างๆ server.js (root folder) เสมอ
// โดยการถอยหลังกลับไปหา Root project ให้เจอ
const dbPath = path.resolve(__dirname, '../../../products.db');

console.log('📂 Database Path:', dbPath); // 👈 เพิ่มบรรทัดนี้เพื่อดูว่ามันไปสร้างไฟล์ที่ไหน

const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('❌ Connect Error:', err.message);
    } else {
        console.log('✅ Connected to SQLite');
        initializeDatabase();
    }
});

function initializeDatabase() {
    // ใช้ IF NOT EXISTS เพื่อป้องกันการสร้างทับข้อมูลเดิม
    db.run(`CREATE TABLE IF NOT EXISTS products (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        price REAL NOT NULL,
        stock INTEGER DEFAULT 0,
        category TEXT NOT NULL
    )`);
}

module.exports = db;
