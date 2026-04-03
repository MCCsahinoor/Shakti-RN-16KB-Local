
import { GetBrandListUseCase } from "../../../../../domain/useCases/colorCatalogue/BrandList.usecase";
import { ColorCatalogueRepository } from "../../../../../infrastructure/repositories/utility/ColorCatalogueRepository";

const repository = new ColorCatalogueRepository();
const getBrandListUseCase = new GetBrandListUseCase(repository);

export const getBrandList = async (
  depotCode: string | number,
  categoryId: string,
  keyword: string = ''
) => {
  try {
    const data = await getBrandListUseCase.execute({
      depot_codes: [depotCode || ''],
      keyword,
      sort_by: '',
      category: categoryId,
      search_filters: [''],
    });

    const brandList = data?.catalogueList ?? [];
    return brandList.map((item: any) => ({
      ...item,
      isSelected: false,
    }));
  } catch (error: any) {
    throw new Error(error.message || 'Failed to fetch brands');
  }
};
