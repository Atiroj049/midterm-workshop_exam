const productRepository = require('../../data/repositories/productRepository');
const productValidator = require('../validators/productValidator');

class ProductService {
    async getAllProducts(category = null) {
        const products = await productRepository.findAll(category);
        const totalValue = products.reduce((sum, p) => sum + (p.price * p.stock), 0);
        return { products, totalValue: totalValue.toFixed(2) };
    }

    // ฟังก์ชันช่วยเช็คว่ามีสินค้าไหม
    async getProductById(id) {
        const product = await productRepository.findById(id);
        if (!product) throw new Error('Product not found');
        return product;
    }

    async createProduct(data) {
        productValidator.validateProductData(data);
        productValidator.validatePrice(data.price);
        return await productRepository.create(data);
    }

    async updateProduct(id, data) {
        await this.getProductById(id); // เช็คก่อนแก้ไข
        productValidator.validateProductData(data);
        return await productRepository.update(id, data);
    }

    async deleteProduct(id) {
        await this.getProductById(id); // เช็คก่อนลบ ถ้าไม่เจอจะ Error "Product not found"
        return await productRepository.delete(id);
    }
}

module.exports = new ProductService();
