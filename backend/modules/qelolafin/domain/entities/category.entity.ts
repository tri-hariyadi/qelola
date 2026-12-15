import { ValidationError } from '@domain/errors/app-error';
import { t } from '@lib/i18n';

interface CategoryProps {
  id: string;
  name: string;
  image_url: string;
  userId: string;
  description?: string;
  isGeneral?: boolean;
}

type NewCategoryProps = Omit<CategoryProps, 'id' | 'userId'> &
  Partial<Pick<CategoryProps, 'id' | 'userId'>> & { isGeneral?: boolean };

class Category {
  constructor(private readonly props: CategoryProps) {}

  static create(props: NewCategoryProps): Category {
    if (!props.name) throw new ValidationError({ message: t('fin_category_required_name') });
    if (!props.image_url) throw new ValidationError({ message: t('fin_category_required_image_url') });

    return new Category({
      id: props.id ?? crypto.randomUUID(),
      name: props.name,
      image_url: props.image_url,
      userId: props.userId ?? '',
      description: props.description,
      isGeneral: props.isGeneral ?? false,
    });
  }

  get name() {
    return this.props.name;
  }

  get imageUrl() {
    return this.props.image_url;
  }

  get description() {
    return this.props.description;
  }

  get isGeneral() {
    return this.props.isGeneral;
  }

  get userId() {
    return this.props.userId;
  }

  update(input: Partial<Omit<CategoryProps, 'userId'>>) {
    if (input.name) this.props.name = input.name.trim();
    if (input.image_url) this.props.image_url = input.image_url.trim();
    if (input.description) this.props.description = input.description.trim();
    if (input.isGeneral !== undefined) this.props.isGeneral = input.isGeneral;
  }

  toSnapshot() {
    const snapshot: OptionalFields<CategoryProps, 'id'> = { ...this.props };
    delete snapshot.id;
    return snapshot;
  }

  toJSON(): Omit<CategoryProps, 'id' | 'userId'> & Partial<Pick<CategoryProps, 'id'>> {
    return {
      id: this.props.id,
      name: this.props.name,
      image_url: this.props.image_url,
      description: this.props.description,
      isGeneral: this.props.isGeneral || false,
    };
  }
}

export default Category;
