// src/presentation/routes/productRoutes.js
const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

// จับคู่ URL กับฟังก์ชันใน Controller
router.get('/', productController.getAllProducts);
router.post('/', productController.createProduct);

router.get('/:id', productController.getProductById); // สำหรับกด Edit (ดึงข้อมูลมาโชว์)
router.put('/:id', productController.updateProduct);  // สำหรับกด Save (บันทึกแก้ไข)
router.delete('/:id', productController.deleteProduct); // สำหรับลบสินค้า

module.exports = router;