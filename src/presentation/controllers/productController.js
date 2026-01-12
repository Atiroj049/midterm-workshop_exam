const productService = require('../../business/services/productService');

class ProductController {
    async getAllProducts(req, res, next) {
        try {
            const result = await productService.getAllProducts(req.query.category);
            res.json(result);
        } catch (e) { next(e); }
    }

    async getProductById(req, res, next) {
        try {
            const product = await productService.getProductById(req.params.id);
            res.json(product);
        } catch (e) { next(e); }
    }

    async createProduct(req, res, next) {
        try {
            const product = await productService.createProduct(req.body);
            res.status(201).json(product);
        } catch (e) { next(e); }
    }

    async updateProduct(req, res, next) {
        try {
            const product = await productService.updateProduct(req.params.id, req.body);
            res.json(product);
        } catch (e) { next(e); }
    }

    // 👇 จุดแก้ที่ 3: ส่ง JSON กลับเสมอ ป้องกัน Error "Unexpected end of JSON"
    async deleteProduct(req, res, next) {
        try {
            await productService.deleteProduct(req.params.id);
            res.json({ message: 'Deleted successfully' });
        } catch (e) { next(e); }
    }
}

module.exports = new ProductController();
