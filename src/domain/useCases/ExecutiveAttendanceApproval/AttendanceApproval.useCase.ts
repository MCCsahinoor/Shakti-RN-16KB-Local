import { IAttendanceApproveRejectRequest, IAttendanceApproveRejectResponse, IExecutiveAttendanceApprovalRepository } from "../../repositories/IExecutiveAttendanceApprovalRepository";

export class AttendanceApprovalUseCase {
    constructor(private readonly executiveAttendanceApprovalRepository: IExecutiveAttendanceApprovalRepository) { }

    async execute(data: IAttendanceApproveRejectRequest): Promise<IAttendanceApproveRejectResponse> {
        return await this.executiveAttendanceApprovalRepository.GetGCAExecutiveAttendanceApproveReject(data);
    }
} 