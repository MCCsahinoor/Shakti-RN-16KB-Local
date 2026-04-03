import {PrivateHTTP} from '../../adopter/http/PrivateHttp';
import {PublicHTTP} from '../../adopter/http/PublicHttp';
import {ALL_ENDPOINTS} from '../../adopter/Endpoints/endpoint';
import {ProductData} from '../../../domain/entities/PriceList/PriceList';
import {
  I_Brand_List_Request,
  I_Product_Image_List_Request,
  I_Product_List_Request,
  I_Product_Shade_List_Request,
  I_ProductData_List_Request,
  I_SKU_List_Request,
  I_StockShade_List_Request,
  IPriceListRepository,
  IProductImaeListRes,
} from '../../../domain/repositories/IPriceList.repositories';
import {PriceImageDeta} from '../../../domain/entities/PriceList/PriceCategoryImage';
import {PriceCategoryList} from '../../../domain/entities/PriceList/PriceCategoryList';
import {
  Data,
  I_ProductImageList,
  I_ProductShadeList,
  ShadeData,
} from './PriceList.interface';
import {
  PriceShade,
  PriceShadeList,
} from '../../../domain/entities/PriceList/PriceShadeList';
import {ProductDetails} from '../../../domain/entities/PriceList/ProductDetails';
import {ShadeDetailsProps} from '../../../domain/entities/PriceList/ShadeDetails';
import {
  BrandListData,
  BrandListDataProps,
} from '../../../domain/entities/PriceList/BrandListData';
import {logToLogBoxAndConsole} from 'react-native-reanimated/lib/typescript/logger';
import {ProductListData} from '../../../domain/entities/PriceList/ProductListData';
import {ShadeListData} from '../../../domain/entities/PriceList/ShadeListData';
import {SkuListData} from '../../../domain/entities/PriceList/SKUListData';
// import {I_MasterPainter_Request} from '../../../domain/repositories/IMasterPainterRepository';

export class PriceListRepository implements IPriceListRepository {
  private readonly privateHttp: PrivateHTTP;
  constructor() {
    this.privateHttp = new PrivateHTTP();
  }

  // Get product list
  async getProductList(data: I_Product_List_Request): Promise<any> {
    const res = await this.privateHttp.get<any>(ALL_ENDPOINTS.GetPRDList, {
      params: data,
    });

    return {
      categoryList:
        res.data && res.data.Ds
          ? res.data?.Ds?.[0]?.Value.map((item: any) => {
              return new ProductDetails(item);
            })
          : [],
    };
  }

  // Get product image list
  async getProductImageList(): Promise<IProductImaeListRes> {
    const res = await this.privateHttp.get<any>(ALL_ENDPOINTS.GetStockCatList);
    console.log('product image list response', res);

    const imageList = res.data?.Ds?.[0]?.Value || [];

    return {
      NoOfRecord: res.data?.NoOfRecord || 0,
      data: imageList.map((item: any) => new PriceImageDeta(item)),
      isValideUser: res.data?.UserValid?.ValidUserYN,
    };
  }

  //  shade list

  async getProductShadeList(
    shdata: I_Product_Shade_List_Request,
  ): Promise<any> {
    const res = await this.privateHttp.get<ShadeDetailsProps>(
      ALL_ENDPOINTS.GetSHDList,
      {params: shdata},
    );
    console.log('line no 51', res);

    const shadeData = res.data;

    return {
      data: shadeData,
    };
  }

  async getBrandList(branddata: I_Brand_List_Request): Promise<any> {
    const res = await this.privateHttp.get<any>(
      ALL_ENDPOINTS.GetStockBrandList,
      {params: branddata},
    );
    const brandList = res.data?.Ds?.[0]?.Value || [];
    return {
      NoOfRecord: res.data?.NoOfRecord || 0,
      data: brandList.map((item: any) => new BrandListData(item)),
      Msg: res.data?.Msg?.en,
      isValideUser: res.data?.UserValid?.ValidUserYN,
    };
  }

  // PRODUCT LIST DATA
  async getStockProductDataList(
    stockproductdata: I_ProductData_List_Request,
  ): Promise<any> {
    const res = await this.privateHttp.get<any>(
      ALL_ENDPOINTS.GetStockProductList,
      {params: stockproductdata},
    );
    const stockProduct = res.data?.Ds?.[0]?.Value || [];
    return {
      data: stockProduct.map((item: any) => new ProductListData(item)),
    };
  }

  //  stock shade list data

  async getStockShadeDataList(data: I_StockShade_List_Request): Promise<any> {
    const res = await this.privateHttp.get<any>(
      ALL_ENDPOINTS.GetStockShdListMultipleProducts,
      {params: data},
    );

    const stockShade = res.data?.Ds?.[0]?.Value || [];
    console.log('this is stockShade', stockShade);

    return {
      data: stockShade.map((item: any) => new ShadeListData(item)),
    };
  }

  // SKU list

  async getSkuList(skudata: I_SKU_List_Request): Promise<any> {
    const res = await this.privateHttp.get<any>(ALL_ENDPOINTS.GetSKUListVr1, {
      params: skudata,
    });

    console.log('this is sku roduct list--->', res);

    const skuData = res.data?.Ds?.[0]?.Value || [];
    console.log('this is skuData', skuData);

    return {
      data: skuData.map((item: any) => new SkuListData(item)),
    };
  }
}
