import { I_CN_Details_Request, IEValRepository } from "../../../repositories/IEValRepository";


export class CNDetailsUseCase {
    constructor(private readonly CNDetailsListData: IEValRepository) { }
    async execute(CNDetailsData: I_CN_Details_Request): Promise<any> {
        return await this.CNDetailsListData.CNDetails(CNDetailsData);
    }
}