// src/main.ts

import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { json, urlencoded } from 'express'; // 1. เพิ่มบรรทัดนี้

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // 2. เพิ่ม 2 บรรทัดนี้ เพื่อขยายขนาดการรับข้อมูล (รูปภาพ)
  app.use(json({ limit: '50mb' }));
  app.use(urlencoded({ extended: true, limit: '50mb' }));

  // open cors
  app.enableCors();

  // เปิดใช้ ValidationPipe
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
    transformOptions: { enableImplicitConversion: true },
  }));

  await app.listen(3000);
}
bootstrap();


// // src/main.ts 
// import { NestFactory } from '@nestjs/core'; 
// import { AppModule } from './app.module'; 

// async function bootstrap() {
//   const app = await NestFactory.create(AppModule);
  
//   // เพิ่มบรรทัดนี้เพื่อให้ Frontend เข้าถึงข้อมูลได้
//   app.enableCors({
//     origin: 'http://localhost:3001', 
//     methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
//     credentials: true,
    
//   });

//   await app.listen(3000); //
// }
// bootstrap(); 