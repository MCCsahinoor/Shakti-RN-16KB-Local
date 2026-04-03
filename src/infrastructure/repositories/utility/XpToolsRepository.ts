
// import { XpToolsData } from "../../../domain/entities/XpTools/XpToolsData";
// import { IUtilityXpToolsRepositories } from "../../../domain/repositories/utility/IUtilityXpToolsRepositories";
// import { ALL_ENDPOINTS } from "../../adopter/Endpoints/endpoint";
// import { PrivateHTTP } from "../../adopter/http/PrivateHttp";
// export class XpToolsRepository implements IUtilityXpToolsRepositories {
//     private readonly privateHttp: PrivateHTTP;

//     constructor() {
//         this.privateHttp = new PrivateHTTP({ allowHeaders: true });
//     }
//     async getXPToolsList(): Promise<any> {
//         const res = await this.privateHttp.post<any>(ALL_ENDPOINTS.GetXPToolsList);
//         return {
//             XpToolsList: res.data && res.data.Data
//                 ? res.data.Data.map((item: any) => new XpToolsData(item))
//                 : [],
//         };
//     }


// }
import { XpToolsData } from "../../../domain/entities/XpTools/XpToolsData";
import { IUtilityXpToolsRepositories, I_XP_Tools_List_res } from "../../../domain/repositories/utility/IUtilityXpToolsRepositories";
import { ALL_ENDPOINTS } from "../../adopter/Endpoints/endpoint";
import { PrivateHTTP } from "../../adopter/http/PrivateHttp";

export class XpToolsRepository implements IUtilityXpToolsRepositories {
    private readonly privateHttp: PrivateHTTP;

    constructor() {
        this.privateHttp = new PrivateHTTP({ allowHeaders: true });
    }

    async getXPToolsList(): Promise<I_XP_Tools_List_res> {
        const res = await this.privateHttp.post<any>(ALL_ENDPOINTS.GetXPToolsList);
        return {
            XpToolsList: res.data && res.data.Data
                ? res.data.Data.map((item: any) => new XpToolsData({
                    tool_code: item.ToolCode,
                    tool_desc: item.ToolDesc,
                    img_url: item.ImgUrl,
                    prefix: item.Prefix,
                    visible_demo_request_button_yn: item.VisibleDemoRequestButtonYn ?? 'N',
                    visible_service_request_button_yn: item.VisibleServiceRequestButtonYn ?? 'N',
                    visible_purchase_request_button_yn: item.VisiblePurchaseRequestButtonYn ?? 'N',
                    usp_list: item.UspList ?? [],
                    media: (item.Media ?? []).map((mediaItem: any) => ({
                        id: mediaItem.Id,
                        media_type: mediaItem.MediaType,
                        media_url: mediaItem.MediaUrl,
                        thumbnail_url: mediaItem.ThumbnailUrl
                    }))

                }))
                : [],
        };
    }

}


