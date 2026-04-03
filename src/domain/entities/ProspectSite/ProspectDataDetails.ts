export interface ProspectDetailsProps {
  plId: Number;
  plDisplayId: string;
  plDepot: string;
  referredBy: string;
  plDealer: string;
  plCustomerName: string;
  plTown: string;
  plPin: string;
  plMobile: string;
  projectValue: string;
  plStatus: string;
  plAddress: string;
  plCity: string;
  plState: string;
  plLandmark: string;
  plDepotName: string;
  plDealerName: string;
}

export class ProspectSiteDetails {
  private readonly plId: Number;
  private readonly plDisplayId: string;
  private readonly plDepot: string;
  private readonly referredBy: string;
  private readonly plDealer: string;
  private readonly plCustomerName: string;
  private readonly plTown: string;
  private readonly plPin: string;
  private readonly plMobile: string;
  private readonly projectValue: string;
  private readonly plStatus: string;
  private readonly plLandmark: string;

  private readonly plAddress: string;
  private readonly plState: string;
  private readonly plDepotName: string;
  private readonly plDealerName: string;

  constructor(props: ProspectDetailsProps) {
    this.plId = props.plId;
    this.plDisplayId = props.plDisplayId;
    this.plDepot = props.plDepot;
    this.referredBy = props.referredBy;
    this.plDealer = props.plDealer;
    this.plCustomerName = props.plCustomerName;
    this.plTown = props.plTown;
    this.plPin = props.plPin;
    this.plMobile = props.plMobile;
    this.projectValue = props.projectValue;
    this.plStatus = props.plStatus;
    this.plLandmark = props.plLandmark;
    this.plDealerName = props.plDealerName;
    this.plAddress = props.plAddress;
    this.plState = props.plState;
    this.plDepotName = props.plDepotName;
  }

  public get PId(): Number {
    return this.plId;
  }
  public get DisplayId(): string {
    return this.plDisplayId;
  }

  public get DepotId(): string {
    return this.plDepot;
  }
  public get ReferredCode(): string {
    return this.referredBy;
  }

  public get DealerId(): string {
    return this.plDealer;
  }
  public get CustomerName(): string {
    return this.plCustomerName;
  }
  public get Town(): string {
    return this.plTown;
  }
  public get Pin(): string {
    return this.plPin;
  }
  public get Mobile(): string {
    return this.plMobile;
  }
  public get ProjectValue(): string {
    return this.projectValue;
  }
  public get Status(): string {
    return this.plStatus;
  }
  public get LandMark(): string {
    return this.plLandmark;
  }

  public get Address(): string {
    return this.plAddress;
  }
  public get State(): string {
    return this.plState;
  }
  public get DepotName(): string {
    return this.plDepotName;
  }
  public get DealerName(): string {
    return this.plDepotName;
  }
}
