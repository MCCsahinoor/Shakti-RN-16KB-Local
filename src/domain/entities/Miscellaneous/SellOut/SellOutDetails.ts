export interface SellOutDetailsProps {
  PainterCode: string;
  SchemeParam: string;
  Target: string;
  Actual: string;
  Status: string;
  Reward: string;
  SequenceNo: string;
}

export class SellOutDetails {
  private readonly PainterCode: string;
  private readonly SchemeParam: string;
  private readonly Target: string;
  private readonly Actual: string;
  private readonly Status: string;
  private readonly Reward: string;
  private readonly SequenceNo: string;

  constructor(props: SellOutDetailsProps) {
    this.PainterCode = props.PainterCode;
    this.SchemeParam = props.SchemeParam;
    this.Target = props.Target;
    this.Actual = props.Actual;
    this.Status = props.Status;
    this.Reward = props.Reward;

    this.SequenceNo = props.SequenceNo;
  }

  public get painterCode(): string {
    return this.PainterCode;
  }

  public get schemeParam(): string {
    return this.SchemeParam;
  }

  public get target(): string {
    return this.Target;
  }

  public get actual(): string {
    return this.Actual;
  }

  public get status(): string {
    return this.Status;
  }
  public get reward(): string {
    return this.Reward;
  }
  public get sequenceNo(): string {
    return this.SequenceNo;
  }
}
