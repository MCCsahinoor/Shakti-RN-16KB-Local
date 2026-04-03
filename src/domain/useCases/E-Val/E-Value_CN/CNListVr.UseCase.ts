import { I_CN_List_Vr_Request, IEValRepository } from "../../../repositories/IEValRepository";


export class CNListVrUseCase {
    constructor(private readonly CNListVrListData: IEValRepository) { }
    async execute(CNListVrData: I_CN_List_Vr_Request): Promise<any> {
        return await this.CNListVrListData.CNListVr1(CNListVrData);
    }
}