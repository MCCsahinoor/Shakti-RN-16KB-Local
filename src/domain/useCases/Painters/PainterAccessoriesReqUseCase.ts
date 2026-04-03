import { I_AccessoriesReqList_Request, I_AccessoriesReqList_Response, IPaintersRepository } from "../../repositories/IPaintersRepository";

export class PainterAccessoriesReqUseCase {
    constructor(private readonly accessoriesReqList: IPaintersRepository) { }

    async execute(data: I_AccessoriesReqList_Request): Promise<I_AccessoriesReqList_Response> {
        return await this.accessoriesReqList.getAccessoriesReqList(data);
    }
}