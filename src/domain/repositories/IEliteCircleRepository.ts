import { EliteCircleDetails } from "../entities/EliteCircle/EliteCircleDetails.entities";

export interface IGetEliteCircleDlrParams {
    dlr_code: string;
}
export interface IEliteCircleDetailsRequest {
    dlr_code: string
}

export interface IEliteCircleDetailsResponseData {
    tableTitle: string;
    tableData: EliteCircleDetails[];
    disclaimer: string;
}
export interface IEliteCircleRepository {
    GetEliteCircleDlr(params: IGetEliteCircleDlrParams): Promise<any>;
    storeEliteCircleApplicable(applicable: boolean): boolean;
    getEliteCircleApplicable(): boolean | null;
    clearEliteCircleApplicable(): boolean;
    EliteCircleDetails(params: IEliteCircleDetailsRequest): Promise<IEliteCircleDetailsResponseData>;
}

