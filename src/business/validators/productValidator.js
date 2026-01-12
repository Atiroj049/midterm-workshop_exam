// src/business/validators/productValidator.js
class ProductValidator {
  // ตรวจสอบว่ามีข้อมูลครบถ้วนหรือไม่
  validateProductData(data) {
    if (!data.name || !data.price || !data.category) {
      throw new Error("Name, price, and category are required");
    }
    return true;
  }

  // ตรวจสอบเงื่อนไขราคา (Business Rule)
  validatePrice(price) {
    if (price <= 0) {
      throw new Error("Price must be greater than 0");
    }
    return true;
  }

  // ตรวจสอบความถูกต้องของ ID
  validateId(id) {
    const numId = parseInt(id);
    if (isNaN(numId) || numId <= 0) {
      throw new Error("Invalid product ID");
    }
    return numId;
  }
}

module.exports = new ProductValidator();
