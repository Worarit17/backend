// src/products/dto/create-product.dto.ts 
// กำหนดโครงสร้างข้อมูล DTO พร้อม validation เพื่อป้องกันข้อมูลขยะเข้าสู่ระบบ 
// นำเข้า Decorators สำหรับการตรวจสอบข้อมูลจากไลบรารี class-validator
import { IsNotEmpty, IsString, IsNumber, Min, IsOptional, IsArray, Max } from 'class-validator'; 
import { Type } from 'class-transformer';

export class CreateProductDto { 
    // ตรวจสอบว่าห้ามเป็นค่าว่าง และต้องเป็นข้อความ (String)
    @IsNotEmpty() 
    @IsString() 
    name: string; // ชื่อสินค้า

    // ตรวจสอบว่าห้ามเป็นค่าว่าง, ต้องเป็นตัวเลข, ค่าต่ำสุดคือ 0 และค่าสูงสุดไม่เกิน 5000
    @IsNotEmpty() 
    @IsNumber() 
    @Min(0)
    @Type(() => Number) // แปลงจาก form-data (string) เป็น number      // ราคาห้ามติดลบ
    //@Max(100000)   // จำกัดราคาสูงสุดไม่เกิน 100000 บาท ตามที่ระบุไว้
    price: number; // ราคาสินค้า

    // กำหนดเป็นค่าทางเลือก (ส่งหรือไม่ส่งก็ได้) ถ้าส่งมาต้องเป็นข้อความ
    @IsOptional() 
    @IsString() 
    description?: string; // รายละเอียดสินค้า

    // กำหนดเป็นค่าทางเลือก, ต้องเป็นอาเรย์ (Array) 
    // และ @IsString({ each: true }) หมายถึงสมาชิกทุกตัวในอาเรย์ต้องเป็น String
    @IsOptional()
    @IsArray()
    @IsString({ each: true })
    colors?: string[]; // รายการสีของสินค้า

    @IsOptional()
    @IsString()
    imageUrl?: string; // URL ของรูปภาพสินค้า
}