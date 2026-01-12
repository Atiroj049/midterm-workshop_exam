const db = require('../database/connection');

class ProductRepository {
    async findAll(category = null) {
        return new Promise((resolve, reject) => {
            let sql = 'SELECT * FROM products';
            let params = [];
            if (category) {
                sql += ' WHERE category = ?';
                params.push(category);
            }
            db.all(sql, params, (err, rows) => err ? reject(err) : resolve(rows));
        });
    }

    async findById(id) {
        return new Promise((resolve, reject) => {
            db.get('SELECT * FROM products WHERE id = ?', [id], (err, row) => err ? reject(err) : resolve(row));
        });
    }

    // 👇 จุดแก้ที่ 1: ต้องใช้ function(err) เท่านั้น เพื่อให้ได้ ID สินค้า
    async create(productData) {
        const { name, price, stock, category } = productData;
        return new Promise((resolve, reject) => {
            const sql = 'INSERT INTO products (name, price, stock, category) VALUES (?, ?, ?, ?)';
            db.run(sql, [name, price, stock || 0, category], function(err) { // ⚠️ ห้ามใช้ Arrow Function
                if (err) return reject(err);
                // ส่งคืนข้อมูลสินค้าพร้อม ID ที่เพิ่งสร้าง
                db.get('SELECT * FROM products WHERE id = ?', [this.lastID], (err, row) => err ? reject(err) : resolve(row));
            });
        });
    }

    async update(id, productData) {
        const { name, price, stock, category } = productData;
        return new Promise((resolve, reject) => {
            const sql = 'UPDATE products SET name = ?, price = ?, stock = ?, category = ? WHERE id = ?';
            db.run(sql, [name, price, stock, category, id], (err) => err ? reject(err) : resolve({ id, ...productData }));
        });
    }

    // 👇 จุดแก้ที่ 2: ต้อง resolve(true) อย่าปล่อยว่าง
    async delete(id) {
        return new Promise((resolve, reject) => {
            db.run('DELETE FROM products WHERE id = ?', [id], (err) => err ? reject(err) : resolve({ deleted: true }));
        });
    }
}

module.exports = new ProductRepository();
