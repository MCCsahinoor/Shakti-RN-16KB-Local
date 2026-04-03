import { I_Get_Scheme_List_Vr_Request, IEValRepository } from "../../../repositories/IEValRepository";

export class GetSchemeListVrUseCase {
    constructor(private readonly EValSchemeListData: IEValRepository) { }
    async execute(EValSchemeData: I_Get_Scheme_List_Vr_Request): Promise<any> {
        return await this.EValSchemeListData.GetSchemeListVr2(EValSchemeData);
    }
}