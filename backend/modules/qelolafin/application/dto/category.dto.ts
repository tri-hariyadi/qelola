export interface CategoryInput {
  name: string;
  image_url: string;
  description?: string;
}

export interface CategoryUpdateInput extends Partial<CategoryInput> {
  id: string;
  isGeneral?: boolean;
}
