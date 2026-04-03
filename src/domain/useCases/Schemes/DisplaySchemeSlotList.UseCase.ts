import { I_Display_Scheme_Slot_List_Request, ISchemeListRepository } from "../../repositories/ISchemesRepository";
export class DisplaySchemeSlotListUseCase {
    constructor(private readonly DisplaySchemeSlotList: ISchemeListRepository) { }
    async execute(sisplaySchemeSlotListData: I_Display_Scheme_Slot_List_Request): Promise<any> {
        return await this.DisplaySchemeSlotList.getDisplaySchemeSlotList(sisplaySchemeSlotListData);
    }
}