import { I_Insert_Update_Details_Request, I_Insert_Update_Details_Response, ICreditStatusRepository } from "../../repositories/ICreditStatusRepository";

export class InsertUpdateDetailsUseCase {
    constructor(private readonly insertUpdateDetailsRepository: ICreditStatusRepository) { }

    async execute(data: I_Insert_Update_Details_Request): Promise<I_Insert_Update_Details_Response> {
        return await this.insertUpdateDetailsRepository.InsertUpdateDetails(data);
    }
}
