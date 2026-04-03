
import { GetDashboardSalesData, GetDashboardSalesDataProps } from "../../../domain/entities/PrimarySalesDetails/GetDashboardSalesData";
import { GetDashboardSalesInvoiceLevelData } from "../../../domain/entities/PrimarySalesDetails/GetDashboardSalesInvoiceLevelData";
import { GetDashboardSalesProductLevelData } from "../../../domain/entities/PrimarySalesDetails/GetDashboardSalesProductLevelData";
import { I_User_Details_Store } from "../../../domain/repositories/IAuthRepository";
import { DeviceInfo } from "../../../domain/repositories/IdeviceInfoRepository";
import { I_Get_Dashboard_Sales_Invoice_Level_Request, I_Get_Dashboard_Sales_Product_Level_Request, I_Get_Dashboard_Sales_Request, IPrimarySalesDetailsRepository } from "../../../domain/repositories/IPrimarySalesDetails";
import { ALL_ENDPOINTS } from "../../adopter/Endpoints/endpoint";
import { PrivateHTTP } from "../../adopter/http/PrivateHttp";
import LocalStorageHelper from "../../adopter/localStorage/LocalStorageHelper";
import { CREATE_FORMDATA } from "../../services/network/network";

export class PrimarySalesDetailsRepository implements IPrimarySalesDetailsRepository {

    private readonly privateHttp: PrivateHTTP;
    private readonly deviceInfo: any;
    private readonly token: any;
    private readonly userDetails: any;

    constructor() {
        this.deviceInfo = LocalStorageHelper.get('deviceInfo', 'object') as DeviceInfo | null;
        this.token = LocalStorageHelper.get('UserToken', 'string') as string | "";
        this.userDetails = LocalStorageHelper.get<I_User_Details_Store>('UserDetails', 'object');
        this.privateHttp = new PrivateHTTP({ allowHeaders: true });
    }

    async GetDashboardSales(getDashboardSalesdata: I_Get_Dashboard_Sales_Request): Promise<any> {
        const formData = getDashboardSalesdata ? CREATE_FORMDATA(getDashboardSalesdata) : null;

        const res = await this.privateHttp.post<any>(
            ALL_ENDPOINTS.GetDashboardSales,
            formData,
            { headers: { 'Content-Type': 'multipart/form-data' } }
        );

        const tables = res.data?.Ds?.[0]?.Value || [];
        const pieData = res.data?.Ds?.[1]?.Value || [];

        return {
            data: Array.isArray(tables)
                ? tables.map(item => new GetDashboardSalesData({ ...item, index: 0 }))
                : [],
            piedata: Array.isArray(pieData)
                ? pieData.map((item: any, index: number) =>
                    new GetDashboardSalesData({ ...item, index })
                )
                : [],
        };
    }


    async GetDashboardSalesProductLevel(getDashboardSalesProductLeveldata: I_Get_Dashboard_Sales_Product_Level_Request): Promise<any> {
        const formData = getDashboardSalesProductLeveldata ? CREATE_FORMDATA(getDashboardSalesProductLeveldata) : null;
        const res = await this.privateHttp.post<any>(
            ALL_ENDPOINTS.GetDashboardSalesProductLevel,
            formData,
            { headers: { 'Content-Type': 'multipart/form-data' } }
        );
        const tables = res.data?.Ds[0]?.Value || [];
        return {
            data: Array.isArray(tables)
                ? tables.map(item => new GetDashboardSalesProductLevelData(item))
                : [],
        };
    }

    async GetDashboardSalesInvoiceLevel(getDashboardInvoiceProductLeveldata: I_Get_Dashboard_Sales_Invoice_Level_Request): Promise<any> {
        const formData = getDashboardInvoiceProductLeveldata ? CREATE_FORMDATA(getDashboardInvoiceProductLeveldata) : null;
        const res = await this.privateHttp.post<any>(
            ALL_ENDPOINTS.GetDashboardSalesInvoiceLevel,
            formData,
            { headers: { 'Content-Type': 'multipart/form-data' } }
        );
        const tables = res.data?.Ds[0]?.Value || [];
        return {
            data: Array.isArray(tables)
                ? tables.map(item => new GetDashboardSalesInvoiceLevelData(item))
                : [],
        };
    }





}