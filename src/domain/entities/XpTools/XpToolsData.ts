import { MediaData, MediaDataProps } from "./MediaData";
import { UspListData, UspListDataProps } from "./UspListData";

export interface XpToolsDataProps {
    tool_code: string;
    tool_desc: string;
    img_url: string;
    prefix: string;
    visible_demo_request_button_yn: string;
    visible_service_request_button_yn: string;
    visible_purchase_request_button_yn: string;
    usp_list: UspListDataProps[];
    media: MediaDataProps[];


}

export class XpToolsData {
    private readonly tool_code: string;
    private readonly tool_desc: string;
    private readonly img_url: string;
    private readonly prefix: string;
    private readonly visible_demo_request_button_yn: string;
    private readonly visible_service_request_button_yn: string;
    private readonly visible_purchase_request_button_yn: string;
    private readonly usp_list: UspListDataProps[];
    private readonly media: MediaDataProps[];

    constructor(props: XpToolsDataProps) {
        this.tool_code = props.tool_code;
        this.tool_desc = props.tool_desc;
        this.img_url = props.img_url;
        this.prefix = props.prefix;
        this.visible_demo_request_button_yn = props.visible_demo_request_button_yn;
        this.visible_service_request_button_yn = props.visible_service_request_button_yn;
        this.visible_purchase_request_button_yn = props.visible_purchase_request_button_yn;
        this.usp_list = props.usp_list;
        this.media = props.media;
    }

    public get XpToolsToolCode(): string {
        return this.tool_code;
    }
    public get XpToolsToolDesc(): string {
        return this.tool_desc;
    }
    public get XpToolsImgUrl(): string {
        return this.img_url;
    }
    public get XpToolsPrefix(): string {
        return this.prefix;
    }
    public get XpToolsToolVisibleDemoRequestButtonYn(): string {
        return this.visible_demo_request_button_yn;
    }
    public get XpToolsVisibleServiceRequestButtonYn(): string {
        return this.visible_service_request_button_yn;
    }
    public get XpToolsVisiblePurchaseRequestButtonYn(): string {
        return this.visible_purchase_request_button_yn;
    }

    public get XpToolsUspList(): UspListData[] {
        return (this.usp_list || []).map(
            item => new UspListData(item as any)
        );
    }
    public get XpToolsMedia(): MediaData[] {
        return (this.media || []).map(
            item => new MediaData(item as any)
        );
    }
}
