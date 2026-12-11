import z from "zod"

// validation with zod เพื่อกำหนด มาตรฐาน
export const productSchema = z.object({
    id: z.number().int().positive(),

    name: z.string()
        .trim()
        .min(1, 'กรุณากรอกชื่อสินค้า')
        .max(100, 'ชื่อสินค้ายาวกเกินไป'),

    price: z.number()
        .min(0, 'ราคาขั้นต่ำ 0 ไอ้สัส'),

    stock: z.number()
        .int()
        .min(0, 'จำนวนสินค้าจะใส่ติดลบหาแม่มึงหรอ')
});

// omit ..
// กำหนดว่าต้องการ ละเว้น
export const createProductSchema = productSchema.omit({
    id: true
}) 

// partial ...
export const updateProductSchema = createProductSchema.partial();