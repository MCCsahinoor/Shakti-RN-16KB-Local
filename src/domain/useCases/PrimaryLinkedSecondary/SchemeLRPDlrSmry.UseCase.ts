import { I_SchemeLRPDlrSmry_Request, I_SchemeLRPDlrSmry_Response, IPrimaryLinkedSecondary } from "../../repositories/IPrimaryLinkedSecondaryRepository";

export class GetSchemeLRPDlrSmryUseCase {
    constructor(private readonly SchemeLRPDlrSmryData: IPrimaryLinkedSecondary) { }
    
    async execute(data: I_SchemeLRPDlrSmry_Request): Promise<I_SchemeLRPDlrSmry_Response> { 
        return await this.SchemeLRPDlrSmryData.SchemeLRPDlrSmry(data);
    }
}