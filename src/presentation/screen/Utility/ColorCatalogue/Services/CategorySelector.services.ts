
import { GetCategoryListUseCase } from "../../../../../domain/useCases/colorCatalogue/CatagoryList.usecase";
import { ColorCatalogueRepository } from "../../../../../infrastructure/repositories/utility/ColorCatalogueRepository";

const repository = new ColorCatalogueRepository();
const getCategoryListUseCase = new GetCategoryListUseCase(repository);

export const getCategoryList = async (depotCode: number | string) => {
    try {
        const data = await getCategoryListUseCase.execute({
            depot_codes: [depotCode],
            keyword: '',
        });

        return data.catalogueList.map((item: any) => ({
            ...item,
            isSelected: false,
        }));
    } catch (error: any) {
        throw new Error(error.message || 'Failed to fetch categories');
    }
};
