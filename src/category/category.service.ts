import { Injectable } from '@nestjs/common';
import { ObjectType, Field, Int } from '@nestjs/graphql';


export interface Category {
  id: number;
  name: string;
}

@ObjectType()
export class Category {
  @Field(() => Int)
  id: number;

  @Field()
  name: string;
}

@Injectable()
export class CategoryService {
  private categories: Category[] = [
    { id: 1, name: 'Electronics' },
    { id: 2, name: 'Books' },
  ];

  private idCounter = 3;

  findAll(): Category[] {
    return this.categories;
  }

  findOne(id: number): Category | undefined {
    return this.categories.find(cat => cat.id === id);
  }

  create(createCategoryDto: { name: string }): Category {
    const newCategory: Category = {
      id: this.idCounter++,
      name: createCategoryDto.name,
    };
    this.categories.push(newCategory);
    return newCategory;
  }
}