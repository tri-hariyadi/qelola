import fs from 'node:fs/promises';
import path from 'node:path';

import Constant from '@constants/constant';
import { FirebaseAppError, ValidationError } from '@domain/errors/app-error';
import { Filter, firestore } from '@lib/firebase/admin';
import { t } from '@lib/i18n';
import AppData from '@presentation/http/app-data';
import Category from '@qelolafin/domain/entities/category.entity';
import CategoryRepository from '@qelolafin/domain/repositories/category-repository';

export interface CategoryDoc {
  name: string;
  image_url: string;
  userId: string;
  description?: string;
  isGeneral: boolean;
}

class CategoryRepositoryImpl implements CategoryRepository {
  private readonly categoryCollectionRef = firestore
    .collection(Constant.MINI_APPS_COLLECTION)
    .doc(Constant.MINI_APSS_DOC.QELOLAFIN.DOC)
    .collection(Constant.MINI_APSS_DOC.QELOLAFIN.COLLECTION.CATEGORY);

  async delete(id: string): Promise<void> {
    await this.categoryCollectionRef.doc(id).delete();
  }

  async findCategoriesByOwner(ownerId: string): Promise<Array<Category>> {
    const snapshot = await this.categoryCollectionRef
      .where(Filter.or(Filter.where('userId', '==', ownerId), Filter.where('isGeneral', '==', true)))
      .get();
    if (snapshot.empty) return [];

    return snapshot.docs.map((doc) => {
      const data = doc.data() as CategoryDoc;

      return Category.create({
        id: doc.id,
        name: data.name,
        image_url: data.image_url,
        userId: data.userId,
        description: data.description,
        isGeneral: data.isGeneral,
      });
    });
  }

  async findByName(catName: string): Promise<Category | null> {
    const snapshot = await this.categoryCollectionRef.where('name', '==', catName).limit(1).get();
    if (snapshot.empty) return null;

    const doc = snapshot.docs[0];
    const data = doc.data() as CategoryDoc;

    return Category.create({
      id: doc.id,
      name: data.name,
      image_url: data.image_url,
      userId: data.userId,
      description: data.description,
      isGeneral: data.isGeneral,
    });
  }

  async findById(id: string): Promise<Category | null> {
    const snapshot = await this.categoryCollectionRef.doc(id).get();
    if (!snapshot.exists) return null;

    const data = snapshot.data() as CategoryDoc;

    return Category.create({
      name: data.name,
      image_url: data.image_url,
      userId: data.userId,
      description: data.description,
    });
  }

  async save(category: Category): Promise<void> {
    const cat = category.toSnapshot();

    try {
      await firestore.runTransaction(async (transaction) => {
        const query = this.categoryCollectionRef.where('name', '==', cat.name).limit(1);
        const snapshot = await transaction.get(query);

        if (!snapshot.empty) {
          throw new ValidationError({
            message: t('fin_category_name_exist'),
            errors: {
              name: t('fin_category_name_exist'),
            },
          });
        }

        const newDocRef = this.categoryCollectionRef.doc();
        transaction.set(newDocRef, cat);
      });
    } catch (error) {
      if (error instanceof ValidationError) {
        throw error;
      }

      throw new FirebaseAppError({
        message: 'Failed save document',
        data: AppData.processFailedRefresh,
      });
    }
  }

  async update(categoryId: string, category: Partial<Category>): Promise<void> {
    await this.categoryCollectionRef.doc(categoryId).update({
      name: category.name,
      image_url: category.imageUrl,
      description: category.description || '',
    });
  }

  async uploadCategoryFile(file: File): Promise<string> {
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    const fileExtension = path.extname(file.name);
    const filename = `${uniqueSuffix}${fileExtension}`;

    const uploadDir = path.join(process.cwd(), 'public', 'uploads');
    await fs.mkdir(uploadDir, { recursive: true });

    const filePath = path.join(uploadDir, filename);
    await fs.writeFile(filePath, buffer);

    return `/uploads/${filename}`;
  }
}

export default CategoryRepositoryImpl;
