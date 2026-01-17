// src/products/entities/product.entity.ts

import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose'; // นำเข้า Decorators และเครื่องมือสร้าง Schema จากไลบรารี @nestjs/mongoose
import { Document } from 'mongoose'; // นำเข้าคลาส Document จาก mongoose เพื่อให้ Class นี้มีคุณสมบัติพื้นฐานของ MongoDB document

@Schema({ timestamps: true }) // ประกาศว่า Class นี้คือ Schema (โครงสร้างตาราง) และเปิดใช้งาน timestamps เพื่อสร้าง field createdAt, updatedAt ให้อัตโนมัติ
export class Product extends Document { // ประกาศ Class Product และสืบทอด (extends) คุณสมบัติจาก Document ทำให้ใช้งานคำสั่ง Mongoose ได้
  
  @Prop({ required: true }) // กำหนดให้ field นี้เป็น Property ของ Database และตั้งค่า required: true คือห้ามว่าง (จำเป็นต้องมี)
  name: string; // ประกาศตัวแปร name (ชื่อสินค้า) ชนิดข้อมูลเป็น String

  @Prop({ required: true }) // กำหนดให้ field นี้เป็น Property ของ Database และตั้งค่า required: true (จำเป็นต้องมี)
  price: number; // ประกาศตัวแปร price (ราคาสินค้า) ชนิดข้อมูลเป็น Number

  @Prop() // กำหนดให้ field นี้เป็น Property ของ Database (ไม่ได้ใส่ required แสดงว่าเป็น option ใส่หรือไม่ใส่ก็ได้)
  description: string; // ประกาศตัวแปร description (คำอธิบาย) ชนิดข้อมูลเป็น String

  @Prop([String]) // กำหนดให้ field นี้เก็บข้อมูลแบบ Array ของ String (สำหรับ MongoDB schema)
  colors: string[]; // ประกาศตัวแปร colors (สี) ชนิดข้อมูลทาง TypeScript เป็น Array ของ String

  @Prop() // กำหนดให้ field นี้เป็น Property ของ Database
  imageUrl: string; // ประกาศตัวแปร imageUrl (ที่อยู่ไฟล์รูป) ชนิดข้อมูลเป็น String เพื่อเก็บ Path ไฟล์

}

export const ProductSchema = SchemaFactory.createForClass(Product); // ใช้ Factory สร้าง Mongoose Schema จาก Class Product ที่เขียนไว้ เพื่อนำไปลงทะเบียนใน Module