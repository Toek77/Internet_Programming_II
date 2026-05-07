/* eslint-disable prettier/prettier */
import { Resolver, Query, Mutation, Args, ResolveField, Parent } from '@nestjs/graphql';
import { Category } from 'src/category/category.service';
import { Product } from 'src/product/product.service';
import { CategoryService } from 'src/category/category.service';
import { ProductService } from 'src/product/product.service';

@Resolver(() => Product)
export class ProductResolver {
  constructor(
    private readonly productService: ProductService,
    private readonly categoryService: CategoryService,
  ) {}

  @Query(() => [Product])
  products(): Product[] {
    return this.productService.findAll();
  }

  @Query(() => Product)
  product(@Args('id') id: string): Product | undefined {
    return this.productService.findOne(Number(id));
  }

  @Mutation(() => Product)
  createProduct(
    @Args('name') name: string,
    @Args('price') price: number,
    @Args('categoryId') categoryId: string,
  ): Product {
    return this.productService.create({
      name,
      price,
      categoryId: Number(categoryId),
    });
  }

  @ResolveField(() => Category)
  category(@Parent() product: Product): Category | undefined {
    return this.categoryService.findOne(product.categoryId);
  }
}