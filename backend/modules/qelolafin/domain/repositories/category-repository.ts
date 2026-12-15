import Category from '@qelolafin/domain/entities/category.entity';

interface CategoryRepository {
  save(category: Category): Promise<void>;
  findCategoriesByOwner(ownerId: string): Promise<Array<Category>>;
  findByName(catName: string): Promise<Category | null>;
  findById(id: string): Promise<Category | null>;
  update(categoryId: string, category: Partial<Category>): Promise<void>;
  delete(id: string): Promise<void>;
  uploadCategoryFile(file: File): Promise<string>;
}

export default CategoryRepository;
