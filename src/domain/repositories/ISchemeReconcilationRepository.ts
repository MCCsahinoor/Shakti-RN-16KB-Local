export interface ISchemeReconcilationRepository {
  GetSchemeReconcilation_Vr1(
    params: IGetSchemeReconcilationParams,
  ): Promise<any>;
  GetDistributorApplicableDealerListVr1(
    params: IGetDistributorApplicableDealerListVr1Params,
  ): Promise<any>;
}

export interface IGetSchemeReconcilationParams {
  yr: string;
  mnth: string;
  selectDlr: string;
}

export interface IGetDistributorApplicableDealerListVr1Params {
  Dlr_Code: string;
}
