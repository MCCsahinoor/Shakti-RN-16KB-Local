import { I_Get_Lov_Details_Request, IOrderAcceptanceRepository } from "../../repositories/IOrderAcceptanceRepository";

export class GetLovDetailsUseCase {
    constructor(private readonly LovDetailsData: IOrderAcceptanceRepository) { }
    async execute(lovDetailsData: I_Get_Lov_Details_Request): Promise<any> {
        return await this.LovDetailsData.GetLovDetails(lovDetailsData);
    }
}