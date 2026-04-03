import { BookingTripDetailsEntities, IBookingTripDetails } from "../../../domain/entities/TMS/BookingTripDetails.entities";
import { LocationDetailEntities } from "../../../domain/entities/TMS/LocationDetail.entities";
import { TaxiBookingDealerAvailableTripEntities } from "../../../domain/entities/TMS/TaxiBookingDealerAvailableTrip.entities";
import { IGetDealerTripListDataEntities } from "../../../domain/entities/TMS/TripList.entities";
import { IDeleteDealerTripDetails, IGetDealerTripDetails, IGetDealerTripDetailsResponse, IGetDealerTripListResponse, IGetTRipList, IInsertDealerTripDetailsRes, IInsertDealerTripDetailsResponse, ITaxiBookingDealerAvailableTripResponse, ITMSRepository } from "../../../domain/repositories/ITMSRepository";
import { ALL_ENDPOINTS } from "../../adopter/Endpoints/endpoint";
import { PrivateHTTP } from "../../adopter/http/PrivateHttp";
import { CREATE_FORMDATA } from "../../services/network/network";
import { Datum, IGetDealerTripDetailsAllData, IGetDealerTripList, IGetDealerTripListData, LocationDetail } from "./ITMS.interface";

export class TMSRepository implements ITMSRepository {

    private readonly privateHttp: PrivateHTTP;

    constructor() {
        this.privateHttp = new PrivateHTTP({ allowHeaders: true });
    }


    async GetTaxiBookingDealerAvailableTrip(credentials: IGetTRipList): Promise<ITaxiBookingDealerAvailableTripResponse> {
        const res = await this.privateHttp.post<any>(ALL_ENDPOINTS.TaxiBookingDealerAvailableTrip, null, {params: credentials});
        const mainData = res.data;
        return {
            NoOfRecord: mainData?.NoOfRecords ?? 0,
            Msg: mainData?.message ?? '',
            ValidUserYN: mainData?.ValidUserYN ?? '',
            data: mainData && mainData.data && mainData.data.length > 0 ? mainData.data.map((item: any) => new TaxiBookingDealerAvailableTripEntities(item)) : []
        }
    }

    async InsertDealerTripDetails(credentials: IInsertDealerTripDetailsResponse): Promise<IInsertDealerTripDetailsRes> {
        const res = await this.privateHttp.post<any>(ALL_ENDPOINTS.InsertDealerTripDetails, credentials );
        const mainData = res.data;
        return {
            NoOfRecord: mainData?.NoOfRecords ?? 0,
            Msg: mainData?.message ?? '',
            ValidUserYN: mainData?.ValidUserYN ?? '', 
        }
    }

    async GetDealerTripList(credentials: IGetTRipList): Promise<IGetDealerTripListResponse> { 
        const res = await this.privateHttp.post<IGetDealerTripList>(ALL_ENDPOINTS.GetDealerTripList, null, {params: credentials});
        const mainData = res.data;
        return {
            NoOfRecord: mainData?.NoOfRecords ?? 0,
            Msg: mainData?.message ?? '',
            ValidUserYN: mainData?.ValidUserYN ?? '', 
            data: mainData?.data?.map((item: IGetDealerTripListData) => new IGetDealerTripListDataEntities(item)) ?? [],
        }
    }

    async GetDealerTripDetails(data: IGetDealerTripDetails): Promise<IGetDealerTripDetailsResponse> { 
        const res = await this.privateHttp.post<IGetDealerTripDetailsAllData>(ALL_ENDPOINTS.GetDealerTripDetails, null, {params: data});
        const mainData = res.data;
        return {
            NoOfRecord: mainData?.NoOfRecords ?? 0,
            Msg: mainData?.message ?? '',
            ValidUserYN: mainData?.ValidUserYN ?? '', 
            tripDetails: mainData?.data?.map((item: any) => new BookingTripDetailsEntities(item)) ?? [],
            locationDetails: mainData?.data?.[0]?.location_details && mainData?.data?.[0]?.location_details.length > 0 ? mainData?.data?.[0]?.location_details.map((item: LocationDetail) => new LocationDetailEntities(item)) : [],
        }
    }

    async DeleteDealerTripDetails(data: IDeleteDealerTripDetails): Promise<any> {
        const res = await this.privateHttp.post<any>(ALL_ENDPOINTS.DeleteDealerTrip, null, {params: data});
        const mainData = res.data;
        return {
            NoOfRecord: mainData?.NoOfRecords ?? 0,
            Msg: mainData?.message ?? '',
            ValidUserYN: mainData?.ValidUserYN ?? '',
        }
    }

}