import { IExecutiveAttendanceApprovalRepository, IGetGCAExecutivePendingAttendanceListParams, IExecutiveAttendanceApprovalResponse } from "../../repositories/IExecutiveAttendanceApprovalRepository";

export class ExecutiveAttendanceApprovalUseCase {
    constructor(private readonly executiveAttendanceApprovalRepository: IExecutiveAttendanceApprovalRepository) { }

    async execute(credentials: IGetGCAExecutivePendingAttendanceListParams): Promise<IExecutiveAttendanceApprovalResponse> {
        return await this.executiveAttendanceApprovalRepository.GetGCAExecutivePendingAttendanceList(credentials);
    }
} 