import { ValueTokenEncashmentRepository } from "../../../infrastructure/repositories/ValueToken/ValueTokenEncashmentRepository";
import { IValueTokenEncashmentReq, IValueTokenEncashmentRes } from "../../repositories/ValueToken/IValueTokenEncashmentRepository";

export class ValueTokenEncashmentUseCase {
    private readonly ValueTokenEncashmentRepository: ValueTokenEncashmentRepository;

    constructor(ValueTokenEncashmentRepository: ValueTokenEncashmentRepository) {
        this.ValueTokenEncashmentRepository = ValueTokenEncashmentRepository;
    }

    async execute(reqData: IValueTokenEncashmentReq): Promise<IValueTokenEncashmentRes> {
        return this.ValueTokenEncashmentRepository.ValueTokenScan(reqData);
    }
}