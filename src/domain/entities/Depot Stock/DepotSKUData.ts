




export interface DepotSkuDataProps {
   sku: string,
descr: string,
depot: string,
STK: string,
asOn: string,
asOnT: string,
prd_desc: string,
prd_code: string,
shd_desc: string,
shd_code: string,
pack_size: string,
StockSKUList:string
}

export class DepotSkuData {
  private readonly sku: string;
  private readonly descr: string;
   private readonly depot: string;
  private readonly STK: string;
   private readonly asOn: string;
  private readonly asOnT: string;
   private readonly prd_code: string;
  private readonly prd_desc: string;
    private readonly shd_desc: string;
  private readonly shd_code: string;
      private readonly pack_size: string;
  private readonly StockSKUList: string;

  constructor(props: DepotSkuDataProps) {
    this.sku = props.sku;
    this.descr= props.descr;
      this.depot = props.depot;
    this.STK = props.STK;
      this.asOn = props.asOn;
    this.asOnT = props.asOnT;
      this.prd_code = props.prd_code;
    this.prd_desc = props.prd_desc;
      this.shd_desc= props.shd_desc;
    this.shd_code = props.shd_code;
      this.pack_size = props.pack_size;
    this.StockSKUList = props.StockSKUList;
  }

  public get Sku(): string {
    return this.sku;
  }
  public get Desc(): string {
    return this.descr;
  }
    public get Depot(): string {
    return this.depot;
  }
  public get Stk(): string {
    return this.STK;
  }
    public get AsOn(): string {
    return this.asOn;
  }
  public get AsOnT(): string {
    return this.asOnT;
  }
    public get PrdCode(): string {
    return this.prd_code;
  }
  public get PrdDesc(): string {
    return this.prd_desc;
  }
     public get shdCode(): string {
    return this.shd_desc;
  }
  public get shdDesc(): string {
    return this.shd_desc;
  }
       public get packSize(): string {
    return this.pack_size;
  }
  public get  stockSkuList(): string {
    return this.StockSKUList;
  }
  
}