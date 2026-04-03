import { I_Insert_Update_Display_Scheme_Image_Request, I_Insert_Update_Display_Scheme_Image_Response, ISchemeListRepository } from "../../repositories/ISchemesRepository";


export class InsertUpdateDisplaySchemeImageUseCase {
    constructor(private readonly insertUpdateDisplaySchemeImageRepository: ISchemeListRepository) { }

    async execute(data: I_Insert_Update_Display_Scheme_Image_Request): Promise<I_Insert_Update_Display_Scheme_Image_Response> {
        return await this.insertUpdateDisplaySchemeImageRepository.InsertUpdateDisplaySchemeImage(data);
    }
}
