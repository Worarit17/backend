// src/products/products.controller.ts
import { Controller, Get, Post, Body, Patch, Param, Delete, UseInterceptors, UploadedFile, ParseFilePipe, MaxFileSizeValidator } from '@nestjs/common';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Query } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import type { Express } from 'express';
import { PRODUCT_IMAGE } from './product.constants';
import { diskStorage } from 'multer';
import * as path from 'path';
import { v4 as uuidv4 } from 'uuid';


@Controller('products') // กำหนดเส้นทางหลักสำหรับสินค้าทั้งหมด
export class ProductsController {
  constructor(private readonly productsService: ProductsService) { }

  // @Post() // สร้างสินค้าใหม่
  // create(@Body() createProductDto: CreateProductDto) {
  //   return this.productsService.create(createProductDto);
  // }
  @Post()
  @UseInterceptors(FileInterceptor('image')) // ชื่อฟิลด์ที่รับไฟล์จาก form-data “image”
  create(
    @Body() dto: CreateProductDto,
    @UploadedFile(
      new ParseFilePipe({
        fileIsRequired: false,
        validators: [
          new MaxFileSizeValidator({ maxSize: PRODUCT_IMAGE.MAX_SIZE })
        ],
      }),
    )
    file?: Express.Multer.File,
  ) {
    return this.productsService.create(dto, file);
  }


  @Get('search') // ต้องอยู่ก่อน @Get(':id')
  search(
    @Query('name') name?: string,
    @Query('minPrice') minPrice?: string,
    @Query('maxPrice') maxPrice?: string,
    @Query('sort') sort?: 'asc' | 'desc',
  ) {
    const min = minPrice ? parseFloat(minPrice) : undefined;
    const max = maxPrice ? parseFloat(maxPrice) : undefined;
    return this.productsService.findAdvanced(name, min, max, sort);
  }

  @Get() // ดึงสินค้าทั้งหมด
  findAll() { return this.productsService.findAll(); }

  @Get(':id') // ดึงสินค้าตาม ID
  findOne(@Param('id') id: string) { return this.productsService.findOne(id); }

  @Patch(':id') // อัปเดตสินค้าตาม ID
  update(@Param('id') id: string, @Body() updateDto: UpdateProductDto) {
    return this.productsService.update(id, updateDto);
  }

  @Delete(':id') // ลบสินค้าตาม ID
  remove(@Param('id') id: string) { return this.productsService.remove(id); }
}