// import { GetCategoryListUseCase } from "../../../../domain/useCases/colorCatalogue/CatagoryList.usecase";
import { GetUserDetailsUseCase } from '../../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import {GetProductListUseCase} from '../../../../../domain/useCases/PriceList/ProductList.usecase';
import { AuthRepository } from '../../../../../infrastructure/repositories/AuthRepository/AuthRepository';
// import { ColorCatalogueRepository } from "../../../../infrastructure/repositories/utility/ColorCatalogueRepository";
import {PriceListRepository} from '../../../../../infrastructure/repositories/PriceList/PriceListRespository';

const repository = new PriceListRepository();
const getProductListUseCase = new GetProductListUseCase(repository);
 const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);

export const getProductList = async (searchKeyword: string) => {

    const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) return;
  try {
    const data = await getProductListUseCase.execute({
      UserId: userDetails.userId,
      PrdDesc: searchKeyword,
    });
    return data;
  } catch (error: any) {
    throw new Error(error.message || 'Failed to fetch categories');
  }
};
