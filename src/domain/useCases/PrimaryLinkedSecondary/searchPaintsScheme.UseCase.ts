import { I_SearchPaintsScheme_Request, I_SearchPaintsScheme_Res, IPrimaryLinkedSecondary } from "../../repositories/IPrimaryLinkedSecondaryRepository";

export class searchPaintsSchemeUseCase {
    constructor(private readonly SchemeLRPsearchPntr: IPrimaryLinkedSecondary) { }
    
    async execute(data: I_SearchPaintsScheme_Request): Promise<I_SearchPaintsScheme_Res> { 
        return await this.SchemeLRPsearchPntr.SchemeLRPsearchPntr(data);
    }
}