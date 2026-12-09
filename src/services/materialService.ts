import { studyMaterialsData } from '../data/studyMaterials';
import { StudyMaterial } from '../types';

/**
 * Study Materials Service — Version 1.0
 * Future Version 2.0: Connect to `GET /api/materials`.
 */
export const materialService = {
  async getAllMaterials(): Promise<StudyMaterial[]> {
    return Promise.resolve(studyMaterialsData);
  },

  getCategories(): string[] {
    return ['All', ...Array.from(new Set(studyMaterialsData.map((m) => m.category)))];
  },
};
