/* eslint-disable prettier/prettier */
import { Injectable } from '@nestjs/common';
import { ObjectType, Field, Int, Float } from '@nestjs/graphql';
import { Category } from '../category/category.service';

export interface Product {
  id: number;
  name: string;
  price: number;
  categoryId: number;
}

@ObjectType()
export class Product {
  @Field(() => Int)
  id: number;

  @Field()
  name: string;

  @Field(() => Float)
  price: number;

  @Field(() => Int)
  categoryId: number;

  @Field(() => Category, { nullable: true })
  category?: Category;
}

@Injectable()
export class ProductService {
  private products: Product[] = [
    { id: 1, name: 'Laptop', price: 999.99, categoryId: 1 },
    { id: 2, name: 'Mouse', price: 29.99, categoryId: 1 },
  ];

  private idCounter = 3;

  findAll(): Product[] {
    return this.products;
  }

  findOne(id: number): Product | undefined {
    return this.products.find(prod => prod.id === id);
  }

  create(createProductDto: { name: string; price: number; categoryId: number }): Product {
    const newProduct: Product = {
      id: this.idCounter++,
      ...createProductDto,
    };
    this.products.push(newProduct);
    return newProduct;
  }
}
