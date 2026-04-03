export interface I_SellOut_Scheme_Request {
  PainterCode: string;
  Year: string;
  Month: string;
  StartOrEnd: string;
}

export interface I_SellOut_Details_Request {
  SchemeId: string;
  DealerCode: string;
  PainterId: string;
  Year: string;
  Month: string;
}

export interface ISellOutSchemeRepository {
  getSellOutScheme(data: I_SellOut_Scheme_Request): Promise<any>;
  getSellOutDetails(data: I_SellOut_Details_Request): Promise<any>;
}
