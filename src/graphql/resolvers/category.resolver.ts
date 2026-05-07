/* eslint-disable prettier/prettier */
import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { Category } from '../../category/category.service';
import { CategoryService } from '../../category/category.service';

@Resolver(() => Category)
export class CategoryResolver {
  constructor(private readonly categoryService: CategoryService) {}

  @Query(() => [Category])
  categories(): Category[] {
    return this.categoryService.findAll();
  }

  @Mutation(() => Category)
  createCategory(@Args('name') name: string): Category {
    return this.categoryService.create({ name });
  }
}
