# Product Management System - Architecture

## 1. C1: System Context Diagram (ภาพรวมระบบ)
แสดงความสัมพันธ์ระหว่างผู้ใช้ ระบบ และฐานข้อมูล

\`\`\`
┌──────────────────┐          ┌───────────────────────────┐          ┌──────────────────┐
│   System User    │─────────▶│ Product Management System │─────────▶│  SQLite Database │
│ (Admin/Employee) │ HTTP/JSON│      (Node.js App)        │   SQL    │   (products.db)  │
└──────────────────┘          └───────────────────────────┘          └──────────────────┘
\`\`\`

---

## 2. C2: Container Diagram (Layered Architecture)
แสดงการทำงานภายในแบบแยก Layer

\`\`\`
      USER REQUEST (Browser)
             │
             ▼
┌─────────────────────────────────────────┐
│  📋 PRESENTATION LAYER                  │
│  -------------------------------------  │
│  • Routes (productRoutes.js)            │ -> รับ URL (/api/products)
│  • Controllers (productController.js)   │ -> รับ Input, ส่ง Output
│  • ErrorHandler (errorHandler.js)       │ -> จัดการ Error
└────────────┬────────────────────────────┘
             │ เรียกใช้ Service
             ▼
┌─────────────────────────────────────────┐
│  🧠 BUSINESS LOGIC LAYER                │
│  -------------------------------------  │
│  • Services (productService.js)         │ -> คำนวณภาษี, ส่วนลด, ยอดรวม
│  • Validators (productValidator.js)     │ -> เช็คราคาห้ามติดลบ, ต้องมีชื่อ
└────────────┬────────────────────────────┘
             │ เรียกใช้ Repository
             ▼
┌─────────────────────────────────────────┐
│  💾 DATA ACCESS LAYER                   │
│  -------------------------------------  │
│  • Repository (productRepository.js)    │ -> เขียน SQL (SELECT, INSERT)
│  • Connection (connection.js)           │ -> เชื่อมต่อ Database
└────────────┬────────────────────────────┘
             │ Execute SQL
             ▼
      SQLite Database (products.db)
\`\`\`

---

## 3. Data Flow (ลำดับการทำงาน)
ตัวอย่าง: **การเพิ่มสินค้า (Create Product)**

1. **Client:** ส่งข้อมูลสินค้า (JSON) มาที่ `/api/products`
2. **Controller:** รับข้อมูล -> ส่งให้ Service
3. **Service:**
   - เรียก Validator ตรวจสอบข้อมูล (ราคา > 0)
   - เรียก Repository เพื่อบันทึก
4. **Repository:** รันคำสั่ง SQL `INSERT INTO products...`
5. **Database:** บันทึกข้อมูลและคืนค่า ID
6. **Response:** ส่งข้อมูลสินค้าที่สร้างเสร็จกลับไปให้ Client